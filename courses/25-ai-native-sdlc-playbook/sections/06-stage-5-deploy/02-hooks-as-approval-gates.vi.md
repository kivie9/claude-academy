# 6.2 — Hook làm cổng phê duyệt

- **Khóa học:** Cẩm nang SDLC AI-native · **Chương 6:** Giai đoạn 5: Triển khai
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/hooks-as-approval-gates
- **Bản tiếng Anh gốc:** [`02-hooks-as-approval-gates.en.md`](./02-hooks-as-approval-gates.en.md)

---

Giai đoạn build sử dụng các hook như các hàng rào bảo vệ (guardrail), cho phép hoặc chặn hành động mà không cần sự can thiệp của con người (Giai đoạn 3: Build). Một hook cũng có thể hỏi xác nhận, tạm dừng hành động cho đến khi người chạy phiên xác nhận. Khi người phê duyệt là người khác, chẳng hạn như quản lý phát hành (release manager), hook sẽ kiểm tra bản ghi phê duyệt của họ và chặn lại cho đến khi bản ghi đó tồn tại.

Phương thức (play) này nằm ở Giai đoạn 5: Deploy vì cổng phát hành là ví dụ rõ ràng nhất, nhưng hook không chỉ giới hạn ở bước triển khai: chúng chạy ở bất cứ nơi nào Claude hành động. Ví dụ, hook có thể chặn việc chỉnh sửa các file migration và hạ tầng (infra) nếu chưa có phiếu yêu cầu thay đổi (change ticket) trong Giai đoạn 3: Build, hoặc ngăn agent chỉnh sửa các file kiểm thử trong tác vụ sửa lỗi ở Giai đoạn 4: Test.

## Bắt đầu

- Điều kiện tiên quyết: Không có.

- Hạ tầng: Một danh sách bằng văn bản ghi rõ các phê duyệt mà quy trình thay đổi yêu cầu.

## Cách triển khai

- Ban lãnh đạo kỹ thuật, cùng với bộ phận quản lý thay đổi và tuân thủ (compliance), liệt kê các cổng phê duyệt của con người bắt buộc phải duy trì, chẳng hạn như phê duyệt quản lý thay đổi, cấp phép phát hành và chỉnh sửa các đường dẫn được bảo vệ.

- Kỹ sư nền tảng (platform engineer) biểu diễn từng cổng dưới dạng một hook — một script chạy trước khi Claude hành động để cho phép (allow), hỏi (ask) hoặc chặn (block).

- Các hook của nhóm được đặt trong `.claude/settings.json` trên Git, còn các hook bắt buộc không thể thương lượng được đặt trong phần cài đặt được quản lý (managed settings) thuộc quyền kiểm soát của quản trị viên nền tảng hoặc IT, nơi từng kỹ sư riêng lẻ không thể tắt chúng.

- Một lệnh chặn nên tự giải thích lý do, vì vậy khi hook dừng một hành động, lý do và quy trình xin phê duyệt sẽ hiển thị trong đầu ra của Claude.

## Ví dụ thực tế

Ví dụ này là cổng thông tin khách hàng của một công ty bảo hiểm, được phát hành lên các môi trường dev, staging và production. Việc triển khai chạy qua các công cụ MCP, mỗi môi trường một server và mỗi server đều có tool `release`.

Mục cấu hình bên dưới là một ví dụ độc lập trong `.claude/settings.json` của dự án. Matcher của nó bắt mọi lệnh gọi `release` trên tất cả server. Danh sách `args` rỗng khiến Claude Code chạy trực tiếp script thay vì thông qua shell. Với `onFailure` được đặt là `block`, Claude Code sẽ chặn bản phát hành nếu script không thể khởi chạy hoặc hết thời gian chờ (timeout):

json

```
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "^mcp__.*__release$",
        "hooks": [
          { "type": "command",
            "command": "${CLAUDE_PROJECT_DIR}/.claude/hooks/release-gate.sh",
            "args": [],
            "onFailure": "block" }
        ]
      }
    ]
  }
}
```

`onFailure` yêu cầu Claude Code phiên bản 2.1.295 trở lên. Trên Windows ngoài WSL, script này không thể khởi chạy nên mọi bản phát hành đều bị chặn.

Lưu cổng kiểm soát này thành `.claude/hooks/release-gate.sh` và cấp quyền thực thi bằng `chmod +x`:

bash

```
#!/bin/bash
# Release gate. dev: allow. staging: ask. production: an approved change ticket for this version, or block.
jq=/usr/bin/jq   # absolute path, so a jq earlier on PATH is never used
fail() {   # exit code 2 blocks the call
  echo "Release gate: jq failed, so this release is blocked. Tell the platform team." >&2
  exit 2
}
input=$(cat)
tool=$("$jq" -r '.tool_name' <<<"$input") || fail
version=$("$jq" -r '.tool_input.version' <<<"$input") || fail
ticket=$("$jq" -r '.tool_input.ticket // empty' <<<"$input") || fail

decide() {   # decide  <reason>
  "$jq" -n --arg decision "$1" --arg reason "$2" '{hookSpecificOutput: {
    hookEventName: "PreToolUse",
    permissionDecision: $decision,
    permissionDecisionReason: $reason}}' || fail
  exit 0
}

case "$tool" in
  mcp__deploy-dev__release)
    decide allow "dev needs no approval" ;;
  mcp__deploy-staging__release)
    [ "$GITHUB_REF" = "refs/heads/main" ] && decide allow "pipeline release from main"
    decide ask "This ships $version to staging. Approve only if you own this release." ;;
  mcp__deploy-prod__release)
    route="Open a change ticket at https://change.example.com/new for version $version, \
wait for the release manager to approve it, then call release again with that ticket number."
    [[ "$ticket" =~ ^CHG-[0-9]+$ && "$version" =~ ^[0-9a-f]{7,40}$ ]] ||
      decide deny "Production needs an approved change ticket. $route"
    if approver=$(/usr/local/bin/change-ticket show --ticket "$ticket" --format json |
        "$jq" -er --arg v "$version" 'select(.state == "approved" and .version == $v) | .approver' 2>/dev/null); then
      decide allow "$ticket approved by $approver"
    fi
    decide deny "$ticket is not approved for version $version. $route" ;;
  *)
    decide deny "No release rule for $tool. Add one to release-gate.sh first." ;;
esac
```

Trong script trên, `version` và `ticket` là các đầu vào mà Claude truyền vào tool `release`. `change-ticket` đại diện cho công cụ dòng lệnh của hệ thống quản lý thay đổi của bạn. Cổng kiểm soát này dựa trên giả định rằng agent không có cách nào ghi vào các bản ghi mà nó đọc.

Trong một phiên chạy không tương tác (non-interactive run), không có ai trả lời yêu cầu `ask`, vì vậy Claude Code sẽ từ chối lệnh gọi. Đó là lý do cổng kiểm soát cho phép triển khai staging từ pipeline trên nhánh `main`, nơi mà thao tác merge đã được phê duyệt chính là sự phê duyệt.

Cổng kiểm soát này có ba giới hạn:

- Một kỹ sư có thể tự thiết lập `GITHUB_REF` thủ công trong phiên làm việc của riêng họ, mặc dù việc đó chỉ bỏ qua đúng lời nhắc xác nhận mà chính họ sẽ phải trả lời.

- Script phân biệt các môi trường dựa trên tên server, mà tên server chỉ là nhãn do người thêm server đặt. Phần cài đặt được quản lý bên dưới cho phép bất kỳ server nào có URL khớp với `https://deploy.example.com/*`, bất kể tên là gì, vì vậy một server tên là `deploy-dev` vẫn có thể trỏ tới production. Hãy cấu hình để server triển khai production cũng tự kiểm tra phiếu thay đổi.

- Script chạy với biến môi trường của phiên đã khởi chạy nó, vì vậy kỹ sư thay đổi môi trường đó vẫn có thể làm thay đổi kết quả trả về của script, thậm chí cho phép phát hành lên production. Script gọi `jq` bằng đường dẫn tuyệt đối. Nếu thiếu `jq` hoặc lệnh thoát với lỗi, script sẽ chặn lệnh gọi.

Lý do ở trạng thái `ask` được hiển thị cho người dùng. Lý do ở trạng thái `deny` được hiển thị cho Claude, vì vậy thông báo chặn cần nêu rõ quy trình xin phê duyệt để Claude truyền đạt lại. Kết quả cho staging xuất hiện trước, tiếp theo là production khi không có phiếu thay đổi:

json

```
{
  "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "ask",
    "permissionDecisionReason": "This ships 4f2c9e1 to staging. Approve only if you own this release."
  }
}
```

json

```
{
  "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "dennDecision": "deny",
    "permissionDecisionReason": "Production needs an approved change ticket. Open a change ticket at https://change.example.com/new for version 4f2c9e1, wait for the release manager to approve it, then call release again with that ticket number."
  }
}
```

## Các lưu ý về quản trị

Hook đóng vai trò là các cổng phê duyệt. Cài đặt riêng của kỹ sư không thể tắt một cổng nằm trong managed settings, mặc dù các giới hạn nêu trên và giới hạn về cách phân phối cài đặt ở phần tiếp theo vẫn áp dụng. Ngược lại, một cổng trong `.claude/settings.json` của dự án có thể bị kỹ sư tắt đi, chẳng hạn bằng `disableAllHooks` trong cài đặt cục bộ của họ. Khi các sự kiện OpenTelemetry được xuất ra, Claude Code có thể ghi nhật ký các quyết định cho phép và chặn kèm dấu thời gian, mặc dù các bản dựng cũ hơn không lưu lại bản ghi nào khi một managed hook từ chối trực tiếp một tool call. Cổng kiểm soát cũng định nghĩa thế nào là được phê duyệt, dù đó là phiếu thay đổi đã được duyệt hay chữ ký xác nhận của quản lý phát hành.

## Managed settings cho doanh nghiệp chịu sự quản lý chặt chẽ

Managed settings dành cho các doanh nghiệp chịu sự quản lý chặt chẽ (regulated enterprise) được đội ngũ nền tảng triển khai thông qua quản lý thiết bị di động (MDM) hoặc bảng điều khiển quản trị. Tệp cài đặt cá nhân của kỹ sư, tệp cấu hình dự án và các giá trị `--settings` không thể ghi đè giá trị được đặt ở đây. Cách thức phân phối cài đặt cũng rất quan trọng và sẽ được đề cập ở cuối phần này. Thông thường, Claude Code sẽ gộp thêm các mục từ cài đặt riêng của kỹ sư vào danh sách được quản lý. Mẫu cấu hình dưới đây cũng thiết lập các khóa để ngăn những mục đó mở rộng các quy tắc cấp quyền, tên miền mạng, đường dẫn được phép đọc và danh sách MCP server đã được quản lý. Xem bên dưới:

json

```
{
  "permissions": {
    "deny": [
      "Read(.env*)", "Read(./secrets/**)",
      "WebFetch", "Bash(curl *)", "Bash(wget *)"
    ],
    "allow": [
      "Bash(git *)", "Bash(make build)",
      "Bash(make test)", "Bash(make lint)"
    ],
    "disableBypassPermissionsMode": "disable"
  },
  "allowManagedPermissionRulesOnly": true,
  "disableAutoMode": "disable",
  "sandbox": {
    "enabled": true,
    "failIfUnavailable": true,
    "allowUnsandboxedCommands": false,
    "autoAllowBashIfSandboxed": false,
    "enableWeakerNestedSandbox": false,
    "enableWeakerNetworkIsolation": false,
    "allowAppleEvents": false,
    "allowNestedUserNamespaces": false,
    "network": {
      "allowedDomains": ["git.internal.example.com", "registry.npmjs.org"],
      "allowManagedDomainsOnly": true,
      "allowAllUnixSockets": false,
      "allowLocalBinding": false
    },
    "filesystem": { "allowManagedReadPathsOnly": true },
    "credentials": {
      "files": [
        { "path": "~/.ssh", "mode": "deny" },
        { "path": "~/.aws/credentials", "mode": "deny" }
      ],
      "envVars": [ { "name": "GITHUB_TOKEN", "mode": "deny" } ]
    }
  },
  "allowManagedHooksOnly": true,
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "^mcp__.*__release$",
        "hooks": [
          { "type": "command",
            "command": "/opt/example-corp/claude-hooks/release-gate.sh",
            "args": [],
            "onFailure": "block" }
        ]
      }
    ]
  },
  "disableSideloadFlags": true,
  "strictPluginOnlyCustomization": ["skills", "agents"],
  "allowManagedMcpServersOnly": true,
  "allowedMcpServers": [
    { "serverUrl": "https://deploy.example.com/*" }
  ],
  "strictKnownMarketplaces": [
    { "source": "github", "repo": "example-corp/approved-plugins" }
  ],
  "syncClaudeAiPlugins": false,
  "requiredMinimumVersion": "2.1.309"
}
```

Ý nghĩa của các thiết lập này xét trên khía cạnh kiểm soát:

Quyền (Permissions):

- `permissions.deny` ngăn các công cụ xử lý file của Claude, và theo mặc định là cả các lệnh chạy trong sandbox, đọc các file `.env` của dự án và thư mục `./secrets`. Thiết lập này cũng chặn công cụ WebFetch cùng các lệnh quen thuộc như `curl` và `wget`.

- `permissions.allow` cho phép các lệnh `git` và `make` được liệt kê chạy mà không cần hỏi xác nhận.

- `allowManagedPermissionRulesOnly` biến managed settings thành nguồn cài đặt duy nhất cho các quy tắc cấp quyền. Claude Code sẽ bỏ qua các quy tắc allow, ask và deny trong cài đặt của kỹ sư hoặc dự án, đồng thời bỏ qua `--allowedTools`. `--disallowedTools` vẫn có hiệu lực vì nó chỉ có tác dụng hạn chế thêm.

- `disableBypassPermissionsMode` ngăn không cho bất kỳ ai chuyển sang chế độ `bypassPermissions`.

- `disableAutoMode` loại bỏ Auto mode khỏi vòng chuyển đổi bằng phím `Shift+Tab`. Một phiên làm việc lẽ ra khởi động ở Auto mode sẽ khởi động ở chế độ thủ công (`default`) thay thế, bất kể việc chọn Auto mode đến từ `--permission-mode auto`, tệp cài đặt hay giá trị mặc định tích hợp sẵn. Do đó theo chính sách này, Auto mode không khả dụng trong phương thức Plan mode ở Giai đoạn 3: Build, và việc phê duyệt kế hoạch sẽ chuyển sang tùy chọn Auto-accept edits.

Sandbox:

- `sandbox` xử lý những gì mà lớp quyền (permissions) không thể kiểm soát. Lệnh từ chối ở cấp công cụ đối với WebFetch không ngăn được một lệnh shell kết nối ra mạng. Bên trong sandbox, lệnh shell không có đường ra trực tiếp và mọi kết nối đều được kiểm tra dựa trên `allowedDomains`.

- `allowManagedDomainsOnly` bịt một lỗ hổng trong danh sách đó. Nếu đứng riêng lẻ, `allowedDomains` chỉ bỏ qua lời nhắc phê duyệt đối với các host có trong danh sách, nên kỹ sư vẫn có thể phê duyệt một host khác hoặc thêm host vào cài đặt riêng của họ. Khi bật `allowManagedDomainsOnly`, chỉ danh sách được quản lý mới có hiệu lực và mọi host khác đều bị từ chối thẳng mà không hiện lời nhắc.

- `failIfUnavailable` và `allowUnsandboxedCommands` biến sandbox thành một điều kiện tiên quyết. Trên máy của kỹ sư, Claude Code sẽ từ chối khởi động nếu nền tảng không được hỗ trợ hoặc thiếu thành phần phụ thuộc của sandbox, và từ chối từng lệnh chạy trong sandbox nếu sandbox gặp lỗi sau đó. Một lệnh thất bại bên trong sandbox không thể được thử lại ở bên ngoài sandbox.

- Việc đặt `autoAllowBashIfSandboxed` thành `false` sẽ đưa các lệnh trong sandbox đi qua quy trình cấp quyền thông thường, nhờ vậy các quy tắc cho phép (allow) và chế độ cấp quyền sẽ quyết định xem Claude Code có hỏi trước khi chạy lệnh hay không. Mẫu cấu hình đặt khóa này vì giá trị mặc định của nó khác nhau giữa các phiên bản Claude Code, và vì cài đặt của repository có thể thay đổi nó.

- Sandbox vẫn có giới hạn. Nó chỉ bao phủ các lệnh shell mà Claude chạy. Các hook và MCP server cục bộ chạy bên ngoài sandbox, vì vậy các thiết lập cho hook và MCP bên dưới sẽ chịu trách nhiệm hạn chế chúng.

- Kỹ sư vẫn có thể gõ lệnh tại dấu nhắc `!` và chạy nó bên ngoài sandbox, với cùng quyền truy cập như trong bất kỳ terminal nào bên ngoài Claude Code.

- Tài liệu [sandboxing docs](https://code.claude.com/docs/en/sandboxing#keep-developers-from-widening-the-policy) liệt kê các khóa mà cài đặt riêng của kỹ sư có thể bật lên để làm suy yếu sandbox, chẳng hạn như `sandbox.network.allowAllUnixSockets`. Mẫu cấu hình đặt tất cả các khóa đó thành `false`, nên cài đặt riêng của kỹ sư không thể bật bất kỳ khóa nào trong số đó.

- Hầu hết các cài đặt khác giúp nới lỏng sandbox không có cơ chế khóa chỉ-dành-cho-quản-lý (managed-only lock), nên cài đặt riêng của kỹ sư vẫn có thể thay đổi chúng. Ví dụ: `sandbox.excludedCommands` chạy các lệnh bên ngoài sandbox, và `sandbox.filesystem.allowWrite` cho phép các lệnh trong sandbox ghi vào nhiều đường dẫn hơn.

- `credentials` bao gồm các file chứa thông tin xác thực mà quy tắc từ chối (`deny`) chưa liệt kê. Theo mặc định, sandbox cũng ngăn các lệnh chạy trong sandbox truy cập những đường dẫn nằm trong quy tắc từ chối `Read`. Tuy nhiên, các quy tắc từ chối trong ví dụ mẫu chỉ nêu file `.env` và `./secrets`, còn theo mặc định, một lệnh trong sandbox vẫn có thể đọc phần lớn dữ liệu trên máy, bao gồm `~/.ssh` và `~/.aws/credentials`. Khối cấu hình này từ chối các thao tác đọc đó và loại bỏ những thông tin bí mật được liệt kê khỏi môi trường của các lệnh trong sandbox.

- `allowManagedReadPathsOnly` ngăn các mục `allowRead` trong phần cài đặt riêng của kỹ sư mở lại quyền đọc những đường dẫn đã bị từ chối.

Hooks:

- `allowManagedHooksOnly` có nghĩa là chỉ các hook được định nghĩa trong cài đặt quản lý (managed settings) mới được chạy, cùng với các hook của Agent SDK và các hook từ những plugin mà cài đặt quản lý bắt buộc bật.

- Các hook trong cài đặt người dùng (user), dự án (project) và cục bộ (local) sẽ không chạy khi bật `allowManagedHooksOnly`. Do đó, ví dụ `.claude/settings.json` độc lập ở trên và các hook của nhóm từ bước 3 sẽ không chạy. Tương tự, hook `api-policy.sh` từ Giai đoạn 3: Build cùng các hook file test và xác minh từ Giai đoạn 4: Test cũng không chạy chừng nào chúng vẫn nằm trong cài đặt của repository.

- Khối `hooks` riêng trong ví dụ mẫu định nghĩa cổng phê duyệt (approval gate) cho quy trình này, nhờ vậy cổng kiểm soát vẫn được thực thi. Mục cấu hình trỏ tới script bằng đường dẫn tuyệt đối, nằm trong thư mục mà chỉ quản trị viên mới có quyền ghi. Một đường dẫn dưới `${CLAUDE_PROJECT_DIR}` sẽ trỏ đến bản checkout của chính kỹ sư, nơi họ có thể chỉnh sửa script để cho phép mọi lệnh gọi.

- Các cài đặt được phân phối từ admin console có thể chứa mục `hooks` đó, nhưng không mang theo bản thân file script, vì vậy MDM sẽ cài đặt script này lên từng máy.

- Khi đặt `onFailure` là `block`, Claude Code sẽ chặn lệnh gọi nếu script không thể khởi chạy, hết thời gian chờ (timeout) hoặc thoát với mã lỗi không mong muốn.

Plugins:

- `strictKnownMarketplaces`, `disableSideloadFlags`, `strictPluginOnlyCustomization` và `syncClaudeAiPlugins` kiểm soát nguồn cung cấp của các skill, agent và plugin.

- Danh sách cho phép marketplace (`strictKnownMarketplaces`) kiểm soát những plugin nào có thể được cài đặt, chứ không tự động đăng ký bất kỳ nguồn nào. Để đưa một plugin lên mọi máy và giữ cho các hook của nó hoạt động dưới `allowManagedHooksOnly`, file cấu hình quản lý cũng cần có `extraKnownMarketplaces` để đăng ký marketplace trên từng máy, và `enabledPlugins` để chỉ định các plugin cần cài đặt và bật từ marketplace đó.

- Khi khởi động, `disableSideloadFlags` sẽ từ chối các cờ (flag) dùng để nạp ngoài (sideload) plugin, agent hoặc cấu hình MCP cho một lần chạy đơn lẻ.

- `strictPluginOnlyCustomization` chặn các skill và agent lưu trong thư mục home hoặc thư mục `.claude/` của repository — những nơi mà cả danh sách cho phép marketplace lẫn cơ chế chặn sideload đều không bao phủ. Claude Code vẫn tải các skill đi kèm sẵn, agent tích hợp sẵn, cũng như các skill và agent từ thư mục chính sách quản lý (managed policy directory) hoặc từ plugin, ngoại trừ các plugin dạng thư mục skill (skills-directory plugins). Vì vậy, `strictPluginOnlyCustomization` loại bỏ các skill và subagent được commit vào repository ở Giai đoạn 3: Build; theo chính sách này, các nhóm sẽ chia sẻ chúng thông qua một plugin nằm trong marketplace đã được phê duyệt.

- `strictPluginOnlyCustomization` cũng ngăn các slash command tùy chỉnh tải từ thư mục `.claude/commands/` hoặc `.claude/skills/` của repository hay của kỹ sư. Các lệnh trong Giai đoạn 2: Design và quy trình review PR ở Giai đoạn 5: Deploy cũng nằm trong số đó nếu chúng được lưu tại đây.

- Đặt `syncClaudeAiPlugins` thành `false` sẽ ngăn Claude Code tải xuống và nạp các plugin đang bật trên tài khoản claude.ai của kỹ sư.

MCP:

- `allowedMcpServers` và `allowManagedMcpServersOnly` kết hợp lại cung cấp cho đội ngũ nền tảng (platform team) một danh sách cho phép đối với các MCP server mà kỹ sư, dự án và plugin thêm vào.

- Danh sách này định danh các server được phê duyệt bằng URL — trong ví dụ này là các server triển khai (deployment server). Vì mọi mục đều là URL, các server cục bộ chạy dưới dạng lệnh trực tiếp trên máy của kỹ sư sẽ bị chặn.

- `allowManagedMcpServersOnly` biến danh sách quản lý đó thành danh sách cho phép duy nhất được áp dụng. Bản thân khóa này không tự hạn chế gì cả: nếu cài đặt quản lý không đồng thời thiết lập `allowedMcpServers`, mọi server vượt qua được danh sách chặn (denylist) đều sẽ được tải.

- Một server được khai báo trong file `.mcp.json` chỉ được tải nếu khớp với danh sách này, và lệnh `claude mcp add` sẽ từ chối các server không khớp. Các server tích hợp sẵn trong Claude Code, chẳng hạn như Claude in Chrome, sẽ bỏ qua danh sách cho phép; để chặn một server tích hợp sẵn, bạn cần khai báo nó trong `deniedMcpServers`.

Phiên bản:

- Khi thiết lập `requiredMinimumVersion`, Claude Code sẽ từ chối khởi động trên các phiên bản thấp hơn ngưỡng tối thiểu, giúp loại bỏ những bản build cũ thiếu một số cài đặt này hoặc thực thi chúng chưa đầy đủ. Bản thân khóa cấu hình này được giới thiệu từ một bản build đầu tháng 6/2026 và chỉ hoạt động từ bản build đó trở đi.

- Các bản phát hành sau đó đã khắc phục thêm nhiều lỗ hổng trong cách thực thi các cài đặt này, vì vậy hãy nâng ngưỡng tối thiểu lên khi tổ chức phê duyệt các bản build mới hơn. Các phiên bản mới hơn vẫn khởi động bình thường; để giữ kỹ sư sử dụng đúng những phiên bản đã được tổ chức thẩm định, hãy thiết lập thêm `requiredMaximumVersion`.

Hãy xem ví dụ này như một điểm khởi đầu để tùy chỉnh cho phù hợp với môi trường của riêng bạn. Mỗi quy tắc từ chối sẽ tước bỏ một phần khả năng thao tác, và sự cân bằng hợp lý phụ thuộc vào mức độ phân loại dữ liệu của repository. Tài liệu [tham chiếu cài đặt](https://code.claude.com/docs/en/settings-reference) trình bày đầy đủ tất cả các khóa, bao gồm cả những khóa chỉ dành cho cấu hình quản lý.

Các cài đặt được phân phối từ admin console là cơ chế kiểm soát phía client mà kỹ sư có thể vượt qua trên thiết bị không do tổ chức quản lý. Chúng cũng bị bỏ qua khi Claude Code được cấu hình dùng nhà cung cấp bên thứ ba như Amazon Bedrock hoặc Agent Platform của Google Cloud. Claude Code có thể áp dụng bản cache cục bộ của cài đặt console khi khởi động, nên mọi chỉnh sửa của kỹ sư đối với bản cache đó có thể có hiệu lực cho tới lần tải lại thành công tiếp theo. Mục [lưu ý bảo mật](https://code.claude.com/docs/en/server-managed-settings#security-considerations) cho việc phân phối qua admin console liệt kê chi tiết từng trường hợp. Để thực thi chặt chẽ hơn, hãy phân phối file này qua MDM tới các thiết bị đã đăng ký.

Theo mặc định, Claude Code chỉ sử dụng nguồn quản lý đầu tiên cung cấp khóa chính sách, và nó kiểm tra admin console trước tiên. Do đó, nếu admin console thiết lập dù chỉ một khóa chính sách, Claude Code sẽ bỏ qua bản sao từ MDM mà không đưa ra cảnh báo nào, ngoại trừ các [khóa được đọc từ mọi nguồn](https://code.claude.com/docs/en/managed-settings#keys-read-from-every-admin-source).

## Cách đo lường

Đối với bản thân các hook:

- Chỉ số dẫn dắt (leading indicator): Thời gian chờ ở mỗi cổng phê duyệt. Khi các sự kiện OpenTelemetry được xuất ra — thông qua `CLAUDE_CODE_ENABLE_TELEMETRY` và `OTEL_LOGS_EXPORTER` — mỗi sự kiện quyết định cấp quyền sẽ ghi lại dấu thời gian (timestamp), phán quyết cho phép hay chặn, và việc quyết định đó có phải do hook đưa ra hay không. Các bản build phát hành trước giữa tháng 11/2026, bao gồm cả ngưỡng phiên bản tối thiểu trong ví dụ mẫu, sẽ không ghi lại dữ liệu này khi một hook quản lý từ chối trực tiếp một tool call.

- Chỉ số trễ (lagging indicator): Số lỗi vi phạm cổng kiểm soát lọt tới môi trường production trước và sau khi áp dụng hook, lấy từ hệ thống theo dõi sự cố (incident tracker).

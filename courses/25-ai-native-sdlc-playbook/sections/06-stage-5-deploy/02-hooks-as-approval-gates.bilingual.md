# 6.2 — Hooks as approval gates
**Tiêu đề (VI):** Hook làm cổng phê duyệt
- **Khóa học:** The AI-native SDLC playbook · **Chương 6:** Stage 5: Deploy
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/hooks-as-approval-gates
- **Bản tiếng Anh nguyên gốc:** [`02-hooks-as-approval-gates.en.md`](./02-hooks-as-approval-gates.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> The build phase used hooks as guardrails, allowing or blocking actions with no human involved (Stage 3: Build). A hook can also ask, pausing the action until the person running the session confirms it. When the approver is someone else, such as a release manager, the hook looks for their recorded approval and blocks until it exists.

**VI:** Giai đoạn build sử dụng các hook như các hàng rào bảo vệ (guardrail), cho phép hoặc chặn hành động mà không cần sự can thiệp của con người (Giai đoạn 3: Build). Một hook cũng có thể hỏi xác nhận, tạm dừng hành động cho đến khi người chạy phiên xác nhận. Khi người phê duyệt là người khác, chẳng hạn như quản lý phát hành (release manager), hook sẽ kiểm tra bản ghi phê duyệt của họ và chặn lại cho đến khi bản ghi đó tồn tại.

> **EN:**
> The play sits in Stage 5: Deploy because the release gate is the clearest case, but hooks are not deploy-specific: they run wherever Claude acts. For example, hooks can block edits to migrations and infra without a change ticket during Stage 3: Build, and stop the agent editing test files during a fix task in Stage 4: Test.

**VI:** Phương thức (play) này nằm ở Giai đoạn 5: Deploy vì cổng phát hành là ví dụ rõ ràng nhất, nhưng hook không chỉ giới hạn ở bước triển khai: chúng chạy ở bất cứ nơi nào Claude hành động. Ví dụ, hook có thể chặn việc chỉnh sửa các file migration và hạ tầng (infra) nếu chưa có phiếu yêu cầu thay đổi (change ticket) trong Giai đoạn 3: Build, hoặc ngăn agent chỉnh sửa các file kiểm thử trong tác vụ sửa lỗi ở Giai đoạn 4: Test.

## Getting started
## Bắt đầu

> **EN:**
> - Prerequisites: None.

**VI:** - Điều kiện tiên quyết: Không có.

> **EN:**
> - Infrastructure: A written list of the approvals the change process requires.

**VI:** - Hạ tầng: Một danh sách bằng văn bản ghi rõ các phê duyệt mà quy trình thay đổi yêu cầu.

## How to execute it
## Cách triển khai

> **EN:**
> - Engineering leadership, with change management and compliance, lists the human approval gates that must survive, such as change management sign-off, release authorization, and edits to protected paths.

**VI:** - Ban lãnh đạo kỹ thuật, cùng với bộ phận quản lý thay đổi và tuân thủ (compliance), liệt kê các cổng phê duyệt của con người bắt buộc phải duy trì, chẳng hạn như phê duyệt quản lý thay đổi, cấp phép phát hành và chỉnh sửa các đường dẫn được bảo vệ.

> **EN:**
> - The platform engineer expresses each gate as a hook, a script that runs before Claude acts that can allow, ask, or block.

**VI:** - Kỹ sư nền tảng (platform engineer) biểu diễn từng cổng dưới dạng một hook — một script chạy trước khi Claude hành động để cho phép (allow), hỏi (ask) hoặc chặn (block).

> **EN:**
> - Team hooks go in `.claude/settings.json` in Git, and non-negotiable hooks go in managed settings owned by the platform or IT admin, where individual engineers cannot switch them off.

**VI:** - Các hook của nhóm được đặt trong `.claude/settings.json` trên Git, còn các hook bắt buộc không thể thương lượng được đặt trong phần cài đặt được quản lý (managed settings) thuộc quyền kiểm soát của quản trị viên nền tảng hoặc IT, nơi từng kỹ sư riêng lẻ không thể tắt chúng.

> **EN:**
> - A block should explain itself, so when a hook stops an action, the reason and the route to approval appear in Claude's output.

**VI:** - Một lệnh chặn nên tự giải thích lý do, vì vậy khi hook dừng một hành động, lý do và quy trình xin phê duyệt sẽ hiển thị trong đầu ra của Claude.

## What it looks like
## Ví dụ thực tế

> **EN:**
> This example is an insurer's customer portal, released to dev, staging, and production. Deployment runs through MCP tools, one server per environment, and each server has a `release` tool.

**VI:** Ví dụ này là cổng thông tin khách hàng của một công ty bảo hiểm, được phát hành lên các môi trường dev, staging và production. Việc triển khai chạy qua các công cụ MCP, mỗi môi trường một server và mỗi server đều có tool `release`.

> **EN:**
> The entry below is a standalone example in the project's `.claude/settings.json`. Its matcher catches `release` on every server. The empty `args` list makes Claude Code run the script directly instead of through a shell. With `onFailure` set to `block`, Claude Code blocks the release if the script can't start or times out:

**VI:** Mục cấu hình bên dưới là một ví dụ độc lập trong `.claude/settings.json` của dự án. Matcher của nó bắt mọi lệnh gọi `release` trên tất cả server. Danh sách `args` rỗng khiến Claude Code chạy trực tiếp script thay vì thông qua shell. Với `onFailure` được đặt là `block`, Claude Code sẽ chặn bản phát hành nếu script không thể khởi chạy hoặc hết thời gian chờ (timeout):

> **EN:**
> json

**VI:** json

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

> **EN:**
> `onFailure` needs Claude Code 2.1.295 or later. On Windows outside WSL, this script can't start, so every release is blocked.

**VI:** `onFailure` yêu cầu Claude Code phiên bản 2.1.295 trở lên. Trên Windows ngoài WSL, script này không thể khởi chạy nên mọi bản phát hành đều bị chặn.

> **EN:**
> Save the gate itself as `.claude/hooks/release-gate.sh` and make it executable with `chmod +x`:

**VI:** Lưu cổng kiểm soát này thành `.claude/hooks/release-gate.sh` và cấp quyền thực thi bằng `chmod +x`:

> **EN:**
> bash

**VI:** bash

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

> **EN:**
> In the script, `version` and `ticket` are the inputs Claude passes to the `release` tool. `change-ticket` stands for your change system's own command-line tool. The gate depends on the agent having no way to write to the records it reads.

**VI:** Trong script trên, `version` và `ticket` là các đầu vào mà Claude truyền vào tool `release`. `change-ticket` đại diện cho công cụ dòng lệnh của hệ thống quản lý thay đổi của bạn. Cổng kiểm soát này dựa trên giả định rằng agent không có cách nào ghi vào các bản ghi mà nó đọc.

> **EN:**
> In a non-interactive run nobody can answer an `ask`, so Claude Code denies the call. That is why the gate allows staging from the pipeline on `main`, where the approved merge is the approval.

**VI:** Trong một phiên chạy không tương tác (non-interactive run), không có ai trả lời yêu cầu `ask`, vì vậy Claude Code sẽ từ chối lệnh gọi. Đó là lý do cổng kiểm soát cho phép triển khai staging từ pipeline trên nhánh `main`, nơi mà thao tác merge đã được phê duyệt chính là sự phê duyệt.

> **EN:**
> The gate has three limits:

**VI:** Cổng kiểm soát này có ba giới hạn:

> **EN:**
> - An engineer could set `GITHUB_REF` by hand in their own session, although doing that skips only the prompt they would have answered themselves.

**VI:** - Một kỹ sư có thể tự thiết lập `GITHUB_REF` thủ công trong phiên làm việc của riêng họ, mặc dù việc đó chỉ bỏ qua đúng lời nhắc xác nhận mà chính họ sẽ phải trả lời.

> **EN:**
> - The script tells the environments apart by server name, and a server's name is a label chosen by whoever adds the server. The managed settings below allow any server whose URL matches `https://deploy.example.com/*`, whatever its name, so a server named `deploy-dev` could point at production. Have the production deployment server also check the change ticket.

**VI:** - Script phân biệt các môi trường dựa trên tên server, mà tên server chỉ là nhãn do người thêm server đặt. Phần cài đặt được quản lý bên dưới cho phép bất kỳ server nào có URL khớp với `https://deploy.example.com/*`, bất kể tên là gì, vì vậy một server tên là `deploy-dev` vẫn có thể trỏ tới production. Hãy cấu hình để server triển khai production cũng tự kiểm tra phiếu thay đổi.

> **EN:**
> - The script runs with the environment of the session that starts it, so an engineer who changes that environment can still change its answer, even to allow a production release. It calls `jq` by absolute path. If `jq` is missing or exits with an error, the script blocks the call.

**VI:** - Script chạy với biến môi trường của phiên đã khởi chạy nó, vì vậy kỹ sư thay đổi môi trường đó vẫn có thể làm thay đổi kết quả trả về của script, thậm chí cho phép phát hành lên production. Script gọi `jq` bằng đường dẫn tuyệt đối. Nếu thiếu `jq` hoặc lệnh thoát với lỗi, script sẽ chặn lệnh gọi.

> **EN:**
> The reason on an `ask` is shown to the person. The reason on a `deny` is shown to Claude, so the block message names the route to approval for Claude to pass on. The staging result comes first, then production with no ticket:

**VI:** Lý do ở trạng thái `ask` được hiển thị cho người dùng. Lý do ở trạng thái `deny` được hiển thị cho Claude, vì vậy thông báo chặn cần nêu rõ quy trình xin phê duyệt để Claude truyền đạt lại. Kết quả cho staging xuất hiện trước, tiếp theo là production khi không có phiếu thay đổi:

> **EN:**
> json

**VI:** json

```
{
  "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "ask",
    "permissionDecisionReason": "This ships 4f2c9e1 to staging. Approve only if you own this release."
  }
}
```

> **EN:**
> json

**VI:** json

```
{
  "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "dennDecision": "deny",
    "permissionDecisionReason": "Production needs an approved change ticket. Open a change ticket at https://change.example.com/new for version 4f2c9e1, wait for the release manager to approve it, then call release again with that ticket number."
  }
}
```

## Governance considerations
## Các lưu ý về quản trị

> **EN:**
> Hooks are the approval gates. An engineer's own settings can't switch off a gate in managed settings, though the limits above and the delivery limits in the next section still apply. A gate in the project's `.claude/settings.json` is one an engineer can switch off, for example with `disableAllHooks` in their local settings. Once OpenTelemetry events are exported, Claude Code can log allow and block decisions with a timestamp, though older builds leave no record when a managed hook refuses a direct tool call. The gate also defines what counts as approval, whether that's an approved change ticket or the release manager's sign-off.

**VI:** Hook đóng vai trò là các cổng phê duyệt. Cài đặt riêng của kỹ sư không thể tắt một cổng nằm trong managed settings, mặc dù các giới hạn nêu trên và giới hạn về cách phân phối cài đặt ở phần tiếp theo vẫn áp dụng. Ngược lại, một cổng trong `.claude/settings.json` của dự án có thể bị kỹ sư tắt đi, chẳng hạn bằng `disableAllHooks` trong cài đặt cục bộ của họ. Khi các sự kiện OpenTelemetry được xuất ra, Claude Code có thể ghi nhật ký các quyết định cho phép và chặn kèm dấu thời gian, mặc dù các bản dựng cũ hơn không lưu lại bản ghi nào khi một managed hook từ chối trực tiếp một tool call. Cổng kiểm soát cũng định nghĩa thế nào là được phê duyệt, dù đó là phiếu thay đổi đã được duyệt hay chữ ký xác nhận của quản lý phát hành.

## Managed settings for a regulated enterprise
## Managed settings cho doanh nghiệp chịu sự quản lý chặt chẽ

> **EN:**
> Managed settings for a regulated enterprise, deployed by the platform team via mobile device management (MDM) or the admin console. An engineer's own settings files, project files, and `--settings` values can't override a value set here. How the settings are delivered matters too, and the end of this section covers it. Claude Code normally adds entries from an engineer's own settings to a managed list. The sample also sets the keys that stop those entries from widening the managed permission rules, network domains, readable paths, and MCP server list. See below:

**VI:** Managed settings dành cho các doanh nghiệp chịu sự quản lý chặt chẽ (regulated enterprise) được đội ngũ nền tảng triển khai thông qua quản lý thiết bị di động (MDM) hoặc bảng điều khiển quản trị. Tệp cài đặt cá nhân của kỹ sư, tệp cấu hình dự án và các giá trị `--settings` không thể ghi đè giá trị được đặt ở đây. Cách thức phân phối cài đặt cũng rất quan trọng và sẽ được đề cập ở cuối phần này. Thông thường, Claude Code sẽ gộp thêm các mục từ cài đặt riêng của kỹ sư vào danh sách được quản lý. Mẫu cấu hình dưới đây cũng thiết lập các khóa để ngăn những mục đó mở rộng các quy tắc cấp quyền, tên miền mạng, đường dẫn được phép đọc và danh sách MCP server đã được quản lý. Xem bên dưới:

> **EN:**
> json

**VI:** json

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

> **EN:**
> What the settings do, in control terms:

**VI:** Ý nghĩa của các thiết lập này xét trên khía cạnh kiểm soát:

> **EN:**
> Permissions:

**VI:** Quyền (Permissions):

> **EN:**
> - `permissions.deny` stops Claude's file tools, and by default sandboxed commands, from reading the project's `.env` files and its `./secrets` folder. It also blocks the WebFetch tool and the usual `curl` and `wget` commands.

**VI:** - `permissions.deny` ngăn các công cụ xử lý file của Claude, và theo mặc định là cả các lệnh chạy trong sandbox, đọc các file `.env` của dự án và thư mục `./secrets`. Thiết lập này cũng chặn công cụ WebFetch cùng các lệnh quen thuộc như `curl` và `wget`.

> **EN:**
> - `permissions.allow` lets the listed `git` and `make` commands run without a prompt.

**VI:** - `permissions.allow` cho phép các lệnh `git` và `make` được liệt kê chạy mà không cần hỏi xác nhận.

> **EN:**
> - `allowManagedPermissionRulesOnly` makes managed settings the only settings source of permission rules. Claude Code ignores the allow, ask, and deny rules in an engineer's or a project's settings, and it ignores `--allowedTools`. `--disallowedTools` still applies, because it can only restrict.

**VI:** - `allowManagedPermissionRulesOnly` biến managed settings thành nguồn cài đặt duy nhất cho các quy tắc cấp quyền. Claude Code sẽ bỏ qua các quy tắc allow, ask và deny trong cài đặt của kỹ sư hoặc dự án, đồng thời bỏ qua `--allowedTools`. `--disallowedTools` vẫn có hiệu lực vì nó chỉ có tác dụng hạn chế thêm.

> **EN:**
> - `disableBypassPermissionsMode` stops anyone from entering `bypassPermissions` mode.

**VI:** - `disableBypassPermissionsMode` ngăn không cho bất kỳ ai chuyển sang chế độ `bypassPermissions`.

> **EN:**
> - `disableAutoMode` removes auto mode from the `Shift+Tab` cycle. A session that would have started in auto mode starts in Manual mode (`default`) instead, whether `--permission-mode auto`, a settings file, or the built-in default chose it. So under this policy, auto mode isn't available in the plan mode play from Stage 3: Build, and approving a plan offers auto-accept edits instead.

**VI:** - `disableAutoMode` loại bỏ Auto mode khỏi vòng chuyển đổi bằng phím `Shift+Tab`. Một phiên làm việc lẽ ra khởi động ở Auto mode sẽ khởi động ở chế độ thủ công (`default`) thay thế, bất kể việc chọn Auto mode đến từ `--permission-mode auto`, tệp cài đặt hay giá trị mặc định tích hợp sẵn. Do đó theo chính sách này, Auto mode không khả dụng trong phương thức Plan mode ở Giai đoạn 3: Build, và việc phê duyệt kế hoạch sẽ chuyển sang tùy chọn Auto-accept edits.

> **EN:**
> Sandbox:

**VI:** Sandbox:

> **EN:**
> - `sandbox` covers what permissions cannot. A tool-level deny on WebFetch doesn't stop a shell command reaching the network. Inside the sandbox a shell command has no direct route out, and each connection is checked against `allowedDomains`.

**VI:** - `sandbox` xử lý những gì mà lớp quyền (permissions) không thể kiểm soát. Lệnh từ chối ở cấp công cụ đối với WebFetch không ngăn được một lệnh shell kết nối ra mạng. Bên trong sandbox, lệnh shell không có đường ra trực tiếp và mọi kết nối đều được kiểm tra dựa trên `allowedDomains`.

> **EN:**
> - `allowManagedDomainsOnly` closes a gap in that list. On its own, `allowedDomains` only skips the approval prompt for the hosts on it, so an engineer could still approve another host or add one in their own settings. With `allowManagedDomainsOnly` set, only the managed list counts, and any other host is refused without a prompt.

**VI:** - `allowManagedDomainsOnly` bịt một lỗ hổng trong danh sách đó. Nếu đứng riêng lẻ, `allowedDomains` chỉ bỏ qua lời nhắc phê duyệt đối với các host có trong danh sách, nên kỹ sư vẫn có thể phê duyệt một host khác hoặc thêm host vào cài đặt riêng của họ. Khi bật `allowManagedDomainsOnly`, chỉ danh sách được quản lý mới có hiệu lực và mọi host khác đều bị từ chối thẳng mà không hiện lời nhắc.

> **EN:**
> - `failIfUnavailable` and `allowUnsandboxedCommands` turn the sandbox into a precondition. On an engineer's machine, Claude Code refuses to start when the platform is unsupported or a sandbox dependency is missing, and refuses each sandboxed command if the sandbox fails later. A command that fails inside the sandbox can't be retried outside it.

**VI:** - `failIfUnavailable` và `allowUnsandboxedCommands` biến sandbox thành một điều kiện tiên quyết. Trên máy của kỹ sư, Claude Code sẽ từ chối khởi động nếu nền tảng không được hỗ trợ hoặc thiếu thành phần phụ thuộc của sandbox, và từ chối từng lệnh chạy trong sandbox nếu sandbox gặp lỗi sau đó. Một lệnh thất bại bên trong sandbox không thể được thử lại ở bên ngoài sandbox.

> **EN:**
> - `autoAllowBashIfSandboxed` set to `false` sends sandboxed commands through the regular permission flow, so the allow rules and the permission mode decide whether Claude Code asks before it runs a command. The sample sets it because its default differs between Claude Code versions, and because a repository's settings could otherwise change it.

**VI:** - Việc đặt `autoAllowBashIfSandboxed` thành `false` sẽ đưa các lệnh trong sandbox đi qua quy trình cấp quyền thông thường, nhờ vậy các quy tắc cho phép (allow) và chế độ cấp quyền sẽ quyết định xem Claude Code có hỏi trước khi chạy lệnh hay không. Mẫu cấu hình đặt khóa này vì giá trị mặc định của nó khác nhau giữa các phiên bản Claude Code, và vì cài đặt của repository có thể thay đổi nó.

> **EN:**
> - The sandbox has limits. It covers only the shell commands Claude runs. Hooks and local MCP servers run outside it, so the hook and MCP settings below restrict them.

**VI:** - Sandbox vẫn có giới hạn. Nó chỉ bao phủ các lệnh shell mà Claude chạy. Các hook và MCP server cục bộ chạy bên ngoài sandbox, vì vậy các thiết lập cho hook và MCP bên dưới sẽ chịu trách nhiệm hạn chế chúng.

> **EN:**
> - An engineer can still type a command at the `!` prompt and run it outside the sandbox, with the same access they have in any terminal outside Claude Code.

**VI:** - Kỹ sư vẫn có thể gõ lệnh tại dấu nhắc `!` và chạy nó bên ngoài sandbox, với cùng quyền truy cập như trong bất kỳ terminal nào bên ngoài Claude Code.

> **EN:**
> - The [sandboxing docs](https://code.claude.com/docs/en/sandboxing#keep-developers-from-widening-the-policy) list the keys that an engineer's own settings could turn on to weaken the sandbox, such as `sandbox.network.allowAllUnixSockets`. The sample sets each of them to `false`, so an engineer's own settings can't turn any of them on.

**VI:** - Tài liệu [sandboxing docs](https://code.claude.com/docs/en/sandboxing#keep-developers-from-widening-the-policy) liệt kê các khóa mà cài đặt riêng của kỹ sư có thể bật lên để làm suy yếu sandbox, chẳng hạn như `sandbox.network.allowAllUnixSockets`. Mẫu cấu hình đặt tất cả các khóa đó thành `false`, nên cài đặt riêng của kỹ sư không thể bật bất kỳ khóa nào trong số đó.

> **EN:**
> - Most of the other settings that loosen the sandbox have no managed-only lock, so an engineer's own settings can still change them. For example, `sandbox.excludedCommands` runs commands outside the sandbox, and `sandbox.filesystem.allowWrite` lets sandboxed commands write to more paths.

**VI:** - Hầu hết các cài đặt khác giúp nới lỏng sandbox không có cơ chế khóa chỉ-dành-cho-quản-lý (managed-only lock), nên cài đặt riêng của kỹ sư vẫn có thể thay đổi chúng. Ví dụ: `sandbox.excludedCommands` chạy các lệnh bên ngoài sandbox, và `sandbox.filesystem.allowWrite` cho phép các lệnh trong sandbox ghi vào nhiều đường dẫn hơn.

> **EN:**
> - `credentials` covers credential files the deny rules don't name. By default the sandbox also keeps sandboxed commands away from the paths in `Read` deny rules. But the sample's deny rules name only `.env` files and `./secrets`, and by default a sandboxed command can read most of the machine, `~/.ssh` and `~/.aws/credentials` included. This block denies those reads and strips the listed secrets from the environment of sandboxed commands.

**VI:** - `credentials` bao gồm các file chứa thông tin xác thực mà quy tắc từ chối (`deny`) chưa liệt kê. Theo mặc định, sandbox cũng ngăn các lệnh chạy trong sandbox truy cập những đường dẫn nằm trong quy tắc từ chối `Read`. Tuy nhiên, các quy tắc từ chối trong ví dụ mẫu chỉ nêu file `.env` và `./secrets`, còn theo mặc định, một lệnh trong sandbox vẫn có thể đọc phần lớn dữ liệu trên máy, bao gồm `~/.ssh` và `~/.aws/credentials`. Khối cấu hình này từ chối các thao tác đọc đó và loại bỏ những thông tin bí mật được liệt kê khỏi môi trường của các lệnh trong sandbox.

> **EN:**
> - `allowManagedReadPathsOnly` stops an `allowRead` entry in an engineer's own settings from reopening the denied paths.

**VI:** - `allowManagedReadPathsOnly` ngăn các mục `allowRead` trong phần cài đặt riêng của kỹ sư mở lại quyền đọc những đường dẫn đã bị từ chối.

> **EN:**
> Hooks:

**VI:** Hooks:

> **EN:**
> - `allowManagedHooksOnly` means only hooks defined in managed settings run, along with Agent SDK hooks and hooks from plugins the managed settings force-enable.

**VI:** - `allowManagedHooksOnly` có nghĩa là chỉ các hook được định nghĩa trong cài đặt quản lý (managed settings) mới được chạy, cùng với các hook của Agent SDK và các hook từ những plugin mà cài đặt quản lý bắt buộc bật.

> **EN:**
> - Hooks in user, project, and local settings don't run under `allowManagedHooksOnly`. So the standalone `.claude/settings.json` example above and the team hooks from step 3 don't run. Nor do the `api-policy.sh` hook from Stage 3: Build and the test-file and verification hooks from Stage 4: Test, while they sit in a repo's settings.

**VI:** - Các hook trong cài đặt người dùng (user), dự án (project) và cục bộ (local) sẽ không chạy khi bật `allowManagedHooksOnly`. Do đó, ví dụ `.claude/settings.json` độc lập ở trên và các hook của nhóm từ bước 3 sẽ không chạy. Tương tự, hook `api-policy.sh` từ Giai đoạn 3: Build cùng các hook file test và xác minh từ Giai đoạn 4: Test cũng không chạy chừng nào chúng vẫn nằm trong cài đặt của repository.

> **EN:**
> - The sample's own `hooks` block defines this play's approval gate, so the gate stays enforced. The entry names the script by absolute path, in a folder only an administrator can write to. A path under `${CLAUDE_PROJECT_DIR}` would point at the engineer's own checkout, where they could edit the script to allow every call.

**VI:** - Khối `hooks` riêng trong ví dụ mẫu định nghĩa cổng phê duyệt (approval gate) cho quy trình này, nhờ vậy cổng kiểm soát vẫn được thực thi. Mục cấu hình trỏ tới script bằng đường dẫn tuyệt đối, nằm trong thư mục mà chỉ quản trị viên mới có quyền ghi. Một đường dẫn dưới `${CLAUDE_PROJECT_DIR}` sẽ trỏ đến bản checkout của chính kỹ sư, nơi họ có thể chỉnh sửa script để cho phép mọi lệnh gọi.

> **EN:**
> - Settings delivered from the admin console can carry that `hooks` entry, but not the script file itself, so MDM installs the script on each machine.

**VI:** - Các cài đặt được phân phối từ admin console có thể chứa mục `hooks` đó, nhưng không mang theo bản thân file script, vì vậy MDM sẽ cài đặt script này lên từng máy.

> **EN:**
> - With `onFailure` set to `block`, Claude Code blocks the call when the script can't start, times out, or exits with an unexpected code.

**VI:** - Khi đặt `onFailure` là `block`, Claude Code sẽ chặn lệnh gọi nếu script không thể khởi chạy, hết thời gian chờ (timeout) hoặc thoát với mã lỗi không mong muốn.

> **EN:**
> Plugins:

**VI:** Plugins:

> **EN:**
> - `strictKnownMarketplaces`, `disableSideloadFlags`, `strictPluginOnlyCustomization`, and `syncClaudeAiPlugins` control where skills, agents, and plugins come from.

**VI:** - `strictKnownMarketplaces`, `disableSideloadFlags`, `strictPluginOnlyCustomization` và `syncClaudeAiPlugins` kiểm soát nguồn cung cấp của các skill, agent và plugin.

> **EN:**
> - The marketplace allowlist, `strictKnownMarketplaces`, controls which plugins can be installed. It doesn't register anything. To put a plugin on every machine, and to keep its hooks running under `allowManagedHooksOnly`, the managed file also needs `extraKnownMarketplaces`, which registers the marketplace on each machine, and `enabledPlugins`, which names the plugins to install and enable from it.

**VI:** - Danh sách cho phép marketplace (`strictKnownMarketplaces`) kiểm soát những plugin nào có thể được cài đặt, chứ không tự động đăng ký bất kỳ nguồn nào. Để đưa một plugin lên mọi máy và giữ cho các hook của nó hoạt động dưới `allowManagedHooksOnly`, file cấu hình quản lý cũng cần có `extraKnownMarketplaces` để đăng ký marketplace trên từng máy, và `enabledPlugins` để chỉ định các plugin cần cài đặt và bật từ marketplace đó.

> **EN:**
> - At startup, `disableSideloadFlags` rejects the flags that would sideload a plugin, agent, or MCP config for a single run.

**VI:** - Khi khởi động, `disableSideloadFlags` sẽ từ chối các cờ (flag) dùng để nạp ngoài (sideload) plugin, agent hoặc cấu hình MCP cho một lần chạy đơn lẻ.

> **EN:**
> - `strictPluginOnlyCustomization` blocks the skills and agents kept in a home directory or in a repo's `.claude/` folder, which neither the marketplace allowlist nor the sideload block covers. Claude Code still loads bundled skills, built-in agents, and skills and agents from the managed policy directory or from plugins, except skills-directory plugins. So `strictPluginOnlyCustomization` rules out the skills and subagents checked into a repo in Stage 3: Build, and under this policy teams share them through a plugin in the approved marketplace.

**VI:** - `strictPluginOnlyCustomization` chặn các skill và agent lưu trong thư mục home hoặc thư mục `.claude/` của repository — những nơi mà cả danh sách cho phép marketplace lẫn cơ chế chặn sideload đều không bao phủ. Claude Code vẫn tải các skill đi kèm sẵn, agent tích hợp sẵn, cũng như các skill và agent từ thư mục chính sách quản lý (managed policy directory) hoặc từ plugin, ngoại trừ các plugin dạng thư mục skill (skills-directory plugins). Vì vậy, `strictPluginOnlyCustomization` loại bỏ các skill và subagent được commit vào repository ở Giai đoạn 3: Build; theo chính sách này, các nhóm sẽ chia sẻ chúng thông qua một plugin nằm trong marketplace đã được phê duyệt.

> **EN:**
> - `strictPluginOnlyCustomization` also stops custom slash commands from loading from a repo's or an engineer's `.claude/commands/` or `.claude/skills/` folder. The commands in Stage 2: Design and the PR review play in Stage 5: Deploy are among them, if they're kept there.

**VI:** - `strictPluginOnlyCustomization` cũng ngăn các slash command tùy chỉnh tải từ thư mục `.claude/commands/` hoặc `.claude/skills/` của repository hay của kỹ sư. Các lệnh trong Giai đoạn 2: Design và quy trình review PR ở Giai đoạn 5: Deploy cũng nằm trong số đó nếu chúng được lưu tại đây.

> **EN:**
> - Setting `syncClaudeAiPlugins` to `false` stops Claude Code from downloading and loading the plugins enabled for an engineer's claude.ai account.

**VI:** - Đặt `syncClaudeAiPlugins` thành `false` sẽ ngăn Claude Code tải xuống và nạp các plugin đang bật trên tài khoản claude.ai của kỹ sư.

> **EN:**
> MCP:

**VI:** MCP:

> **EN:**
> - `allowedMcpServers` and `allowManagedMcpServersOnly` together give the platform team an allowlist for the MCP servers that engineers, projects, and plugins add.

**VI:** - `allowedMcpServers` và `allowManagedMcpServersOnly` kết hợp lại cung cấp cho đội ngũ nền tảng (platform team) một danh sách cho phép đối với các MCP server mà kỹ sư, dự án và plugin thêm vào.

> **EN:**
> - The list names the approved servers by URL, here the deployment servers. Because every entry is a URL, local servers that run as a command on the engineer's machine are blocked.

**VI:** - Danh sách này định danh các server được phê duyệt bằng URL — trong ví dụ này là các server triển khai (deployment server). Vì mọi mục đều là URL, các server cục bộ chạy dưới dạng lệnh trực tiếp trên máy của kỹ sư sẽ bị chặn.

> **EN:**
> - `allowManagedMcpServersOnly` makes that managed list the only allowlist that applies. It restricts nothing on its own. If the managed settings don't also set `allowedMcpServers`, every server that passes the denylist loads.

**VI:** - `allowManagedMcpServersOnly` biến danh sách quản lý đó thành danh sách cho phép duy nhất được áp dụng. Bản thân khóa này không tự hạn chế gì cả: nếu cài đặt quản lý không đồng thời thiết lập `allowedMcpServers`, mọi server vượt qua được danh sách chặn (denylist) đều sẽ được tải.

> **EN:**
> - A server listed in a `.mcp.json` file loads only if it matches the list, and `claude mcp add` refuses one that doesn't. Servers built into Claude Code, such as Claude in Chrome, skip the allowlist, and a `deniedMcpServers` entry blocks a built-in server.

**VI:** - Một server được khai báo trong file `.mcp.json` chỉ được tải nếu khớp với danh sách này, và lệnh `claude mcp add` sẽ từ chối các server không khớp. Các server tích hợp sẵn trong Claude Code, chẳng hạn như Claude in Chrome, sẽ bỏ qua danh sách cho phép; để chặn một server tích hợp sẵn, bạn cần khai báo nó trong `deniedMcpServers`.

> **EN:**
> Version:

**VI:** Phiên bản:

> **EN:**
> - With `requiredMinimumVersion` set, Claude Code refuses to start on a version below the floor, which keeps out older builds that lack some of these settings or enforce them less completely. The key itself arrived in a build from early June 2026, and it works only on that build and later ones.

**VI:** - Khi thiết lập `requiredMinimumVersion`, Claude Code sẽ từ chối khởi động trên các phiên bản thấp hơn ngưỡng tối thiểu, giúp loại bỏ những bản build cũ thiếu một số cài đặt này hoặc thực thi chúng chưa đầy đủ. Bản thân khóa cấu hình này được giới thiệu từ một bản build đầu tháng 6/2026 và chỉ hoạt động từ bản build đó trở đi.

> **EN:**
> - Later releases have fixed further gaps in how these settings are enforced, so raise the floor as the organization approves newer builds. Newer versions still start. To keep engineers on versions the organization has assessed, also set `requiredMaximumVersion`.

**VI:** - Các bản phát hành sau đó đã khắc phục thêm nhiều lỗ hổng trong cách thực thi các cài đặt này, vì vậy hãy nâng ngưỡng tối thiểu lên khi tổ chức phê duyệt các bản build mới hơn. Các phiên bản mới hơn vẫn khởi động bình thường; để giữ kỹ sư sử dụng đúng những phiên bản đã được tổ chức thẩm định, hãy thiết lập thêm `requiredMaximumVersion`.

> **EN:**
> Treat the example as a starting point to customize to your own environment. Each deny rule removes some capability, and the right balance depends on the data classification of the repo. The [settings reference](https://code.claude.com/docs/en/settings-reference) documents all keys, including the managed-only ones.

**VI:** Hãy xem ví dụ này như một điểm khởi đầu để tùy chỉnh cho phù hợp với môi trường của riêng bạn. Mỗi quy tắc từ chối sẽ tước bỏ một phần khả năng thao tác, và sự cân bằng hợp lý phụ thuộc vào mức độ phân loại dữ liệu của repository. Tài liệu [tham chiếu cài đặt](https://code.claude.com/docs/en/settings-reference) trình bày đầy đủ tất cả các khóa, bao gồm cả những khóa chỉ dành cho cấu hình quản lý.

> **EN:**
> Settings delivered from the admin console are a client-side control that an engineer can get around on a device the organization doesn't manage. They are also bypassed when Claude Code is set to use a third-party provider such as Amazon Bedrock or Google Cloud's Agent Platform. Claude Code can apply its local cache of console settings at startup, so an engineer's edit to that cache can apply until the next successful fetch. The [security considerations](https://code.claude.com/docs/en/server-managed-settings#security-considerations) for admin console delivery list each case. For stronger enforcement, deliver the file through MDM to enrolled devices.

**VI:** Các cài đặt được phân phối từ admin console là cơ chế kiểm soát phía client mà kỹ sư có thể vượt qua trên thiết bị không do tổ chức quản lý. Chúng cũng bị bỏ qua khi Claude Code được cấu hình dùng nhà cung cấp bên thứ ba như Amazon Bedrock hoặc Agent Platform của Google Cloud. Claude Code có thể áp dụng bản cache cục bộ của cài đặt console khi khởi động, nên mọi chỉnh sửa của kỹ sư đối với bản cache đó có thể có hiệu lực cho tới lần tải lại thành công tiếp theo. Mục [lưu ý bảo mật](https://code.claude.com/docs/en/server-managed-settings#security-considerations) cho việc phân phối qua admin console liệt kê chi tiết từng trường hợp. Để thực thi chặt chẽ hơn, hãy phân phối file này qua MDM tới các thiết bị đã đăng ký.

> **EN:**
> By default Claude Code uses only the first managed source that delivers a policy key, and it checks the admin console first. So if the admin console sets even one policy key, Claude Code ignores the MDM copy without a warning, except for the [keys read from every source](https://code.claude.com/docs/en/managed-settings#keys-read-from-every-admin-source).

**VI:** Theo mặc định, Claude Code chỉ sử dụng nguồn quản lý đầu tiên cung cấp khóa chính sách, và nó kiểm tra admin console trước tiên. Do đó, nếu admin console thiết lập dù chỉ một khóa chính sách, Claude Code sẽ bỏ qua bản sao từ MDM mà không đưa ra cảnh báo nào, ngoại trừ các [khóa được đọc từ mọi nguồn](https://code.claude.com/docs/en/managed-settings#keys-read-from-every-admin-source).

## How to measure it
## Cách đo lường

> **EN:**
> For the hooks themselves:

**VI:** Đối với bản thân các hook:

> **EN:**
> - Leading indicator: Time spent waiting on each approval gate. Once OpenTelemetry events are exported, which takes `CLAUDE_CODE_ENABLE_TELEMETRY` and `OTEL_LOGS_EXPORTER`, a permission decision event records a timestamp, an allow or block verdict, and whether a hook made the decision. Builds released before mid-November 2026, the sample's floor among them, leave no such record when a managed hook refuses a direct tool call.

**VI:** - Chỉ số dẫn dắt (leading indicator): Thời gian chờ ở mỗi cổng phê duyệt. Khi các sự kiện OpenTelemetry được xuất ra — thông qua `CLAUDE_CODE_ENABLE_TELEMETRY` và `OTEL_LOGS_EXPORTER` — mỗi sự kiện quyết định cấp quyền sẽ ghi lại dấu thời gian (timestamp), phán quyết cho phép hay chặn, và việc quyết định đó có phải do hook đưa ra hay không. Các bản build phát hành trước giữa tháng 11/2026, bao gồm cả ngưỡng phiên bản tối thiểu trong ví dụ mẫu, sẽ không ghi lại dữ liệu này khi một hook quản lý từ chối trực tiếp một tool call.

> **EN:**
> - Lagging indicator: Gate violations reaching production before and after hooks, from the incident tracker.

**VI:** - Chỉ số trễ (lagging indicator): Số lỗi vi phạm cổng kiểm soát lọt tới môi trường production trước và sau khi áp dụng hook, lấy từ hệ thống theo dõi sự cố (incident tracker).

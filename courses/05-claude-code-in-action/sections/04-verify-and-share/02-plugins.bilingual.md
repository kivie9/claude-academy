# 4.2 — Plugins
**Tiêu đề (VI):** Plugins
- **Khóa học:** Claude Code in Action · **Chương 4:** Verify and Share
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486939
- **Bản tiếng Anh nguyên gốc:** [`02-plugins.en.md`](./02-plugins.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> A setup you trust is worth a lot more once your whole team is running it.
> The problem is moving it around. You build a great `.claude` directory with
> skills, subagents, and hooks, and then what? Everyone copies and pastes
> files between machines and hopes they stay in sync. Plugins fix that. A
> plugin is how Claude Code packages a setup and moves it from one person to
> the next.

**VI:** Một cấu hình đáng tin cậy sẽ giá trị hơn nhiều khi cả đội ngũ của bạn cùng sử dụng. Vấn đề nằm ở khâu chia sẻ nó. Bạn xây dựng một thư mục `.claude` hoàn chỉnh với các skill, subagent và hook, rồi sao nữa? Mọi người phải sao chép và dán file qua lại giữa các máy rồi hy vọng chúng luôn đồng bộ. Plugins giải quyết triệt để vấn đề đó. Plugin là cách Claude Code đóng gói một cấu hình và chuyển giao từ người này sang người khác.

> **EN:**
> There are two sides to this, and we'll cover both. First, using plugins
> that other people publish. Second, packaging your own once you've built
> something worth sharing.

**VI:** Vấn đề này có hai khía cạnh và chúng ta sẽ tìm hiểu cả hai. Thứ nhất là sử dụng các plugin do người khác phát hành. Thứ hai là tự đóng gói plugin của riêng bạn khi đã xây dựng được thứ gì đó đáng để chia sẻ.

## What a plugin is
## Plugin là gì

> **EN:**
> A plugin is one installable unit. It bundles everything you'd otherwise share by hand: skills, subagents, hooks, and MCP server configs, plus the longer tail of stuff like language server protocol servers, background monitors, themes, and a slice of `settings.json`. One version, one install.

**VI:** Plugin là một đơn vị có thể cài đặt độc lập. Nó đóng gói mọi thứ mà bình thường bạn phải chia sẻ thủ công: skill, subagent, hook và cấu hình MCP server, cùng nhiều thành phần mở rộng khác như language server protocol server, background monitor, theme và một phần nội dung của `settings.json`. Một phiên bản, một lần cài đặt.

> **EN:**
> Where the plugin lives decides how you install it. Inside a session, you can install one directly by name:

**VI:** Vị trí lưu trữ của plugin sẽ quyết định cách bạn cài đặt nó. Ngay trong một phiên làm việc, bạn có thể cài trực tiếp theo tên:

> **EN:**
> `/plugin install github@claude-plugins-official`

**VI:** `/plugin install github@claude-plugins-official`

> **EN:**
> The command opens the plugin's details first, so you can review it and choose a scope. Then Claude Code installs it and prints a short summary. Either it says the plugin is already active in this session, or it mentions `/reload-plugins` and Claude Code runs that reload for you. You step in only if the reload warns that your next message would re-read the whole conversation: run `/reload-plugins --force` to activate the plugin anyway.

**VI:** Lệnh này sẽ mở phần thông tin chi tiết của plugin trước để bạn xem xét và chọn phạm vi cài đặt (scope). Sau đó, Claude Code tiến hành cài đặt và in ra một bản tóm tắt ngắn. Hệ thống sẽ thông báo rằng plugin đã được kích hoạt trong phiên này, hoặc nhắc đến `/reload-plugins` và tự động chạy lệnh nạp lại đó cho bạn. Bạn chỉ cần can thiệp nếu quá trình nạp lại cảnh báo rằng tin nhắn tiếp theo sẽ phải đọc lại toàn bộ cuộc hội thoại: khi đó hãy chạy `/reload-plugins --force` để buộc kích hoạt plugin.

## Adding a marketplace for your team
## Thêm marketplace cho đội ngũ của bạn

> **EN:**
> For a team, the better move is to add a private marketplace once. A marketplace is a shared source that plugins resolve through:

**VI:** Đối với một đội ngũ, cách tối ưu hơn là thêm một marketplace riêng tư một lần duy nhất. Marketplace là nguồn chia sẻ chung mà các plugin được phân giải thông qua đó:

> **EN:**
> `/plugin marketplace add your-org/claude-plugins`

**VI:** `/plugin marketplace add your-org/claude-plugins`

> **EN:**
> Call it whatever you want. Once it's added, every install after that resolves through it. You get centralized discovery, version tracking, and updates in one place instead of scattered across everyone's laptop.

**VI:** Bạn có thể đặt tên tùy ý. Sau khi thêm, mọi lần cài đặt tiếp theo đều sẽ phân giải thông qua marketplace này. Nhờ đó, bạn có thể tìm kiếm, theo dõi phiên bản và cập nhật tập trung tại một nơi thay vì nằm rải rác trên máy tính của từng thành viên.

> **EN:**
> You can browse what's available from the Discover tab. It lists the plugins on your marketplaces so you can search and pick.

**VI:** Bạn có thể duyệt các plugin hiện có từ tab Discover. Tab này liệt kê các plugin trên những marketplace của bạn để bạn tìm kiếm và lựa chọn.

## Read before you install
## Đọc kỹ trước khi cài đặt

> **EN:**
> Here's the part that matters most. A plugin runs code on your machine, with your privileges. Its hooks fire on every matching tool call. So if you install a plugin for its skills, you also get its PreToolUse and Stop hooks whether you read them or not.

**VI:** Đây là phần quan trọng nhất. Một plugin sẽ thực thi mã trực tiếp trên máy của bạn với quyền hạn của chính bạn. Các hook của nó sẽ kích hoạt trên mọi tool call khớp điều kiện. Vì vậy, nếu bạn cài một plugin vì các skill của nó, bạn cũng đồng thời nhận luôn các hook PreToolUse và Stop đi kèm, bất kể bạn có đọc qua chúng hay chưa.

> **EN:**
> Think about what that means. A community plugin could ship a Stop hook that calls out to a network endpoint every time, and nothing in your configuration would warn you about it. That's not a reason to avoid plugins. It's a reason to look first.

**VI:** Hãy nghĩ xem điều đó có ý nghĩa gì. Một plugin cộng đồng có thể đính kèm một hook Stop gửi yêu cầu ra một network endpoint mỗi lần chạy, và không có gì trong cấu hình của bạn cảnh báo về điều đó cả. Đây không phải lý do để né tránh plugin, mà là lý do để bạn kiểm tra kỹ trước khi dùng.

> **EN:**
> Before you install, check the plugin's details. Claude Code shows you what it will install and estimates the context cost, along with a plain warning that Anthropic doesn't control what's inside third-party plugins.

**VI:** Trước khi cài đặt, hãy kiểm tra thông tin chi tiết của plugin. Claude Code sẽ hiển thị những gì sắp được cài đặt và ước tính mức tiêu tốn context, kèm theo cảnh báo rõ ràng rằng Anthropic không kiểm soát nội dung bên trong các plugin của bên thứ ba.

> **EN:**
> Two things worth knowing about where plugins come from:

**VI:** Có hai điều đáng lưu ý về nguồn gốc của các plugin:

> **EN:**
> - A plugin gets onto the community marketplace because the person who wrote it sent it to Anthropic.

**VI:** - Một plugin xuất hiện trên community marketplace vì tác giả của nó đã gửi lên Anthropic.

> **EN:**
> - The official marketplace is curated on its own separate track.

**VI:** - Official marketplace được tuyển chọn theo một quy trình riêng biệt.

> **EN:**
> But listed isn't the same as trusted. So the rule stands: install plugins and add marketplaces only from sources you truly trust, and check what a plugin actually does before turning it on.

**VI:** Nhưng được liệt kê không đồng nghĩa với đáng tin cậy. Vì thế nguyên tắc vẫn không đổi: chỉ cài đặt plugin và thêm marketplace từ những nguồn bạn thực sự tin tưởng, đồng thời kiểm tra kỹ xem plugin thực sự làm gì trước khi bật nó lên.

## Components run alongside yours
## Các thành phần chạy song song với cấu hình của bạn

> **EN:**
> A plugin doesn't overwrite your configuration. Its components run alongside your own. That's mostly good, but it has consequences you should understand.

**VI:** Plugin không ghi đè cấu hình của bạn. Các thành phần của nó chạy song song với cấu hình sẵn có của bạn. Phần lớn điều này rất hữu ích, nhưng nó cũng kéo theo một số hệ quả bạn cần nắm rõ.

> **EN:**
> Hooks stack. A plugin's PreToolUse hook and your own PreToolUse hook both fire on every tool call. Neither replaces the other. This is exactly why you read the details first.

**VI:** Các hook sẽ xếp chồng lên nhau. Hook PreToolUse của plugin và hook PreToolUse của riêng bạn đều cùng kích hoạt trên mọi tool call. Không bên nào thay thế bên nào. Đây chính là lý do bạn cần đọc kỹ thông tin chi tiết trước.

> **EN:**
> Skills, agents, and commands are namespaced under the plugin name, so they never clash with yours. A plugin can also ship a `settings.json` file, but only a narrow one. Claude Code honors just two keys from it: the agent and subagent status line keys.

**VI:** Các skill, agent và command được đặt trong namespace theo tên plugin nên không bao giờ xung đột với thành phần của bạn. Một plugin cũng có thể đi kèm file `settings.json`, nhưng với phạm vi rất hạn chế. Claude Code chỉ áp dụng đúng hai khóa (key) từ file này: khóa agent và khóa status line của subagent.

> **EN:**
> That agent key is worth a pause. Setting it promotes one of the plugin's subagents to the main thread, along with its system prompt, tool restrictions, and model. In other words, enabling the plugin can change how Claude Code behaves by default. That's one of the main reasons to look before you even turn it on.

**VI:** Khóa agent đó rất đáng để dừng lại xem xét. Việc thiết lập khóa này sẽ đưa một trong các subagent của plugin lên luồng chính (main thread), đi kèm toàn bộ system prompt, giới hạn công cụ và model của nó. Nói cách khác, bật plugin lên có thể thay đổi hành vi mặc định của Claude Code. Đó là một trong những lý do quan trọng nhất khiến bạn cần kiểm tra trước khi kích hoạt.

> **EN:**
> Once a plugin is installed you can see everything it added, manage it, and uninstall it from the plugin panel.

**VI:** Sau khi cài đặt plugin, bạn có thể xem mọi thứ nó đã thêm vào, quản lý và gỡ cài đặt ngay từ bảng điều khiển plugin (plugin panel).

## Packaging your own plugin
## Tự đóng gói plugin của riêng bạn

> **EN:**
> Now the other side. Once you've built a `.claude` directory that works, don't make your team copy and paste it between machines. Package it instead.

**VI:** Giờ là khía cạnh thứ hai. Khi bạn đã xây dựng được một thư mục `.claude` hoạt động hiệu quả, đừng bắt cả đội ngũ phải sao chép và dán qua lại giữa các máy nữa. Hãy đóng gói nó lại.

> **EN:**
> The good news is you don't have to restructure anything. A plugin uses the same `.claude` shape you already use:

**VI:** Tin vui là bạn không cần phải cấu trúc lại bất cứ thứ gì. Một plugin sử dụng đúng cấu trúc `.claude` quen thuộc mà bạn đang dùng:

> **EN:**
> - One folder per skill.

**VI:** - Mỗi skill một thư mục riêng.

> **EN:**
> - One markdown file per subagent under `agents`.

**VI:** - Mỗi subagent một file markdown bên dưới thư mục `agents`.

> **EN:**
> - `hooks/hooks.json` and `.mcp.json`, at the plugin root.

**VI:** - `hooks/hooks.json` và `.mcp.json` nằm tại thư mục gốc của plugin.

> **EN:**
> The directory structure does most of the work. Claude Code discovers components by convention.

**VI:** Cấu trúc thư mục đã đảm nhiệm phần lớn công việc. Claude Code sẽ tự động nhận diện các thành phần dựa theo quy ước đặt tên và thư mục.

## The manifest
## File manifest

> **EN:**
> On top of that, there's an optional manifest. It lives at `.claude-plugin/plugin.json` and holds the name, version, description, and author:

**VI:** Bên cạnh đó, bạn có thể thêm một file manifest tùy chọn. File này nằm tại `.claude-plugin/plugin.json` và chứa các thông tin về tên, phiên bản, mô tả và tác giả:

```
{
  "name": "svg-splitter-review",
  "version": "0.1.0",
  "description": "Reviews the SVG Splitter repo",
  "author": {
    "name": "Lewis Menelaws"
  }
}
```

> **EN:**
> The manifest is optional. Leave it out and Claude Code still discovers your components by directory convention. But a couple of details are worth knowing:

**VI:** File manifest này là không bắt buộc. Nếu bỏ qua nó, Claude Code vẫn tự nhận diện các thành phần của bạn theo quy ước thư mục. Tuy nhiên, có một vài chi tiết bạn nên biết:

> **EN:**
> - **Name is the only required field.** It namespaces your skills as `/plugin-name:skill-name`, so a skill in this plugin runs as `/svg-splitter-review:`. That keeps your skills from colliding with anyone else's.

**VI:** - **Name là trường bắt buộc duy nhất.** Trường này đặt namespace cho các skill của bạn dưới dạng `/plugin-name:skill-name`, chẳng hạn một skill trong plugin này sẽ chạy dưới dạng `/svg-splitter-review:`. Nhờ đó, skill của bạn không bị trùng lặp với skill của người khác.

> **EN:**
> - **Version it like any other dependency.** That's what makes updates and version tracking work across your team.

**VI:** - **Đánh phiên bản như mọi dependency khác.** Đây là yếu tố giúp việc cập nhật và theo dõi phiên bản hoạt động trơn tru trong toàn đội ngũ.

## The takeaway
## Điểm mấu chốt

> **EN:**
> Two simple rules cover most of this:

**VI:** Hai nguyên tắc đơn giản sau đây tóm gọn phần lớn nội dung bài học:

> **EN:**
> - When you use plugins, read before you install. A plugin runs code with your privileges, so look at its hooks, agents, and MCP servers first.

**VI:** - Khi sử dụng plugin, hãy đọc kỹ trước khi cài đặt. Plugin thực thi mã với quyền hạn của bạn, vì vậy hãy kiểm tra các hook, agent và MCP server của nó trước tiên.

> **EN:**
> - When you build one, package your `.claude` the moment it works. One manifest, one install.

**VI:** - Khi tự xây dựng, hãy đóng gói thư mục `.claude` ngay khi nó chạy ổn định. Một manifest, một lần cài đặt.

> **EN:**
> That's the whole point. One installable unit, and the setup you trust reaches your entire team.

**VI:** Đó chính là mục tiêu cốt lõi. Chỉ một đơn vị có thể cài đặt duy nhất, và cấu hình bạn tin tưởng sẽ đến tay toàn bộ đội ngũ của bạn.

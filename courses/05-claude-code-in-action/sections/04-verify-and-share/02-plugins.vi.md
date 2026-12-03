# 4.2 — Plugins

- **Khóa học:** Claude Code thực chiến · **Chương 4:** Kiểm chứng và chia sẻ
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486939
- **Bản tiếng Anh gốc:** [`02-plugins.en.md`](./02-plugins.en.md)

---

Một cấu hình đáng tin cậy sẽ giá trị hơn nhiều khi cả đội ngũ của bạn cùng sử dụng. Vấn đề nằm ở khâu chia sẻ nó. Bạn xây dựng một thư mục `.claude` hoàn chỉnh với các skill, subagent và hook, rồi sao nữa? Mọi người phải sao chép và dán file qua lại giữa các máy rồi hy vọng chúng luôn đồng bộ. Plugins giải quyết triệt để vấn đề đó. Plugin là cách Claude Code đóng gói một cấu hình và chuyển giao từ người này sang người khác.

Vấn đề này có hai khía cạnh và chúng ta sẽ tìm hiểu cả hai. Thứ nhất là sử dụng các plugin do người khác phát hành. Thứ hai là tự đóng gói plugin của riêng bạn khi đã xây dựng được thứ gì đó đáng để chia sẻ.

## Plugin là gì

Plugin là một đơn vị có thể cài đặt độc lập. Nó đóng gói mọi thứ mà bình thường bạn phải chia sẻ thủ công: skill, subagent, hook và cấu hình MCP server, cùng nhiều thành phần mở rộng khác như language server protocol server, background monitor, theme và một phần nội dung của `settings.json`. Một phiên bản, một lần cài đặt.

Vị trí lưu trữ của plugin sẽ quyết định cách bạn cài đặt nó. Ngay trong một phiên làm việc, bạn có thể cài trực tiếp theo tên:

`/plugin install github@claude-plugins-official`

Lệnh này sẽ mở phần thông tin chi tiết của plugin trước để bạn xem xét và chọn phạm vi cài đặt (scope). Sau đó, Claude Code tiến hành cài đặt và in ra một bản tóm tắt ngắn. Hệ thống sẽ thông báo rằng plugin đã được kích hoạt trong phiên này, hoặc nhắc đến `/reload-plugins` và tự động chạy lệnh nạp lại đó cho bạn. Bạn chỉ cần can thiệp nếu quá trình nạp lại cảnh báo rằng tin nhắn tiếp theo sẽ phải đọc lại toàn bộ cuộc hội thoại: khi đó hãy chạy `/reload-plugins --force` để buộc kích hoạt plugin.

## Thêm marketplace cho đội ngũ của bạn

Đối với một đội ngũ, cách tối ưu hơn là thêm một marketplace riêng tư một lần duy nhất. Marketplace là nguồn chia sẻ chung mà các plugin được phân giải thông qua đó:

`/plugin marketplace add your-org/claude-plugins`

Bạn có thể đặt tên tùy ý. Sau khi thêm, mọi lần cài đặt tiếp theo đều sẽ phân giải thông qua marketplace này. Nhờ đó, bạn có thể tìm kiếm, theo dõi phiên bản và cập nhật tập trung tại một nơi thay vì nằm rải rác trên máy tính của từng thành viên.

Bạn có thể duyệt các plugin hiện có từ tab Discover. Tab này liệt kê các plugin trên những marketplace của bạn để bạn tìm kiếm và lựa chọn.

## Đọc kỹ trước khi cài đặt

Đây là phần quan trọng nhất. Một plugin sẽ thực thi mã trực tiếp trên máy của bạn với quyền hạn của chính bạn. Các hook của nó sẽ kích hoạt trên mọi tool call khớp điều kiện. Vì vậy, nếu bạn cài một plugin vì các skill của nó, bạn cũng đồng thời nhận luôn các hook PreToolUse và Stop đi kèm, bất kể bạn có đọc qua chúng hay chưa.

Hãy nghĩ xem điều đó có ý nghĩa gì. Một plugin cộng đồng có thể đính kèm một hook Stop gửi yêu cầu ra một network endpoint mỗi lần chạy, và không có gì trong cấu hình của bạn cảnh báo về điều đó cả. Đây không phải lý do để né tránh plugin, mà là lý do để bạn kiểm tra kỹ trước khi dùng.

Trước khi cài đặt, hãy kiểm tra thông tin chi tiết của plugin. Claude Code sẽ hiển thị những gì sắp được cài đặt và ước tính mức tiêu tốn context, kèm theo cảnh báo rõ ràng rằng Anthropic không kiểm soát nội dung bên trong các plugin của bên thứ ba.

Có hai điều đáng lưu ý về nguồn gốc của các plugin:

- Một plugin xuất hiện trên community marketplace vì tác giả của nó đã gửi lên Anthropic.

- Official marketplace được tuyển chọn theo một quy trình riêng biệt.

Nhưng được liệt kê không đồng nghĩa với đáng tin cậy. Vì thế nguyên tắc vẫn không đổi: chỉ cài đặt plugin và thêm marketplace từ những nguồn bạn thực sự tin tưởng, đồng thời kiểm tra kỹ xem plugin thực sự làm gì trước khi bật nó lên.

## Các thành phần chạy song song với cấu hình của bạn

Plugin không ghi đè cấu hình của bạn. Các thành phần của nó chạy song song với cấu hình sẵn có của bạn. Phần lớn điều này rất hữu ích, nhưng nó cũng kéo theo một số hệ quả bạn cần nắm rõ.

Các hook sẽ xếp chồng lên nhau. Hook PreToolUse của plugin và hook PreToolUse của riêng bạn đều cùng kích hoạt trên mọi tool call. Không bên nào thay thế bên nào. Đây chính là lý do bạn cần đọc kỹ thông tin chi tiết trước.

Các skill, agent và command được đặt trong namespace theo tên plugin nên không bao giờ xung đột với thành phần của bạn. Một plugin cũng có thể đi kèm file `settings.json`, nhưng với phạm vi rất hạn chế. Claude Code chỉ áp dụng đúng hai khóa (key) từ file này: khóa agent và khóa status line của subagent.

Khóa agent đó rất đáng để dừng lại xem xét. Việc thiết lập khóa này sẽ đưa một trong các subagent của plugin lên luồng chính (main thread), đi kèm toàn bộ system prompt, giới hạn công cụ và model của nó. Nói cách khác, bật plugin lên có thể thay đổi hành vi mặc định của Claude Code. Đó là một trong những lý do quan trọng nhất khiến bạn cần kiểm tra trước khi kích hoạt.

Sau khi cài đặt plugin, bạn có thể xem mọi thứ nó đã thêm vào, quản lý và gỡ cài đặt ngay từ bảng điều khiển plugin (plugin panel).

## Tự đóng gói plugin của riêng bạn

Giờ là khía cạnh thứ hai. Khi bạn đã xây dựng được một thư mục `.claude` hoạt động hiệu quả, đừng bắt cả đội ngũ phải sao chép và dán qua lại giữa các máy nữa. Hãy đóng gói nó lại.

Tin vui là bạn không cần phải cấu trúc lại bất cứ thứ gì. Một plugin sử dụng đúng cấu trúc `.claude` quen thuộc mà bạn đang dùng:

- Mỗi skill một thư mục riêng.

- Mỗi subagent một file markdown bên dưới thư mục `agents`.

- `hooks/hooks.json` và `.mcp.json` nằm tại thư mục gốc của plugin.

Cấu trúc thư mục đã đảm nhiệm phần lớn công việc. Claude Code sẽ tự động nhận diện các thành phần dựa theo quy ước đặt tên và thư mục.

## File manifest

Bên cạnh đó, bạn có thể thêm một file manifest tùy chọn. File này nằm tại `.claude-plugin/plugin.json` và chứa các thông tin về tên, phiên bản, mô tả và tác giả:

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

File manifest này là không bắt buộc. Nếu bỏ qua nó, Claude Code vẫn tự nhận diện các thành phần của bạn theo quy ước thư mục. Tuy nhiên, có một vài chi tiết bạn nên biết:

- **Name là trường bắt buộc duy nhất.** Trường này đặt namespace cho các skill của bạn dưới dạng `/plugin-name:skill-name`, chẳng hạn một skill trong plugin này sẽ chạy dưới dạng `/svg-splitter-review:`. Nhờ đó, skill của bạn không bị trùng lặp với skill của người khác.

- **Đánh phiên bản như mọi dependency khác.** Đây là yếu tố giúp việc cập nhật và theo dõi phiên bản hoạt động trơn tru trong toàn đội ngũ.

## Điểm mấu chốt

Hai nguyên tắc đơn giản sau đây tóm gọn phần lớn nội dung bài học:

- Khi sử dụng plugin, hãy đọc kỹ trước khi cài đặt. Plugin thực thi mã với quyền hạn của bạn, vì vậy hãy kiểm tra các hook, agent và MCP server của nó trước tiên.

- Khi tự xây dựng, hãy đóng gói thư mục `.claude` ngay khi nó chạy ổn định. Một manifest, một lần cài đặt.

Đó chính là mục tiêu cốt lõi. Chỉ một đơn vị có thể cài đặt duy nhất, và cấu hình bạn tin tưởng sẽ đến tay toàn bộ đội ngũ của bạn.

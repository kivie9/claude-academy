# 1.1 — Subagent là gì?

- **Khóa học:** Giới thiệu về subagent · **Chương 1:** Giới thiệu về subagent
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-subagents/what-are-subagents
- **Bản tiếng Anh gốc:** [`01-what-are-subagents.en.md`](./01-what-are-subagents.en.md)

---

Subagent là các trợ lý chuyên biệt mà Claude Code có thể giao việc.
Hãy hình dung chúng như những trợ thủ tập trung vào một nhiệm vụ riêng: mỗi subagent chạy trong một context window (cửa sổ ngữ cảnh) hội thoại độc lập, tự hoàn thành công việc rồi trả về bản tóm tắt cho luồng chính.
Các bước trung gian — toàn bộ thao tác đọc file, tìm kiếm và tool call — đều được tách biệt hoàn toàn và không làm rối cuộc trò chuyện chính của bạn.

## Tại sao Subagent lại quan trọng

Mỗi lần trò chuyện với Claude Code, bạn đều đang nạp thêm dữ liệu vào context window chính. Mọi tool call, mọi lần đọc file và mọi kết quả tìm kiếm đều được lưu ở đó. Không gian này có giới hạn, và một khi đầy, Claude sẽ bắt đầu quên mất các phần trước đó của cuộc hội thoại.

Subagent giải quyết vấn đề này bằng cách khởi tạo một context window riêng biệt. Ngữ cảnh ban đầu của subagent bao gồm:

- **Một system prompt tùy chỉnh** từ file cấu hình của bạn để định nghĩa vai trò và hành vi cho subagent

- **Một mô tả tác vụ** do agent cha viết dựa trên yêu cầu của bạn

Sau đó, subagent sẽ tự thực hiện công việc: đọc file, tìm kiếm, chỉnh sửa code — bất cứ thao tác nào cần thiết. Khi hoàn tất, chỉ có bản tóm tắt được gửi về cuộc trò chuyện chính của bạn. Claude Code sẽ lưu phần còn lại của hội thoại subagent trong một file bản ghi (transcript) riêng.

Nhờ vậy, ngữ cảnh chính của bạn luôn gọn gàng. Bạn nhận được câu trả lời mà không bị nhiễu bởi toàn bộ quá trình tìm kiếm. Đánh đổi lại là cuộc trò chuyện chính sẽ không thấy được cách subagent đi đến kết luận đó.

## Một ví dụ thực tế

Giả sử bạn đang tìm hiểu một codebase mới và muốn biết service nào xử lý việc hoàn tiền. Nếu không có subagent, Claude có thể phải đọc 15 file, chạy nhiều lượt tìm kiếm và lần theo hàng loạt lời gọi hàm. Tất cả những dữ liệu đó sẽ lấp đầy context window của bạn, dù thứ bạn cần chỉ là một thông tin duy nhất.

Với subagent, trải nghiệm sẽ gọn gàng hơn nhiều. Bạn đặt câu hỏi, subagent Explore sẽ khởi chạy, thực hiện toàn bộ việc tra cứu trong ngữ cảnh riêng và trả về một câu trả lời đúng trọng tâm.

Context window chính của bạn chỉ lưu lại câu hỏi và bản tóm tắt — chứ không phải 15 file đã được đọc trong quá trình đó.

## Các Subagent tích hợp sẵn

Claude Code đi kèm một số subagent tích hợp sẵn để bạn sử dụng ngay:

- **General purpose subagent** — dành cho các tác vụ nhiều bước đòi hỏi cả khám phá thông tin lẫn thực thi hành động

- **Explore** — dành cho việc tìm kiếm và điều hướng nhanh trong codebase

- **Plan** — được sử dụng trong Plan mode để nghiên cứu và phân tích codebase trước khi trình bày kế hoạch

## Subagent tùy chỉnh

Ngoài các tùy chọn tích hợp sẵn, bạn có thể tự tạo subagent với system prompt và quyền truy cập công cụ tùy chỉnh. Điều này giúp bạn định nghĩa các agent chuyên biệt phù hợp với quy trình làm việc của mình — như chuyên gia review code, viết test, tạo tài liệu, hay bất kỳ vai trò nào bạn cần.

## Điểm chính cần nhớ

Subagent mang lại cho bạn ba lợi ích chính:

- Chia nhỏ công việc thành các phần tập trung, giúp từng subagent chuyên tâm vào một nhiệm vụ cụ thể

- Giữ cho context window chính luôn gọn gàng bằng cách cô lập toàn bộ quá trình xử lý trung gian

- Chỉ trả về đúng thông tin bạn cần dưới dạng bản tóm tắt súc tích

Dù sử dụng các subagent tích hợp sẵn hay tự tạo mới, chúng đều là giải pháp thiết thực giúp bạn khai thác tối đa các phiên làm việc dài với Claude Code. Ngữ cảnh chính càng ít nhiễu, bạn càng làm việc được lâu và hiệu quả hơn.

---

## Phụ đề / Lời giảng Video

Subagent là những trợ lý chuyên biệt mà Claude Code có thể giao việc. Mỗi subagent chạy trong một context window hội thoại riêng với system prompt tùy chỉnh do bạn định nghĩa. Khi hoàn thành, nó trả về một bản tóm tắt cho luồng chính, còn toàn bộ quá trình xử lý trung gian đều được tách biệt hoàn toàn.

Một trong những lợi ích lớn nhất của subagent là giúp kiểm soát mức sử dụng context window. Khi bạn trò chuyện với Claude Code, bạn đang nạp thêm ngữ cảnh vào context window chính. Mọi tool call cùng kết quả của nó đều được lưu trong context window chính này. Vì vậy, khi Claude dùng subagent, một cửa sổ tách biệt sẽ được mở ra. Subagent nhận hai đầu vào: một system prompt tùy chỉnh từ file cấu hình của bạn, và một mô tả tác vụ do agent cha viết dựa trên yêu cầu của bạn.

Sau đó, subagent sẽ tự động làm việc. Khi nó đọc file, chỉnh sửa file hay dùng các tool, không có thao tác nào trong số đó xuất hiện ở cuộc hội thoại chính. Chỉ duy nhất bản tóm tắt được trả về, rồi toàn bộ cuộc hội thoại của subagent sẽ bị loại bỏ hoàn toàn.

Hãy thử hình dung một tác vụ như tìm hiểu cách hệ thống thanh toán hoạt động trong một codebase lạ. Có thể bạn đang dùng Claude Code để xác định xem service nào xử lý hoàn tiền. Nếu không có subagent, Claude có thể phải đọc 15 file, chạy nhiều lượt tìm kiếm và lần theo hàng loạt lời gọi hàm. Tất cả lượng ngữ cảnh đó sẽ lấp đầy context window của bạn dù bạn chỉ cần một thông tin duy nhất: service nào xử lý hoàn tiền. Với subagent, bạn nhận được câu trả lời mà không phải gánh toàn bộ quá trình dò tìm. Subagent tự khám phá, tìm ra đáp án và trả về bản tóm tắt cô đọng, giúp ngữ cảnh chính luôn gọn gàng. Tuy nhiên, cửa sổ chính sẽ không nhìn thấy quá trình subagent đi đến kết luận cũng như những gì nó đã phát hiện dọc đường.

Claude Code tích hợp sẵn một số subagent để bạn dùng ngay, chẳng hạn như general purpose subagent — dùng cho các tác vụ nhiều bước đòi hỏi cả khám phá lẫn hành động; explore subagent — dùng để tìm kiếm nhanh trong codebase; plan subagent — dùng trong Plan mode để nghiên cứu và phân tích codebase trước khi đưa ra kế hoạch. Ngoài ra, bạn cũng có thể tự tạo các subagent riêng với system prompt và quyền truy cập tool tùy chỉnh.

Subagent cho phép Claude Code chia công việc thành các phần trọng tâm, giữ cho context window chính gọn sạch và chỉ mang về đúng những gì bạn cần. Dù sử dụng các subagent dựng sẵn hay tự tạo, đây đều là cách thực tế giúp bạn khai thác hiệu quả hơn các phiên làm việc dài với Claude Code.

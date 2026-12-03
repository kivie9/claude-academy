# 11.6 — Environment inspection
**Tiêu đề (VI):** Kiểm tra môi trường
- **Khóa học:** Claude on Google Cloud · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289237
- **Bản tiếng Anh nguyên gốc:** [`06-environment-inspection.en.md`](./06-environment-inspection.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude operates blindly - it needs to be able to observe the environment around it to understand the results of its actions. This concept, called environment inspection, is crucial for building effective AI agents.

**VI:** Claude hoạt động một cách mù mờ — nó cần khả năng quan sát môi trường xung quanh để hiểu kết quả từ các hành động của mình. Khái niệm này, được gọi là environment inspection (kiểm tra môi trường), đóng vai trò then chốt để xây dựng các AI agent hiệu quả.

## Why Environment Inspection Matters
## Tại sao kiểm tra môi trường lại quan trọng

> **EN:**
> Think about Claude's perspective when using computer tools. When it clicks a button or types text, the interface changes, but Claude doesn't inherently know how. A button click might navigate to a new page or open a menu. Without being able to "see" what happened, Claude can't determine if its action was successful or plan its next move effectively.

**VI:** Hãy nghĩ từ góc nhìn của Claude khi sử dụng các công cụ điều khiển máy tính (computer tools). Khi Claude nhấp vào một nút hoặc nhập văn bản, giao diện sẽ thay đổi, nhưng bản thân Claude không tự nhiên biết giao diện đã thay đổi ra sao. Một cú nhấp nút có thể điều hướng sang trang mới hoặc mở ra một menu. Nếu không thể "nhìn thấy" điều gì đã xảy ra, Claude không thể xác định hành động vừa rồi có thành công hay không, cũng như không thể lên kế hoạch hiệu quả cho bước tiếp theo.

> **EN:**
> This is why computer use tools automatically return screenshots after each action. Claude uses these visual snapshots to understand the new state of the environment and gauge its progress toward completing tasks.

**VI:** Đây là lý do các công cụ computer use tự động trả về ảnh chụp màn hình sau mỗi hành động. Claude sử dụng những ảnh chụp trực quan này để nắm bắt trạng thái mới của môi trường và đánh giá tiến độ hoàn thành tác vụ.

## Reading Before Writing
## Đọc trước khi ghi

> **EN:**
> The same principle applies to file operations. Before Claude can modify code, it needs to understand what currently exists in the file. This might seem obvious, but it's a critical step that many developers overlook when building agents.

**VI:** Nguyên tắc tương tự cũng áp dụng cho các thao tác với tệp. Trước khi sửa đổi mã nguồn, Claude cần hiểu những gì đang tồn tại trong tệp. Điều này nghe có vẻ hiển nhiên, nhưng lại là bước quan trọng mà nhiều lập trình viên thường bỏ qua khi xây dựng agent.

> **EN:**
> In this example, Claude first reads the contents of `main.py` to understand the current structure before safely adding new routes. This inspection step prevents errors and ensures the modifications fit properly with existing code.

**VI:** Trong ví dụ này, trước tiên Claude đọc nội dung của `main.py` để hiểu cấu trúc hiện tại trước khi thêm các route mới một cách an toàn. Bước kiểm tra này giúp ngăn ngừa lỗi và đảm bảo các chỉnh sửa khớp hợp lý với mã nguồn hiện có.

## Practical Applications
## Ứng dụng thực tế

> **EN:**
> Environment inspection becomes especially valuable in complex workflows. Consider an agent that creates videos and posts them to social media. The agent might need to:

**VI:** Việc kiểm tra môi trường đặc biệt phát huy giá trị trong các quy trình phức tạp. Hãy xem xét một agent tạo video và đăng lên mạng xã hội. Agent đó có thể cần:

> **EN:**
> - Generate video content using various tools

**VI:** - Tạo nội dung video bằng nhiều công cụ khác nhau

> **EN:**
> - Verify the output quality and timing

**VI:** - Kiểm tra chất lượng đầu ra và độ khớp thời gian

> **EN:**
> - Check that audio and visual elements align correctly

**VI:** - Kiểm tra xem các yếu tố âm thanh và hình ảnh có khớp với nhau chính xác không

> **EN:**
> - Confirm successful posting to social platforms

**VI:** - Xác nhận đã đăng thành công lên các nền tảng mạng xã hội

## System Prompts for Inspection
## System prompt cho việc kiểm tra

> **EN:**
> You can guide Claude to inspect its environment through system prompts. For a video creation agent, you might include instructions like:

**VI:** Bạn có thể hướng dẫn Claude kiểm tra môi trường thông qua system prompt. Với một agent tạo video, bạn có thể đưa vào các chỉ dẫn như:

> **EN:**
> - Use the bash tool to run whisper.cpp and generate caption files with timestamps to verify dialog placement

**VI:** - Dùng công cụ bash để chạy whisper.cpp và tạo tệp phụ đề kèm mốc thời gian nhằm kiểm tra vị trí lời thoại

> **EN:**
> - Use FFmpeg to extract screenshots from the video at regular intervals to confirm visual quality

**VI:** - Dùng FFmpeg để trích xuất ảnh chụp màn hình từ video theo các khoảng thời gian đều đặn nhằm xác nhận chất lượng hình ảnh

> **EN:**
> - Check file sizes and formats before attempting uploads

**VI:** - Kiểm tra kích thước và định dạng tệp trước khi thử tải lên

> **EN:**
> These inspection steps help Claude catch errors early and ensure the final output meets expectations. By building environment inspection into your agents, you create more reliable and self-correcting systems that can handle unexpected results gracefully.

**VI:** Những bước kiểm tra này giúp Claude phát hiện lỗi sớm và đảm bảo kết quả cuối cùng đáp ứng đúng kỳ vọng. Bằng cách tích hợp cơ chế kiểm tra môi trường vào agent của bạn, bạn sẽ tạo ra những hệ thống đáng tin cậy hơn, có khả năng tự sửa lỗi và xử lý ổn thỏa các kết quả ngoài dự kiến.

> **EN:**
> Remember: every action an agent takes should be followed by some form of verification or inspection to confirm the desired outcome was achieved.

**VI:** Hãy nhớ rằng: mọi hành động mà agent thực hiện đều nên đi kèm một hình thức xác minh hoặc kiểm tra nào đó để khẳng định kết quả mong muốn đã đạt được.

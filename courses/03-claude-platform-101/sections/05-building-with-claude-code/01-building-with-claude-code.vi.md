# 5.1 — Xây dựng với Claude Code

- **Khóa học:** Claude Platform 101 · **Chương 5:** Xây dựng với Claude Code
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486266
- **Bản tiếng Anh gốc:** [`01-building-with-claude-code.en.md`](./01-building-with-claude-code.en.md)

---

### Xây dựng với Claude Code

Viết code gọi Claude API thủ công cũng ổn, nhưng có một cách nhanh hơn nữa: để Claude viết giúp bạn. Trong bài học này, chúng ta sẽ dùng **Claude Code** để hoàn thiện phần tích hợp API từ một file đã dựng sẵn stub — sử dụng đúng những thành phần cốt lõi (primitives) mà bạn đã học xuyên suốt khóa học này.

## Bắt đầu từ một stub

Dự án này rất đơn giản: một file TypeScript lấy thông tin thời tiết, gồm hai stub:

- **getWeather** — nhận vào tên thành phố và trả về nhiệt độ cùng điều kiện thời tiết.

- **run** — hàm cần sử dụng **tool runner** và Claude TypeScript SDK.

Tool runner là thành phần xử lý việc gọi tool (tool calling) và vòng lặp agent (agent loop) thay cho bạn, giúp bạn không phải tự kết nối thủ công.

## Skill Claude API

Claude Code được tích hợp sẵn một skill tên là **Claude API**. Bạn có thể gọi trực tiếp bằng lệnh `/claude-api`, hoặc Claude Code sẽ tự động kích hoạt nó khi phát hiện bạn đang dùng TypeScript SDK.

## Một prompt, có ngay code chạy được

Mở thư mục dự án trong terminal và khởi chạy Claude Code.

Từ đó, bạn chỉ cần một prompt duy nhất. Một prompt tốt sẽ làm ba việc:

- **Chỉ rõ tên file** bạn muốn chỉnh sửa.

- **Chỉ rõ pattern** bạn muốn áp dụng.

- **Chỉ rõ trạng thái cuối cùng** bạn mong đợi.

Sau đó, Claude Code sẽ viết hoàn chỉnh `getWeather` và `run` theo đúng các kiểu dữ liệu, thêm lệnh gọi hàm ở cuối file, chạy script và báo cáo kết quả đầu ra. Nếu có lỗi xảy ra, nó sẽ đọc thông báo lỗi và sửa code trực tiếp ngay tại chỗ.

![Claude Code in the terminal reading weather.ts and the tool runner file after receiving the prompt](https://academy.claude.com/assets/media/2a4537bcd3845e6c8cf2d160eebd10f487f57729d007fc1ceec56bf67b515bf0.png)

## Kết quả Claude Code tạo ra

Trong lần chạy này, Claude Code đã tạo một **Zod tool** để phân tích đầu vào và trả về kết quả dựa trên kiểu dữ liệu của thành phố. Nó cũng tạo tool runner cùng hàm `run` như yêu cầu và in ra kết quả cuối cùng của agent loop.

![Claude Code generating the weather code in the terminal, with the betaZodTool import and hardcoded city data visible](https://academy.claude.com/assets/media/d78d1f952202fef1bf8ed8d77662dd31f66b6dc6dc15e894c2b58fe57214e6c6.png)

## Pattern cần ghi nhớ

Phần lớn code bạn viết để tương tác với Claude API đều có chung một cấu trúc quen thuộc:

- Định nghĩa một tool.

- Đưa nó cho một runner xử lý.

- Trả về kết quả.

Bạn không cần phải tự nhớ và gõ lại toàn bộ cấu trúc đó mỗi lần. Thay vào đó, hãy tạo stub cho file, giao cho Claude Code xử lý, rồi kiểm tra lại phần diff.

## Tóm tắt

- **Claude Code** là một agent có khả năng chỉnh sửa file và chạy lệnh ngay trong terminal của bạn.

- Skill tích hợp sẵn **Claude API** sẽ tự động được nạp khi Claude Code phát hiện TypeScript SDK, hoặc bạn có thể gọi thủ công bằng `/claude-api`.

- Hãy đưa ra một prompt nêu rõ tên file, pattern và trạng thái cuối cùng — Claude Code sẽ tự viết code, chạy thử và sửa lỗi ngay tại chỗ.

- Code dùng Claude API thường theo một cấu trúc quen thuộc: định nghĩa tool, đưa cho runner, trả về kết quả. Hãy tạo stub, giao việc cho agent và xem lại diff.

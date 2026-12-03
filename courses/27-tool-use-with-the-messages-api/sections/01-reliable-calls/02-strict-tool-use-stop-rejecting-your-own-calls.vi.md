# 1.2 — Strict tool use: Ngừng tự từ chối các tool call của chính bạn

- **Khóa học:** Tool use với Messages API · **Chương 1:** Các lượt gọi đáng tin cậy
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/strict-tool-use
- **Bản tiếng Anh gốc:** [`02-strict-tool-use-stop-rejecting-your-own-calls.en.md`](./02-strict-tool-use-stop-rejecting-your-own-calls.en.md)

---

Strict tool use: Ngừng tự từ chối các tool call của chính bạn

Tóm tắtBản ghi

Nếu backend của bạn từng từ chối một tool call do chính model tạo ra, thì đây chính là cách khắc phục. Khi bật strict: true cho một tool, API sẽ ràng buộc quá trình lấy mẫu (sampling) theo đúng văn phạm (grammar) của schema, nhờ đó Claude không thể xuất ra input không hợp lệ. Không phải là "thường hợp lệ", mà là hoàn toàn không thể. Một chuỗi xuất hiện ở vị trí lẽ ra phải là số nguyên sẽ không còn nằm trong không gian những thứ mà model có thể sinh ra. Schema cần có additionalProperties: false, và cách gọn gàng nhất để giữ cho API và backend của bạn luôn đồng bộ là tạo schema từ cùng một nguồn chuẩn (source of truth) mà trình xác thực (validator) của bạn sử dụng.

Đó có thể là Pydantic trong Python, Zod trong TypeScript, v.v. Tính năng structured outputs hiện đã khả dụng rộng rãi (generally available), nên luồng tiêu chuẩn không cần thêm beta header. Tình trạng schema và backend bị lệch pha nhau chính là điều bạn sẽ thấy ngay sau đây.

Backend yêu cầu số giấy phép PE (PE license number), trong khi file định nghĩa tool lại không hề đề cập đến điều đó. Hãy giữ cho bản thân schema thật đơn giản. Thay vào đó, hãy đưa các giới hạn số học (numeric bounds) và những ràng buộc mềm (soft constraints) vào phần mô tả của trường (field description). Nếu bạn sử dụng Structured Output Helpers của SDK, chúng sẽ tự động thực hiện bước chuyển này giúp bạn.

Nếu bạn cần Claude chắc chắn gọi một trong các tool của mình, hãy kết hợp strict với tool_choice có type là "any". Khi đi cùng nhau, chúng đảm bảo một tool sẽ được gọi và input của nó sẽ hợp lệ. Tuy nhiên, có một lưu ý là các model mới nhất đã bỏ cơ chế ép buộc chọn tool (forced tool choice). Vì vậy trên Claude Fable 5.1, cách kết hợp này sẽ trả về lỗi 400. Nó vẫn hoạt động trên Opus 5 trở về trước. Ở những nơi forced tool choice không được hỗ trợ, hãy để tool_choice ở chế độ auto, giữ nguyên strict: true và yêu cầu gọi tool ngay trong prompt của bạn. Hãy nhớ kiểm tra tài liệu chính thức để cập nhật thông số mới nhất.

Đây là tool yêu cầu đóng dấu (stamp request) khi chưa bật strict. Số giấy phép chỉ là một chuỗi (string), không có quy định nào về định dạng. Bây giờ tôi sẽ chạy 100 lượt gửi qua tool này và kiểm tra phần số giấy phép. Toàn bộ các lượt bị từ chối đều nằm ở đúng một trường đó.

Bạn có thể thấy ngay tại đây là "PE 46196" với khoảng trắng ở giữa. Có trường hợp chỉ có mỗi các chữ số là 71057, rồi một vài giá trị không xác định (unknown), tổng cộng 79 trên 100 lượt bị từ chối. Dưới đây là định nghĩa tool được gửi đi trong lần chạy có bật strict.

Được rồi, chúng ta có strict: true ngay tại đây. Và có thể thấy số giấy phép ở đây có thể là null. Nào, bây giờ chúng ta gửi lại đúng 100 request đó, nhưng lần này có bật strict: true. Hãy thử chạy xem sao.

Và bạn có thể thấy ngay đây: chúng ta có 0 lượt bị từ chối. Đó chính là ý nghĩa của ràng buộc văn phạm (grammar constraint). Strict kiểm soát cấu trúc dữ liệu (shape), chứ không kiểm soát tính đúng sai thực tế. Ở đây có 28 request không có giấy phép. Và bạn thấy cả 28 trường hợp đều trả về null. Không hề có giá trị nào bị bịa ra. Toàn bộ bí quyết nằm ở đó. API giờ đây đảm bảo cấu trúc cho từng tool call một. Và thứ duy nhất mà trình xác thực của bạn vẫn cần kiểm tra là các quy tắc nghiệp vụ (business rules).

Bây giờ, có bốn điều bạn cần biết trước khi đưa tính năng này vào sản xuất (ship). Các văn phạm đã biên dịch (compiled grammar) được lưu trong cache riêng, tách biệt khỏi nội dung tin nhắn trong khoảng một ngày. Vì vậy, hãy giữ dữ liệu nhạy cảm như PHI (thông tin sức khỏe được bảo vệ) tránh xa tên thuộc tính, enum và các mẫu regex. Các giới hạn số học như minimum và maximum không thuộc phần văn phạm, nên hãy tự ghi chúng vào phần mô tả. Đó là lý do schema này vẫn giữ ở mức đơn giản và vì sao bạn vẫn cần xác thực ở phía client. Các giới hạn của schema tương tác cộng dồn giữa các tool với nhau. Bốn strict tool, mỗi tool có sáu tham số tùy chọn, sẽ chạm trần giới hạn 24 tham số dù không có tool đơn lẻ nào trông phức tạp.

Khi vượt quá giới hạn biên dịch văn phạm, API sẽ trả về lỗi 400 với thông báo "Schema is too complex for compilation." Nếu bạn đang gặp lỗi đó, hãy chia nhỏ các strict tool qua nhiều request hoặc cắt bớt các tham số tùy chọn. Ngoài ra, JSON output không thể kết hợp với tính năng trích dẫn tài liệu (document citations). Nếu bạn bật trích dẫn trên một tài liệu cung cấp vào rồi thêm JSON output, API sẽ trả về lỗi 400. Tuy nhiên, web search lại khác. Trong thử nghiệm của tôi, nó chạy bình thường với JSON output, nhưng JSON trả về không hề có trích dẫn nào. Vậy nên bạn sẽ mất đi phần dẫn chứng.

strict: true khiến việc xuất ra tool input không hợp lệ trở nên bất khả thi. Hãy tạo schema từ Pydantic hoặc Zod. Giữ schema đơn giản và đưa các ràng buộc mềm vào phần mô tả. Lưu ý các giới hạn cộng dồn giữa các tool. Và hãy nhớ rằng trích dẫn tài liệu không dùng chung được với JSON output. Backend của bạn có sẵn trình xác thực. Với strict, Claude không thể tạo ra input làm nó thất bại.

*Bản demo trong video này được quay vào tháng 9 năm 2026, chạy trên Claude Haiku 4.5 (`claude-haiku-4-5`). Kết quả có thể khác trên các model mới hơn.*

Claude thường tuân theo `input_schema` của tool, nhưng mặc định không có cơ chế nào ép buộc điều đó. Vì vậy đôi khi backend của bạn từ chối một tool call mà Claude tạo ra, bởi vì input của call đó mắc phải một trong các lỗi sau:

- The stri

---

### Mô phỏng tương tác: Gửi 100 Request

{
  "afterOff": "Phần này phát lại hai lượt chạy đã ghi nhận của Meridian. Không có dữ liệu nào được gửi tới Claude.\nGửi các request khi tắt strict. Sau đó bật strict lên và gửi lại.\nRequest\nmodel\nclaude-haiku-4-5\ntool_choice\n{\"type\": \"any\"}\nmessages\nMỗi tool call là một yêu cầu đóng dấu, tổng cộng 100 tool call trong lượt chạy\ntools\nstrict\nTùy chọn này thêm strict: true và thay thế schema bằng phiên bản được tạo từ lớp Pydantic.\n{\n  \"name\": \"queue_stamp_request\",\n  \"input_schema\": {\n    \"properties\": {\n      …\n      \"pe_license_number\": {\n        \"type\": \"string\",\n        \"description\": \"Số giấy phép của kỹ sư đóng dấu.\"\n      }\n    },\n    …\n  },\n  …\n}\nMỗi dòng \"…\" đại diện cho các phần của định nghĩa không được hiển thị.\nTrình xác thực ở backend yêu cầu pe_license_number phải khớp với mẫu ^PE-\\d{5}$.\nĐang gửiLàm lại\nKhông bật strict\nChưa gửi\nstrict: true\nChưa gửi",
  "afterOn": "Phần này phát lại hai lượt chạy đã ghi nhận của Meridian. Không có dữ liệu nào được gửi tới Claude.\nGửi các request khi tắt strict. Sau đó bật strict lên và gửi lại.\nRequest\nmodel\nclaude-haiku-4-5\ntool_choice\n{\"type\": \"any\"}\nmessages\nMỗi tool call là một yêu cầu đóng dấu, tổng cộng 100 tool call trong lượt chạy\ntools\nstrict\nTùy chọn này thêm strict: true và thay thế schema bằng phiên bản được tạo từ lớp Pydantic.\n{\n  \"name\": \"queue_stamp_request\",\n  \"strict\": true,\n  \"input_schema\": {\n    \"properties\": {\n      …\n      \"pe_license_number\": {\n        \"anyOf\": [\n          {\"pattern\": \"^PE-\\\\d{5}$\", \"type\": \"string\"},\n          {\"type\": \"null\"}\n        ],\n        …\n      }\n    },\n    …\n  },\n  …\n}\nCác dòng được tô sáng là những thay đổi khi bật strict.\nMỗi dòng \"…\" đại diện cho các phần của định nghĩa không được hiển thị.\nTrình xác thực ở backend yêu cầu pe_license_number phải khớp với mẫu ^PE-\\d{5}$.\nĐang gửiLàm lại\nKhông bật strict\n79 trên 100 lượt bị trình xác thực từ chối\nBa trong số các giá trị Claude đã gửi cho pe_license_number\nTrường hợp\tGiá trị đã gửi\nq002\t\"PE 46196\"\nq009\t\"71057\"\nq001\t\"<UNKNOWN>\"\nMỗi trường hợp đều báo lỗi String should match pattern '^PE-\\d{5}$'.\nMọi lượt bị từ chối trong lần chạy này đều rơi vào đúng một trường này.\nstrict: true\nChưa gửi"
}

---

## Phụ đề / Lời giảng Video

Nếu backend của bạn từng từ chối một tool call do chính model tạo ra, thì đây chính là cách khắc phục. Khi bật strict: true cho một tool, API sẽ ràng buộc quá trình lấy mẫu (sampling) theo đúng văn phạm (grammar) của schema, nhờ đó Claude không thể xuất ra input không hợp lệ. Không phải là "thường hợp lệ", mà là hoàn toàn không thể. Một chuỗi xuất hiện ở vị trí lẽ ra phải là số nguyên sẽ không còn nằm trong không gian những thứ mà model có thể sinh ra. Schema cần có additionalProperties: false, và cách gọn gàng nhất để giữ cho API và backend của bạn luôn đồng bộ là tạo schema từ cùng một nguồn chuẩn (source of truth) mà trình xác thực (validator) của bạn sử dụng.

Đó có thể là Pydantic trong Python, Zod trong TypeScript, v.v. Tính năng structured outputs hiện đã khả dụng rộng rãi (generally available), nên luồng tiêu chuẩn không cần thêm beta header. Tình trạng schema và backend bị lệch pha nhau chính là điều bạn sẽ thấy ngay sau đây.

Backend yêu cầu số giấy phép PE (PE license number), trong khi file định nghĩa tool lại không hề đề cập đến điều đó. Hãy giữ cho bản thân schema thật đơn giản. Thay vào đó, hãy đưa các giới hạn số học (numeric bounds) và những ràng buộc mềm (soft constraints) vào phần mô tả của trường (field description). Nếu bạn sử dụng Structured Output Helpers của SDK, chúng sẽ tự động thực hiện bước chuyển này giúp bạn.

Nếu bạn cần Claude chắc chắn gọi một trong các tool của mình, hãy kết hợp strict với tool_choice có type là "any". Khi đi cùng nhau, chúng đảm bảo một tool sẽ được gọi và input của nó sẽ hợp lệ. Tuy nhiên, có một lưu ý là các model mới nhất đã bỏ cơ chế ép buộc chọn tool (forced tool choice). Vì vậy trên Claude Fable 5.1, cách kết hợp này sẽ trả về lỗi 400. Nó vẫn hoạt động trên Opus 5 trở về trước. Ở những nơi forced tool choice không được hỗ trợ, hãy để tool_choice ở chế độ auto, giữ nguyên strict: true và yêu cầu gọi tool ngay trong prompt của bạn. Hãy nhớ kiểm tra tài liệu chính thức để cập nhật thông số mới nhất.

Đây là tool yêu cầu đóng dấu (stamp request) khi chưa bật strict. Số giấy phép chỉ là một chuỗi (string), không có quy định nào về định dạng. Bây giờ tôi sẽ chạy 100 lượt gửi qua tool này và kiểm tra phần số giấy phép. Toàn bộ các lượt bị từ chối đều nằm ở đúng một trường đó.

Như bạn có thể thấy ngay tại đây có "PE 46196" kèm dấu cách ở giữa. Bạn còn có các chuỗi chỉ toàn số như 71057, rồi một vài giá trị không xác định — tổng cộng 79 trên 100 lượt bị từ chối. Đây là phần định nghĩa mà lượt chạy strict gửi đi.

Được rồi, ở đây chúng ta có strict: true. Và bạn có thể thấy trường số giấy phép ở đây có thể là null. Rồi, chúng ta vẫn chạy lại đúng 100 request đó, nhưng lần này có strict: true. Hãy thử xem sao.

Và bạn có thể thấy ngay tại đây là không có lượt nào bị từ chối. Đó chính là ý nghĩa của ràng buộc văn phạm (grammar constraint). Chế độ strict kiểm soát cấu trúc, chứ không kiểm soát tính xác thực của dữ liệu. Ở đây có 28 request không có giấy phép. Và bạn thấy cả 28 trường hợp đều trả về null — không có cái nào bị bịa ra cả. Đó là toàn bộ bí quyết. Giờ đây API đã đảm bảo cấu trúc cho mọi lời gọi, và điều duy nhất mà trình xác thực (validator) của bạn vẫn cần kiểm tra chỉ là các quy tắc nghiệp vụ.

Giờ có bốn điều bạn cần biết trước khi đưa tính năng này lên production. Các grammar đã biên dịch được lưu trong cache riêng, tách biệt với nội dung tin nhắn trong khoảng một ngày. Vì vậy, hãy tránh đưa dữ liệu nhạy cảm như PHI (thông tin sức khỏe được bảo vệ) vào tên thuộc tính, enum và các mẫu regex. Các giới hạn số như minimum và maximum không nằm trong grammar, nên bạn hãy tự ghi chúng vào phần mô tả. Đó là lý do schema này vẫn giữ được sự đơn giản và lý do bạn vẫn cần xác thực ở phía client (client-side). Ngoài ra, các giới hạn của schema tương tác cộng dồn giữa các tool với nhau. Bốn strict tool, mỗi tool có sáu tham số tùy chọn, sẽ chạm trần 24 tham số mặc dù không có tool đơn lẻ nào trông quá phức tạp.

Nếu vượt quá giới hạn biên dịch grammar, API sẽ trả về lỗi 400 với thông báo "Schema is too complex for compilation." Nếu bạn đang gặp lỗi này, hãy chia nhỏ các strict tool sang nhiều request hoặc cắt giảm bớt các tham số tùy chọn. Một điểm nữa là đầu ra JSON không thể kết hợp cùng trích dẫn tài liệu (document citations). Nếu bạn bật trích dẫn trên tài liệu mình cung cấp rồi thêm đầu ra JSON, API sẽ trả về lỗi 400. Tuy nhiên, web search thì khác. Trong thử nghiệm của tôi, nó vẫn chạy bình thường với đầu ra JSON, nhưng JSON trả về lại không kèm bất kỳ trích dẫn nào — tức là bạn sẽ mất đi phần đối chứng nguồn.

strict: true giúp loại bỏ hoàn toàn khả năng tạo ra đầu vào tool không hợp lệ. Hãy tạo schema từ Pydantic hoặc Zod, giữ cho nó đơn giản và đưa các ràng buộc mềm vào phần mô tả. Lưu ý các giới hạn cộng dồn giữa các tool, và nhớ rằng trích dẫn tài liệu với đầu ra JSON không đi cùng nhau được. Backend của bạn đã có trình xác thực — và với chế độ strict, Claude sẽ không thể tạo ra đầu vào nào khiến trình xác thực đó báo lỗi.

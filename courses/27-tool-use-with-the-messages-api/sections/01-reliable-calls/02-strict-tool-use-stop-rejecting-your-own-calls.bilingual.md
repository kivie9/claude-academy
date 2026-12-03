# 1.2 — Strict tool use: Stop rejecting your own calls
**Tiêu đề (VI):** Strict tool use: Ngừng tự từ chối các tool call của chính bạn
- **Khóa học:** Tool use with the Messages API · **Chương 1:** Reliable calls
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/strict-tool-use
- **Bản tiếng Anh nguyên gốc:** [`02-strict-tool-use-stop-rejecting-your-own-calls.en.md`](./02-strict-tool-use-stop-rejecting-your-own-calls.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Strict tool use: Stop rejecting your own calls

**VI:** Strict tool use: Ngừng tự từ chối các tool call của chính bạn

> **EN:**
> SummaryTranscript

**VI:** Tóm tắtBản ghi

> **EN:**
> If your backend ever rejected a tool call the model itself produced, well, this is the fix. With strict: true on a tool, the API constrains sampling to your schema's grammar, so Claude cannot emit invalid input. Not "usually valid," just simply cannot. A string where an integer belongs is no longer in the space of things that the model can produce. The schema needs additionalProperties: false, and the cleanest way to keep the API and your backend agreeing is to generate the schema from the same source of truth that your validator uses.

**VI:** Nếu backend của bạn từng từ chối một tool call do chính model tạo ra, thì đây chính là cách khắc phục. Khi bật strict: true cho một tool, API sẽ ràng buộc quá trình lấy mẫu (sampling) theo đúng văn phạm (grammar) của schema, nhờ đó Claude không thể xuất ra input không hợp lệ. Không phải là "thường hợp lệ", mà là hoàn toàn không thể. Một chuỗi xuất hiện ở vị trí lẽ ra phải là số nguyên sẽ không còn nằm trong không gian những thứ mà model có thể sinh ra. Schema cần có additionalProperties: false, và cách gọn gàng nhất để giữ cho API và backend của bạn luôn đồng bộ là tạo schema từ cùng một nguồn chuẩn (source of truth) mà trình xác thực (validator) của bạn sử dụng.

> **EN:**
> So this could be Pydantic in Python, Zod in TypeScript, etc. Structured outputs are generally available, so the standard path needs no beta header. A schema and a backend that drifts apart is exactly what you'll see in a minute.

**VI:** Đó có thể là Pydantic trong Python, Zod trong TypeScript, v.v. Tính năng structured outputs hiện đã khả dụng rộng rãi (generally available), nên luồng tiêu chuẩn không cần thêm beta header. Tình trạng schema và backend bị lệch pha nhau chính là điều bạn sẽ thấy ngay sau đây.

> **EN:**
> The backend wants PE license numbers, and the tool file never says so. Keep the schema itself simple. Put numeric bounds and soft constraints in the field descriptions instead. If you use the SDK's Structured Output Helpers, they make that move for you.

**VI:** Backend yêu cầu số giấy phép PE (PE license number), trong khi file định nghĩa tool lại không hề đề cập đến điều đó. Hãy giữ cho bản thân schema thật đơn giản. Thay vào đó, hãy đưa các giới hạn số học (numeric bounds) và những ràng buộc mềm (soft constraints) vào phần mô tả của trường (field description). Nếu bạn sử dụng Structured Output Helpers của SDK, chúng sẽ tự động thực hiện bước chuyển này giúp bạn.

> **EN:**
> If you need Claude to definitely call one of your tools, well, pair strict with tool_choice, type "any". Together, they mean a tool will be called, and its input will be valid. One caveat though is that the newest models drop forced tool choice. So on Claude Fable 5.1, that pairing returns a 400. It still works on Opus 5 and earlier. Where forced tool choice isn't supported, leave tool_choice on auto and keep strict: true and ask for the tool in your prompt. Make sure you check out the documentation just for the up-to-date specs.

**VI:** Nếu bạn cần Claude chắc chắn gọi một trong các tool của mình, hãy kết hợp strict với tool_choice có type là "any". Khi đi cùng nhau, chúng đảm bảo một tool sẽ được gọi và input của nó sẽ hợp lệ. Tuy nhiên, có một lưu ý là các model mới nhất đã bỏ cơ chế ép buộc chọn tool (forced tool choice). Vì vậy trên Claude Fable 5.1, cách kết hợp này sẽ trả về lỗi 400. Nó vẫn hoạt động trên Opus 5 trở về trước. Ở những nơi forced tool choice không được hỗ trợ, hãy để tool_choice ở chế độ auto, giữ nguyên strict: true và yêu cầu gọi tool ngay trong prompt của bạn. Hãy nhớ kiểm tra tài liệu chính thức để cập nhật thông số mới nhất.

> **EN:**
> So here's the stamp request tool without strict. The license number is just a string, nothing about the format. So I'm going to run 100 submissions through it and look at the license number. Every rejection is that one field.

**VI:** Đây là tool yêu cầu đóng dấu (stamp request) khi chưa bật strict. Số giấy phép chỉ là một chuỗi (string), không có quy định nào về định dạng. Bây giờ tôi sẽ chạy 100 lượt gửi qua tool này và kiểm tra phần số giấy phép. Toàn bộ các lượt bị từ chối đều nằm ở đúng một trường đó.

> **EN:**
> So you can see right here "PE 46196" with the space right there. You have just the numbers alone, 71057, and then a couple of unknowns, 79 out of 100 rejected. Here's the definition that the strict run sends.

**VI:** Bạn có thể thấy ngay tại đây là "PE 46196" với khoảng trắng ở giữa. Có trường hợp chỉ có mỗi các chữ số là 71057, rồi một vài giá trị không xác định (unknown), tổng cộng 79 trên 100 lượt bị từ chối. Dưới đây là định nghĩa tool được gửi đi trong lần chạy có bật strict.

> **EN:**
> Okay, we have strict: true right here. And we can see that the license number here can be null. All right, so we have the same 100 requests, but this time with strict: true right here. Let's try it.

**VI:** Được rồi, chúng ta có strict: true ngay tại đây. Và có thể thấy số giấy phép ở đây có thể là null. Nào, bây giờ chúng ta gửi lại đúng 100 request đó, nhưng lần này có bật strict: true. Hãy thử chạy xem sao.

> **EN:**
> And you can see right here that we got zero rejections. That's what grammar constraint means. Strict controls the shape, not the truth. So 28 requests had no license right here. And you can see that all 28 came back null. So none were invented. So that's the whole trick. The API now guarantees the shape of every single call. And the only thing that your validator still checks is the business rules.

**VI:** Và bạn có thể thấy ngay đây: chúng ta có 0 lượt bị từ chối. Đó chính là ý nghĩa của ràng buộc văn phạm (grammar constraint). Strict kiểm soát cấu trúc dữ liệu (shape), chứ không kiểm soát tính đúng sai thực tế. Ở đây có 28 request không có giấy phép. Và bạn thấy cả 28 trường hợp đều trả về null. Không hề có giá trị nào bị bịa ra. Toàn bộ bí quyết nằm ở đó. API giờ đây đảm bảo cấu trúc cho từng tool call một. Và thứ duy nhất mà trình xác thực của bạn vẫn cần kiểm tra là các quy tắc nghiệp vụ (business rules).

> **EN:**
> Now, four things to know before you ship this. Compiled grammars sit on their own cache, separate from message content for about a day. So keep sensitive data like PHI out of property names, enums, and regex patterns. Numeric bounds like minimum and maximum aren't part of the grammar, so write them into the description yourself. That's why this schema stays simple and why you still validate client-side. Schema limits interact across tools. Four strict tools with six optional parameters each hits the 24-parameter ceiling even though no single tool looks complex.

**VI:** Bây giờ, có bốn điều bạn cần biết trước khi đưa tính năng này vào sản xuất (ship). Các văn phạm đã biên dịch (compiled grammar) được lưu trong cache riêng, tách biệt khỏi nội dung tin nhắn trong khoảng một ngày. Vì vậy, hãy giữ dữ liệu nhạy cảm như PHI (thông tin sức khỏe được bảo vệ) tránh xa tên thuộc tính, enum và các mẫu regex. Các giới hạn số học như minimum và maximum không thuộc phần văn phạm, nên hãy tự ghi chúng vào phần mô tả. Đó là lý do schema này vẫn giữ ở mức đơn giản và vì sao bạn vẫn cần xác thực ở phía client. Các giới hạn của schema tương tác cộng dồn giữa các tool với nhau. Bốn strict tool, mỗi tool có sáu tham số tùy chọn, sẽ chạm trần giới hạn 24 tham số dù không có tool đơn lẻ nào trông phức tạp.

> **EN:**
> Past the compiled grammar limits, the API returns a 400 that says "Schema is too complex for compilation." If you're seeing that error right now, split your strict tools across requests or trim optional parameters. And JSON outputs refuse to combine with document citations. Enable citations on a document you provide. Add JSON output and the API returns a 400. Web search is different though. In my test, it ran fine with JSON output, but the JSON came back without any citations. So you'll lose the receipts.

**VI:** Khi vượt quá giới hạn biên dịch văn phạm, API sẽ trả về lỗi 400 với thông báo "Schema is too complex for compilation." Nếu bạn đang gặp lỗi đó, hãy chia nhỏ các strict tool qua nhiều request hoặc cắt bớt các tham số tùy chọn. Ngoài ra, JSON output không thể kết hợp với tính năng trích dẫn tài liệu (document citations). Nếu bạn bật trích dẫn trên một tài liệu cung cấp vào rồi thêm JSON output, API sẽ trả về lỗi 400. Tuy nhiên, web search lại khác. Trong thử nghiệm của tôi, nó chạy bình thường với JSON output, nhưng JSON trả về không hề có trích dẫn nào. Vậy nên bạn sẽ mất đi phần dẫn chứng.

> **EN:**
> strict: true makes invalid tool input impossible. Generate the schema from Pydantic or Zod. Keep it simple and put soft constraints in descriptions. Watch for interacting limits across tools. And remember that document citations and JSON outputs don't mix. Your backend has a validator. With strict, Claude can't produce input that fails it.

**VI:** strict: true khiến việc xuất ra tool input không hợp lệ trở nên bất khả thi. Hãy tạo schema từ Pydantic hoặc Zod. Giữ schema đơn giản và đưa các ràng buộc mềm vào phần mô tả. Lưu ý các giới hạn cộng dồn giữa các tool. Và hãy nhớ rằng trích dẫn tài liệu không dùng chung được với JSON output. Backend của bạn có sẵn trình xác thực. Với strict, Claude không thể tạo ra input làm nó thất bại.

> **EN:**
> *The demo in this video was recorded in September 2026. It ran on Claude Haiku 4.5 (`claude-haiku-4-5`). Results may differ on newer models.*

**VI:** *Bản demo trong video này được quay vào tháng 9 năm 2026, chạy trên Claude Haiku 4.5 (`claude-haiku-4-5`). Kết quả có thể khác trên các model mới hơn.*

> **EN:**
> Claude usually follows a tool's `input_schema`, but nothing enforces it by default. So sometimes your backend rejects a tool call Claude made, because the call's input has one of these:

**VI:** Claude thường tuân theo `input_schema` của tool, nhưng mặc định không có cơ chế nào ép buộc điều đó. Vì vậy đôi khi backend của bạn từ chối một tool call mà Claude tạo ra, bởi vì input của call đó mắc phải một trong các lỗi sau:

> **EN:**
> - The stri

**VI:** - The stri

---

### Interactive Simulation: Send 100 Requests
### Mô phỏng tương tác: Gửi 100 Request

> **EN:**
> {
>   "afterOff": "This replays Meridian's two recorded runs. Nothing is sent to Claude.\nSend the requests with strict off. Then turn strict on and send them again.\nRequest\nmodel\nclaude-haiku-4-5\ntool_choice\n{\"type\": \"any\"}\nmessages\nOne stamp request per tool call, 100 tool calls in the run\ntools\nstrict\nIt adds strict: true and replaces the schema with the one generated from the Pydantic class.\n{\n  \"name\": \"queue_stamp_request\",\n  \"input_schema\": {\n    \"properties\": {\n      …\n      \"pe_license_number\": {\n        \"type\": \"string\",\n        \"description\": \"Stamping engineer's license number.\"\n      }\n    },\n    …\n  },\n  …\n}\nEach \"…\" line stands for parts of the definition not shown.\nThe backend validator wants pe_license_number to match ^PE-\\d{5}$.\nSendingStart over\nNo strict\nNot sent yet\nstrict: true\nNot sent yet",
>   "afterOn": "This replays Meridian's two recorded runs. Nothing is sent to Claude.\nSend the requests with strict off. Then turn strict on and send them again.\nRequest\nmodel\nclaude-haiku-4-5\ntool_choice\n{\"type\": \"any\"}\nmessages\nOne stamp request per tool call, 100 tool calls in the run\ntools\nstrict\nIt adds strict: true and replaces the schema with the one generated from the Pydantic class.\n{\n  \"name\": \"queue_stamp_request\",\n  \"strict\": true,\n  \"input_schema\": {\n    \"properties\": {\n      …\n      \"pe_license_number\": {\n        \"anyOf\": [\n          {\"pattern\": \"^PE-\\\\d{5}$\", \"type\": \"string\"},\n          {\"type\": \"null\"}\n        ],\n        …\n      }\n    },\n    …\n  },\n  …\n}\nThe highlighted lines are what turning strict on changed.\nEach \"…\" line stands for parts of the definition not shown.\nThe backend validator wants pe_license_number to match ^PE-\\d{5}$.\nSendingStart over\nNo strict\n79 of 100 rejected by the validator\nThree of the values Claude sent for pe_license_number\nCase\tValue sent\nq002\t\"PE 46196\"\nq009\t\"71057\"\nq001\t\"<UNKNOWN>\"\nEach one failed with String should match pattern '^PE-\\d{5}$'.\nEvery rejection in this run was on this one field.\nstrict: true\nNot sent yet"
> }

**VI:** {
  "afterOff": "Phần này phát lại hai lượt chạy đã ghi nhận của Meridian. Không có dữ liệu nào được gửi tới Claude.\nGửi các request khi tắt strict. Sau đó bật strict lên và gửi lại.\nRequest\nmodel\nclaude-haiku-4-5\ntool_choice\n{\"type\": \"any\"}\nmessages\nMỗi tool call là một yêu cầu đóng dấu, tổng cộng 100 tool call trong lượt chạy\ntools\nstrict\nTùy chọn này thêm strict: true và thay thế schema bằng phiên bản được tạo từ lớp Pydantic.\n{\n  \"name\": \"queue_stamp_request\",\n  \"input_schema\": {\n    \"properties\": {\n      …\n      \"pe_license_number\": {\n        \"type\": \"string\",\n        \"description\": \"Số giấy phép của kỹ sư đóng dấu.\"\n      }\n    },\n    …\n  },\n  …\n}\nMỗi dòng \"…\" đại diện cho các phần của định nghĩa không được hiển thị.\nTrình xác thực ở backend yêu cầu pe_license_number phải khớp với mẫu ^PE-\\d{5}$.\nĐang gửiLàm lại\nKhông bật strict\nChưa gửi\nstrict: true\nChưa gửi",
  "afterOn": "Phần này phát lại hai lượt chạy đã ghi nhận của Meridian. Không có dữ liệu nào được gửi tới Claude.\nGửi các request khi tắt strict. Sau đó bật strict lên và gửi lại.\nRequest\nmodel\nclaude-haiku-4-5\ntool_choice\n{\"type\": \"any\"}\nmessages\nMỗi tool call là một yêu cầu đóng dấu, tổng cộng 100 tool call trong lượt chạy\ntools\nstrict\nTùy chọn này thêm strict: true và thay thế schema bằng phiên bản được tạo từ lớp Pydantic.\n{\n  \"name\": \"queue_stamp_request\",\n  \"strict\": true,\n  \"input_schema\": {\n    \"properties\": {\n      …\n      \"pe_license_number\": {\n        \"anyOf\": [\n          {\"pattern\": \"^PE-\\\\d{5}$\", \"type\": \"string\"},\n          {\"type\": \"null\"}\n        ],\n        …\n      }\n    },\n    …\n  },\n  …\n}\nCác dòng được tô sáng là những thay đổi khi bật strict.\nMỗi dòng \"…\" đại diện cho các phần của định nghĩa không được hiển thị.\nTrình xác thực ở backend yêu cầu pe_license_number phải khớp với mẫu ^PE-\\d{5}$.\nĐang gửiLàm lại\nKhông bật strict\n79 trên 100 lượt bị trình xác thực từ chối\nBa trong số các giá trị Claude đã gửi cho pe_license_number\nTrường hợp\tGiá trị đã gửi\nq002\t\"PE 46196\"\nq009\t\"71057\"\nq001\t\"<UNKNOWN>\"\nMỗi trường hợp đều báo lỗi String should match pattern '^PE-\\d{5}$'.\nMọi lượt bị từ chối trong lần chạy này đều rơi vào đúng một trường này.\nstrict: true\nChưa gửi"
}

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** If your backend ever rejected a tool call the model itself produced, well, this is the fix. With strict: true on a tool, the API constrains sampling to your schema's grammar, so Claude cannot emit invalid input. Not "usually valid," just simply cannot. A string where an integer belongs is no longer in the space of things that the model can produce. The schema needs additionalProperties: false, and the cleanest way to keep the API and your backend agreeing is to generate the schema from the same source of truth that your validator uses.

**VI:** Nếu backend của bạn từng từ chối một tool call do chính model tạo ra, thì đây chính là cách khắc phục. Khi bật strict: true cho một tool, API sẽ ràng buộc quá trình lấy mẫu (sampling) theo đúng văn phạm (grammar) của schema, nhờ đó Claude không thể xuất ra input không hợp lệ. Không phải là "thường hợp lệ", mà là hoàn toàn không thể. Một chuỗi xuất hiện ở vị trí lẽ ra phải là số nguyên sẽ không còn nằm trong không gian những thứ mà model có thể sinh ra. Schema cần có additionalProperties: false, và cách gọn gàng nhất để giữ cho API và backend của bạn luôn đồng bộ là tạo schema từ cùng một nguồn chuẩn (source of truth) mà trình xác thực (validator) của bạn sử dụng.

> **EN:** So this could be Pydantic in Python, Zod in TypeScript, etc. Structured outputs are generally available, so the standard path needs no beta header. A schema and a backend that drifts apart is exactly what you'll see in a minute.

**VI:** Đó có thể là Pydantic trong Python, Zod trong TypeScript, v.v. Tính năng structured outputs hiện đã khả dụng rộng rãi (generally available), nên luồng tiêu chuẩn không cần thêm beta header. Tình trạng schema và backend bị lệch pha nhau chính là điều bạn sẽ thấy ngay sau đây.

> **EN:** The backend wants PE license numbers, and the tool file never says so. Keep the schema itself simple. Put numeric bounds and soft constraints in the field descriptions instead. If you use the SDK's Structured Output Helpers, they make that move for you.

**VI:** Backend yêu cầu số giấy phép PE (PE license number), trong khi file định nghĩa tool lại không hề đề cập đến điều đó. Hãy giữ cho bản thân schema thật đơn giản. Thay vào đó, hãy đưa các giới hạn số học (numeric bounds) và những ràng buộc mềm (soft constraints) vào phần mô tả của trường (field description). Nếu bạn sử dụng Structured Output Helpers của SDK, chúng sẽ tự động thực hiện bước chuyển này giúp bạn.

> **EN:** If you need Claude to definitely call one of your tools, well, pair strict with tool_choice, type "any". Together, they mean a tool will be called, and its input will be valid. One caveat though is that the newest models drop forced tool choice. So on Claude Fable 5.1, that pairing returns a 400. It still works on Opus 5 and earlier. Where forced tool choice isn't supported, leave tool_choice on auto and keep strict: true and ask for the tool in your prompt. Make sure you check out the documentation just for the up-to-date specs.

**VI:** Nếu bạn cần Claude chắc chắn gọi một trong các tool của mình, hãy kết hợp strict với tool_choice có type là "any". Khi đi cùng nhau, chúng đảm bảo một tool sẽ được gọi và input của nó sẽ hợp lệ. Tuy nhiên, có một lưu ý là các model mới nhất đã bỏ cơ chế ép buộc chọn tool (forced tool choice). Vì vậy trên Claude Fable 5.1, cách kết hợp này sẽ trả về lỗi 400. Nó vẫn hoạt động trên Opus 5 trở về trước. Ở những nơi forced tool choice không được hỗ trợ, hãy để tool_choice ở chế độ auto, giữ nguyên strict: true và yêu cầu gọi tool ngay trong prompt của bạn. Hãy nhớ kiểm tra tài liệu chính thức để cập nhật thông số mới nhất.

> **EN:** So here's the stamp request tool without strict. The license number is just a string, nothing about the format. So I'm going to run 100 submissions through it and look at the license number. Every rejection is that one field.

**VI:** Đây là tool yêu cầu đóng dấu (stamp request) khi chưa bật strict. Số giấy phép chỉ là một chuỗi (string), không có quy định nào về định dạng. Bây giờ tôi sẽ chạy 100 lượt gửi qua tool này và kiểm tra phần số giấy phép. Toàn bộ các lượt bị từ chối đều nằm ở đúng một trường đó.

> **EN:** So you can see right here "PE 46196" with the space right there. You have just the numbers alone, 71057, and then a couple of unknowns, 79 out of 100 rejected. Here's the definition that the strict run sends.

**VI:** Như bạn có thể thấy ngay tại đây có "PE 46196" kèm dấu cách ở giữa. Bạn còn có các chuỗi chỉ toàn số như 71057, rồi một vài giá trị không xác định — tổng cộng 79 trên 100 lượt bị từ chối. Đây là phần định nghĩa mà lượt chạy strict gửi đi.

> **EN:** Okay, we have strict: true right here. And we can see that the license number here can be null. All right, so we have the same 100 requests, but this time with strict: true right here. Let's try it.

**VI:** Được rồi, ở đây chúng ta có strict: true. Và bạn có thể thấy trường số giấy phép ở đây có thể là null. Rồi, chúng ta vẫn chạy lại đúng 100 request đó, nhưng lần này có strict: true. Hãy thử xem sao.

> **EN:** And you can see right here that we got zero rejections. That's what grammar constraint means. Strict controls the shape, not the truth. So 28 requests had no license right here. And you can see that all 28 came back null. So none were invented. So that's the whole trick. The API now guarantees the shape of every single call. And the only thing that your validator still checks is the business rules.

**VI:** Và bạn có thể thấy ngay tại đây là không có lượt nào bị từ chối. Đó chính là ý nghĩa của ràng buộc văn phạm (grammar constraint). Chế độ strict kiểm soát cấu trúc, chứ không kiểm soát tính xác thực của dữ liệu. Ở đây có 28 request không có giấy phép. Và bạn thấy cả 28 trường hợp đều trả về null — không có cái nào bị bịa ra cả. Đó là toàn bộ bí quyết. Giờ đây API đã đảm bảo cấu trúc cho mọi lời gọi, và điều duy nhất mà trình xác thực (validator) của bạn vẫn cần kiểm tra chỉ là các quy tắc nghiệp vụ.

> **EN:** Now, four things to know before you ship this. Compiled grammars sit on their own cache, separate from message content for about a day. So keep sensitive data like PHI out of property names, enums, and regex patterns. Numeric bounds like minimum and maximum aren't part of the grammar, so write them into the description yourself. That's why this schema stays simple and why you still validate client-side. Schema limits interact across tools. Four strict tools with six optional parameters each hits the 24-parameter ceiling even though no single tool looks complex.

**VI:** Giờ có bốn điều bạn cần biết trước khi đưa tính năng này lên production. Các grammar đã biên dịch được lưu trong cache riêng, tách biệt với nội dung tin nhắn trong khoảng một ngày. Vì vậy, hãy tránh đưa dữ liệu nhạy cảm như PHI (thông tin sức khỏe được bảo vệ) vào tên thuộc tính, enum và các mẫu regex. Các giới hạn số như minimum và maximum không nằm trong grammar, nên bạn hãy tự ghi chúng vào phần mô tả. Đó là lý do schema này vẫn giữ được sự đơn giản và lý do bạn vẫn cần xác thực ở phía client (client-side). Ngoài ra, các giới hạn của schema tương tác cộng dồn giữa các tool với nhau. Bốn strict tool, mỗi tool có sáu tham số tùy chọn, sẽ chạm trần 24 tham số mặc dù không có tool đơn lẻ nào trông quá phức tạp.

> **EN:** Past the compiled grammar limits, the API returns a 400 that says "Schema is too complex for compilation." If you're seeing that error right now, split your strict tools across requests or trim optional parameters. And JSON outputs refuse to combine with document citations. Enable citations on a document you provide. Add JSON output and the API returns a 400. Web search is different though. In my test, it ran fine with JSON output, but the JSON came back without any citations. So you'll lose the receipts.

**VI:** Nếu vượt quá giới hạn biên dịch grammar, API sẽ trả về lỗi 400 với thông báo "Schema is too complex for compilation." Nếu bạn đang gặp lỗi này, hãy chia nhỏ các strict tool sang nhiều request hoặc cắt giảm bớt các tham số tùy chọn. Một điểm nữa là đầu ra JSON không thể kết hợp cùng trích dẫn tài liệu (document citations). Nếu bạn bật trích dẫn trên tài liệu mình cung cấp rồi thêm đầu ra JSON, API sẽ trả về lỗi 400. Tuy nhiên, web search thì khác. Trong thử nghiệm của tôi, nó vẫn chạy bình thường với đầu ra JSON, nhưng JSON trả về lại không kèm bất kỳ trích dẫn nào — tức là bạn sẽ mất đi phần đối chứng nguồn.

> **EN:** strict: true makes invalid tool input impossible. Generate the schema from Pydantic or Zod. Keep it simple and put soft constraints in descriptions. Watch for interacting limits across tools. And remember that document citations and JSON outputs don't mix. Your backend has a validator. With strict, Claude can't produce input that fails it.

**VI:** strict: true giúp loại bỏ hoàn toàn khả năng tạo ra đầu vào tool không hợp lệ. Hãy tạo schema từ Pydantic hoặc Zod, giữ cho nó đơn giản và đưa các ràng buộc mềm vào phần mô tả. Lưu ý các giới hạn cộng dồn giữa các tool, và nhớ rằng trích dẫn tài liệu với đầu ra JSON không đi cùng nhau được. Backend của bạn đã có trình xác thực — và với chế độ strict, Claude sẽ không thể tạo ra đầu vào nào khiến trình xác thực đó báo lỗi.

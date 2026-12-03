# 5.9 — Sử dụng batch tool

- **Khóa học:** Claude với Amazon Bedrock · **Chương 5:** Sử dụng tool (Tool use)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276766
- **Bản tiếng Anh gốc:** [`09-batch-tool-use.en.md`](./09-batch-tool-use.en.md)

---

Claude có sẵn khả năng chạy nhiều tool cùng lúc, nhưng một số phiên bản chưa tận dụng tốt tính năng này như bạn mong muốn. Bạn có thể tăng đáng kể khả năng Claude thực hiện nhiều tool call trong một tin nhắn bằng cách triển khai một batch tool.

Khi Claude trả về các phần tool use trong một tin nhắn, có thể có nhiều hơn một yêu cầu gọi tool trong cùng một phản hồi. Ví dụ, nếu bạn hỏi "Ngày 12 tháng 3 năm 2025 cộng 50 ngày là ngày nào? Ngoài ra, ngày 12 tháng 3 năm 2025 cộng 100 ngày là ngày nào?", về mặt lý thuyết Claude có thể trả về hai phần tool use riêng biệt — mỗi phần cho một phép tính. Các tác vụ này hoàn toàn có thể chạy song song vì chúng không phụ thuộc vào nhau.

Tuy nhiên, Claude không phải lúc nào cũng chủ động chạy song song các tool call nhiều như bạn kỳ vọng. Thay vì thực hiện cả hai lệnh gọi cùng lúc, nó thường gọi tuần tự từng lệnh một, khiến hiệu quả kém hơn.

## Cách hoạt động của Batch Tool

Batch tool được triển khai giống như bất kỳ tool nào khác — bạn cần một tool specification (đặc tả tool) và một hàm xử lý khi tool đó được gọi. Ý tưởng cốt lõi là tạo ra một tool có thể kích hoạt đồng thời nhiều tool khác.

Dưới đây là cấu trúc cơ bản của đặc tả batch tool:

```
{
"name": "batch_tool",
"description": "Invoke multiple other tool calls simultaneously",
"input_schema": {
"type": "object",
"properties": {
"invocations": {
"type": "array",
"description": "The tool calls to invoke",
"items": {
"type": "object",
"properties": {
"name": {
"type": "string",
"description": "The name of the tool to invoke"
},
"arguments": {
"type": "string",
"description": "The arguments to the tool, encoded as a JSON string"
}
},
"required": ["name", "arguments"]
}
}
},
"required": ["invocations"]
}
}
```

Tool này nhận một danh sách các lời gọi (`invocations`), trong đó mỗi phần tử chứa tên của tool cần gọi và các tham số của nó (được mã hóa dưới dạng chuỗi JSON).

## Triển khai

Việc triển khai batch tool bao gồm hai hàm chính:

### Hàm run_batch

```
def run_batch(tool_input):
batch_output = []
for invocation in tool_input["invocations"]:
tool_name = invocation["name"]
args = json.loads(invocation["arguments"])

tool_output = run_tool(tool_name, args)
batch_output.append({"tool_name": tool_name, "output": tool_output})

return batch_output
```

Hàm này duyệt qua từng lời gọi, trích xuất tên tool cùng các tham số, gọi đúng tool tương ứng thông qua hàm `run_tool` có sẵn, rồi tổng hợp toàn bộ kết quả.

### Bổ sung vào run_tool

Bạn cũng cần thêm một nhánh xử lý vào hàm `run_tool` chính:

```
elif tool_name == "batch_tool":
return run_batch(tool_input)
```

Lưu ý rằng khác với các tool thông thường, bạn truyền trực tiếp `tool_input` mà không dùng toán tử giải nén (`**`), vì batch tool cần tự xử lý cấu trúc đầu vào thô.

## Kết quả

Khi bạn triển khai batch tool và chạy lại chính truy vấn tính ngày đó, thay vì thấy hai tool call riêng biệt trong nhật ký tin nhắn, bạn sẽ chỉ thấy một lệnh gọi duy nhất tới batch tool. Lệnh gọi đơn lẻ này chứa cả hai phép tính ngày dưới dạng các lời gọi con, giúp thực hiện song song các tác vụ một cách hiệu quả.

Batch tool đặc biệt hữu ích khi bạn có nhiều tác vụ độc lập có thể thực thi đồng thời. Bằng cách "đánh lừa" Claude sử dụng mô hình này, bạn có thể cải thiện đáng kể hiệu suất cho các quy trình gọi tool của mình.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này, chúng ta sẽ tìm hiểu cách chạy song song các tool call bằng cách triển khai một thứ gọi là batch tool. Trước tiên, mình muốn nhắc lại một điều đã đề cập ở phần trước trong học phần này. Bất cứ khi nào Claude trả về cho chúng ta các phần tool use bên trong một tin nhắn — tức là các yêu cầu gọi tool — thì hoàn toàn có thể có nhiều hơn một phần tool use trong cùng một tin nhắn duy nhất. Hãy xem nhanh ví dụ ở phía bên phải này. Nếu mình gửi một truy vấn ban đầu đại loại như "Ngày 12 tháng 3 cộng 50 ngày là ngày nào, và ngày 12 tháng 3 cộng 100 ngày là ngày nào?", thì về mặt lý thuyết Claude có thể trả về hai phần tool use riêng biệt ngay trong một tin nhắn.

**[00:39]** Phần thứ nhất sẽ tính ngày 12 tháng 3 cộng 50 ngày, còn phần thứ hai tính ngày 12 tháng 3 cộng 100 ngày. Đây là hai tác vụ hay hai tool call hoàn toàn có thể chạy song song. Chúng có thể được thực thi cùng một lúc mà không gặp bất kỳ trở ngại nào. Đôi khi Claude cũng sẽ cố gắng chạy song song như vậy, nhưng thực tế là một số phiên bản của Claude không chủ động gọi các tool song song nhiều như bạn mong muốn. Vì vậy, có một cách để chúng ta "đánh lừa" Claude một chút, đó là triển khai thêm một tool gọi là batch tool. Đây cũng là một tool được triển khai theo đúng cách tương tự như các tool khác.

**[01:17]** Điều đó có nghĩa là chúng ta vẫn phải viết một tool spec (đặc tả tool) và cũng cần tạo một hàm để xử lý mỗi khi tool đó được gọi. Cách dễ nhất để hiểu batch tool là đi thẳng vào phần triển khai. Vậy nên hãy bắt tay làm ngay nhé. Việc đầu tiên mình muốn làm là cho bạn xem điều gì xảy ra nếu chúng ta nhập đúng truy vấn mà mình vừa viết trong sơ đồ kia — tức là truy vấn ngày 12 tháng 3 cộng 50 ngày và cộng 100 ngày. Khi chạy thử, đôi lúc mình có thể thấy hai lệnh gọi song song, nhưng hầu như lúc nào cũng chỉ thấy hai lệnh gọi riêng lẻ. Cụ thể, khi nhận được kết quả trả về, nếu cuộn xuống một chút và xem nhật ký tin nhắn, bạn sẽ thấy ngay phần vai trò assistant ở đây.

**[01:59]** Tin nhắn này chỉ chứa một yêu cầu tool use cho phép tính ngày 12 tháng 3 cộng 50 ngày; sau đó mình gửi lại kết quả tool, và ngay bên dưới lại là một lệnh gọi thứ hai tách biệt cho cùng tool đó, lần này với 100 ngày. Rõ ràng là Claude đã không cố chạy song song các lệnh gọi này, dù nó hoàn toàn có thể làm vậy. Được rồi, sau khi đã thấy thực tế là nó không phải lúc nào cũng hoạt động đúng như kỳ vọng, hãy cùng xem cách chúng ta triển khai batch tool. Thứ đầu tiên chúng ta cần là một bản đặc tả (spec). Một lần nữa, mình đã chuẩn bị sẵn phần spec này cho bạn trong một ô code ở phía trên. Vì vậy, nếu bạn cuộn ngược lên ô code bắt đầu bằng các câu lệnh import datetime, mở rộng ô đó ra rồi kéo xuống tận cuối cùng.

**[02:43]** Đây chính là phần spec cho batch tool. Mình viết sẵn phần này cho bạn vì nếu cùng gõ lại từng dòng thì sẽ khá mất thời gian. Về bản chất, tool này cực kỳ đơn giản. Nó chỉ thông báo cho Claude biết rằng nó có thể chạy đồng thời nhiều tool call khác. Tham số đầu vào của tool là một danh sách có tên invocations. Bên trong danh sách này sẽ chứa nhiều đối tượng khác nhau, và mỗi đối tượng có tên của một tool khác cần gọi cùng với các tham số truyền vào cho tool đó. Vì vậy, chúng ta cần lấy từng đối tượng invocation này, duyệt qua chúng, tìm đúng từng tool được liệt kê và gọi từng tool với các tham số đã cung cấp.

**[03:23]** Một điểm nữa cần lưu ý ở đây là các tham số được mã hóa dưới dạng chuỗi JSON, nên chúng ta cũng sẽ phải thực hiện một bước phân tích cú pháp JSON nhỏ. Sau khi gọi xong từng tool đó, chúng ta sẽ tập hợp tất cả kết quả lại và trả về như thể đây là một lệnh gọi đơn lẻ tới một tool duy nhất là batch tool. Để mình chỉ cho bạn cách triển khai phần này. Được rồi, để bắt đầu, mình sẽ cuộn xuống tận cuối notebook một lần nữa, rồi kéo lên một chút để tìm chỗ chúng ta đặt toàn bộ code chạy tool. Ở đầu ô code, mình tìm hàm `run_tool` và thêm một nhánh xử lý nữa: nếu tên tool là batch tool, thì trả về kết quả khi gọi `run_batch` và truyền vào `tool_input`, lần này không dùng toán tử splat.

**[04:13]** Nghĩa là mình sẽ không đặt dấu sao sao, mà chỉ truyền trực tiếp `tool_input` vào thôi. Tiếp theo, mình sẽ định nghĩa hàm `run_batch` mới này ngay phía trên `run_tool`, nhận vào tham số `tool_input`. Bên trong hàm, chúng ta sẽ lặp qua tất cả các invocation khác nhau trong phần invocations của `tool_input`. Hãy nhớ lại cấu trúc của đối tượng này trong tool spec mà chúng ta vừa xem: bên trong mỗi đối tượng sẽ có tên tool (thuộc tính name) và một danh sách các tham số (thuộc tính arguments của invocation).

**[04:57]** Hãy nhớ lại điều mình vừa lưu ý lúc nãy: arguments được quy định trong JSON spec là một chuỗi mã hóa JSON, nên chúng ta cần parse chuỗi đó bằng hàm tải chuỗi JSON. Giờ chúng ta đã có đủ mọi thứ để chạy đúng tool với các tham số phù hợp, và ta có thể làm việc này bằng cách tái sử dụng ngay hàm `run_tool`. Hãy xem cách chúng ta thực hiện — đơn giản đến bất ngờ: ta lấy output của tool bằng cách gọi `run_tool`, truyền vào tên tool muốn chạy và các tham số của nó. Cuối cùng, chúng ta cần tổng hợp tất cả các kết quả đầu ra của từng tool này lại.

**[05:36]** Vì vậy, mình sẽ tạo một danh sách ở phía trên gọi là batch output và nối thêm kết quả vào đó. Chúng ta sẽ thêm tên tool cùng với phần output thu được từ nó. Cuối cùng ở bên dưới này, mình trả về batch output như vậy. Xong rồi đấy! Giờ chúng ta đã có một hàm để chạy nhiều tool khác chỉ bằng cách ủy quyền lại cho hàm đã có sẵn, nên việc triển khai hoàn toàn không khó chút nào. Hãy kiểm tra thử hàm này nhé.

**[06:18]** Vậy ở phần chạy hội thoại ngay tại đây, chúng ta chỉ cần đảm bảo đã thêm schema chạy batch vào — thực ra tôi nhớ tên của nó là batch tool schema. Xong rồi. Giờ là lúc chúng ta chạy thử nghiệm. Và nếu xem phần đầu ra log tin nhắn, hy vọng chúng ta sẽ thấy một yêu cầu gọi tool duy nhất. Thực tế đúng là như vậy. Hãy xem qua đoạn này nhé, nó thực sự khá thú vị. Chúng ta có tin nhắn ban đầu của người dùng. Sau đó là tin nhắn của assistant yêu cầu sử dụng một tool. Trong trường hợp này, nó yêu cầu dùng batch tool cùng các lệnh gọi (invocation) muốn chạy. Các tool con bên trong sẽ là một lệnh gọi tới add duration to date time và một lệnh gọi tới add duration to date time.

**[06:59]** Lệnh đầu tiên có duration là 50, lệnh thứ hai là 100. Vậy là chỉ bằng cách thêm tool này vào, chúng ta đã phần nào "đánh lừa" Claude gọi nhiều tool song song. Đây là một kỹ thuật mà tôi rất khuyên bạn nên ghi nhớ bất cứ khi nào bạn cần chạy nhiều tool cùng một lúc.

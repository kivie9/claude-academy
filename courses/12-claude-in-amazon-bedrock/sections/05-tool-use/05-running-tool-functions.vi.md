# 5.5 — Chạy các hàm tool

- **Khóa học:** Claude với Amazon Bedrock · **Chương 5:** Sử dụng tool (Tool use)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276762
- **Bản tiếng Anh gốc:** [`05-running-tool-functions.en.md`](./05-running-tool-functions.en.md)

---

Khi Claude phản hồi bằng một yêu cầu tool use, máy chủ của bạn cần thực sự chạy tool được yêu cầu và gửi lại kết quả. Bước này bao gồm việc trích xuất các phần tử tool use từ phản hồi của Claude, thực thi các hàm tương ứng và định dạng kết quả sao cho đúng.

## Xử lý nhiều yêu cầu tool

Claude có thể gửi nhiều phần tử tool use trong một phản hồi duy nhất. Mã nguồn của bạn cần xử lý trường hợp này một cách phòng vệ. Một tin nhắn của trợ lý có thể chứa một phần tử văn bản theo sau bởi một, hai, hoặc thậm chí nhiều phần tử tool use hơn nữa.

Luồng hoạt động diễn ra như sau: Claude gửi một yêu cầu kèm JSON schema, nhận phần tử tool use, sau đó máy chủ của bạn chạy tool và gửi lại phần tử tool result để Claude cung cấp phản hồi cuối cùng.

## Trích xuất các phần tử Tool Use

Đầu tiên, hãy tạo một hàm để xử lý tất cả các phần tử được trả về từ một yêu cầu chat:

```
def run_tools(parts):
tool_requests = [part for part in parts if "toolUse" in part]
tool_result_parts = []

for tool_request in tool_requests:
tool_use_id = tool_request["toolUse"]["toolUseId"]
tool_name = tool_request["toolUse"]["name"]
tool_input = tool_request["toolUse"]["input"]
```

Biểu thức comprehension này lọc danh sách các phần tử để chỉ giữ lại những dictionary có chứa khóa "toolUse", bỏ qua các phần tử văn bản.

## Chạy các tool thực tế

Tạo một hàm trợ giúp (helper function) để thực thi tool được yêu cầu:

```
def run_tool(tool_name, tool_input):
if tool_name == "get_current_datetime":
return get_current_datetime(**tool_input)
else:
raise Exception(f"Unknown tool name: {tool_name}")
```

Chi tiết quan trọng ở đây là sử dụng `**tool_input` để giải nén dictionary chứa các tham số truyền vào hàm tool của bạn. Claude luôn trả về các tham số dưới dạng một đối tượng dictionary, vì vậy bạn cần giải nén nó đúng cách.

## Tạo các phần tử Tool Result

Sau khi chạy tool, bạn cần định dạng phản hồi dưới dạng một phần tử tool result:

Các phần tử tool result yêu cầu ba thuộc tính chính:

- toolUseId - Phải khớp với ID của phần tử tool use ban đầu

- content - Đầu ra từ tool của bạn, được tuần tự hóa (serialize) thành chuỗi

- status - Một trong hai giá trị "success" hoặc "error"

## Hiểu về Tool Use ID

Hệ thống tool use ID trở nên quan trọng khi Claude yêu cầu chạy nhiều tool song song. Ví dụ, nếu Claude muốn chạy một tool máy tính hai lần:

Mỗi tool use được gán một ID duy nhất (chẳng hạn như "ab3" và "po9"), và các tool result của bạn phải bao gồm các ID tương ứng để Claude biết kết quả nào thuộc về yêu cầu nào.

## Xử lý lỗi

Hãy bọc phần thực thi tool trong các khối try-catch. Claude xử lý lỗi tool rất thông minh và có thể tự điều chỉnh cách tiếp cận nếu bạn trả về thông tin lỗi đầy đủ và phù hợp:

```
try:
tool_output = run_tool(tool_name, tool_input)
tool_result_part = {
"toolResult": {
"toolUseId": tool_use_id,
"content": [{"text": json.dumps(tool_output)}],
"status": "success"
}
}
except Exception as e:
tool_result_part = {
"toolResult": {
"toolUseId": tool_use_id,
"content": [{"text": f"Error: {e}"}],
"status": "error"
}
}
```

## Triển khai hoàn chỉnh

Dưới đây là hàm đầy đủ xử lý các yêu cầu tool và trả về kết quả đã được định dạng:

```
def run_tools(parts):
tool_requests = [part for part in parts if "toolUse" in part]
tool_result_parts = []

for tool_request in tool_requests:
tool_use_id = tool_request["toolUse"]["toolUseId"]
tool_name = tool_request["toolUse"]["name"]
tool_input = tool_request["toolUse"]["input"]

try:
tool_output = run_tool(tool_name, tool_input)
tool_result_part = {
"toolResult": {
"toolUseId": tool_use_id,
"content": [{"text": json.dumps(tool_output)}],
"status": "success"
}
}
except Exception as e:
tool_result_part = {
"toolResult": {
"toolUseId": tool_use_id,
"content": [{"text": f"Error: {e}"}],
"status": "error"
}
}

tool_result_parts.append(tool_result_part)

return tool_result_parts
```

Khi đã có các phần tử tool result, bạn có thể gửi chúng lại cho Claude trong yêu cầu chat tiếp theo, hoàn tất chu trình tool use.

---

## Phụ đề / Lời giảng Video

**[00:00]** Bước tiếp theo, chúng ta sẽ thực sự chạy một tool dựa trên phần tử tool use đã được gửi trả về. Nói cách khác, khi nhận được phản hồi ban đầu chứa một danh sách các phần tử, chúng ta sẽ tìm tất cả các phần tử tool use khác nhau dựa trên tiêu chí ngay tại đây, rồi chạy một trong các hàm tool của mình. Tuy nhiên, có một điểm nhỏ cần lưu ý mà mình muốn bạn nắm rõ. Đó là bất cứ khi nào Claude quyết định phản hồi và gửi lại một phần tử tool use, vẫn có khả năng Claude quyết định sử dụng nhiều tool song song cùng lúc. Vì vậy, chúng ta cần viết mã nguồn theo hướng phòng vệ một chút và giả định rằng khi Claude gửi lại phần tử tool use này, có thể sẽ có nhiều hơn một phần tử.

**[00:41]** Vì thế, khi nhận lại tin nhắn từ trợ lý, chúng ta có thể có một phần tử văn bản đứng đầu, rồi sau đó là một, hai, hoặc thậm chí nhiều phần tử tool use bên trong. Một lần nữa, chúng ta cần đảm bảo viết mã xử lý được cả trường hợp này. Được rồi, hãy quay lại Jupyter notebook của chúng ta. Chúng ta sẽ viết đoạn mã để trích xuất tất cả các phần tử tool use này, sau đó chạy tool tương ứng cho từng phần tử. Quay lại đây, mình sẽ tạo một ô (cell) mới và viết một hàm mới tên là run tools để nhận tất cả các phần tử trả về từ một yêu cầu chat. Hãy nhớ rằng bây giờ mỗi khi gọi chat, chúng ta sẽ nhận lại văn bản và danh sách parts.

**[01:21]** Tất cả những gì chúng ta cần làm là lấy danh sách parts đó và truyền vào hàm này. Sau đó bên trong hàm, chúng ta sẽ lặp qua danh sách parts và tìm tất cả các yêu cầu tool use nằm trong đó. Nói cách khác, chúng ta muốn trích xuất phần tử này và phần tử này, chứ không trích xuất phần tử văn bản. Để làm vậy, mình sẽ khai báo tool request bằng một biểu thức comprehension dạng part for part in parts if tool use in part. Nghĩa là nếu đối tượng dictionary của phần tử đó có chứa khóa tool use bên trong, thì đó chính là phần tử chúng ta quan tâm.

**[01:59]** Như vậy, chúng ta đang lấy ra toàn bộ các đối tượng có chứa chính xác khóa đó. Tiếp theo, mình sẽ tạo một danh sách để tích lũy dần tất cả các kết quả khác nhau, lát nữa chúng ta sẽ dùng đến nó. Sau đó, mình bắt đầu lặp qua tất cả các yêu cầu tool này với vòng lặp for tool request in tool request. Mình sẽ trích xuất tool use ID, tên tool và dữ liệu input để truyền vào tool. Vậy nên mình sẽ lấy tool use ID từ tool request với khóa tool use ID. Và để tiết kiệm chút thời gian, mình sẽ dán dòng đó xuống hai lần.

**[02:38]** Dòng tiếp theo, mình sẽ trích xuất tên tool. Sau đó cập nhật lại tên khóa ở vế bên phải. Nó không phải là tool name, đó không phải khóa chúng ta cần trích xuất. Thực tế khóa đó là name. Đấy mới là khóa chúng ta cần lấy ra. Vì vậy mình sẽ đảm bảo lấy đúng khóa name. Và cuối cùng, thứ cuối cùng chúng ta quan tâm là input. Vậy nên mình đặt biến là tool input và khóa đơn giản là input. Giờ để chắc chắn rằng chúng ta đang đi đúng hướng, mình sẽ nhanh chóng thêm một câu lệnh print nhỏ ở đây. Mình sẽ in ra thông báo đại ý là cần chạy tool có tên này với các tham số này. Sau đó mình sẽ kiểm thử bằng cách gọi hàm run tools với parts ở bên dưới.

**[03:17]** Mình sẽ chạy lại ô phía trên để lấy danh sách parts rồi kiểm thử đoạn này. Và kết quả trả về là: được rồi, tôi cần chạy tool get current day time, và đây là các tham số tôi muốn truyền vào. Trông rất ổn rồi đấy. Tiếp theo, mình sẽ tạo một hàm trợ giúp chịu trách nhiệm thực sự chạy tool. Ngay phía trên run tools, mình sẽ tạo một hàm riêng tên là run tool. Hàm này sẽ nhận vào tên tool cần chạy cùng với các tham số của nó. Bên trong hàm, mình sẽ viết một chuỗi câu lệnh if rất đơn giản — có nhiều cách khác nhau để làm việc này, nhưng ta cứ giữ cho đơn giản. Mình sẽ kiểm tra nếu tool name bằng với tên hàm get current date time của chúng ta.

**[04:00]** Nếu đó đúng là hàm mà Claude muốn chạy, thì mình sẽ return get current date time và truyền tool input vào bằng cú pháp ** với tool input. Có một điểm nhỏ cần lưu ý ở đây: bạn sẽ luôn nhận về một đối tượng chứa tất cả các tham số mà Claude muốn đưa vào hàm của bạn. Vì vậy bạn sẽ lấy dictionary đó và giải nén nó bằng ** để truyền vào hàm tool như mình đang minh họa ngay đây. Mình cũng sẽ xử lý trường hợp Claude có thể vô tình yêu cầu một tool không tồn tại. Thực ra Claude có lẽ sẽ không nhầm lẫn ở chỗ này đâu, mà khả năng cao hơn nhiều là chính bạn gõ nhầm ở đâu đó.

**[04:40]** Ví dụ, mình có thể lỡ bỏ quên từ time ở đây và chỉ viết get current date. Mà tên này lại cần phải khớp chính xác với tool schema thực tế của chúng ta. Vì vậy hoàn toàn có khả năng chính chúng ta sẽ gõ sai chính tả. Để xử lý trường hợp đó, mình chỉ cần thêm một nhánh else ở đây. Nếu rơi vào nhánh else và không tìm thấy tool cần chạy, mình sẽ ném ra một ngoại lệ (exception) với thông báo unknown tool name rồi in tên tool ra, nhớ dùng f-string nhé. Được rồi, giờ xuống phía dưới bên trong hàm run tools, mình sẽ thay thế câu lệnh print bằng việc gán tool output bằng kết quả gọi run tool với tool name và input truyền vào.

**[05:24]** Và bây giờ một lần nữa, hãy thử chạy ô này. Trước tiên chúng ta cần thêm một lệnh print để chắc chắn nhìn thấy được đầu ra. Xong rồi, giờ chạy nào. Tuyệt vời, trông rất ổn. Vậy là chúng ta đã lấy được thời gian hiện tại ngoài đời thực — lúc này chỗ mình thực tế đang là khoảng 12 giờ 24. Đến đây, chúng ta đã hoàn thành xong bước này: viết mã để gọi một hàm tool. Bây giờ, chúng ta cần lấy kết quả của hàm đó — bất kể đầu ra là gì, trong trường hợp này là thời gian hiện tại — và gửi lại cho Claude bên trong một thành phần gọi là phần tử tool result. Vậy hãy để mình chỉ cho bạn cách tạo các phần tử tool result này. Cấu trúc của phần tử tool result trông khá giống với các phần tử tool use mà chúng ta đã xem trước đó.

**[06:06]** Đây là các dictionary. Chúng sẽ có một key là tool result và bên trong chứa một vài thuộc tính khác nhau. Thuộc tính đầu tiên là tool use ID, tôi sẽ giải thích về phần này ngay sau đây. Thứ hai là content — đây đơn giản là kết quả đầu ra thu được khi chạy tool, và chúng ta sẽ serialize nó thành dạng chuỗi (string) phòng trường hợp hàm tool trả về dữ liệu như list hay dictionary. Vì vậy, hãy đảm bảo bạn chuyển kết quả đó thành chuỗi rồi đặt vào đây. Tiếp theo, chúng ta cũng cần cung cấp một cờ trạng thái (status) là success hoặc error. Việc xử lý lỗi ở đây thực sự rất quan trọng vì Claude khá thông minh trong việc gọi tool. Nếu Claude cố gọi tool và chúng ta trả về một lỗi cho nó, Claude có thể tự suy luận xem vấn đề nằm ở đâu, có thể nó sẽ điều chỉnh lại các đối số truyền vào và cuối cùng tìm ra cách sử dụng tool của bạn một cách chính xác.

**[06:53]** Vì vậy, chúng ta chắc chắn muốn thêm phần xử lý lỗi hợp lý ở đây và gắn trạng thái là success hoặc error. Bây giờ, hãy để tôi mô tả ngắn gọn ý nghĩa của tool use ID này, vì trước đó chúng ta đã thấy nó khi xem xét các phần tool use. Hãy nhớ rằng các phần tool use giống như đầu vào của chúng ta và chúng có một tool use ID; giờ đây, phần đầu ra — tức các tool result — cũng có một ID tương ứng. Cụ thể tác dụng của nó là như sau. Hãy nhớ lại điều tôi đã nói ở đầu video này: Claude có thể gửi cho chúng ta nhiều yêu cầu tool use trong cùng một tin nhắn. Giả sử chúng ta định nghĩa một tool có tên là calculator.

**[07:30]** Claude có thể quyết định cần chạy calculator đó hai lần song song để thực hiện hai phép tính khác nhau. Chẳng hạn, một phép tính là 10 cộng 10 và phép tính thứ hai là 30 cộng 30. Khi nhận được hai yêu cầu tool use này, cuối cùng chúng ta sẽ phải gửi lại hai tool result. Trong tình huống này, Claude sẽ khá khó để biết được kết quả nào trong hai kết quả khớp với yêu cầu ban đầu nào. Và đó chính là lúc ID phát huy tác dụng. Chúng ta cần đảm bảo rằng kết quả của phép tính 10 cộng 10 — giả sử có ID là 83 — cũng mang chính ID đó trong phần đầu ra, kèm theo giá trị kết quả tương ứng trong trường hợp này là 20.

**[08:09]** Và sau đó, kết quả của phép tính 30 cộng 30 với ID là P09 sẽ nằm ngay đây: P09 với đầu ra là 60. Tóm lại, mục đích duy nhất của key tool use ID ở đây chỉ là giúp Claude nhận biết kết quả nào ứng với yêu cầu nào. Được rồi, hãy quay lại notebook của chúng ta; với mỗi phần tool use nhận được, chúng ta sẽ tạo một trong các phần tool request này để cuối cùng gửi lại cho Claude. Quay trở lại trong notebook của tôi, tôi sẽ xóa câu lệnh print và tạo một tool result part — đó sẽ là một dictionary có key tool result.

**[08:46]** Và bên trong đó, chúng ta sẽ thêm tool use ID và content. Phần content này sẽ là một list chứa một dictionary với thuộc tính text là chuỗi JSON đã dump từ đầu ra của tool. Tôi cũng cần đảm bảo import thư viện json thật nhanh, việc này tôi sẽ làm ở đầu cell này. Cuối cùng, chúng ta cần cờ trạng thái status là success. Cách làm này đang giả định rằng mọi thứ luôn diễn ra suôn sẻ, nhưng hoàn toàn có khả năng một trong các hàm tool của chúng ta sẽ gặp lỗi theo cách nào đó.

**[09:25]** Vì vậy, để thực sự xử lý mọi tình huống

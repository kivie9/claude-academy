# 5.5 — Running tool functions
**Tiêu đề (VI):** Chạy các hàm tool
- **Khóa học:** Claude with Amazon Bedrock · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276762
- **Bản tiếng Anh nguyên gốc:** [`05-running-tool-functions.en.md`](./05-running-tool-functions.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When Claude responds with a tool use request, your server needs to actually run the requested tool and send the results back. This step involves extracting tool use parts from Claude's response, executing the appropriate functions, and formatting the results properly.

**VI:** Khi Claude phản hồi bằng một yêu cầu tool use, máy chủ của bạn cần thực sự chạy tool được yêu cầu và gửi lại kết quả. Bước này bao gồm việc trích xuất các phần tử tool use từ phản hồi của Claude, thực thi các hàm tương ứng và định dạng kết quả sao cho đúng.

## Handling Multiple Tool Requests
## Xử lý nhiều yêu cầu tool

> **EN:**
> Claude can send multiple tool use parts in a single response. Your code needs to handle this possibility defensively. An assistant message might contain a text part followed by one, two, or even more tool use parts.

**VI:** Claude có thể gửi nhiều phần tử tool use trong một phản hồi duy nhất. Mã nguồn của bạn cần xử lý trường hợp này một cách phòng vệ. Một tin nhắn của trợ lý có thể chứa một phần tử văn bản theo sau bởi một, hai, hoặc thậm chí nhiều phần tử tool use hơn nữa.

> **EN:**
> The flow works like this: Claude sends a request with JSON schema, receives a tool use part, then your server runs the tool and sends back a tool result part for Claude to provide a final response.

**VI:** Luồng hoạt động diễn ra như sau: Claude gửi một yêu cầu kèm JSON schema, nhận phần tử tool use, sau đó máy chủ của bạn chạy tool và gửi lại phần tử tool result để Claude cung cấp phản hồi cuối cùng.

## Extracting Tool Use Parts
## Trích xuất các phần tử Tool Use

> **EN:**
> First, create a function to process all the parts returned from a chat request:

**VI:** Đầu tiên, hãy tạo một hàm để xử lý tất cả các phần tử được trả về từ một yêu cầu chat:

```
def run_tools(parts):
tool_requests = [part for part in parts if "toolUse" in part]
tool_result_parts = []

for tool_request in tool_requests:
tool_use_id = tool_request["toolUse"]["toolUseId"]
tool_name = tool_request["toolUse"]["name"]
tool_input = tool_request["toolUse"]["input"]
```

> **EN:**
> This comprehension filters the parts list to only include dictionaries that contain a "toolUse" key, ignoring text parts.

**VI:** Biểu thức comprehension này lọc danh sách các phần tử để chỉ giữ lại những dictionary có chứa khóa "toolUse", bỏ qua các phần tử văn bản.

## Running the Actual Tools
## Chạy các tool thực tế

> **EN:**
> Create a helper function to execute the requested tool:

**VI:** Tạo một hàm trợ giúp (helper function) để thực thi tool được yêu cầu:

```
def run_tool(tool_name, tool_input):
if tool_name == "get_current_datetime":
return get_current_datetime(**tool_input)
else:
raise Exception(f"Unknown tool name: {tool_name}")
```

> **EN:**
> The key detail here is using `**tool_input` to splat the dictionary of arguments into your tool function. Claude always returns arguments as a dictionary object, so you need to unpack it properly.

**VI:** Chi tiết quan trọng ở đây là sử dụng `**tool_input` để giải nén dictionary chứa các tham số truyền vào hàm tool của bạn. Claude luôn trả về các tham số dưới dạng một đối tượng dictionary, vì vậy bạn cần giải nén nó đúng cách.

## Creating Tool Result Parts
## Tạo các phần tử Tool Result

> **EN:**
> After running a tool, you need to format the response as a tool result part:

**VI:** Sau khi chạy tool, bạn cần định dạng phản hồi dưới dạng một phần tử tool result:

> **EN:**
> Tool result parts require three key properties:

**VI:** Các phần tử tool result yêu cầu ba thuộc tính chính:

> **EN:**
> - toolUseId - Must match the original tool use part's ID

**VI:** - toolUseId - Phải khớp với ID của phần tử tool use ban đầu

> **EN:**
> - content - The output from your tool, serialized as a string

**VI:** - content - Đầu ra từ tool của bạn, được tuần tự hóa (serialize) thành chuỗi

> **EN:**
> - status - Either "success" or "error"

**VI:** - status - Một trong hai giá trị "success" hoặc "error"

## Understanding Tool Use IDs
## Hiểu về Tool Use ID

> **EN:**
> The tool use ID system becomes important when Claude requests multiple tools in parallel. For example, if Claude wants to run a calculator tool twice:

**VI:** Hệ thống tool use ID trở nên quan trọng khi Claude yêu cầu chạy nhiều tool song song. Ví dụ, nếu Claude muốn chạy một tool máy tính hai lần:

> **EN:**
> Each tool use gets a unique ID (like "ab3" and "po9"), and your tool results must include the matching IDs so Claude knows which result corresponds to which request.

**VI:** Mỗi tool use được gán một ID duy nhất (chẳng hạn như "ab3" và "po9"), và các tool result của bạn phải bao gồm các ID tương ứng để Claude biết kết quả nào thuộc về yêu cầu nào.

## Error Handling
## Xử lý lỗi

> **EN:**
> Wrap your tool execution in try-catch blocks. Claude is intelligent about tool errors and might adjust its approach if you return proper error information:

**VI:** Hãy bọc phần thực thi tool trong các khối try-catch. Claude xử lý lỗi tool rất thông minh và có thể tự điều chỉnh cách tiếp cận nếu bạn trả về thông tin lỗi đầy đủ và phù hợp:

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

## Complete Implementation
## Triển khai hoàn chỉnh

> **EN:**
> Here's the full function that processes tool requests and returns formatted results:

**VI:** Dưới đây là hàm đầy đủ xử lý các yêu cầu tool và trả về kết quả đã được định dạng:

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

> **EN:**
> Once you have the tool result parts, you can send them back to Claude in your next chat request, completing the tool use cycle.

**VI:** Khi đã có các phần tử tool result, bạn có thể gửi chúng lại cho Claude trong yêu cầu chat tiếp theo, hoàn tất chu trình tool use.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** On to the next step where we are going to actually run a tool using a tool use part that was sent back to us. So in other words, when we get that initial response back that contains a list of parts, we're going to find all the different tool use parts based upon this criteria right here. We're going to run one of our different tool functions. Now there is just one little gotcha here that I want you to be aware of. You see, whenever Claude decides to respond back to us and send back a tool use part, there is a potential that Claude might decide to use multiple tools in parallel. So we need to write our code to be a little bit defensive here and assume that when Claude sends us back this tool use part, there might be more than one.

**VI [00:00]:** Bước tiếp theo, chúng ta sẽ thực sự chạy một tool dựa trên phần tử tool use đã được gửi trả về. Nói cách khác, khi nhận được phản hồi ban đầu chứa một danh sách các phần tử, chúng ta sẽ tìm tất cả các phần tử tool use khác nhau dựa trên tiêu chí ngay tại đây, rồi chạy một trong các hàm tool của mình. Tuy nhiên, có một điểm nhỏ cần lưu ý mà mình muốn bạn nắm rõ. Đó là bất cứ khi nào Claude quyết định phản hồi và gửi lại một phần tử tool use, vẫn có khả năng Claude quyết định sử dụng nhiều tool song song cùng lúc. Vì vậy, chúng ta cần viết mã nguồn theo hướng phòng vệ một chút và giả định rằng khi Claude gửi lại phần tử tool use này, có thể sẽ có nhiều hơn một phần tử.

> **EN [00:41]:** So when we get that assistant message back, we might have a leading text part and then there might be maybe one or two or potentially even more tool use parts in there as well. So again, we just want to make sure we write code to handle this case as well. All right, let's go back over to our Jupyter notebook. We're going to write out some code that's going to extract all these different tool use parts and then run the appropriate tool for each one. Okay, so back over here, I'm going to make a new cell and I'll write out a new function called run tools and that's going to receive all the different parts that we get back from a chat request. So remember whenever we call chat now, we're going to get back text and parts.

**VI [00:41]:** Vì thế, khi nhận lại tin nhắn từ trợ lý, chúng ta có thể có một phần tử văn bản đứng đầu, rồi sau đó là một, hai, hoặc thậm chí nhiều phần tử tool use bên trong. Một lần nữa, chúng ta cần đảm bảo viết mã xử lý được cả trường hợp này. Được rồi, hãy quay lại Jupyter notebook của chúng ta. Chúng ta sẽ viết đoạn mã để trích xuất tất cả các phần tử tool use này, sau đó chạy tool tương ứng cho từng phần tử. Quay lại đây, mình sẽ tạo một ô (cell) mới và viết một hàm mới tên là run tools để nhận tất cả các phần tử trả về từ một yêu cầu chat. Hãy nhớ rằng bây giờ mỗi khi gọi chat, chúng ta sẽ nhận lại văn bản và danh sách parts.

> **EN [01:21]:** All we have to do is take parts right there and feed it into this function. Then inside this function, we're going to iterate over that parts list and find all the different tool use requests inside there. So in other words, we want to extract this part and this part and not extract the text part. To do so, I will say tool request is going to be a comprehension with part for part in parts if tool use in part. So in other words, if the part object of that dictionary has the key tool use inside of it, that is a part that we care about.

**VI [01:21]:** Tất cả những gì chúng ta cần làm là lấy danh sách parts đó và truyền vào hàm này. Sau đó bên trong hàm, chúng ta sẽ lặp qua danh sách parts và tìm tất cả các yêu cầu tool use nằm trong đó. Nói cách khác, chúng ta muốn trích xuất phần tử này và phần tử này, chứ không trích xuất phần tử văn bản. Để làm vậy, mình sẽ khai báo tool request bằng một biểu thức comprehension dạng part for part in parts if tool use in part. Nghĩa là nếu đối tượng dictionary của phần tử đó có chứa khóa tool use bên trong, thì đó chính là phần tử chúng ta quan tâm.

> **EN [01:59]:** So we are grabbing all the objects that have that key right there specifically. Then after that, I'm going to make a list that we're going to build up over time. Of all the different results, we'll use that in a little bit. And then I will start to iterate over all these different tool requests for tool request in tool request. I'm going to extract out the tool use ID, the name and the input to send into the tool. So I will get tool use ID from tool request tool use ID. And to save a little time, I'm going to paste that down twice.

**VI [01:59]:** Như vậy, chúng ta đang lấy ra toàn bộ các đối tượng có chứa chính xác khóa đó. Tiếp theo, mình sẽ tạo một danh sách để tích lũy dần tất cả các kết quả khác nhau, lát nữa chúng ta sẽ dùng đến nó. Sau đó, mình bắt đầu lặp qua tất cả các yêu cầu tool này với vòng lặp for tool request in tool request. Mình sẽ trích xuất tool use ID, tên tool và dữ liệu input để truyền vào tool. Vậy nên mình sẽ lấy tool use ID từ tool request với khóa tool use ID. Và để tiết kiệm chút thời gian, mình sẽ dán dòng đó xuống hai lần.

> **EN [02:38]:** The next one, I'm going to extract out the tool name. Then update the key on the right hand side. It's not tool name. That's not the key that we need to extract. So it's actually name. That's what the key is right there that we need to get out. So I will make sure I get name. And then finally, the last one we care about is the input. So the tool input and the key is simply input. Now, just to make sure that we are going down the right path, I'm going to add in a little print statement here really quickly. So I'm going to print out. I need to run this given tool name with these given arguments. Then I'm going to test this by calling down here run tools with parts . .

**VI [02:38]:** Dòng tiếp theo, mình sẽ trích xuất tên tool. Sau đó cập nhật lại tên khóa ở vế bên phải. Nó không phải là tool name, đó không phải khóa chúng ta cần trích xuất. Thực tế khóa đó là name. Đấy mới là khóa chúng ta cần lấy ra. Vì vậy mình sẽ đảm bảo lấy đúng khóa name. Và cuối cùng, thứ cuối cùng chúng ta quan tâm là input. Vậy nên mình đặt biến là tool input và khóa đơn giản là input. Giờ để chắc chắn rằng chúng ta đang đi đúng hướng, mình sẽ nhanh chóng thêm một câu lệnh print nhỏ ở đây. Mình sẽ in ra thông báo đại ý là cần chạy tool có tên này với các tham số này. Sau đó mình sẽ kiểm thử bằng cách gọi hàm run tools với parts ở bên dưới.

> **EN [03:17]:** I'll make sure I rerun the cell above to get a list of parts and then test this out. And I get, all right, I need to run the tool get current day time. And here are the arguments I want to pass into it. Well, that definitely looks good. Next up, I'm going to make a helper function, which is going to be responsible for actually running the tool. So right above run tools, I'm going to make a separate function called run tool. This will take in the name, the tool to run and the arguments to it as well. And then inside of here, I'll put in a very simple series of if statements, many different ways we can do this, but we'll keep it simple. I'll say if tool name is equal to our get current date time function.

**VI [03:17]:** Mình sẽ chạy lại ô phía trên để lấy danh sách parts rồi kiểm thử đoạn này. Và kết quả trả về là: được rồi, tôi cần chạy tool get current day time, và đây là các tham số tôi muốn truyền vào. Trông rất ổn rồi đấy. Tiếp theo, mình sẽ tạo một hàm trợ giúp chịu trách nhiệm thực sự chạy tool. Ngay phía trên run tools, mình sẽ tạo một hàm riêng tên là run tool. Hàm này sẽ nhận vào tên tool cần chạy cùng với các tham số của nó. Bên trong hàm, mình sẽ viết một chuỗi câu lệnh if rất đơn giản — có nhiều cách khác nhau để làm việc này, nhưng ta cứ giữ cho đơn giản. Mình sẽ kiểm tra nếu tool name bằng với tên hàm get current date time của chúng ta.

> **EN [04:00]:** So if that is the function that Claude wants to run, then I will return get current date time. And I will pass in tool input with star star tool input. So little gotcha here, just something to be aware of, you're always going to get back an object containing all the different arguments that Claude wants to shove into your function. So you're going to take that dictionary and you're going to splat it in with star star into your tool function as I'm showing right here. I'm going to also handle the case where Claude might mistakenly try to ask for a tool that doesn't exist. Now Claude is probably not going to make a mistake here. It's actually much more likely that you are going to make a typo somewhere.

**VI [04:00]:** Nếu đó đúng là hàm mà Claude muốn chạy, thì mình sẽ return get current date time và truyền tool input vào bằng cú pháp ** với tool input. Có một điểm nhỏ cần lưu ý ở đây: bạn sẽ luôn nhận về một đối tượng chứa tất cả các tham số mà Claude muốn đưa vào hàm của bạn. Vì vậy bạn sẽ lấy dictionary đó và giải nén nó bằng ** để truyền vào hàm tool như mình đang minh họa ngay đây. Mình cũng sẽ xử lý trường hợp Claude có thể vô tình yêu cầu một tool không tồn tại. Thực ra Claude có lẽ sẽ không nhầm lẫn ở chỗ này đâu, mà khả năng cao hơn nhiều là chính bạn gõ nhầm ở đâu đó.

> **EN [04:40]:** For example, I might leave off the word time on here and put in just get current date. And this name needs to match up with our actual tool schema. So entirely possible that we're going to make a typo ourselves. And to handle that case, I'm just going to put in an else here. So if I fall into the else case and I don't find the tool to run, I will raise an exception with unknown tool name and then print out the tool name and make sure that I make that a f string. Okay, so now down here inside of our run tools function, I will replace the print statement and I'll say tool output is run tool with tool name and the input to it.

**VI [04:40]:** Ví dụ, mình có thể lỡ bỏ quên từ time ở đây và chỉ viết get current date. Mà tên này lại cần phải khớp chính xác với tool schema thực tế của chúng ta. Vì vậy hoàn toàn có khả năng chính chúng ta sẽ gõ sai chính tả. Để xử lý trường hợp đó, mình chỉ cần thêm một nhánh else ở đây. Nếu rơi vào nhánh else và không tìm thấy tool cần chạy, mình sẽ ném ra một ngoại lệ (exception) với thông báo unknown tool name rồi in tên tool ra, nhớ dùng f-string nhé. Được rồi, giờ xuống phía dưới bên trong hàm run tools, mình sẽ thay thế câu lệnh print bằng việc gán tool output bằng kết quả gọi run tool với tool name và input truyền vào.

> **EN [05:24]:** And now once again, let's try to run the cell. We need to do a print first. Let's make sure we actually see the output. There we go. So now run that. And all right, that looks good. So we got the current time right now in real life. For me, it is 1224 roughly in fact. So at this point, we have achieved this step right here. We have written out some code to call a tool function. So now we need to take the result of that function, whatever the output was in our case, the current time. And we need to send it back to Claude inside of something called a tool result part. So let me show you how we create these tool result parts. Okay, the tool result part looks a little bit like the tool use parts we looked at previously.

**VI [05:24]:** Và bây giờ một lần nữa, hãy thử chạy ô này. Trước tiên chúng ta cần thêm một lệnh print để chắc chắn nhìn thấy được đầu ra. Xong rồi, giờ chạy nào. Tuyệt vời, trông rất ổn. Vậy là chúng ta đã lấy được thời gian hiện tại ngoài đời thực — lúc này chỗ mình thực tế đang là khoảng 12 giờ 24. Đến đây, chúng ta đã hoàn thành xong bước này: viết mã để gọi một hàm tool. Bây giờ, chúng ta cần lấy kết quả của hàm đó — bất kể đầu ra là gì, trong trường hợp này là thời gian hiện tại — và gửi lại cho Claude bên trong một thành phần gọi là phần tử tool result. Vậy hãy để mình chỉ cho bạn cách tạo các phần tử tool result này. Cấu trúc của phần tử tool result trông khá giống với các phần tử tool use mà chúng ta đã xem trước đó.

> **EN [06:06]:** So these are dictionaries. They're going to have a tool result key and inside a couple of different properties. The first is the tool use ID. And I'm going to tell you about that in just a moment. The second is content that's going to be simply the output that we got from running our tool and we're going to serialize it as a string just in case our tool function end up returning something like a list or a dictionary. So we're going to make sure we turn that into a string and put it right there. Then we're going to also provide a status flag of either success or air. Now it really is important to do air handling here because Claude is rather intelligent when it comes to calling tools. If Claude tries to call the tool and we end up returning an air to it , Claude might try to figure out what's going wrong and maybe it'll adjust the argument that it is providing and eventually figure out how to correctly use your tool.

**VI [06:06]:** Đây là các dictionary. Chúng sẽ có một key là tool result và bên trong chứa một vài thuộc tính khác nhau. Thuộc tính đầu tiên là tool use ID, tôi sẽ giải thích về phần này ngay sau đây. Thứ hai là content — đây đơn giản là kết quả đầu ra thu được khi chạy tool, và chúng ta sẽ serialize nó thành dạng chuỗi (string) phòng trường hợp hàm tool trả về dữ liệu như list hay dictionary. Vì vậy, hãy đảm bảo bạn chuyển kết quả đó thành chuỗi rồi đặt vào đây. Tiếp theo, chúng ta cũng cần cung cấp một cờ trạng thái (status) là success hoặc error. Việc xử lý lỗi ở đây thực sự rất quan trọng vì Claude khá thông minh trong việc gọi tool. Nếu Claude cố gọi tool và chúng ta trả về một lỗi cho nó, Claude có thể tự suy luận xem vấn đề nằm ở đâu, có thể nó sẽ điều chỉnh lại các đối số truyền vào và cuối cùng tìm ra cách sử dụng tool của bạn một cách chính xác.

> **EN [06:53]:** So we do want to make sure that we put in some reasonable air handling here and add in that status of either success or air. So now let me very briefly describe what this tool use ID is all about because we saw this previously when we are looking at the tool use parts. So remember, these are kind of like our inputs, they had a tool use ID and now the outputs, the tool results have an ID as well. So here's what they are all about. Remember what I told you at the start of this video. Claude can potentially give us multiple tool use requests inside of a single message. So let's imagine a scenario in which we define a tool called calculator.

**VI [06:53]:** Vì vậy, chúng ta chắc chắn muốn thêm phần xử lý lỗi hợp lý ở đây và gắn trạng thái là success hoặc error. Bây giờ, hãy để tôi mô tả ngắn gọn ý nghĩa của tool use ID này, vì trước đó chúng ta đã thấy nó khi xem xét các phần tool use. Hãy nhớ rằng các phần tool use giống như đầu vào của chúng ta và chúng có một tool use ID; giờ đây, phần đầu ra — tức các tool result — cũng có một ID tương ứng. Cụ thể tác dụng của nó là như sau. Hãy nhớ lại điều tôi đã nói ở đầu video này: Claude có thể gửi cho chúng ta nhiều yêu cầu tool use trong cùng một tin nhắn. Giả sử chúng ta định nghĩa một tool có tên là calculator.

> **EN [07:30]:** Claude might decide that it needs to run that calculator twice in parallel to execute two different operations. Maybe one is evaluating 10 plus 10 and the second is 30 plus 30. So when we receive these two tool use requests, we're going to eventually have to send back to tool results. And on this scenario, it would be kind of hard for Claude to figure out which of these two results match up with the two original requests. And that's where the ID comes in. So we need to make sure that the result of this operation of 10 plus 10, which might have an ID of 83, has that same ID in the output as well with the appropriate output of , in this case, 20.

**VI [07:30]:** Claude có thể quyết định cần chạy calculator đó hai lần song song để thực hiện hai phép tính khác nhau. Chẳng hạn, một phép tính là 10 cộng 10 và phép tính thứ hai là 30 cộng 30. Khi nhận được hai yêu cầu tool use này, cuối cùng chúng ta sẽ phải gửi lại hai tool result. Trong tình huống này, Claude sẽ khá khó để biết được kết quả nào trong hai kết quả khớp với yêu cầu ban đầu nào. Và đó chính là lúc ID phát huy tác dụng. Chúng ta cần đảm bảo rằng kết quả của phép tính 10 cộng 10 — giả sử có ID là 83 — cũng mang chính ID đó trong phần đầu ra, kèm theo giá trị kết quả tương ứng trong trường hợp này là 20.

> **EN [08:09]:** And then the result of 30 plus 30 with an ID of P09 might be right here, P09 with an output of 60. So in short, the entire goal of this tool use ID key inside of here is just to help Claude identify which result is which. All right, let's go back over to our notebook and for every tool use part we got, we are going to generate one of these different tool request parts that will eventually be sent back over to Claude. Back inside of my notebook, I'm going to remove the print statement and make a tool result part that will be a dictionary that has a tool result key.

**VI [08:09]:** Và sau đó, kết quả của phép tính 30 cộng 30 với ID là P09 sẽ nằm ngay đây: P09 với đầu ra là 60. Tóm lại, mục đích duy nhất của key tool use ID ở đây chỉ là giúp Claude nhận biết kết quả nào ứng với yêu cầu nào. Được rồi, hãy quay lại notebook của chúng ta; với mỗi phần tool use nhận được, chúng ta sẽ tạo một trong các phần tool request này để cuối cùng gửi lại cho Claude. Quay trở lại trong notebook của tôi, tôi sẽ xóa câu lệnh print và tạo một tool result part — đó sẽ là một dictionary có key tool result.

> **EN [08:46]:** And inside of here, we will add in tool use ID content. That will be a list with a dictionary in there with a text of JSON dump string with the tool output. And I need to make sure I import JSON really quickly, which I will do at the top of this cell. And then finally, we need our status flag of success. Now, this is assuming that everything always goes perfectly, but it's entirely possible that one of our tool functions might fail in some way.

**VI [08:46]:** Và bên trong đó, chúng ta sẽ thêm tool use ID và content. Phần content này sẽ là một list chứa một dictionary với thuộc tính text là chuỗi JSON đã dump từ đầu ra của tool. Tôi cũng cần đảm bảo import thư viện json thật nhanh, việc này tôi sẽ làm ở đầu cell này. Cuối cùng, chúng ta cần cờ trạng thái status là success. Cách làm này đang giả định rằng mọi thứ luôn diễn ra suôn sẻ, nhưng hoàn toàn có khả năng một trong các hàm tool của chúng ta sẽ gặp lỗi theo cách nào đó.

> **EN [09:25]:** So to really handle things

**VI [09:25]:** Vì vậy, để thực sự xử lý mọi tình huống

# 5.9 — Batch tool use
**Tiêu đề (VI):** Sử dụng batch tool
- **Khóa học:** Claude with Amazon Bedrock · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276766
- **Bản tiếng Anh nguyên gốc:** [`09-batch-tool-use.en.md`](./09-batch-tool-use.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude can natively run multiple tools at the same time, but some versions don't take advantage of this as much as you might wish. You can greatly increase the chances of Claude making multiple tool calls in a single message by implementing a batch tool.

**VI:** Claude có sẵn khả năng chạy nhiều tool cùng lúc, nhưng một số phiên bản chưa tận dụng tốt tính năng này như bạn mong muốn. Bạn có thể tăng đáng kể khả năng Claude thực hiện nhiều tool call trong một tin nhắn bằng cách triển khai một batch tool.

> **EN:**
> When Claude sends back tool use parts in a message, there can be more than one tool request in a single response. For example, if you ask "What is March 12th, 2025 + 50 days? Also, what is March 12th, 2025 + 100 days?", Claude could theoretically send back two separate tool use parts - one for each calculation. These operations are completely parallelizable since they don't depend on each other.

**VI:** Khi Claude trả về các phần tool use trong một tin nhắn, có thể có nhiều hơn một yêu cầu gọi tool trong cùng một phản hồi. Ví dụ, nếu bạn hỏi "Ngày 12 tháng 3 năm 2025 cộng 50 ngày là ngày nào? Ngoài ra, ngày 12 tháng 3 năm 2025 cộng 100 ngày là ngày nào?", về mặt lý thuyết Claude có thể trả về hai phần tool use riêng biệt — mỗi phần cho một phép tính. Các tác vụ này hoàn toàn có thể chạy song song vì chúng không phụ thuộc vào nhau.

> **EN:**
> However, Claude doesn't always try to parallelize tool calls as much as you'd expect. Instead of making both calls simultaneously, it often makes them sequentially, which is less efficient.

**VI:** Tuy nhiên, Claude không phải lúc nào cũng chủ động chạy song song các tool call nhiều như bạn kỳ vọng. Thay vì thực hiện cả hai lệnh gọi cùng lúc, nó thường gọi tuần tự từng lệnh một, khiến hiệu quả kém hơn.

## How the Batch Tool Works
## Cách hoạt động của Batch Tool

> **EN:**
> The batch tool is implemented just like any other tool - you need a tool specification and a function to handle when it gets called. The key idea is to create a tool that can invoke multiple other tools simultaneously.

**VI:** Batch tool được triển khai giống như bất kỳ tool nào khác — bạn cần một tool specification (đặc tả tool) và một hàm xử lý khi tool đó được gọi. Ý tưởng cốt lõi là tạo ra một tool có thể kích hoạt đồng thời nhiều tool khác.

> **EN:**
> Here's the basic structure of the batch tool specification:

**VI:** Dưới đây là cấu trúc cơ bản của đặc tả batch tool:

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

> **EN:**
> The tool takes a list of invocations, where each invocation contains the name of a tool to call and its arguments (encoded as a JSON string).

**VI:** Tool này nhận một danh sách các lời gọi (`invocations`), trong đó mỗi phần tử chứa tên của tool cần gọi và các tham số của nó (được mã hóa dưới dạng chuỗi JSON).

## Implementation
## Triển khai

> **EN:**
> The batch tool implementation involves two main functions:

**VI:** Việc triển khai batch tool bao gồm hai hàm chính:

### The run_batch Function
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

> **EN:**
> This function loops through each invocation, extracts the tool name and arguments, calls the appropriate tool using the existing `run_tool` function, and collects all the results.

**VI:** Hàm này duyệt qua từng lời gọi, trích xuất tên tool cùng các tham số, gọi đúng tool tương ứng thông qua hàm `run_tool` có sẵn, rồi tổng hợp toàn bộ kết quả.

### Adding to run_tool
### Bổ sung vào run_tool

> **EN:**
> You also need to add a case to your main `run_tool` function:

**VI:** Bạn cũng cần thêm một nhánh xử lý vào hàm `run_tool` chính:

```
elif tool_name == "batch_tool":
return run_batch(tool_input)
```

> **EN:**
> Note that unlike other tools, you pass `tool_input` directly without using the splat operator (`**`), since the batch tool needs to handle the raw input structure.

**VI:** Lưu ý rằng khác với các tool thông thường, bạn truyền trực tiếp `tool_input` mà không dùng toán tử giải nén (`**`), vì batch tool cần tự xử lý cấu trúc đầu vào thô.

## Results
## Kết quả

> **EN:**
> When you implement the batch tool and run the same date calculation query, instead of seeing two separate tool calls in the message log, you'll see a single call to the batch tool. This single call contains both date calculations as sub-invocations, effectively parallelizing the operations.

**VI:** Khi bạn triển khai batch tool và chạy lại chính truy vấn tính ngày đó, thay vì thấy hai tool call riêng biệt trong nhật ký tin nhắn, bạn sẽ chỉ thấy một lệnh gọi duy nhất tới batch tool. Lệnh gọi đơn lẻ này chứa cả hai phép tính ngày dưới dạng các lời gọi con, giúp thực hiện song song các tác vụ một cách hiệu quả.

> **EN:**
> The batch tool is particularly useful when you have multiple independent operations that can be executed simultaneously. By "tricking" Claude into using this pattern, you can significantly improve the efficiency of your tool-calling workflows.

**VI:** Batch tool đặc biệt hữu ích khi bạn có nhiều tác vụ độc lập có thể thực thi đồng thời. Bằng cách "đánh lừa" Claude sử dụng mô hình này, bạn có thể cải thiện đáng kể hiệu suất cho các quy trình gọi tool của mình.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, we're going to take a look at how we can parallelize tool calls by implementing something called a batch tool. Now, I first want to begin by reminding you something I told you about earlier on inside this module. Whenever Claude sends us back some tool use parts inside of a message , so essentially tool requests, there can potentially be more than one tool use part inside of one single message. So take this example I have on the right hand side really quickly. If I sent in an initial query of something like what is March 12 plus 50 days, also what is March 12 plus 100 days, then Claude in theory could send us back two separate tool use parts inside of one single message.

**VI [00:00]:** Trong video này, chúng ta sẽ tìm hiểu cách chạy song song các tool call bằng cách triển khai một thứ gọi là batch tool. Trước tiên, mình muốn nhắc lại một điều đã đề cập ở phần trước trong học phần này. Bất cứ khi nào Claude trả về cho chúng ta các phần tool use bên trong một tin nhắn — tức là các yêu cầu gọi tool — thì hoàn toàn có thể có nhiều hơn một phần tool use trong cùng một tin nhắn duy nhất. Hãy xem nhanh ví dụ ở phía bên phải này. Nếu mình gửi một truy vấn ban đầu đại loại như "Ngày 12 tháng 3 cộng 50 ngày là ngày nào, và ngày 12 tháng 3 cộng 100 ngày là ngày nào?", thì về mặt lý thuyết Claude có thể trả về hai phần tool use riêng biệt ngay trong một tin nhắn.

> **EN [00:39]:** The first one might try to calculate March 12 plus 50 days and the second one March 12 plus 100. These are two operations or two tool calls that are absolutely parallelizable. They can be executed at the same time without any issue whatsoever. Now Claude, sometimes we'll try to do this in parallel, but it turns out that some versions of Claude don't try to call tools in parallel quite as much as you might wish. So there's a way that we can kind of trick Claude and that is by implementing another tool called the batch tool. This is another tool that we implemented in the exact same way as the others.

**VI [00:39]:** Phần thứ nhất sẽ tính ngày 12 tháng 3 cộng 50 ngày, còn phần thứ hai tính ngày 12 tháng 3 cộng 100 ngày. Đây là hai tác vụ hay hai tool call hoàn toàn có thể chạy song song. Chúng có thể được thực thi cùng một lúc mà không gặp bất kỳ trở ngại nào. Đôi khi Claude cũng sẽ cố gắng chạy song song như vậy, nhưng thực tế là một số phiên bản của Claude không chủ động gọi các tool song song nhiều như bạn mong muốn. Vì vậy, có một cách để chúng ta "đánh lừa" Claude một chút, đó là triển khai thêm một tool gọi là batch tool. Đây cũng là một tool được triển khai theo đúng cách tương tự như các tool khác.

> **EN [01:17]:** That means that we still have to write out a tool spec and we also have to make some kind of function to handle whenever that tool gets called. Now the easiest way to understand the batch tool is to just walk through the implementation. So let's do that right away. The first thing I want to do is show you what happens if we put in that exact query that I just wrote out inside of that diagram. So what happens if we put in that March 12 plus 50 and plus 100. If I run this, I sometimes might see two parallel calls, but almost always I'm going to see two separate calls. So when I get some output back, if I scroll down a little bit and look at the message log, I will see in fact that I've got roll of assistant right here.

**VI [01:17]:** Điều đó có nghĩa là chúng ta vẫn phải viết một tool spec (đặc tả tool) và cũng cần tạo một hàm để xử lý mỗi khi tool đó được gọi. Cách dễ nhất để hiểu batch tool là đi thẳng vào phần triển khai. Vậy nên hãy bắt tay làm ngay nhé. Việc đầu tiên mình muốn làm là cho bạn xem điều gì xảy ra nếu chúng ta nhập đúng truy vấn mà mình vừa viết trong sơ đồ kia — tức là truy vấn ngày 12 tháng 3 cộng 50 ngày và cộng 100 ngày. Khi chạy thử, đôi lúc mình có thể thấy hai lệnh gọi song song, nhưng hầu như lúc nào cũng chỉ thấy hai lệnh gọi riêng lẻ. Cụ thể, khi nhận được kết quả trả về, nếu cuộn xuống một chút và xem nhật ký tin nhắn, bạn sẽ thấy ngay phần vai trò assistant ở đây.

> **EN [01:59]:** So this contains one tool use request where it put in March 12 plus 50 days, I then sent back a tool result and then right underneath that is a separate second call for the same tool this time with a hundred days. So very clear that Claude did not try to parallelize these calls, even though it absolutely could. All right, so now that we've seen that, yeah, doesn't always work quite as expected. Let's take a look at how we implement that batch tool. So first thing we would need is a spec. Once again, I have provided a spec for you inside of an earlier code cell. So if you scroll way up to that code cell that starts off with the date time imports, expand that thing and then go all the way down to the bottom.

**VI [01:59]:** Tin nhắn này chỉ chứa một yêu cầu tool use cho phép tính ngày 12 tháng 3 cộng 50 ngày; sau đó mình gửi lại kết quả tool, và ngay bên dưới lại là một lệnh gọi thứ hai tách biệt cho cùng tool đó, lần này với 100 ngày. Rõ ràng là Claude đã không cố chạy song song các lệnh gọi này, dù nó hoàn toàn có thể làm vậy. Được rồi, sau khi đã thấy thực tế là nó không phải lúc nào cũng hoạt động đúng như kỳ vọng, hãy cùng xem cách chúng ta triển khai batch tool. Thứ đầu tiên chúng ta cần là một bản đặc tả (spec). Một lần nữa, mình đã chuẩn bị sẵn phần spec này cho bạn trong một ô code ở phía trên. Vì vậy, nếu bạn cuộn ngược lên ô code bắt đầu bằng các câu lệnh import datetime, mở rộng ô đó ra rồi kéo xuống tận cuối cùng.

> **EN [02:43]:** And here's the spec for the batch tool. And I'm providing these for you because it would just be a ton of typing if we were to walk through it together. So this tool is super simple in nature. It just tells Claude that it can run other tool calls simultaneously. And the input arguments to it is a list called invocations. Inside this list, there will be a variety of different objects and each object is going to have the name of some other tool to invoke and the arguments to pass to it. So we need to take each of these different invocation objects. We need to loop through it. We need to find each of the listed tools and call each one with the provided arguments.

**VI [02:43]:** Đây chính là phần spec cho batch tool. Mình viết sẵn phần này cho bạn vì nếu cùng gõ lại từng dòng thì sẽ khá mất thời gian. Về bản chất, tool này cực kỳ đơn giản. Nó chỉ thông báo cho Claude biết rằng nó có thể chạy đồng thời nhiều tool call khác. Tham số đầu vào của tool là một danh sách có tên invocations. Bên trong danh sách này sẽ chứa nhiều đối tượng khác nhau, và mỗi đối tượng có tên của một tool khác cần gọi cùng với các tham số truyền vào cho tool đó. Vì vậy, chúng ta cần lấy từng đối tượng invocation này, duyệt qua chúng, tìm đúng từng tool được liệt kê và gọi từng tool với các tham số đã cung cấp.

> **EN [03:23]:** One other thing to notice here, the arguments are encoded as a JSON string. So we will have to do a little bit of JSON parsing as well. Once we call each of these different tools, we'll then assemble all the results and pass it back as though it were a single call to a single tool called the batch tool. Let me show you how we implement that. All right. So to get started, I'm going to go to the very bottom of the notebook once again and scroll up a little bit and find where we put together all the run tools code. At the top of the cell, I'm going to find the run tool function and I 'm going to add in another case here, I'll say if tool name is batch tool, then I want to return the result of calling run batch and I'm going to pass in the tool input and this time I'm not going to use the splat.

**VI [03:23]:** Một điểm nữa cần lưu ý ở đây là các tham số được mã hóa dưới dạng chuỗi JSON, nên chúng ta cũng sẽ phải thực hiện một bước phân tích cú pháp JSON nhỏ. Sau khi gọi xong từng tool đó, chúng ta sẽ tập hợp tất cả kết quả lại và trả về như thể đây là một lệnh gọi đơn lẻ tới một tool duy nhất là batch tool. Để mình chỉ cho bạn cách triển khai phần này. Được rồi, để bắt đầu, mình sẽ cuộn xuống tận cuối notebook một lần nữa, rồi kéo lên một chút để tìm chỗ chúng ta đặt toàn bộ code chạy tool. Ở đầu ô code, mình tìm hàm `run_tool` và thêm một nhánh xử lý nữa: nếu tên tool là batch tool, thì trả về kết quả khi gọi `run_batch` và truyền vào `tool_input`, lần này không dùng toán tử splat.

> **EN [04:13]:** So I'm not going to put in the star star, I'm just going to pass in the tool input directly. I'm then going to define this new run batch function right above run tool. And this will receive that tool input argument. Then inside of here, we're going to loop over all the different inv ocations. So for invocation in tool input invocations, remember invocation, we just saw the structure of this object or what this thing should really be inside of our tool spec. So inside of there, we should have a tool name, which will be the name property and some list of arguments, which should be invocation arguments.

**VI [04:13]:** Nghĩa là mình sẽ không đặt dấu sao sao, mà chỉ truyền trực tiếp `tool_input` vào thôi. Tiếp theo, mình sẽ định nghĩa hàm `run_batch` mới này ngay phía trên `run_tool`, nhận vào tham số `tool_input`. Bên trong hàm, chúng ta sẽ lặp qua tất cả các invocation khác nhau trong phần invocations của `tool_input`. Hãy nhớ lại cấu trúc của đối tượng này trong tool spec mà chúng ta vừa xem: bên trong mỗi đối tượng sẽ có tên tool (thuộc tính name) và một danh sách các tham số (thuộc tính arguments của invocation).

> **EN [04:57]:** Remember what I told you just a moment ago, arguments is designated inside of that JSON spec as being a JSON encoded string. So we need to parse that with a JSON load string. So now we have everything we need to run the correct tool with the appropriate arguments. And we can do so by just reusing the run tool function. So watch how we're going to do this going to be going to be surprisingly simple, we'll say tool output and that will be run tool and we will pass in the tool name that we want to run and the arguments for it. And then finally, we need to collect all these different tool outputs .

**VI [04:57]:** Hãy nhớ lại điều mình vừa lưu ý lúc nãy: arguments được quy định trong JSON spec là một chuỗi mã hóa JSON, nên chúng ta cần parse chuỗi đó bằng hàm tải chuỗi JSON. Giờ chúng ta đã có đủ mọi thứ để chạy đúng tool với các tham số phù hợp, và ta có thể làm việc này bằng cách tái sử dụng ngay hàm `run_tool`. Hãy xem cách chúng ta thực hiện — đơn giản đến bất ngờ: ta lấy output của tool bằng cách gọi `run_tool`, truyền vào tên tool muốn chạy và các tham số của nó. Cuối cùng, chúng ta cần tổng hợp tất cả các kết quả đầu ra của từng tool này lại.

> **EN [05:36]:** So I'm going to make a list up here, I'll call it batch output. And I'm going to append into that. Then we will add in tool name with the tool name and the output that we got from it. And then finally down here at the bottom, I will return batch output like so. Okay, so that should be it. We've now got a function to run a bunch of other tools by just deleg ating to the function we already had. So it was not that hard to implement. test function.

**VI [05:36]:** Vì vậy, mình sẽ tạo một danh sách ở phía trên gọi là batch output và nối thêm kết quả vào đó. Chúng ta sẽ thêm tên tool cùng với phần output thu được từ nó. Cuối cùng ở bên dưới này, mình trả về batch output như vậy. Xong rồi đấy! Giờ chúng ta đã có một hàm để chạy nhiều tool khác chỉ bằng cách ủy quyền lại cho hàm đã có sẵn, nên việc triển khai hoàn toàn không khó chút nào. Hãy kiểm tra thử hàm này nhé.

> **EN [06:18]:** So run conversation right here. We just need to make sure that we add in the run batch schema. So it was actually called batch tool schema, I believe. There we go. And now it's time for us to do a test. And now if we take a look at the message log output, hopefully we're going to see one single tool request. And in fact, we do. So take a look at this. It really is quite interesting. We've got the initial user message. We then have our assistant message where it asked to use a tool. And in this case, it asked to use the batch tool and the invocations that it wants to run. So kind of the sub tools is going to be a call to ad duration to date time and ad duration to date time.

**VI [06:18]:** Vậy ở phần chạy hội thoại ngay tại đây, chúng ta chỉ cần đảm bảo đã thêm schema chạy batch vào — thực ra tôi nhớ tên của nó là batch tool schema. Xong rồi. Giờ là lúc chúng ta chạy thử nghiệm. Và nếu xem phần đầu ra log tin nhắn, hy vọng chúng ta sẽ thấy một yêu cầu gọi tool duy nhất. Thực tế đúng là như vậy. Hãy xem qua đoạn này nhé, nó thực sự khá thú vị. Chúng ta có tin nhắn ban đầu của người dùng. Sau đó là tin nhắn của assistant yêu cầu sử dụng một tool. Trong trường hợp này, nó yêu cầu dùng batch tool cùng các lệnh gọi (invocation) muốn chạy. Các tool con bên trong sẽ là một lệnh gọi tới add duration to date time và một lệnh gọi tới add duration to date time.

> **EN [06:59]:** The first one has the duration of 50 second has a hundred. So by just adding in this tool, we've kind of trick Claude into calling multiple tools in parallel. So this is a technique that I highly recommend you keep in mind anytime that you need to run multiple tools at the same time.

**VI [06:59]:** Lệnh đầu tiên có duration là 50, lệnh thứ hai là 100. Vậy là chỉ bằng cách thêm tool này vào, chúng ta đã phần nào "đánh lừa" Claude gọi nhiều tool song song. Đây là một kỹ thuật mà tôi rất khuyên bạn nên ghi nhớ bất cứ khi nào bạn cần chạy nhiều tool cùng một lúc.

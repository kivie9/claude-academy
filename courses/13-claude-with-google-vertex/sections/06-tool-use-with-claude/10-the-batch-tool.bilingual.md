# 6.10 — The batch tool
**Tiêu đề (VI):** Công cụ batch
- **Khóa học:** Claude on Google Cloud · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289189
- **Bản tiếng Anh nguyên gốc:** [`10-the-batch-tool.en.md`](./10-the-batch-tool.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When working with Claude's tool calling capabilities, you might notice that Claude can include multiple tool use blocks in a single assistant message. This allows Claude to run several tools in parallel rather than making separate requests for each one. However, getting Claude to actually do this consistently can be challenging in practice.

**VI:** Khi làm việc với khả năng gọi tool của Claude, bạn có thể nhận thấy Claude có thể đưa nhiều tool use block vào trong một tin nhắn assistant duy nhất. Điều này cho phép Claude chạy song song nhiều tool thay vì phải gửi từng request riêng lẻ cho mỗi tool. Tuy nhiên, việc khiến Claude thực hiện điều này một cách nhất quán trong thực tế lại không hề đơn giản.

## The Problem with Multiple Tool Calls
## Vấn đề với nhiều tool call

> **EN:**
> Let's say you ask Claude to set two reminders for the same date. Theoretically, Claude should be able to send back a single response containing two tool use blocks - one for each reminder. But in reality, Claude often sends separate responses instead.

**VI:** Giả sử bạn yêu cầu Claude đặt hai lời nhắc cho cùng một ngày. Về mặt lý thuyết, Claude hoàn toàn có thể trả về một phản hồi duy nhất chứa hai tool use block — mỗi block cho một lời nhắc. Nhưng trên thực tế, Claude thường lại gửi các phản hồi riêng lẻ.

> **EN:**
> What typically happens is Claude makes the first tool call, waits for the result, then makes the second tool call in a follow-up message. This creates unnecessary back-and-forth communication when the operations could have been done simultaneously.

**VI:** Thông thường, Claude sẽ thực hiện tool call đầu tiên, chờ kết quả, rồi mới thực hiện tool call thứ hai ở tin nhắn tiếp theo. Điều này tạo ra sự trao đổi qua lại không cần thiết trong khi các thao tác lẽ ra có thể được thực hiện đồng thời.

## The Batch Tool Solution
## Giải pháp Batch Tool

> **EN:**
> The solution is to implement a "batch tool" - a special tool that accepts a list of other tool calls to execute simultaneously. This is essentially a workaround that tricks Claude into making multiple tool calls at once.

**VI:** Giải pháp là triển khai một "batch tool" — một tool đặc biệt nhận vào danh sách các tool call khác để thực thi đồng thời. Về bản chất, đây là một cách xử lý khéo (workaround) nhằm đánh lừa để Claude thực hiện nhiều tool call cùng một lúc.

> **EN:**
> Here's how it works:

**VI:** Cách hoạt động như sau:

> **EN:**
> - You define a batch tool schema that tells Claude it can run multiple other tools in parallel

**VI:** - Bạn định nghĩa một batch tool schema cho Claude biết rằng nó có thể chạy song song nhiều tool khác

> **EN:**
> - Instead of calling tools directly, Claude calls the batch tool with a list of tool invocations

**VI:** - Thay vì gọi trực tiếp từng tool, Claude sẽ gọi batch tool kèm theo một danh sách các lệnh gọi tool

> **EN:**
> - Your code processes this list and executes each tool call

**VI:** - Code của bạn sẽ xử lý danh sách này và thực thi từng tool call

> **EN:**
> - You return the combined results back to Claude

**VI:** - Bạn trả lại toàn bộ kết quả đã gộp cho Claude

## Implementing the Batch Tool Schema
## Triển khai Batch Tool Schema

> **EN:**
> The batch tool schema defines how Claude should structure its requests when it wants to run multiple tools:

**VI:** Batch tool schema định nghĩa cách Claude cần cấu trúc request của mình khi muốn chạy nhiều tool cùng lúc:

```
batch_tool_schema = {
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
                            "type": "object",
                            "description": "The arguments to pass to the tool"
                        }
                    }
                }
                             }
                }
            }
        }
    }
}
```

## Processing Batch Tool Calls
## Xử lý các Batch Tool Call

> **EN:**
> When Claude uses the batch tool, you need to process the list of invocations and execute each one. Here's the implementation:

**VI:** Khi Claude sử dụng batch tool, bạn cần xử lý danh sách các lệnh gọi và thực thi từng lệnh một. Dưới đây là phần triển khai:

```
def run_batch(invocations=[]):
    batch_output = []

    for invocation in invocations:
        name = invocation["name"]
        args = json.loads(invocation["arguments"])

        tool_output = run_tool(name, args)

        batch_output.append({
            "tool_name": name,
            "output": tool_output
        })

    return batch_output
```

> **EN:**
> You'll also need to update your main tool routing function to handle batch tool calls:

**VI:** Bạn cũng sẽ cần cập nhật hàm điều hướng tool chính để xử lý các lệnh gọi batch tool:

```
def run_tool(tool_name, tool_input):
    if tool_name == "get_current_datetime":
        return get_current_datetime(**tool_input)
    elif tool_name == "add_duration_to_datetime":
        return add_duration_to_datetime(**tool_input)
    elif tool_name == "set_reminder":
        return set_reminder(**tool_input)
    elif tool_name == "batch_tool":
        return run_batch(**tool_input)
```

## Results
## Kết quả

> **EN:**
> With the batch tool implemented, Claude is much more likely to group related operations together. Instead of making separate requests for each reminder, Claude will use the batch tool to set both reminders simultaneously.

**VI:** Khi đã triển khai batch tool, Claude sẽ có xu hướng gom nhóm các thao tác liên quan lại với nhau cao hơn nhiều. Thay vì gửi các request riêng lẻ cho từng lời nhắc, Claude sẽ sử dụng batch tool để đặt cả hai lời nhắc cùng lúc.

> **EN:**
> The conversation flow becomes much cleaner - one request from the user, one response from Claude with the batch tool call, and one follow-up with all the results. This reduces latency and makes your application more efficient.

**VI:** Luồng hội thoại trở nên gọn gàng hơn hẳn — một request từ người dùng, một phản hồi từ Claude kèm lệnh gọi batch tool, và một lượt gửi tiếp theo chứa toàn bộ kết quả. Cách này giúp giảm độ trễ và làm cho ứng dụng của bạn hoạt động hiệu quả hơn.

> **EN:**
> While it might seem like a workaround (and it is), the batch tool pattern is an effective way to encourage Claude to think about operations that can be parallelized and execute them more efficiently.

**VI:** Dù thoạt nhìn có vẻ như một cách giải quyết tạm thời (và đúng là như vậy), mô hình batch tool lại là một phương pháp hiệu quả để khuyến khích Claude cân nhắc các thao tác có thể chạy song song và thực thi chúng tối ưu hơn.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** I've now repeated several times that a single assistant message can have multiple tool use blocks inside of it. So for example, if we ask Claude to evaluate 10 plus 10 and 30 plus 30, Claude might send us back an assistant message that has two separate tool use blocks inside of it. Claude has realized that these two operations can be ran in parallel. So we can do both tool calls at the same time and then send a single follow-up back to Claude that has the results of both evaluations. However, we'll notice that in practice, getting Claude to do this can sometimes be a little bit challenging. Let me show you why. So back inside my notebook, I've updated my prompt. I'm now asking Claude to do two tasks in parallel. I'm asking it to set two separate reminders on the same date. The first reminder is going to have that text right there, and there's a second reminder right there. Now there's no reason whatsoever that Claude cannot send us back a single response with two tool use blocks inside of it. But if I run the cell, we'll see very quickly that that is not what actually happens. If I take a look at the messages that get output, we'll notice that I get back an initial assistant message

**VI [00:00]:** Tôi đã nhắc lại nhiều lần rằng một tin nhắn assistant duy nhất có thể chứa nhiều tool use block bên trong. Ví dụ, nếu chúng ta yêu cầu Claude tính 10 cộng 10 và 30 cộng 30, Claude có thể gửi lại một tin nhắn assistant chứa hai tool use block riêng biệt. Claude nhận ra rằng hai phép tính này có thể chạy song song. Nhờ vậy, chúng ta có thể thực hiện cả hai tool call cùng lúc rồi gửi lại cho Claude một phản hồi duy nhất chứa kết quả của cả hai phép tính. Tuy nhiên, bạn sẽ nhận thấy rằng trong thực tế, việc khiến Claude làm như vậy đôi khi hơi khó khăn. Để tôi cho bạn thấy lý do. Quay lại với notebook của mình, tôi đã cập nhật prompt. Giờ tôi đang yêu cầu Claude thực hiện song song hai tác vụ: đặt hai lời nhắc riêng biệt vào cùng một ngày. Lời nhắc đầu tiên sẽ có nội dung như ở đây, và lời nhắc thứ hai ở ngay đây. Không có bất kỳ lý do nào khiến Claude không thể trả về một phản hồi duy nhất chứa hai tool use block bên trong. Nhưng nếu tôi chạy cell này, chúng ta sẽ thấy ngay rằng thực tế lại không diễn ra như vậy. Nếu xem các tin nhắn được xuất ra, chúng ta sẽ thấy tin nhắn assistant đầu tiên nhận về

> **EN [01:04]:** that actually only has one single tool use block inside of it. I then go through another round of requests right here, and the second assistant message that I get back has another tool use block. So let me show you what's going on here in diagram format. OK, so here's what's happening. We are sending the initial user message off to Claude asking to set the two separate reminders. And then in the first response we get back, there's only one tool use block. We then respond to that with the tool results, and then we get another tool use block separately. This additional round of requests right here is completely unnecessary. Ideally, this is what would have happened. We would have sent the initial user message off and then we would have gotten back an assistant message that has two separate tool use blocks inside of it. One to set the taxes due appointment and one for doctors appointment. Although Claude has the ability to send a response back with multiple tool use blocks inside of it, it doesn't do so quite as often as we might want.

**VI [01:04]:** thực chất chỉ có một tool use block duy nhất bên trong. Sau đó tôi phải đi qua thêm một lượt request nữa ngay tại đây, và tin nhắn assistant thứ hai nhận về mới có thêm một tool use block khác. Để tôi minh họa điều đang xảy ra dưới dạng sơ đồ cho bạn xem. Được rồi, đây là những gì đang diễn ra. Chúng ta gửi tin nhắn user ban đầu tới Claude để yêu cầu đặt hai lời nhắc riêng biệt. Và rồi trong phản hồi đầu tiên nhận lại, chỉ có duy nhất một tool use block. Tiếp theo, chúng ta phản hồi lại bằng kết quả của tool đó, và rồi mới nhận được riêng một tool use block khác. Lượt request bổ sung ngay đây là hoàn toàn không cần thiết. Lý tưởng nhất là mọi thứ nên diễn ra như thế này: chúng ta gửi tin nhắn user ban đầu đi và nhận lại một tin nhắn assistant chứa hai tool use block riêng biệt bên trong. Một block để đặt lịch hẹn hạn nộp thuế và một block cho lịch hẹn bác sĩ. Dù Claude có khả năng trả về một phản hồi với nhiều tool use block bên trong, nó lại không thường xuyên làm điều đó như chúng ta mong muốn.

> **EN [01:56]:** However, there's a little trick we can use to greatly increase the chance of Claude sending back multiple tool uses inside of a single message. The trick is to implement a batch tool. So let me tell you exactly what a batch tool is. The batch tool is deceptively simple. This is another tool, just like get current date time or add duration to date time. The tools we already put together. So you and I are going to define the schema and a function for this tool. We are then going to pass it into Claude, just like we are passing in all the other tools we have already created. The batch tool schema tells Claude that it can run multiple other tools in parallel. If Claude decides that it does want to run multiple other tools, rather than calling those tools directly, it's going to instead call the batch tool. And it's going to provide some arguments that look like what you see right here. it will be a list of objects, or each object, is meant to represent some other tool that Claude wants to call. So we might have a object right here to represent setting a reminder for the doctor's appointment, and then another one right here to represent setting a reminder for taxes being due. Whenever we get a response back that has

**VI [01:56]:** Tuy nhiên, có một mẹo nhỏ chúng ta có thể dùng để tăng đáng kể khả năng Claude gửi về nhiều tool use trong cùng một tin nhắn. Mẹo đó là triển khai một batch tool. Để tôi giải thích chính xác batch tool là gì. Batch tool đơn giản đến bất ngờ. Đây chỉ là một tool khác, giống như get current date time hay add duration to date time — những tool mà chúng ta đã tạo sẵn. Vậy nên bạn và tôi sẽ định nghĩa schema và một hàm cho tool này. Sau đó, chúng ta sẽ truyền nó vào cho Claude, giống hệt như cách chúng ta truyền tất cả các tool khác đã tạo trước đó. Batch tool schema cho Claude biết rằng nó có thể chạy song song nhiều tool khác. Nếu Claude quyết định thực sự muốn chạy nhiều tool khác, thay vì gọi trực tiếp các tool đó, nó sẽ gọi batch tool. Và nó sẽ cung cấp các tham số trông giống như những gì bạn thấy ở đây: đó là một danh sách các object, trong đó mỗi object đại diện cho một tool khác mà Claude muốn gọi. Vì vậy, chúng ta có thể có một object ở đây đại diện cho việc đặt lời nhắc lịch hẹn bác sĩ, và một object khác ở đây đại diện cho việc đặt lời nhắc hạn nộp thuế. Bất cứ khi nào chúng ta nhận lại một phản hồi có chứa

> **EN [02:59]:** a tool use of the batch tool, you and I are going to write out some code to take this array of objects right here. We're going to iterate over it, and we're going to invoke each of the listed tools here. So you can think of this as being like an abstraction on top of these tool use blocks. The issue here again is that Claude doesn't really want to respond with multiple tool use blocks, so we're kind of giving it this higher level abstraction that does the exact same thing as having multiple tool use blocks. The only difference is that you and I are handling manually through the implementation of this batch tool. It might sound crazy that this works, and I think it kind of is a little bit crazy, but like I said, it very much is a trick. We are kind of tricking Claude into calling multiple tools in parallel.

**VI [02:59]:** lệnh tool use cho batch tool, bạn và tôi sẽ viết code để lấy mảng các object ngay đây. Chúng ta sẽ lặp qua mảng này và gọi từng tool được liệt kê trong đó. Bạn có thể hình dung cách này giống như một lớp trừu tượng nằm phía trên các tool use block kia. Vấn đề ở đây một lần nữa là Claude không thực sự muốn phản hồi với nhiều tool use block, nên chúng ta cung cấp cho nó một lớp trừu tượng ở mức cao hơn có chức năng y hệt như việc dùng nhiều tool use block. Điểm khác biệt duy nhất là bạn và tôi đang xử lý thủ công thông qua việc triển khai batch tool này. Nghe có vẻ hơi điên rồ khi cách này lại hiệu quả, và tôi cũng thấy nó hơi điên rồ thật, nhưng như tôi đã nói, đây thực chất là một mẹo. Chúng ta đang phần nào đánh lừa để Claude gọi nhiều tool song song.

> **EN [03:40]:** So let's go back over to our notebook, and we're going to try to implement this batch tool. OK, so back over here, to help us out inside of the Tools and Schema section, at the very bottom of it, I have already provided us a schema for the batch tool. Whenever Claude decides to call the batch tool, it's going to provide us a list of invocations. So this list is a description of all the other tools that Claude wants to call. inside of this invocations list, there's going to be a name of some other tool that Claude wants to invoke and then some arguments to provide to that tool. I would like to give you a quick demonstration of how this thing works. So I'm going to collapse that cell. I'm going to go to our run conversation function right here, and I'm going to add in that batch tool schema. I'm then going to make sure that I run that cell. I'm then going to go down to the demonstration cell that I have down here, where I'm asking Claude to do two things, hopefully in parallel.

**VI [03:40]:** Vậy hãy quay lại notebook của chúng ta và thử triển khai batch tool này. Được rồi, quay lại đây, để hỗ trợ chúng ta, ở ngay cuối phần Tools and Schema, tôi đã cung cấp sẵn một schema cho batch tool. Bất cứ khi nào Claude quyết định gọi batch tool, nó sẽ cung cấp cho chúng ta một danh sách các invocations. Danh sách này là mô tả của tất cả các tool khác mà Claude muốn gọi. Bên trong danh sách invocations này sẽ có tên của một tool khác mà Claude muốn gọi cùng với các tham số cần truyền cho tool đó. Tôi muốn trình diễn nhanh cho bạn thấy cách thức hoạt động của nó. Vì vậy, tôi sẽ thu gọn cell đó lại. Tôi sẽ đi tới hàm run conversation của chúng ta ngay đây và thêm batch tool schema vào. Sau đó, tôi nhớ chạy cell đó. Tiếp theo, tôi sẽ cuộn xuống cell minh họa ở bên dưới, nơi tôi đang yêu cầu Claude làm hai việc — hy vọng là sẽ chạy song song.

> **EN [04:32]:** And now I'm going to run this again. Before I look at the results, there's something very important that I want to point out here. We have now added in the batch tool schema, but we haven't actually provided an implementation for it. So in other words, there's no code to actually take that list of invocations that Claude wants to do and actually run them. So that's something we still have to implement. Let's take a look at the list of messages and see what Claude decided to do. All right, so we've got our initial user message, and then a follow-up assistant message. Inside of that, there is a text block, and then a single tool use block. And if you look carefully, Claude did in fact decide to use the batch tool. So Claude wants to run two separate tools. We can see them listed out inside the list of invocations. So we are going to make two separate calls, one to set reminder with the content of I have a doctor's appointment, and then a second with content of taxes are due. So it is clear that Claude has decided to use the batch tool in order to parallelize the two separate set reminder calls. So now all we have to do is provide an actual implementation for the batch tool. Let me show you how we do that. First, I'm going to scroll up to

**VI [04:32]:** Bây giờ tôi sẽ chạy lại đoạn code này. Trước khi xem kết quả, có một điểm rất quan trọng mà tôi muốn lưu ý ở đây. Hiện tại chúng ta mới chỉ thêm batch tool schema, chứ chưa thực sự viết phần triển khai cho nó. Nói cách khác, chưa có đoạn code nào lấy danh sách các invocation mà Claude muốn thực hiện để chạy chúng cả. Vì vậy, đây là phần chúng ta vẫn cần phải triển khai. Hãy cùng xem danh sách các message để biết Claude đã quyết định làm gì. Được rồi, chúng ta có user message ban đầu, và tiếp theo là một assistant message phản hồi. Bên trong đó có một text block và một tool use block duy nhất. Nếu bạn nhìn kỹ, Claude thực sự đã quyết định sử dụng batch tool. Cụ thể, Claude muốn chạy hai tool riêng biệt, được liệt kê trong danh sách invocations. Như vậy chúng ta sẽ thực hiện hai lời gọi riêng biệt: một lần gọi set reminder với nội dung "I have a doctor's appointment", và lần thứ hai với nội dung "taxes are due". Rõ ràng là Claude đã chọn dùng batch tool để chạy song song hai lời gọi set reminder riêng biệt này. Vậy việc duy nhất còn lại là cung cấp phần triển khai thực tế cho batch tool. Để tôi chỉ cho bạn cách làm. Trước tiên, tôi sẽ cuộn lên

> **EN [05:36]:** our run tool function. Here it is right here. I'm going to add in an additional else if case. So if Claude wants to run the batch tool, I will return a call to a new function that we are going to implement named run batch. And I'll once again do a star star tool input. I'm then going to implement the run batch function just right above this one. So we'll add in a run batch. It's going to take in a list of invocations. And I'll default that to be a empty list. Inside of here, we are going to write out some logic very similar to what we did down inside of run tools. So we are going to iterate over all the different invocations that Claude is asking for. We're going to run the appropriate tool. Well, then formulate some kind of response, add all these different responses into a list, and then return a list at the very end. So here's how we do that. First, I'm going to make a list that is going to hold the output from all these different tool calls we make. I'm going to name it batch output. I'm going to make sure that I return that at the bottom of the function. In between, I'm going to iterate over all the different invocations that Claude requested. So for invocation in invocations,

**VI [05:36]:** hàm run tool của chúng ta. Nó nằm ngay đây. Tôi sẽ thêm một nhánh else if nữa. Theo đó, nếu Claude muốn chạy batch tool, tôi sẽ trả về kết quả gọi một hàm mới mà chúng ta sắp triển khai có tên là run batch. Và một lần nữa, tôi sẽ truyền **tool input vào đó. Tiếp theo, tôi sẽ viết hàm run batch ngay phía trên hàm này. Chúng ta sẽ định nghĩa hàm run batch nhận vào một danh sách invocations, với giá trị mặc định là một danh sách rỗng. Bên trong hàm này, chúng ta sẽ viết logic rất giống với những gì đã làm ở phía dưới trong hàm run tools. Cụ thể, chúng ta sẽ duyệt qua tất cả các invocation khác nhau mà Claude yêu cầu, chạy tool tương ứng, sau đó tạo phản hồi, thêm tất cả các phản hồi đó vào một danh sách, rồi trả về danh sách này ở cuối hàm. Cách thực hiện như sau. Đầu tiên, tôi tạo một danh sách để chứa output từ tất cả các tool call khác nhau mà chúng ta thực hiện, đặt tên là batch output, và đảm bảo sẽ return danh sách này ở cuối hàm. Ở giữa, tôi sẽ lặp qua toàn bộ các invocation mà Claude đã yêu cầu. Với mỗi invocation trong invocations,

> **EN [06:41]:** I'm going to extract out the name of the tool that Claude wants to run along with the arguments to it. Now the arguments that are being passed in here are encoded as JSON. So we need to parse that JSON using the JSON module, which we already imported right there. So I can wrap that with a JSON load string. Then we're going to run the requested tool by making use of the run tool function right here. So run tool, it already takes in a tool name and some arguments and calls the appropriate tool. So we can leverage that to make sure that we call the appropriate tool. I'll get some tool output by calling run tool with the name and arcs. Then I'm going to add in a new record to our batch output list that's going to describe this invocation and the results that came out of it. So I'll add in a batch output, I'll pen to it, a tool name of name and a output. of tool output. Let's now test this out.

**VI [06:41]:** tôi sẽ trích xuất tên của tool mà Claude muốn chạy cùng với các tham số truyền vào cho nó. Lưu ý rằng các tham số được truyền vào ở đây đang được mã hóa dưới dạng JSON. Vì vậy, chúng ta cần parse chuỗi JSON đó bằng module JSON mà ta đã import sẵn ở trên — tôi có thể bọc nó bằng lời gọi load chuỗi JSON. Tiếp theo, chúng ta sẽ chạy tool được yêu cầu thông qua chính hàm run tool ngay đây. Hàm run tool vốn đã nhận vào tên tool cùng các tham số và gọi đúng tool tương ứng, nên ta có thể tận dụng lại hàm này để đảm bảo gọi đúng tool cần thiết. Tôi sẽ nhận về tool output bằng cách gọi run tool với name và args. Sau đó, tôi sẽ thêm một bản ghi mới vào danh sách batch output để mô tả invocation này cùng kết quả trả về từ nó: tôi sẽ append vào batch output một phần tử có tool name là name và output là tool output. Bây giờ hãy cùng chạy thử.

> **EN [07:45]:** I'm going to make sure I run the cell. I'll then go down to my test cell at the very bottom. I'm going to run this again. And now that we have provided an actual implementation for invocations, we should see very quickly two separate reminders being set absolutely in parallel. Very good. Definitely worked. If we take a look at the listed messages, we are once again getting our assistant block right here. It has a tool use block that is trying to call the batch tool with the two separate invocations right there. And then we are responding with a two result. And inside of that, we can see the results of our two separate calls to set reminder. The output is null, which is expected because right now the set reminder tool doesn't actually return anything.

**VI [07:45]:** Tôi sẽ đảm bảo chạy lại cell này, rồi kéo xuống cell kiểm thử ở dưới cùng và chạy lại nó. Giờ đây, khi chúng ta đã viết phần triển khai thực tế cho các invocation, ta sẽ nhanh chóng thấy hai lời nhắc riêng biệt được thiết lập hoàn toàn song song. Rất tốt, nó đã hoạt động. Nếu nhìn vào danh sách các message được liệt kê, một lần nữa ta thấy assistant block ngay đây, bên trong có một tool use block đang gọi batch tool với hai invocation riêng biệt. Sau đó, chúng ta phản hồi lại bằng một tool result, và bên trong đó có thể thấy kết quả của hai lần gọi set reminder riêng biệt. Giá trị output là null, đây là điều hoàn toàn bình thường vì hiện tại tool set reminder chưa thực sự trả về giá trị gì.

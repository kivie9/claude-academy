# 2.11 — Structured data exercise
**Tiêu đề (VI):** Bài tập dữ liệu có cấu trúc
- **Khóa học:** Claude with Amazon Bedrock · **Chương 2:** Working with the API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data
- **Bản tiếng Anh nguyên gốc:** [`11-structured-data-exercise.en.md`](./11-structured-data-exercise.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> # EventBridge Rule
> ```json
> {
>   "source": ["aws.ec2"],
>   "detail-type": ["EC2 Instance State-change Notification"],
>   "detail": {"state": ["running"]}
> }
> ```
> This rule captures EC2 instance state changes when instances start running or stop.
>
> messages = []
> add_user_message(messages, "Generate a very short event bridge rule as json")
> add_assistant_message(messages, "```json")
>
> text = chat(messages, stop_sequences=["```"])
> ```

**Bản dịch ghi chú cập nhật (VI):** Đoạn mã thiết lập/model được cập nhật trên Claude Academy:
```python
# EventBridge Rule
```json
{
  "source": ["aws.ec2"],
  "detail-type": ["EC2 Instance State-change Notification"],
  "detail": {"state": ["running"]}
}
```
This rule captures EC2 instance state changes when instances start running or stop.

messages = []
add_user_message(messages, "Generate a very short event bridge rule as json")
add_assistant_message(messages, "```json")

text = chat(messages, stop_sequences=["```"])
```

## Nội dung bài học (Song ngữ EN / VI)

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's go through a very quick exercise, just make sure the idea of stop sequences and message pre-filling are super clear. So in this exercise, I'd like you to write out the exact code I've got right here on the screen. All this code should be really familiar. If you take a look at the prompt, it says generate three different sample AWS CLI commands. Now when you run this code, you're probably gonna get back some output that looks vaguely like this right here. Just make it a little bit easier to read. I rendered it as markdown down here. So here's the sample starting output that I get. You'll notice that it does give us three different sample commands, but it has a lot of commentary around them. So I've got a header and then some numbers listing out each individual command.

**VI [00:00]:** Hãy cùng làm nhanh một bài tập nhỏ để chắc chắn bạn nắm thật rõ ý tưởng về stop sequence và message pre-filling (điền trước nội dung phản hồi). Trong bài tập này, bạn hãy viết lại chính xác đoạn mã đang hiển thị trên màn hình. Toàn bộ đoạn mã này hẳn đã rất quen thuộc với bạn. Nếu nhìn vào prompt, yêu cầu đặt ra là tạo ba câu lệnh AWS CLI mẫu khác nhau. Khi chạy đoạn mã này, kết quả trả về có thể sẽ trông gần giống như phần hiển thị ở đây. Để dễ đọc hơn một chút, tôi đã render kết quả dưới dạng Markdown ở bên dưới. Đây là đầu ra mẫu ban đầu mà tôi nhận được. Bạn sẽ thấy nó đúng là trả về ba câu lệnh mẫu khác nhau, nhưng lại kèm theo rất nhiều lời giải thích xung quanh — gồm một tiêu đề và danh sách đánh số cho từng câu lệnh.

> **EN [00:39]:** For this exercise, I would like you to take this code and using all new message pre-filling and stop sequences, I want you to get all three different commands in a single response, all right next to each other without any additional comments or explanation or anything like that. I don't like you to do this using only message pre-filling and stop sequences. So no adjusting this prompt at all. So go ahead and give this a shot. I did put a little hint on here, just as a reminder, with message pre-filling, it's not limited just to using characters like the Bactik, Bactik, Bactik. You can put any kind of pre-filling response you want. I would encourage you to pause this video now and give this an exercise a shot.

**VI [00:39]:** Với bài tập này, tôi muốn bạn dùng chính đoạn mã đó, kết hợp kỹ thuật message pre-filling và stop sequence để nhận về cả ba câu lệnh khác nhau trong một phản hồi duy nhất, đặt sát ngay cạnh nhau mà không có bất kỳ bình luận hay giải thích bổ sung nào. Tôi muốn bạn thực hiện việc này chỉ bằng message pre-filling và stop sequence, tuyệt đối không chỉnh sửa prompt gốc. Hãy thử làm ngay nhé. Tôi cũng có để lại một gợi ý nhỏ trên màn hình để nhắc bạn rằng: với message pre-filling, bạn không bị giới hạn ở việc chỉ dùng các ký tự như ba dấu backtick (```). Bạn có thể điền trước bất kỳ nội dung phản hồi nào bạn muốn. Tôi khuyến khích bạn tạm dừng video lúc này và tự tay giải bài tập trước.

> **EN [01:19]:** Otherwise, I'll go over a solution right away. So here we go. Here's how we're gonna solve this. To solve this, the first thing I recommend you do is take a look at the output without any kind of pre-filling or stop sequences or anything like that. So if we take a look at what we have right here, we'll notice that each of our three commands are wrapped in a series of three Bactics. So a good place to get started would probably be to put in a pre-filled assistant message of three Bactics to kind of tell Claude, just go right into the command writing right away and skip any initial commentary. And then we might also decide to put in a stop sequence of three Bactics as well. Let's see how far that gets us.

**VI [01:19]:** Còn nếu bạn đã sẵn sàng, tôi sẽ đi vào lời giải ngay sau đây. Cách chúng ta giải quyết bài toán này như sau: bước đầu tiên tôi khuyên bạn nên làm là xem xét kết quả đầu ra khi chưa dùng bất kỳ pre-filling hay stop sequence nào. Nhìn vào kết quả hiện tại, bạn sẽ thấy mỗi câu lệnh trong ba câu lệnh đều được bọc trong cặp ba dấu backtick. Vì vậy, một điểm khởi đầu hợp lý là điền trước một assistant message (tin nhắn trợ lý) gồm ba dấu backtick, nhằm ra hiệu cho Claude bắt đầu viết thẳng câu lệnh và bỏ qua mọi lời mào đầu. Đồng thời, chúng ta cũng có thể đặt stop sequence là ba dấu backtick. Hãy xem cách này đưa chúng ta đi được tới đâu.

> **EN [01:57]:** So I'll put in a add assistant message and I'll start everything off with three Bactics and I'll put in a stop sequences of closing three Bactics. Let's run this and see how far it gets us. My initial output looks kind of reasonable, but it's not perfect just yet. I do get three commands. There's one, two, and three. But you'll notice that I also get the word bash added at the very start. So where's that word coming from exactly? Well, let me show you what Claude is really trying to do here. We provided the initial assistant message of those three Bactics.

**VI [01:57]:** Tôi sẽ thêm một `add_assistant_message` bắt đầu bằng ba dấu backtick, và đặt `stop_sequences` là ba dấu backtick đóng lại. Hãy chạy thử và xem kết quả thế nào. Đầu ra ban đầu trông khá ổn, nhưng vẫn chưa hoàn hảo. Tôi đúng là đã nhận được ba câu lệnh: một, hai và ba. Tuy nhiên, bạn sẽ thấy có thêm từ `bash` xuất hiện ngay ở đầu. Vậy chính xác từ đó ở đâu ra? Hãy để tôi chỉ cho bạn thấy Claude thực sự đang cố làm gì ở đây. Chúng ta đã cung cấp phần mở đầu cho tin nhắn assistant là ba dấu backtick đó.

> **EN [02:36]:** Whenever you put down three Bactics, it's kind of indicating that you are writing out some Markdown and when you are writing a Markdown code block with Bactics, you can optionally put in a language identifier right here. If you choose to put one in, that whenever you render this as Markdown, the content inside of those Bactics, we rendered using that language's syntax highlighting. So in this case, Claude decided to put in a bash right here just to say, hey, we should use bash style syntax highlighting when we render this stuff out. Now for us, we don't want that at all. So one way we could address this would be to adjust our pre-filled message right here and just include bash ourselves.

**VI [02:36]:** Bất cứ khi nào bạn viết ba dấu backtick, điều đó báo hiệu bạn đang viết một khối mã Markdown, và khi viết code block trong Markdown bằng dấu backtick, bạn có thể tùy chọn thêm tên ngôn ngữ ngay sau đó. Nếu thêm tên ngôn ngữ, khi render Markdown, nội dung bên trong cặp backtick sẽ được tô sáng cú pháp (syntax highlighting) theo ngôn ngữ đó. Trong trường hợp này, Claude đã tự thêm `bash` ngay tại đây để báo rằng nên dùng cú pháp `bash` khi hiển thị đoạn này. Nhưng với chúng ta, điều đó hoàn toàn không mong muốn. Vậy một cách để xử lý vấn đề này là điều chỉnh lại tin nhắn điền trước và tự mình đưa sẵn chữ `bash` vào đó.

> **EN [03:14]:** So that's now gonna make it super clear to Claude itself that yes, you are inside of a Markdown code block and inside this code block, you should be writing out bash formatted commands. So let me try run this again and see how I do now. Okay, so that looks better. Now I will tell you that from this point, there are probably two additional errors that you might want to address. The first is sometimes you will get back a single command, which is kind of an indication that Claude might want to write out three separate Markdown code blocks. The other problem that you might run into because we are now using a bash code block, Claude might try to insert some bash formatted comments in there as well.

**VI [03:14]:** Làm như vậy sẽ báo cho Claude biết thật rõ ràng rằng: đúng rồi, bạn đang ở bên trong một code block Markdown, và trong khối này bạn chỉ cần viết ra các câu lệnh định dạng bash. Hãy chạy lại thử xem kết quả ra sao. Ổn hơn nhiều rồi đấy. Tuy nhiên, từ điểm này, có lẽ vẫn còn hai lỗi nữa bạn sẽ cần xử lý. Thứ nhất, đôi khi bạn chỉ nhận lại một câu lệnh duy nhất — dấu hiệu cho thấy Claude có xu hướng muốn tách thành ba code block Markdown riêng biệt. Vấn đề thứ hai bạn có thể gặp phải là vì hiện tại chúng ta đang dùng một code block `bash`, Claude có thể sẽ chèn thêm các dòng chú thích (comment) kiểu bash vào bên trong.

> **EN [03:51]:** So it might be something like this command does xyz and you might see that repeated. And so we definitely don't want those comments really just because that was one of the requirements of this exercise. So to get rid of those comments and to also make sure that we get all three commands more reliably, we can use that hint I gave you. Remember the hint was message prefilling isn't just limited to designating characters like back ticks or stuff like that. We can also use the message prefill to dramatically guide Claude in how it's going to answer us. So in this case, we could add in something like here are all three commands in a single block without any comments.

**VI [03:51]:** Chẳng hạn nó có thể viết những dòng như câu lệnh này làm việc xyz lặp đi lặp lại. Và tất nhiên chúng ta không muốn có các comment đó, vì yêu cầu của bài tập này là không được kèm chú thích. Để loại bỏ hoàn toàn các comment này và đảm bảo lấy đủ cả ba câu lệnh một cách ổn định hơn, chúng ta có thể dùng gợi ý lúc nãy tôi đã đưa ra. Hãy nhớ lại gợi ý: message pre-filling không chỉ giới hạn ở việc đặt các ký tự như dấu backtick. Chúng ta còn có thể dùng message pre-filling để định hướng mạnh mẽ cách Claude trả lời. Trong trường hợp này, ta có thể điền trước một câu như: đây là cả ba câu lệnh nằm trong một khối duy nhất và không có bất kỳ chú thích nào.

> **EN [04:35]:** And then I'll put in a colon right there and then a new line. Just so it starts all the Markdown stuff on the next line down. So I'm going to try running this and we should now get some much more reliable output. Okay, that looks good. And of course I can keep running all day and we're probably going to see exactly the result we want. Okay, this looks good.

**VI [04:35]:** Sau đó tôi đặt thêm dấu hai chấm ngay tại đó rồi xuống dòng, để toàn bộ phần Markdown bắt đầu ở dòng kế tiếp. Giờ tôi sẽ chạy thử đoạn mã này, và kết quả thu được hẳn sẽ ổn định hơn nhiều. Tuyệt, kết quả trông rất ổn rồi. Và dĩ nhiên tôi có thể chạy đi chạy lại bao nhiêu lần tùy thích, nhiều khả năng chúng ta vẫn sẽ nhận được chính xác kết quả mong muốn. Rất tốt rồi.

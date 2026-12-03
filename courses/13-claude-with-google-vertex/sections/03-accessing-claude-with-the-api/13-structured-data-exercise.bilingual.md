# 3.13 — Structured data exercise
**Tiêu đề (VI):** Bài tập dữ liệu có cấu trúc
- **Khóa học:** Claude on Google Cloud · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/structured-data
- **Bản tiếng Anh nguyên gốc:** [`13-structured-data-exercise.en.md`](./13-structured-data-exercise.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> messages = []
>
> add_user_message(messages, "Generate a very short event bridge rule as json")
> add_assistant_message(messages, "```json")
>
> text = chat(messages, stop_sequences=["```"])
>
> import json
>
> # Parse as JSON to validate and format
> parsed_json = json.loads(text.strip())
> ```

**Bản dịch ghi chú cập nhật (VI):** Đoạn mã thiết lập/model đã cập nhật trên Claude Academy:
```python
messages = []

add_user_message(messages, "Generate a very short event bridge rule as json")
add_assistant_message(messages, "```json")

text = chat(messages, stop_sequences=["```"])

import json

# Parse as JSON to validate and format
parsed_json = json.loads(text.strip())
```

## Nội dung bài học (Song ngữ EN / VI)

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's go through a very quick exercise just to make sure the idea of stop sequences and message prefilling are super clear. So in this exercise, I'd like you to write out the exact code I've got right here on the screen. All this code should be really familiar. If you take a look at the prompt, it says generate three different sample AWS CLI commands. Now, when you run this code, you're probably going to get back some output that looks vaguely like this right here. Just make it a little bit easier to read. I rendered it as markdown down here. So here's the sample starting output that I get. You'll notice that it does give us three different sample commands, but has a lot of commentary around them. So I've got a header and then some numbers listing out each individual command.

**VI [00:00]:** Hãy cùng làm nhanh một bài tập để đảm bảo bạn nắm thật chắc ý tưởng về **stop sequence** (chuỗi dừng) và **message prefilling** (điền trước nội dung tin nhắn). Trong bài tập này, bạn hãy viết lại chính xác đoạn code mà tôi đang hiển thị trên màn hình. Toàn bộ đoạn code này hẳn đã rất quen thuộc với bạn. Nếu nhìn vào prompt, yêu cầu là tạo ra ba câu lệnh AWS CLI mẫu khác nhau. Khi chạy đoạn code này, có thể bạn sẽ nhận được output trông gần giống như phần bên đây. Để dễ đọc hơn một chút, tôi đã render nó dưới dạng Markdown ở bên dưới. Đây là output mẫu ban đầu mà tôi nhận được. Bạn sẽ thấy nó đúng là trả về cho chúng ta ba câu lệnh mẫu khác nhau, nhưng lại kèm theo rất nhiều lời bình luận xung quanh. Có cả tiêu đề rồi các mục đánh số liệt kê từng câu lệnh riêng lẻ.

> **EN [00:39]:** For this exercise, I would like you to take this code and using only message prefilling and stop sequences, I want you to get all three different commands in a single response, all right next to each other without any additional comments or explanation or anything like that. And I'd like you to do this using only message prefilling and stop sequences, so no adjusting this prompt at all. So go ahead and give this a shot. I did put a little hint on here, just as a reminder, with message prefilling, it's not limited just using characters like the backticks. You can put any kind of prefill response you want. I would encourage you to pause this video now and give this an exercise a shot. Otherwise, I'll go over a solution right away. So here we go. Here's how we're going to solve this. To solve this, the first thing I recommend you do is take a look at the output without any kind of pre-filling or stop sequences or anything like that. So if we take a look at what we have right here, we'll notice that each of our three commands are wrapped in a series of three backticks. So a good place to get started would probably be to put in a pre-filled

**VI [00:39]:** Trong bài tập này, tôi muốn bạn lấy đoạn code này và chỉ sử dụng message prefilling cùng stop sequence để lấy được cả ba câu lệnh khác nhau trong một phản hồi duy nhất, nằm liền kề nhau mà không có bất kỳ bình luận hay giải thích nào thêm. Bạn chỉ được dùng message prefilling và stop sequence, tuyệt đối không chỉnh sửa prompt này. Hãy thử làm xem sao nhé. Tôi có để lại một gợi ý nhỏ ở đây để nhắc bạn: với message prefilling, bạn không bị giới hạn chỉ dùng các ký tự như dấu backtick. Bạn có thể điền trước bất kỳ nội dung phản hồi nào bạn muốn. Tôi khuyến khích bạn tạm dừng video ngay lúc này và tự thử sức với bài tập. Còn nếu không, tôi sẽ đi vào lời giải ngay bây giờ. Bắt đầu nào. Đây là cách chúng ta sẽ giải quyết bài toán này. Để giải quyết nó, điều đầu tiên tôi khuyên bạn nên làm là xem xét output khi chưa có bất kỳ prefilling hay stop sequence nào. Nếu nhìn vào phần kết quả chúng ta đang có ở đây, bạn sẽ thấy mỗi câu lệnh trong số ba câu lệnh đều được bọc trong một cặp ba dấu backtick. Vậy điểm khởi đầu hợp lý có lẽ là đưa vào một tin nhắn được điền trước

> **EN [01:42]:** message of three backticks to kind of tell Claude, just go right into the command writing right away and skip any initial commentary. And then we might also decide to put in a stop sequence of three backticks as well. Let's see how far that gets us. So I'll put in an assistant message. And I'll start everything off with three backticks. And I'll put in a stop sequence of closing three backticks. Let's run this and see how far it gets us. My initial output looks kind of reasonable, but it's not perfect just yet. I do get three commands. There's one, two, and three.

**VI [01:42]:** gồm ba dấu backtick để ngầm bảo Claude hãy đi thẳng vào việc viết câu lệnh ngay lập tức và bỏ qua mọi lời bình luận mở đầu. Sau đó, chúng ta cũng có thể đặt một stop sequence là ba dấu backtick. Hãy xem cách này đưa chúng ta đến đâu. Tôi sẽ thêm một assistant message, bắt đầu mọi thứ bằng ba dấu backtick, và đặt một stop sequence là ba dấu backtick đóng. Hãy chạy thử xem kết quả ra sao. Output ban đầu trông khá hợp lý, nhưng vẫn chưa thực sự hoàn hảo. Đúng là tôi đã nhận được ba câu lệnh: một, hai và ba.

> **EN [02:21]:** But you'll notice that I also get the word bash added at the very start. So where's that word coming from exactly? Well, let me show you what Claude is really trying to do here. We provided the initial assistant message of those three backticks. Whenever you put down three back ticks, it's kind of indicating that you are writing out some markdown. And when you are writing a markdown code block with back ticks, you can optionally put in a language identifier right here. If you choose to put one in, that whenever you render this as markdown, the content inside of those back ticks, we rendered using that language's syntax highlighting. So in this case, Claude decided to put in bash right here just to say, hey, we should use bash styles syntax highlighting when we render this stuff out.

**VI [02:21]:** Nhưng bạn sẽ để ý thấy từ `bash` cũng bị thêm vào ngay ở đầu. Vậy chính xác thì từ đó từ đâu mà ra? Để tôi chỉ cho bạn thấy Claude thực sự đang cố làm gì ở đây. Chúng ta đã cung cấp assistant message ban đầu gồm ba dấu backtick. Bất cứ khi nào bạn viết ba dấu backtick, điều đó ngầm báo hiệu rằng bạn đang viết nội dung Markdown. Và khi viết một code block Markdown bằng dấu backtick, bạn có thể tùy chọn thêm một định danh ngôn ngữ ngay tại vị trí này. Nếu bạn chọn thêm vào, thì khi render dưới dạng Markdown, nội dung bên trong cặp backtick đó sẽ được hiển thị với syntax highlighting (tô sáng cú pháp) theo ngôn ngữ tương ứng. Vì vậy trong trường hợp này, Claude đã quyết định điền `bash` ngay đây để báo rằng chúng ta nên dùng kiểu syntax highlighting của bash khi render đoạn nội dung này.

> **EN [03:04]:** Now for us, we don't want that at all. So one way we could address this would be to adjust our pre-filled message right here and just include bash ourselves. So that's now going to make it super clear to Claude itself that, yes, you are inside of a Markdown code block. And inside this code block, you should be writing out bash formatted commands. So let me try running this again and see how I do now. Okay, so that looks better. Now I will tell you that from this point, there are probably two additional errors that you might want to address. The first is, sometimes you will get back a single command, which is kind of an indication that Claude might want to write out three separate markdown code blocks. The other problem that you might run into, because we are now using a bash code block, Claude might try to insert some bash formatted comments in there as well. So it might be something like, This command does XYZ, and you might see that repeated. And so we definitely don't want those comments really just because that was one of the requirements of this exercise. So to get rid of those comments and to also make sure that we get

**VI [03:04]:** Với chúng ta thì hoàn toàn không muốn điều đó xảy ra. Vì vậy, một cách để xử lý là chỉnh sửa lại tin nhắn prefill ngay tại đây và tự mình thêm sẵn `bash` vào. Làm như vậy sẽ cho Claude thấy cực kỳ rõ ràng rằng: đúng rồi, bạn đang ở bên trong một code block Markdown, và trong code block này, bạn cần viết ra các câu lệnh theo định dạng bash. Hãy thử chạy lại xem lần này thế nào. Được rồi, trông ổn hơn nhiều. Tuy nhiên, từ bước này trở đi, có lẽ sẽ có thêm hai vấn đề nữa mà bạn cần xử lý. Thứ nhất, đôi khi bạn sẽ chỉ nhận lại một câu lệnh duy nhất — đó là dấu hiệu cho thấy Claude có xu hướng muốn viết thành ba code block Markdown tách biệt nhau. Vấn đề thứ hai bạn có thể gặp phải là vì hiện tại chúng ta đang dùng code block `bash`, Claude có thể sẽ cố chèn thêm các comment (chú thích) theo cú pháp bash vào trong đó. Chẳng hạn như `"This command does XYZ"`, và bạn có thể thấy kiểu đó lặp lại. Chúng ta chắc chắn không muốn có những comment như vậy vì đó là một trong những yêu cầu của bài tập này. Vậy nên, để loại bỏ các comment đó đồng thời đảm bảo lấy được

> **EN [04:08]:** all three commands more reliably, we can use that hint I gave you. Remember the hint was message prefilling isn't just limited to designating characters like backticks or stuff like that. We can also use the message prefill to dramatically guide Claude in how it's going to answer us. So in this case, we could add in something like Here are all three commands in a single block without any comments. And then I'll put in a colon right there and then a new line, just so it starts all the markdown stuff on the next line down. So I'm gonna try running this and we should now get some much more reliable output. Okay, that looks good. And of course I can keep running all day and we're probably gonna see exactly the result we want. Okay, this looks good.

**VI [04:08]:** cả ba câu lệnh một cách ổn định hơn, chúng ta có thể sử dụng gợi ý mà tôi đã đưa ra cho bạn. Hãy nhớ gợi ý là message prefilling không chỉ giới hạn ở các ký tự đánh dấu như dấu backtick hay những thứ tương tự. Chúng ta còn có thể dùng message prefill để định hướng mạnh mẽ cách Claude trả lời. Trong trường hợp này, chúng ta có thể thêm vào một câu như "Here are all three commands in a single block without any comments", rồi đặt dấu hai chấm ngay sau đó và xuống dòng, để toàn bộ phần Markdown bắt đầu ở dòng kế tiếp. Giờ tôi sẽ chạy thử và chúng ta sẽ thu được output ổn định hơn nhiều. Tuyệt, trông rất ổn. Và tất nhiên dù tôi có chạy đi chạy lại cả ngày thì khả năng cao vẫn sẽ nhận được chính xác kết quả như mong muốn. Rất tốt.

# 3.11 — Controlling model output
**Tiêu đề (VI):** Kiểm soát đầu ra của mô hình
- **Khóa học:** Claude on Google Cloud · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/controlling-model-output
- **Bản tiếng Anh nguyên gốc:** [`11-controlling-model-output.en.md`](./11-controlling-model-output.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> messages = []
> add_user_message(messages, "Is tea or coffee better at breakfast?")
> add_assistant_message(messages, "Coffee is better because")
> answer = chat(messages)
>
> def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
>     params = {
>         "model": model,
>         "max_tokens": 1000,
>         "messages": messages,
>         "temperature": temperature
>     }
>     if system:
>         params["system"] = system
>     if stop_sequences:
>         params["stop_sequences"] = stop_sequences
>
>     message = client.messages.create(**params)
>     return message.content[0].text
> ```

**Bản dịch ghi chú cập nhật (VI):** Đoạn mã thiết lập/model được cập nhật trên Claude Academy:
```python
messages = []
add_user_message(messages, "Is tea or coffee better at breakfast?")
add_assistant_message(messages, "Coffee is better because")
answer = chat(messages)

def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
    params = {
        "model": model,
        "max_tokens": 1000,
        "messages": messages,
        "temperature": temperature
    }
    if system:
        params["system"] = system
    if stop_sequences:
        params["stop_sequences"] = stop_sequences

    message = client.messages.create(**params)
    return message.content[0].text
```

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Beyond crafting better prompts, there are two powerful techniques for controlling Claude's output: prefilled assistant messages and stop sequences. These methods give you precise control over how Claude responds and when it stops generating text.

**VI:** Ngoài việc viết prompt tốt hơn, có hai kỹ thuật mạnh mẽ giúp bạn kiểm soát đầu ra của Claude: điền sẵn tin nhắn assistant (prefilled assistant messages) và chuỗi dừng (stop sequences). Các phương pháp này cho phép bạn kiểm soát chính xác cách Claude phản hồi cũng như thời điểm mô hình dừng tạo văn bản.

## Prefilled Assistant Messages
## Tin nhắn Assistant được điền sẵn (Prefilled Assistant Messages)

> **EN:**
> Message prefilling lets you provide the beginning of Claude's response, which it will then continue from that starting point. This technique is incredibly useful for steering Claude in a specific direction.

**VI:** Kỹ thuật **message prefilling** (điền sẵn tin nhắn) cho phép bạn cung cấp phần mở đầu cho câu trả lời của Claude, và Claude sẽ viết tiếp từ điểm bắt đầu đó. Kỹ thuật này cực kỳ hữu ích để định hướng Claude theo một chiều cụ thể.

> **EN:**
> Here's how it works: instead of just sending a user message, you add an assistant message at the end of your message list. Claude sees this assistant message and thinks "I've already started responding to this question, so I should continue from where I left off."

**VI:** Cách hoạt động như sau: thay vì chỉ gửi một user message, bạn thêm một assistant message vào cuối danh sách tin nhắn. Claude nhìn thấy assistant message này và hiểu rằng: "Mình đã bắt đầu trả lời câu hỏi này rồi, nên mình sẽ viết tiếp từ chỗ còn dang dở."

> **EN:**
> For example, if you ask "Is tea or coffee better at breakfast?" without prefilling, Claude typically gives a balanced response mentioning both options. But if you add an assistant message saying "Coffee is better because", Claude will continue from there and build a case for coffee.

**VI:** Ví dụ, nếu bạn hỏi "Trà hay cà phê tốt hơn vào bữa sáng?" mà không dùng prefilling, Claude thường sẽ đưa ra câu trả lời cân bằng, nhắc đến cả hai lựa chọn. Nhưng nếu bạn thêm một assistant message với nội dung "Cà phê tốt hơn vì", Claude sẽ tiếp nối từ đó và đưa ra các lập luận ủng hộ cà phê.

> **EN:**
> The key thing to understand is that Claude continues from exactly where your prefilled text ends. If you write "Coffee is better because", Claude won't repeat that text - it will pick up right after "because" and complete the thought.

**VI:** Điều cốt lõi cần nắm là Claude sẽ viết tiếp chính xác từ chỗ phần văn bản bạn điền sẵn kết thúc. Nếu bạn viết "Cà phê tốt hơn vì", Claude sẽ không lặp lại cụm từ đó — nó sẽ nối tiếp ngay sau chữ "vì" và hoàn thành ý.

> **EN:**
> Here's the code structure:

**VI:** Dưới đây là cấu trúc code:

```
messages = []
add_user_message(messages, "Is tea or coffee better at breakfast?")
add_assistant_message(messages, "Coffee is better because")
answer = chat(messages)
```

> **EN:**
> You can steer Claude in any direction using this technique:

**VI:** Bạn có thể định hướng Claude theo bất kỳ chiều nào bằng kỹ thuật này:

> **EN:**
> - Favor coffee: "Coffee is better because"

**VI:** - Ủng hộ cà phê: "Cà phê tốt hơn vì"

> **EN:**
> - Favor tea: "Tea is better because"

**VI:** - Ủng hộ trà: "Trà tốt hơn vì"

> **EN:**
> - Take a contrarian stance: "Neither is very good because"

**VI:** - Đưa ra quan điểm trái ngược: "Không loại nào quá tốt vì"

## Stop Sequences
## Chuỗi dừng (Stop Sequences)

> **EN:**
> Stop sequences force Claude to end its response as soon as it generates a specific string of characters. This is perfect for controlling the length or endpoint of responses.

**VI:** **Stop sequences** (chuỗi dừng) buộc Claude kết thúc câu trả lời ngay khi nó sinh ra một chuỗi ký tự cụ thể. Kỹ thuật này rất lý tưởng để kiểm soát độ dài hoặc điểm kết thúc của phản hồi.

> **EN:**
> The concept is straightforward: you provide a list of strings, and when Claude generates any of those strings, it immediately stops and returns whatever it has generated up to that point.

**VI:** Ý tưởng rất đơn giản: bạn cung cấp một danh sách các chuỗi ký tự, và khi Claude sinh ra bất kỳ chuỗi nào trong số đó, nó sẽ dừng ngay lập tức và trả về toàn bộ nội dung đã sinh tính đến thời điểm đó.

> **EN:**
> For example, if you ask Claude to "Count from 1 to 10" with a stop sequence of "5", you'll get:

**VI:** Ví dụ, nếu bạn yêu cầu Claude "Đếm từ 1 đến 10" với stop sequence là "5", bạn sẽ nhận được:

```
add_user_message(messages, "Count from 1 to 10")
answer = chat(messages, stop_sequences=["5"])
```

> **EN:**
> This returns: "1, 2, 3, 4, " - stopping right before the "5" is included in the output.

**VI:** Kết quả trả về là: "1, 2, 3, 4, " — dừng lại ngay trước khi ký tự "5" xuất hiện trong đầu ra.

> **EN:**
> You can be more precise with your stop sequences. If you want to avoid the trailing comma and space, use `stop_sequences=[", 5"]` instead. This will give you a cleaner result: "1, 2, 3, 4".

**VI:** Bạn có thể thiết lập stop sequences chính xác hơn nữa. Nếu muốn tránh dấu phẩy và khoảng trắng thừa ở cuối, hãy dùng `stop_sequences=[", 5"]`. Cách này sẽ cho kết quả gọn gàng hơn: "1, 2, 3, 4".

> **EN:**
> Stop sequences are particularly useful for:

**VI:** Stop sequences đặc biệt hữu ích cho việc:

> **EN:**
> - Limiting list lengths

**VI:** - Giới hạn độ dài danh sách

> **EN:**
> - Stopping at specific markers or delimiters

**VI:** - Dừng tại các dấu hiệu hoặc ký tự phân tách (delimiter) cụ thể

> **EN:**
> - Creating consistent output formats

**VI:** - Tạo định dạng đầu ra nhất quán

> **EN:**
> - Preventing overly long responses

**VI:** - Ngăn chặn các câu trả lời quá dài

> **EN:**
> Both techniques give you fine-grained control over Claude's behavior, allowing you to create more predictable and targeted responses for your applications.

**VI:** Cả hai kỹ thuật đều mang lại cho bạn khả năng kiểm soát chi tiết hành vi của Claude, giúp tạo ra các phản hồi dễ dự đoán và bám sát mục tiêu hơn cho ứng dụng của bạn.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Besides just changing our prompts we send into Claude, there are two other ways we could strongly influence the output that we get out of it. So in this video, we're going to discuss two techniques. One is pre-filling assistant messages, and second is stop sequences. Let's first take a look at pre-filling assistant messages. Okay, let's imagine that we send Claude some kind of really tough to answer question. Something like is tea or coffee better at breakfast? I have absolutely no idea what kind of response Claude would give me. As a matter of fact, let's go over to our Jupyter notebook really quickly and see what kind of response we get in the first place. Back inside of my notebook, I'm creating an empty list of messages. I'm then going to add in a user message with text of is tea or coffee better at breakfast. I then feed in the list of messages to our chat function, and then I'm going to print out the answer that we get back. I'm going to run this. Then, if we take a look at the response, we'll see that Claude is not taking a strong stance one way or the other. Instead, Claude is kind of taking a middle road here and saying, some people like tea and some people like coffee. Overall, this response is absolutely

**VI [00:00]:** Bên cạnh việc thay đổi các prompt gửi cho Claude, còn có hai cách khác giúp chúng ta tác động mạnh mẽ đến đầu ra nhận được. Trong video này, chúng ta sẽ tìm hiểu hai kỹ thuật đó. Thứ nhất là điền sẵn assistant message (pre-filling assistant messages), và thứ hai là stop sequences. Trước tiên, hãy xem xét kỹ thuật điền sẵn assistant message. Giả sử chúng ta gửi cho Claude một câu hỏi thực sự khó trả lời, chẳng hạn như trà hay cà phê tốt hơn vào bữa sáng? Tôi hoàn toàn không biết Claude sẽ trả lời thế nào. Thực tế, hãy quay lại Jupyter notebook một chút để xem ban đầu chúng ta nhận được phản hồi ra sao. Trở lại trong notebook, tôi tạo một danh sách messages rỗng. Sau đó, tôi thêm một user message với nội dung hỏi trà hay cà phê tốt hơn vào bữa sáng. Tiếp theo, tôi truyền danh sách messages này vào hàm chat, rồi in câu trả lời nhận được. Tôi sẽ chạy đoạn code này. Khi nhìn vào phản hồi, bạn sẽ thấy Claude không đứng hẳn về phía nào cả. Thay vào đó, Claude chọn cách trả lời trung dung, kiểu như có người thích trà và có người thích cà phê. Nhìn chung, câu trả lời này hoàn toàn

> **EN [01:04]:** okay, but there might be some scenarios where we want to direct Claude's response in one direction or another. There might be a scenario where we want to always direct Claude to favoring tea, or another where we want to direct it towards favoring coffee. So one way we could do this is by pre-filling an assistant response. With message pre-filling, we're still going to assemble a list of messages. We're going to put our user prompt inside there, but there's going to be one extra little difference. You and I are going to manually put on an assistant message at the very end, and you and I are going to author the content inside of that assistant message. And then in Claude, we can kind of imagine this is what goes on behind the scenes. We can imagine that Claude is going to see that first message and say to itself, OK, the user wants to know what I think about coffee versus tea. It is then going to take a look at the second message, which is an assistant message. And because it is an assistant message, Claude is going to say to itself, oh, it looks like I already have some thoughts on the situation.

**VI [01:04]:** ổn, nhưng sẽ có những tình huống bạn muốn định hướng câu trả lời của Claude theo một chiều nhất định. Chẳng hạn, có trường hợp bạn luôn muốn Claude nghiêng về phía ủng hộ trà, hoặc trường hợp khác lại muốn nó ủng hộ cà phê. Một cách để làm điều đó là điền sẵn (pre-fill) phản hồi của assistant. Với kỹ thuật message pre-filling, chúng ta vẫn tạo một danh sách tin nhắn và đưa user prompt vào bên trong, nhưng có một điểm khác biệt nhỏ. Bạn sẽ tự tay thêm một assistant message vào cuối cùng và tự viết nội dung cho assistant message đó. Ở phía Claude, bạn có thể hình dung quá trình diễn ra đằng sau như sau: Claude nhìn thấy tin nhắn đầu tiên và hiểu rằng người dùng muốn biết ý kiến của mình về cà phê và trà. Sau đó, nó xem tiếp tin nhắn thứ hai — vốn là một assistant message. Và vì đó là assistant message, Claude sẽ tự nhủ: à, có vẻ như mình đã có sẵn vài suy nghĩ về vấn đề này rồi.

> **EN [02:01]:** So I better continue my final response. I'm going to send back using this as a starter. So Claude is going to essentially use this as the start of its response. Because Claude sees the sentence, coffee is better because that's going to very strongly steer it in the direction of supporting coffee as being better at breakfast. So chances are, Claude is going to give us back a final assistant message that says something like, it has higher caffeine, which implies talking about coffee. Now the one very important thing here to distinguish is that whenever we put in this final assistant message right here, Claude is going to assume that that is kind of content that has already been authored, and it's going to continue its response from the very end of this sentence. So you would kind of expect Claude to give you back a full response like this, where it says coffee is better because it has a higher caffeine, that is not the case.

**VI [02:01]:** Vì vậy mình nên viết tiếp câu trả lời cuối cùng bằng cách lấy đoạn này làm điểm khởi đầu. Về cơ bản, Claude sẽ dùng đoạn văn bản đó làm phần mở đầu cho phản hồi của nó. Khi nhìn thấy câu "Cà phê tốt hơn vì", Claude sẽ bị định hướng rất mạnh theo hướng lập luận rằng cà phê tốt hơn cho bữa sáng. Do đó, nhiều khả năng Claude sẽ trả về phần assistant message tiếp theo đại loại như "nó có hàm lượng caffeine cao hơn", tức là đang nói tiếp về cà phê. Một điểm cực kỳ quan trọng cần phân biệt ở đây là: bất cứ khi nào bạn đặt một assistant message ở cuối như thế này, Claude sẽ mặc định rằng phần nội dung đó đã được viết rồi, và nó sẽ tiếp tục câu trả lời ngay từ điểm kết thúc của câu đó. Vì vậy, nếu bạn kỳ vọng Claude trả về nguyên một câu hoàn chỉnh kiểu như "Cà phê tốt hơn vì nó có hàm lượng caffeine cao hơn", thì thực tế không phải vậy.

> **EN [02:52]:** It's going to continue the response from the very end of whatever you pre-filled with. So in other words, this is not really a complete sentence. And if you want to use this, you're probably going to have to go back and kind of stitch together that text right there and that text right there. Okay, this is when you explain it, something that's kind of hard to understand. But in practice, it ends up being really easy once you see a demo or two. So let's just go right out some more code and see how this actually works. So back over here, if you want to steer a Claude in the direction of favoring coffee, right after adding in the user message, we can then add in an assistant message. Pass in our list of messages, and we will then put in our pre-fill here. So I might say something like, coffee is better because, and that's all we have to do. We are now adding in two distinct messages to our initial list of messages and setting those off to Claude. Again, Claude is going to see the assistant message and assume that it authored this content.

**VI [02:52]:** Nó sẽ nối tiếp câu trả lời ngay từ cuối đoạn văn bản bạn đã điền sẵn. Nói cách khác, phần trả về chưa hẳn là một câu hoàn chỉnh. Nếu muốn sử dụng kết quả này, có thể bạn sẽ cần ghép phần văn bản điền sẵn đó với phần văn bản Claude vừa sinh ra. Nghe giải thích thì có vẻ hơi khó hình dung, nhưng trên thực tế lại rất dễ hiểu khi bạn xem qua một vài ví dụ minh họa. Vậy hãy viết thêm một ít code để xem cơ chế này hoạt động ra sao. Quay lại code ở đây, nếu bạn muốn định hướng Claude theo hướng ủng hộ cà phê, ngay sau khi thêm user message, chúng ta sẽ thêm một assistant message. Truyền danh sách messages vào, rồi đặt phần pre-fill ở đây. Tôi có thể viết đại loại như "Cà phê tốt hơn vì", và chỉ cần như vậy thôi. Lúc này chúng ta đã đưa hai tin nhắn riêng biệt vào danh sách ban đầu và gửi lên Claude. Một lần nữa, Claude sẽ nhìn thấy assistant message và coi như chính nó đã viết nội dung đó.

> **EN [03:45]:** So the rest of the response we're going to get back is going to be steered towards favoring coffee. Now let's run this and see what kind of response we get back. And there we go. So now Claude has distinctly taken the position of favoring coffee over breakfast, and it justified the earlier text that we wrote in. It justified it by saying coffee gives you an energy boost to start the day. If we wanted to change the direction of Claude towards favoring tea, we could just change coffee to tea, like so, rerun it, and now we'll get some justification on why tea is better. Finally, we could also steer a Claude towards totally different directions. So we could change the assistant message to something like neither is very good because, and now Claude is going to try to justify neither tea nor coffee being very good at breakfast. Now that we have seen message pre-filling, let's take a look at the other topic for this video, which is stop sequences. Stop sequences are going to force Claude to stop generating a response as soon as it generates some particular string that you provide.

**VI [03:45]:** Do vậy, phần còn lại của phản hồi trả về sẽ được định hướng theo hướng ủng hộ cà phê. Giờ hãy chạy thử để xem chúng ta nhận được gì. Đấy, kết quả đây rồi. Bây giờ Claude đã chọn rõ lập trường ủng hộ cà phê vào bữa sáng, và giải thích hợp lý hóa cho đoạn chữ chúng ta đã viết sẵn trước đó, bằng cách nói rằng cà phê giúp bạn nạp năng lượng để bắt đầu ngày mới. Nếu muốn đổi hướng Claude sang ủng hộ trà, bạn chỉ cần đổi cà phê thành trà như thế này, chạy lại, và lúc này bạn sẽ nhận được các lý giải vì sao trà tốt hơn. Cuối cùng, bạn cũng có thể lái Claude theo những hướng hoàn toàn khác. Chẳng hạn, đổi assistant message thành "Không loại nào quá tốt vì", và Claude sẽ cố gắng lập luận vì sao cả trà lẫn cà phê đều không thực sự tốt cho bữa sáng. Sau khi đã nắm được message pre-filling, hãy cùng xem chủ đề thứ hai của video này là stop sequences. Stop sequences sẽ buộc Claude ngừng sinh phản hồi ngay khi nó tạo ra một chuỗi ký tự cụ thể mà bạn cung cấp.

> **EN [04:41]:** So let's imagine that we provide a prompt of count from 1 to 10, and naturally our expectation would be that we get back 1, 2, 3, 4, 5 all the way up to 10. We could stop the generation early by providing a stop sequence of the string 5. Then internally, whenever Claude generates the string 5, it's going to immediately stop the response and send whatever it has generated already back to us. Again, let's take a look at a quick example of this. Back inside of my notebook, I'm going to scroll up and find our chat function implementation. I'm going to add in an additional argument to this of stop sequences, and I'll default it to be an empty list. I'm then going to update my parameters dictionary to add in that stop sequences argument. Then I'll go down to the bottom of my notebook where I will add in a new code cell. I'm going to again make an empty list of messages. I'll add a user message to the list and I'll ask Claude to count from 1 to 10. I'll then feed that list into the chat function and print out the answer. So let's run this, and as expected,

**VI [04:41]:** Hãy thử hình dung rằng chúng ta truyền vào một prompt yêu cầu đếm từ 1 đến 10, và tất nhiên kỳ vọng của chúng ta là nhận về 1, 2, 3, 4, 5 cho đến tận 10. Chúng ta có thể dừng quá trình sinh văn bản sớm hơn bằng cách cung cấp một stop sequence (chuỗi dừng) là chuỗi 5. Khi đó, ở bên trong hệ thống, bất cứ khi nào Claude sinh ra chuỗi 5, nó sẽ lập tức dừng phản hồi và gửi lại cho chúng ta toàn bộ phần nội dung đã sinh trước đó. Một lần nữa, hãy xem nhanh một ví dụ về cách hoạt động này. Quay lại trong notebook, mình sẽ cuộn lên và tìm phần triển khai hàm chat của chúng ta. Mình sẽ thêm vào đó một tham số mới là stop sequences, với giá trị mặc định là một danh sách rỗng. Sau đó, mình sẽ cập nhật dictionary parameters để thêm tham số stop sequences này vào. Tiếp theo, mình kéo xuống cuối notebook và thêm một code cell mới. Mình lại tạo một danh sách messages rỗng, thêm một tin nhắn của người dùng vào danh sách và yêu cầu Claude đếm từ 1 đến 10. Sau đó mình truyền danh sách đó vào hàm chat và in ra câu trả lời. Giờ hãy chạy đoạn mã này, và đúng như dự đoán,

> **EN [05:46]:** we'll probably get back one through 10. Now let's try to cap the sequence at 5. In other words, if Claude ever generates the character 5, I want to immediately stop its response and generate no more text after that. To do so, I could add in a stop sequences list right here. Inside of it, I'll put a string containing 5. Then, if I run the cell, I should see 1, 2, 3, 4, the comma and the space, and then 5 was generated, but because I provided that as a stop sequence, the entire generation is going to end right there, and 5 is not going to be included. If I wanted to clip off that extra space and comma right there, I could add in to my stop sequence, comma space 5, like so. And now if I run this again, I'll get just 1, 2, 3, 4.

**VI [05:46]:** nhiều khả năng chúng ta sẽ nhận lại dãy số từ 1 đến 10. Bây giờ hãy thử giới hạn chuỗi này ở số 5. Nói cách khác, nếu Claude sinh ra ký tự 5, mình muốn nó dừng phản hồi ngay lập tức và không sinh thêm bất kỳ văn bản nào sau đó nữa. Để làm vậy, mình có thể truyền vào một danh sách stop sequences ngay tại đây. Bên trong danh sách đó, mình đặt một chuỗi chứa 5. Khi chạy cell này, chúng ta sẽ thấy 1, 2, 3, 4, dấu phẩy và khoảng trắng, rồi sau đó số 5 được sinh ra — nhưng vì chúng ta đã cung cấp nó làm stop sequence, toàn bộ quá trình sinh nội dung sẽ kết thúc ngay tại điểm đó và số 5 sẽ không được đưa vào kết quả. Nếu muốn cắt bỏ luôn cả dấu phẩy và khoảng trắng thừa ở đó, mình có thể đưa chuỗi gồm dấu phẩy, khoảng trắng và 5 vào stop sequence, như thế này. Và bây giờ nếu chạy lại, mình sẽ chỉ nhận được 1, 2, 3, 4.

# 2.9 — Controlling model output
**Tiêu đề (VI):** Kiểm soát đầu ra của mô hình
- **Khóa học:** Claude with Amazon Bedrock · **Chương 2:** Working with the API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-amazon-bedrock/controlling-model-output
- **Bản tiếng Anh nguyên gốc:** [`09-controlling-model-output.en.md`](./09-controlling-model-output.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> messages = []
> add_user_message(messages, "Is coffee or tea better for breakfast?")
> add_assistant_message(messages, "Coffee is better because")
>
> chat(messages)
>
> def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
>     params = {
>         "modelId": model_id,
>         "messages": messages,
>         "inferenceConfig": {
>             "temperature": temperature,
>             "stopSequences": stop_sequences
>         },
>     }
>
>     if system:
>         params["system"] = [{"text": system}]
>
>     response = client.converse(**params)
>     return response["output"]["message"]["content"][0]["text"]
> ```

**Bản dịch ghi chú cập nhật (VI):** Đoạn mã setup/model đã được cập nhật trên Claude Academy:
```python
messages = []
add_user_message(messages, "Is coffee or tea better for breakfast?")
add_assistant_message(messages, "Coffee is better because")

chat(messages)

def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
    params = {
        "modelId": model_id,
        "messages": messages,
        "inferenceConfig": {
            "temperature": temperature,
            "stopSequences": stop_sequences
        },
    }

    if system:
        params["system"] = [{"text": system}]

    response = client.converse(**params)
    return response["output"]["message"]["content"][0]["text"]
```

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Beyond crafting better prompts, there are two powerful techniques for controlling Claude's output: prefilled assistant messages and stop sequences. These methods give you precise control over how Claude responds and when it stops generating text.

**VI:** Ngoài việc viết prompt tốt hơn, có hai kỹ thuật mạnh mẽ giúp bạn kiểm soát đầu ra của Claude: điền sẵn tin nhắn assistant (prefilled assistant messages) và chuỗi dừng (stop sequences). Các phương pháp này cho phép bạn kiểm soát chính xác cách Claude phản hồi cũng như thời điểm mô hình dừng tạo văn bản.

## Prefilled Assistant Messages
## Tin nhắn Assistant được điền sẵn (Prefilled Assistant Messages)

> **EN:**
> Message prefilling lets you provide the beginning of Claude's response, which strongly influences the direction of its answer. Instead of letting Claude decide how to start its response, you give it a specific opening that steers the conversation.

**VI:** Kỹ thuật điền sẵn tin nhắn (message prefilling) cho phép bạn cung cấp phần mở đầu cho câu trả lời của Claude, qua đó định hướng mạnh mẽ nội dung phản hồi. Thay vì để Claude tự quyết định cách bắt đầu, bạn đưa cho nó một câu mở đầu cụ thể để dẫn dắt cuộc hội thoại.

> **EN:**
> Here's how it works: you build your normal list of messages with the user's question, but then add an assistant message at the end containing the start of the response you want. When Claude processes this, it sees the assistant message and thinks "I've already started responding to this question, so I should continue from where I left off."

**VI:** Cách hoạt động như sau: bạn tạo danh sách tin nhắn bình thường với câu hỏi của người dùng, nhưng sau đó thêm một tin nhắn assistant ở cuối chứa phần mở đầu câu trả lời mà bạn mong muốn. Khi Claude xử lý danh sách này, nó sẽ thấy tin nhắn assistant đó và hiểu rằng: "Mình đã bắt đầu trả lời câu hỏi này rồi, nên mình cần viết tiếp từ chỗ còn dang dở."

> **EN:**
> For example, if you ask "Is tea or coffee better at breakfast?" and prefill with "Coffee is better because", Claude will continue from that point and build a response supporting coffee. The key insight is that Claude will pick up exactly where your prefilled text ends - it won't repeat what you've written.

**VI:** Ví dụ, nếu bạn hỏi "Is tea or coffee better at breakfast?" (Trà hay cà phê tốt hơn cho bữa sáng?) và điền sẵn "Coffee is better because" (Cà phê tốt hơn vì), Claude sẽ viết tiếp từ điểm đó và xây dựng câu trả lời ủng hộ cà phê. Điểm mấu chốt là Claude sẽ nối tiếp chính xác từ vị trí kết thúc của phần văn bản bạn đã điền sẵn — nó sẽ không lặp lại những gì bạn đã viết.

> **EN:**
> Let's see this in practice:

**VI:** Hãy xem cách hoạt động trong thực tế:

```
messages = []
add_user_message(messages, "Is coffee or tea better for breakfast?")
add_assistant_message(messages, "Coffee is better because")

chat(messages)
```

> **EN:**
> This returns something like "it has more caffeine." Notice that Claude continues directly from your prefilled text, so you'll need to combine both parts to get the complete response: "Coffee is better because it has more caffeine."

**VI:** Đoạn mã này sẽ trả về kết quả dạng như "it has more caffeine." (nó chứa nhiều caffeine hơn.). Lưu ý rằng Claude viết tiếp trực tiếp từ phần văn bản bạn đã điền sẵn, vì vậy bạn cần ghép cả hai phần lại để có được câu trả lời hoàn chỉnh: "Coffee is better because it has more caffeine."

> **EN:**
> You can steer Claude in any direction by changing your prefilled text:

**VI:** Bạn có thể điều hướng Claude theo bất kỳ hướng nào bằng cách thay đổi đoạn văn bản điền sẵn:

> **EN:**
> - `"Tea is better because"` - pushes toward tea

**VI:** - `"Tea is better because"` - hướng câu trả lời nghiêng về trà

> **EN:**
> - `"They are the same because"` - creates a neutral response

**VI:** - `"They are the same because"` - tạo ra câu trả lời trung lập

## Stop Sequences
## Chuỗi dừng (Stop Sequences)

> **EN:**
> Stop sequences force Claude to end its response immediately when it generates specific text. This is useful when you want to truncate output at a particular point or prevent Claude from continuing past a certain marker.

**VI:** Stop sequences (chuỗi dừng) buộc Claude kết thúc câu trả lời ngay lập tức khi mô hình sinh ra một đoạn văn bản cụ thể. Điều này rất hữu ích khi bạn muốn cắt ngắn đầu ra tại một điểm nhất định hoặc ngăn Claude viết tiếp vượt qua một mốc đánh dấu nào đó.

> **EN:**
> The concept is straightforward: you provide a list of strings, and as soon as Claude generates any of those strings, it stops and returns whatever it has generated so far. The stop sequence itself is not included in the response.

**VI:** Nguyên lý rất đơn giản: bạn cung cấp một danh sách các chuỗi ký tự, và ngay khi Claude tạo ra bất kỳ chuỗi nào trong số đó, mô hình sẽ dừng lại và trả về toàn bộ phần nội dung đã tạo trước đó. Bản thân chuỗi dừng sẽ không nằm trong kết quả trả về.

> **EN:**
> To use stop sequences, you need to modify your chat function to accept them as a parameter:

**VI:** Để sử dụng stop sequences, bạn cần chỉnh sửa hàm chat để nhận chúng làm tham số:

```
def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
    params = {
        "modelId": model_id,
        "messages": messages,
        "inferenceConfig": {
            "temperature": temperature,
            "stopSequences": stop_sequences
        },
    }
```

> **EN:**
> Here's a practical example:

**VI:** Dưới đây là một ví dụ thực tế:

```
messages = []
add_user_message(messages, "Count from 1 to 10")

chat(messages, stop_sequences=["5"])
```

> **EN:**
> This returns "1, 2, 3, 4," and stops before including the "5". You can specify multiple stop sequences, and Claude will stop at whichever one it encounters first:

**VI:** Kết quả trả về là "1, 2, 3, 4," và dừng lại trước khi xuất hiện số "5". Bạn có thể chỉ định nhiều stop sequence cùng lúc, và Claude sẽ dừng tại chuỗi nào mà nó gặp trước tiên:

```
chat(messages, stop_sequences=["5", "3, 4"])
```

> **EN:**
> Stop sequences are particularly useful for:

**VI:** Stop sequences đặc biệt hữu ích cho việc:

> **EN:**
> - Controlling the length of responses

**VI:** - Kiểm soát độ dài của câu trả lời

> **EN:**
> - Stopping at natural breakpoints in structured output

**VI:** - Dừng tại các điểm ngắt tự nhiên trong đầu ra có cấu trúc

> **EN:**
> - Preventing Claude from continuing past specific markers or delimiters

**VI:** - Ngăn Claude viết tiếp vượt qua các ký hiệu đánh dấu hoặc dấu phân cách (delimiter) cụ thể

> **EN:**
> Both techniques give you fine-grained control over Claude's behavior, allowing you to shape responses in ways that simple prompting alone cannot achieve.

**VI:** Cả hai kỹ thuật này đều mang lại cho bạn khả năng kiểm soát chi tiết hành vi của Claude, cho phép bạn định hình câu trả lời theo những cách mà việc viết prompt đơn thuần không thể đạt được.

#### Downloads
#### Tải xuống

> **EN:**
> - [004_Controlling_Output_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276723) *(tải từ trang bài học)*

**VI:** - [004_Controlling_Output_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276723) *(tải từ trang bài học)*

> **EN:**
> - [004_Controlling_Output.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276723) *(tải từ trang bài học)*

**VI:** - [004_Controlling_Output.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276723) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Besides just changing our prompts that we send into Claude, there are two other ways we could strongly influence the output that we get out of it. So in this video, we're going to discuss two techniques. One is pre-filling assistant messages, and second is stop sequences. Let's first take a look at pre-filling assistant messages. Okay, let's imagine that we send Claude some kind of really tough to answer question, something like is tea or coffee better at breakfast. I have absolutely no idea what kind of response Claude would give me. As a matter of fact, let's go over to our Jupyter notebook really quickly and see what kind of response we get in the first place. So back over here, I have created a new notebook, still has all the same code we had previously though, so I'm still making a client, assigning my model ID, and then I define those three helper functions.

**VI [00:00]:** Ngoài việc chỉ thay đổi các prompt gửi cho Claude, còn có hai cách khác giúp chúng ta tác động mạnh mẽ đến đầu ra nhận được. Vì vậy, trong video này, chúng ta sẽ tìm hiểu hai kỹ thuật: thứ nhất là điền sẵn tin nhắn assistant (pre-filling assistant messages), và thứ hai là stop sequences (chuỗi dừng). Trước tiên, hãy cùng xem xét kỹ thuật điền sẵn tin nhắn assistant. Giả sử chúng ta gửi cho Claude một câu hỏi thực sự khó phân định, chẳng hạn như trà hay cà phê tốt hơn cho bữa sáng. Tôi hoàn toàn không biết Claude sẽ đưa ra câu trả lời như thế nào. Thực tế là hãy mở nhanh Jupyter notebook để xem ngay ban đầu chúng ta nhận được phản hồi ra sao. Quay lại đây, tôi đã tạo một notebook mới, nhưng vẫn giữ nguyên toàn bộ đoạn mã như trước: vẫn khởi tạo client, gán model ID, và định nghĩa ba hàm hỗ trợ (helper functions) đó.

> **EN [00:44]:** In the next cell down, I'm going to make a list of messages. I'm going to add in a user message of is coffee or tea better for breakfast. And then let's see what we get with that. So after a brief pause, we're going to get back probably a rather long message because I think Claude has a lot of input on this topic, but you can see right away that it's just not really taking a position per se. So there might be some scenarios where we want to strongly influence Claude one way or another, where we want to kind of direct its output or direct its response in some particular fashion.

**VI [00:44]:** Ở cell tiếp theo bên dưới, tôi sẽ tạo một danh sách tin nhắn, thêm một tin nhắn người dùng với nội dung hỏi xem cà phê hay trà tốt hơn cho bữa sáng, rồi cùng xem kết quả nhận được. Sau một khoảng dừng ngắn, chúng ta có thể sẽ nhận lại một tin nhắn khá dài vì Claude có rất nhiều góc nhìn về chủ đề này, nhưng bạn có thể thấy ngay là mô hình không thực sự nghiêng về bên nào cả. Vì vậy, sẽ có những tình huống chúng ta muốn tác động mạnh mẽ đến Claude theo hướng này hay hướng khác, tức là muốn định hướng đầu ra hoặc câu trả lời của mô hình theo một chiều hướng cụ thể.

> **EN [01:20]:** So one way we could do this is by pre-filling and assistant response. With message pre-filling, we're still going to assemble a list of messages. We're going to put our user prompt inside there, but there's going to be one extra little difference. You and I are going to manually put on an assistant message at the very end, and you and I are going to author the content inside of that assistant message. We're then going to take this list and send it into bedrock. And then in Claude, we can kind of imagine this is what goes on behind the scenes. We can imagine that Claude is going to see that first message and say to itself, "Okay, the user wants to know what I think about coffee versus tea." It's then going to take a look at the second message, which is an assistant message.

**VI [01:20]:** Một cách để làm điều đó là điền sẵn câu trả lời của assistant (pre-filling an assistant response). Với kỹ thuật message pre-filling, chúng ta vẫn tạo một danh sách tin nhắn và đưa prompt của người dùng vào trong đó, nhưng có một điểm khác biệt nhỏ. Chúng ta sẽ tự tay thêm một tin nhắn assistant vào ngay cuối danh sách, và tự soạn nội dung bên trong tin nhắn assistant đó. Sau đó, chúng ta gửi danh sách này tới Bedrock. Ở phía Claude, bạn có thể hình dung quá trình diễn ra bên trong như sau: Claude sẽ đọc tin nhắn đầu tiên và tự nhủ, "Được rồi, người dùng muốn biết mình nghĩ gì về cà phê so với trà." Tiếp theo, nó sẽ xem đến tin nhắn thứ hai, vốn là một tin nhắn assistant.

> **EN [02:00]:** And because it is an assistant message, Claude is going to say to itself, "Oh, it looks like I already have some thoughts on the situation." So I better continue my final response. I'm going to send back using this as a starter. So Claude is going to essentially use this as the start of its response. Because Claude sees the sentence, "Coffee is better because," that's going to very strongly steer it in the direction of supporting coffee as being better at breakfast. So chances are, Claude is going to give us back a final assistant message that says something like, "It has higher caffeine," which implies talking about coffee. Now, the one very important thing here to distinguish is that whenever we put in this final assistant message right here, Claude is going to assume that that is kind of content that has already been authored, and it's going to continue its response from the very end of the sentence.

**VI [02:00]:** Và vì đó là một tin nhắn assistant, Claude sẽ tự hiểu rằng: "Ồ, có vẻ như mình đã có sẵn một số ý kiến về vấn đề này rồi." Nên nó sẽ tiếp tục hoàn thiện câu trả lời cuối cùng dựa trên phần mở đầu đó. Về cơ bản, Claude sẽ dùng đoạn này làm điểm bắt đầu cho phản hồi của mình. Khi thấy câu "Coffee is better because" (Cà phê tốt hơn vì), Claude sẽ bị định hướng rất mạnh theo hướng ủng hộ rằng cà phê tốt hơn cho bữa sáng. Do đó, nhiều khả năng Claude sẽ trả về một tin nhắn assistant cuối cùng đại loại như "It has higher caffeine" (Nó có lượng caffeine cao hơn), ngầm hiểu là đang nói về cà phê. Một điểm cực kỳ quan trọng cần phân biệt ở đây là mỗi khi chúng ta thêm tin nhắn assistant cuối cùng này vào, Claude sẽ mặc định rằng đó là nội dung đã được viết sẵn, và nó sẽ viết tiếp câu trả lời từ ngay cuối câu đó.

> **EN [02:50]:** So you would kind of expect Claude to give you back a full response like this, where it says, "Coffee is better because it has a higher caffeine," that is not the case. It's going to continue the response from the very end of whatever you pre-filled with. So in other words, this is not really a complete sentence. And if you want to use this, you're probably going to have to go back and kind of stitch together that text right there and that text right there. Okay. This is when you explain it, something is kind of hard to understand, but in practice, it ends up being really easy once you see a demo or two. So let's just go right out some more code and see how this actually works. So back over here, message pre-filling, super simple.

**VI [02:50]:** Vì vậy, có thể bạn sẽ nghĩ Claude trả về cả câu đầy đủ như "Coffee is better because it has a higher caffeine", nhưng thực tế không phải vậy. Nó chỉ viết tiếp từ ngay cuối phần bạn đã điền sẵn. Nói cách khác, phần trả về chưa hẳn là một câu hoàn chỉnh. Nếu muốn sử dụng kết quả này, bạn sẽ cần ghép phần văn bản điền sẵn ở đây với phần văn bản được trả về ở kia lại với nhau. Khi giải thích bằng lời thì nghe có vẻ hơi khó hiểu, nhưng trong thực tế lại cực kỳ đơn giản một khi bạn xem qua một vài ví dụ minh họa. Hãy cùng viết thêm một ít mã để xem nó thực sự hoạt động như thế nào. Quay lại màn hình chính, kỹ thuật message pre-filling rất đơn giản.

> **EN [03:28]:** All we have to do is say, "Add assistant message," and we'll say, "Coffee is better because," and now when we send this off, Claude is hopefully going to give us something that supports coffee much more strongly than it did previously. So before, it was kind of even on the fence. It said, "Oh yeah, either tea or coffee is fine," but now with message pre-filling, we have very strongly steered it towards preferring coffee. And of course, we could say, "Tea is better because," okay, that works. And then, of course, we could just give it a neutral position. And we could say, "They are the same because," and then we get back the more neutral response that doesn't favor either of them.

**VI [03:28]:** Tất cả những gì chúng ta cần làm là thêm tin nhắn assistant với nội dung "Coffee is better because", và khi gửi đi, hy vọng Claude sẽ trả về một câu trả lời ủng hộ cà phê mạnh mẽ hơn nhiều so với trước đó. Trước đây, mô hình trả lời khá trung dung kiểu như "Ừ, trà hay cà phê đều ổn cả", nhưng giờ đây với message pre-filling, chúng ta đã điều hướng nó nghiêng hẳn về việc chọn cà phê. Tất nhiên, chúng ta cũng có thể điền "Tea is better because" — cách này cũng hoạt động tốt. Và dĩ nhiên, chúng ta cũng có thể định hướng theo lập trường trung lập bằng cách điền "They are the same because", khi đó kết quả nhận về sẽ là một phản hồi trung lập hơn, không thiên vị bên nào.

> **EN [04:11]:** Now once again, I want you to notice that when we use this message pre-filling, we get back kind of a partial response right here. So it just says, "Both drinks don't have any nutrients." So like I mentioned, when we were looking at the diagram, it's kind of up to you to take whatever your pre-filled response right here was and join it onto the end of the actual response when you're using this technique. So now that we have seen message pre-filling, let's take a look at our other topic for this video, which is stop sequences. Stop sequences are going to force Claude to stop generating a response as soon as it generates some particular string that you provide. So let's imagine that we provide a prompt of count from 1 to 10. And naturally, our expectation would be that we get back 1, 2, 3, 4, 5, all the way up to 10.

**VI [04:11]:** Một lần nữa, tôi muốn bạn lưu ý rằng khi sử dụng message pre-filling, chúng ta nhận được một phần phản hồi chưa hoàn chỉnh như ở đây, chỉ vỏn vẹn là "Both drinks don't have any nutrients." (Cả hai thức uống đều không có chất dinh dưỡng nào.). Vì vậy, như tôi đã đề cập khi xem sơ đồ, khi dùng kỹ thuật này, bạn cần kết hợp phần câu trả lời bạn đã điền sẵn với phần phản hồi thực tế nhận được. Vậy là chúng ta đã tìm hiểu xong message pre-filling; giờ hãy chuyển sang chủ đề tiếp theo của video này: stop sequences. Stop sequences sẽ buộc Claude ngừng tạo câu trả lời ngay khi nó sinh ra một chuỗi ký tự cụ thể mà bạn cung cấp. Hãy tưởng tượng chúng ta đưa ra một prompt yêu cầu đếm từ 1 đến 10. Theo lẽ tự nhiên, chúng ta sẽ kỳ vọng nhận lại kết quả 1, 2, 3, 4, 5, cho đến tận 10.

> **EN [04:53]:** We could stop the generation early by providing a stop sequence of the string 5. Then internally, whenever Claude generates the string 5, it's going to immediately stop the response and send whatever it has generated already back to us. Again, let's take a look at a quick example of this. Stop sequences are provided as an additional parameter to our con verse function. So I'm going to scroll up a little bit, find where we define chat right here, because that's where we actually call it converse. I'm going to add in an additional optional keyword argument to the chat function itself. I'll call it stop, sequences, and I'll default it to be an empty list . Then inside the inference config dictionary, I will pass in stop sequences like so.

**VI [04:53]:** Chúng ta có thể dừng quá trình sinh nội dung sớm bằng cách cung cấp một **stop sequence** (chuỗi dừng) là chuỗi 5. Khi đó, ở bên trong, bất cứ khi nào Claude tạo ra chuỗi 5, nó sẽ lập tức dừng phản hồi và gửi lại cho chúng ta toàn bộ phần nội dung đã tạo được trước đó. Một lần nữa, hãy cùng xem nhanh một ví dụ về tính năng này. Các stop sequence được truyền vào dưới dạng một tham số bổ sung cho hàm `converse`. Vì vậy, tôi sẽ cuộn lên một chút, tìm vị trí định nghĩa hàm `chat` ngay tại đây, vì đó là nơi chúng ta thực sự gọi `converse`. Tôi sẽ thêm một keyword argument tùy chọn bổ sung vào chính hàm `chat`. Tôi sẽ đặt tên cho nó là `stop_sequences` và gán giá trị mặc định là một list rỗng. Sau đó, bên trong dictionary inference config, tôi sẽ truyền `stop_sequences` vào như thế này.

> **EN [05:39]:** I'm then going to make sure that I rerun that cell. Now let's test this out. I'm going to go down to the very bottom of my notebook and make a new cell. I'm going to copy everything out of the previous one just to save a little bit of typing. I'll remove the pre-filled message and then update the user message to say count from 1 to 10. And if I run this as is, I'll expect to get back the full list of, well, 1 to 10. So if we wanted to truncate the response or stop it at a certain point, we could now add in to our chat function a stop sequences keyword argument. That's going to be a list.

**VI [05:39]:** Tiếp theo, tôi sẽ đảm bảo chạy lại cell đó. Bây giờ hãy thử nghiệm tính năng này. Tôi sẽ đi xuống tận cuối notebook và tạo một cell mới. Tôi sẽ sao chép toàn bộ nội dung từ cell trước để đỡ phải gõ lại nhiều. Tôi sẽ xóa tin nhắn được điền sẵn (pre-filled message) rồi cập nhật tin nhắn của người dùng thành yêu cầu đếm từ 1 đến 10. Và nếu tôi chạy nguyên như vậy, tôi sẽ kỳ vọng nhận lại được danh sách đầy đủ từ 1 đến 10. Vì thế, nếu muốn cắt ngắn phản hồi hoặc dừng nó tại một điểm nhất định, giờ đây chúng ta có thể thêm keyword argument `stop_sequences` vào hàm `chat`. Tham số này sẽ là một list.

> **EN [06:15]:** And inside there, we're going to put in all the different characters that we might want to stop at. They don't have to be individual characters. They could be full words. So I might say stop whenever you print out the character five. And if I now run this, we'll see only one, two, three, four. And you'll notice that it does not include the character five. So five is removed entirely. We can put in as many stop sequences as we want. So I could also put in say three, four, like so. And the response will just be stopped as soon as it sees any of these different sequences.

**VI [06:15]:** Và bên trong đó, chúng ta sẽ đưa vào tất cả các ký tự khác nhau mà mình muốn dừng lại khi gặp. Chúng không nhất thiết phải là từng ký tự đơn lẻ, mà có thể là cả một từ hoàn chỉnh. Vì vậy, tôi có thể thiết lập dừng lại bất cứ khi nào in ra ký tự 5. Và nếu bây giờ tôi chạy đoạn mã này, chúng ta sẽ chỉ thấy 1, 2, 3, 4. Bạn cũng sẽ nhận thấy kết quả không bao gồm ký tự 5, tức là số 5 đã bị loại bỏ hoàn toàn. Chúng ta có thể đưa vào bao nhiêu stop sequence tùy thích. Chẳng hạn, tôi cũng có thể đưa vào 3, 4 như thế này. Và phản hồi sẽ dừng ngay lập tức khi bắt gặp bất kỳ chuỗi nào trong số các chuỗi khác nhau đó.

# 3.6 — System prompts
**Tiêu đề (VI):** System prompt
- **Khóa học:** Claude on Google Cloud · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289153
- **Bản tiếng Anh nguyên gốc:** [`06-system-prompts.en.md`](./06-system-prompts.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> System prompts are a powerful way to customize how Claude responds to user input. Instead of getting generic answers, you can shape Claude's tone, style, and approach to match your specific use case.

**VI:** System prompt là một cách mạnh mẽ để tùy chỉnh cách Claude phản hồi trước đầu vào của người dùng. Thay vì nhận về những câu trả lời chung chung, bạn có thể định hình giọng điệu, phong cách và cách tiếp cận của Claude sao cho phù hợp với từng trường hợp sử dụng cụ thể.

## Why System Prompts Matter
## Tại sao System Prompt lại quan trọng

> **EN:**
> Consider building a math tutor chatbot. When a student asks "How do I solve 5x + 2 = 3 for x?", you want Claude to act like a real tutor, not just spit out the answer. A good math tutor should:

**VI:** Hãy thử hình dung bạn đang xây dựng một chatbot gia sư toán học. Khi một học sinh hỏi "Làm thế nào để giải phương trình 5x + 2 = 3 tìm x?", bạn muốn Claude đóng vai như một gia sư thực thụ, chứ không chỉ đưa ra đáp án ngay lập tức. Một gia sư toán giỏi nên:

> **EN:**
> - Initially give hints rather than complete solutions

**VI:** - Ban đầu chỉ đưa ra gợi ý thay vì lời giải hoàn chỉnh

> **EN:**
> - Patiently walk students through problems step by step

**VI:** - Kiên nhẫn hướng dẫn học sinh giải quyết bài toán từng bước một

> **EN:**
> - Show solutions for similar problems as examples

**VI:** - Đưa ra lời giải của các bài toán tương tự làm ví dụ

> **EN:**
> You definitely don't want Claude to:

**VI:** Chắc chắn bạn không muốn Claude:

> **EN:**
> - Immediately give direct answers

**VI:** - Đưa ra đáp án trực tiếp ngay lập tức

> **EN:**
> - Tell students to just use a calculator

**VI:** - Bảo học sinh cứ dùng máy tính mà bấm

## How System Prompts Work
## Cách System Prompt hoạt động

> **EN:**
> System prompts provide Claude with guidance on how to respond. You define them as plain strings and pass them into the create function call. The key benefits are:

**VI:** System prompt cung cấp cho Claude chỉ dẫn về cách phản hồi. Bạn định nghĩa chúng dưới dạng chuỗi văn bản thuần túy và truyền vào lời gọi hàm create. Những lợi ích chính bao gồm:

> **EN:**
> - System prompts provide Claude guidance on how to respond

**VI:** - System prompt cung cấp cho Claude định hướng về cách phản hồi

> **EN:**
> - Claude will try to respond in the same way someone in the specified role would respond

**VI:** - Claude sẽ cố gắng phản hồi giống như cách một người ở vai trò được chỉ định sẽ trả lời

> **EN:**
> - Helps keep Claude on task

**VI:** - Giúp giữ cho Claude bám sát nhiệm vụ

> **EN:**
> Here's the basic structure:

**VI:** Dưới đây là cấu trúc cơ bản:

```
system_prompt = """
You are a patient math tutor.
Do not directly answer a student's questions.
Guide them to a solution step by step.
"""

client.messages.create(
    model=model,
    messages=messages,
    max_tokens=1000,
    system=system_prompt
)
```

## Seeing the Difference
## Thấy rõ sự khác biệt

> **EN:**
> Without a system prompt, Claude gives a complete step-by-step solution immediately. This might be helpful, but it doesn't encourage the student to think through the problem themselves.

**VI:** Khi không có system prompt, Claude sẽ đưa ra ngay một lời giải hoàn chỉnh từng bước một. Điều này có thể hữu ích, nhưng lại không khuyến khích học sinh tự suy nghĩ để tìm hướng giải quyết bài toán.

> **EN:**
> With the math tutor system prompt, Claude's response changes dramatically. Instead of providing the full solution, Claude asks guiding questions like "What do you think would be a good first step to isolate x? Consider what operation we might need to perform on both sides to start moving terms around."

**VI:** Khi có system prompt gia sư toán học, câu trả lời của Claude thay đổi rõ rệt. Thay vì cung cấp toàn bộ lời giải, Claude đặt những câu hỏi gợi mở như: "Theo em, bước đầu tiên hợp lý để cô lập x là gì? Hãy cân nhắc phép tính nào chúng ta cần thực hiện ở cả hai vế để bắt đầu chuyển các hạng tử."

## Building a Flexible Chat Function
## Xây dựng hàm Chat linh hoạt

> **EN:**
> Rather than hard-coding system prompts, you can make your chat function more reusable by accepting system prompts as parameters:

**VI:** Thay vì viết cứng (hard-code) system prompt, bạn có thể giúp hàm chat của mình dễ tái sử dụng hơn bằng cách nhận system prompt dưới dạng tham số:

```
def chat(messages, system=None):
    params = {
        "model": model,
        "max_tokens": 1000,
        "messages": messages,
    }

    if system:
        params["system"] = system

    message = client.messages.create(**params)
    return message.content[0].text
```

> **EN:**
> This approach handles an important detail: Claude's API doesn't accept `system=None`, so you need to conditionally include the system parameter only when it's provided.

**VI:** Cách tiếp cận này xử lý một chi tiết quan trọng: API của Claude không chấp nhận `system=None`, vì vậy bạn chỉ nên thêm tham số system có điều kiện khi nó được cung cấp.

> **EN:**
> Now you can call your chat function with or without a system prompt:

**VI:** Giờ đây bạn có thể gọi hàm chat của mình kèm hoặc không kèm system prompt:

```
# Without system prompt
answer = chat(messages)

# With system prompt
system = """
You are a patient math tutor.
Do not directly answer a student's questions.
Guide them to a solution step by step.
"""
answer = chat(messages, system=system)
```

> **EN:**
> System prompts are essential for creating AI applications that behave consistently and appropriately for their intended purpose. They transform generic AI responses into specialized, role-appropriate interactions.

**VI:** System prompt là yếu tố thiết yếu để tạo ra các ứng dụng AI hoạt động nhất quán và phù hợp với mục đích thiết kế. Chúng biến những phản hồi AI chung chung thành các tương tác chuyên biệt, đúng với vai trò mong muốn.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, we're going to take a look at how we can customize the tone and style of response that Claude generates. To help you understand why this is important, I want you to imagine that we are making some kind of math tutor chatbot. So a user will use this chatbot to ask for help in solving math problems. For example, a user might ask for help in solving 5x plus 2 equals 3. Now there's a couple of things that we would want our math tutor to do and a couple of things that we would definitely not want it to do. So for example, we might want Claude to initially only give the students some hints. Maybe just give them a little tip or two in how they might initially approach the problem. And then if the student still doesn't quite understand how to solve the problem, only then maybe walk the student through a solution step by step. We might also want Claude to show solutions for a similar problem to give the student a little bit of inspiration on how they might approach this particular problem. Likewise, there are some things that we would definitely not want Claude to do. For example, we would not want Claude to just immediately respond with a complete answer. And we would also not want Claude to tell the student to just go use a calculator to solve the problem or something like that. So to solve

**VI [00:00]:** Trong video này, chúng ta sẽ tìm hiểu cách tùy chỉnh giọng điệu và phong cách phản hồi mà Claude tạo ra. Để giúp bạn hiểu tại sao điều này lại quan trọng, hãy tưởng tượng chúng ta đang xây dựng một chatbot gia sư toán học. Người dùng sẽ dùng chatbot này để nhờ trợ giúp giải các bài toán. Ví dụ, người dùng có thể hỏi cách giải phương trình 5x cộng 2 bằng 3. Có một vài điều chúng ta muốn gia sư toán của mình làm và một vài điều chắc chắn không muốn nó làm. Chẳng hạn, ban đầu chúng ta muốn Claude chỉ đưa ra cho học sinh vài gợi ý — có thể chỉ là một hai mẹo nhỏ về cách tiếp cận bài toán lúc đầu. Sau đó, nếu học sinh vẫn chưa hiểu rõ cách giải, lúc đó mới từng bước hướng dẫn học sinh đi qua lời giải. Chúng ta cũng có thể muốn Claude đưa ra lời giải của một bài toán tương tự để học sinh có thêm ý tưởng về cách tiếp cận bài toán này. Tương tự như vậy, có những điều chúng ta tuyệt đối không muốn Claude làm. Ví dụ, chúng ta không muốn Claude phản hồi ngay lập tức bằng một đáp án hoàn chỉnh. Và chúng ta cũng không muốn Claude bảo học sinh cứ lấy máy tính ra mà giải hay đại loại thế. Vậy nên để giải quyết

> **EN [01:04]:** this problem, we're going to use a technique known as system prompting. System prompts are used to customize the style and tone that Claude will respond with. We define a system prompt as a plain string and then pass it into the create function call. The first line of a system prompt will usually assign Claude a role, so we might directly tell Claude that they are a patient math tutor. This will encourage Claude to respond in the same way that a real math tutor was respond. He would probably end up being patient, provide a lot of explanation, but probably not directly answer a student's question. They'll instead guide them to a solution. Now, to see some action, let's go back over to our notebook and see how Claude responds to math questions with and without a system prompt. So back inside of my notebook, I've made a new notebook and I've carried over just our initial client creation and those three helper functions. You do not have to create a new notebook. I'm just letting you know that I did just to organize my code.

**VI [01:04]:** vấn đề này, chúng ta sẽ sử dụng một kỹ thuật gọi là system prompting. System prompt được dùng để tùy chỉnh phong cách và giọng điệu phản hồi của Claude. Chúng ta định nghĩa một system prompt dưới dạng một chuỗi văn bản thuần túy rồi truyền nó vào lời gọi hàm create. Dòng đầu tiên của system prompt thường sẽ gán cho Claude một vai trò, nên ta có thể nói thẳng với Claude rằng nó là một gia sư toán học kiên nhẫn. Điều này sẽ khuyến khích Claude phản hồi giống như cách một gia sư toán thực thụ trả lời: có lẽ sẽ rất kiên nhẫn, giải thích cặn kẽ, nhưng sẽ không trả lời trực tiếp câu hỏi của học sinh mà thay vào đó dẫn dắt các em tìm ra lời giải. Bây giờ, để xem thực tế ra sao, hãy quay lại notebook của chúng ta và xem Claude phản hồi các câu hỏi toán học như thế nào khi có và không có system prompt. Trong notebook của mình, tôi đã tạo một notebook mới và chỉ mang sang phần khởi tạo client ban đầu cùng ba hàm trợ giúp kia. Bạn không cần phải tạo notebook mới đâu, tôi chỉ nói cho bạn biết là tôi làm vậy để sắp xếp code gọn gàng hơn thôi.

> **EN [01:58]:** Then down here inside the next cell, I'm going to ask Claude a very simple question. I'm going to ask it to solve a simple math problem. And we'll see how it initially responds. It will probably just give us a direct answer. And then we'll go back and add in a system prompt to encourage it to give us a little bit more explanation, kind of a tutor approach. So let's see how Claude responds to us without a system message at all. I'm going to make a list of messages. I'll add in a user message to my list of messages. And I'm going to ask it to solve 5x plus 3 equals 2 for x. I'll then get an answer by calling chat with my list of messages and print out the answer. And then if I run the cell, I'm probably going to see an exact step-by-step solution on how to solve this. Now this probably is going to be useful for a student because it's going to show them a step-by-step solution, but it's not quite what we are going for. We want to make a student think, and we want them to arrive at the solution on their own.

**VI [01:58]:** Tiếp theo, ở cell bên dưới đây, tôi sẽ hỏi Claude một câu hỏi rất đơn giản — tôi sẽ yêu cầu nó giải một bài toán cơ bản và xem ban đầu nó phản hồi ra sao. Có lẽ nó sẽ đưa ngay cho chúng ta đáp án trực tiếp. Sau đó chúng ta sẽ quay lại thêm vào một system prompt để khuyến khích nó giải thích nhiều hơn một chút, theo hướng tiếp cận của một gia sư. Hãy xem Claude trả lời thế nào khi hoàn toàn không có system message. Tôi sẽ tạo một danh sách messages, thêm một user message vào danh sách đó và yêu cầu nó giải phương trình 5x cộng 3 bằng 2 tìm x. Sau đó tôi lấy câu trả lời bằng cách gọi hàm chat với danh sách messages của mình rồi in kết quả ra. Khi chạy cell này, có lẽ tôi sẽ thấy một lời giải chi tiết từng bước về cách giải bài này. Điều này có thể hữu ích cho học sinh vì nó chỉ cho các em cách giải từng bước, nhưng vẫn chưa đúng với mục tiêu của chúng ta. Chúng ta muốn học sinh phải suy nghĩ và tự mình tìm ra lời giải.

> **EN [02:48]:** We just want to give them small steps and kind of guide them in the right direction. So we're going to customize the way in which Claude responds by using a system prompt. Let me show you how we do that. Up inside my chat function, I'm going to make a new variable of system. I'm going to assign to it a multi-line string. And inside there, I'm going to put together a system prompt that I wrote ahead of time. So I'm going to tell Claude that it is a patient math tutor. It should not directly answer student's questions. Instead, give them a little bit of guidance on how to solve the problem. I'm going to make sure that I pass in the system prompt as the system keyword argument to the create function. I'm then going to rerun the cell. I'll then go back down and let's see how Claude responds now. All right, this looks like a much better answer. Rather than just directly telling the student how it's solved the problem, Claude is now prompting the user to go through a solution step by step. Claude is asking the student to first maybe isolate x on one side of the equation and then ask the student how we might go about that. So now we've got a much more interactive experience for the student. And this will help

**VI [02:48]:** Chúng ta chỉ muốn đưa ra cho các em những bước nhỏ và dẫn dắt đi đúng hướng. Vì vậy, chúng ta sẽ tùy chỉnh cách Claude phản hồi bằng cách sử dụng system prompt. Để tôi chỉ cho bạn cách làm. Ở phía trên trong hàm chat của tôi, tôi sẽ tạo một biến mới tên là system, gán cho nó một chuỗi nhiều dòng (multi-line string), và đặt vào đó đoạn system prompt mà tôi đã viết sẵn từ trước. Tôi sẽ nói với Claude rằng nó là một gia sư toán học kiên nhẫn, không nên trả lời trực tiếp câu hỏi của học sinh mà thay vào đó hãy hướng dẫn các em đôi chút về cách giải bài toán. Tôi sẽ đảm bảo truyền system prompt này vào dưới dạng đối số từ khóa (keyword argument) system cho hàm create. Sau đó tôi chạy lại cell này, rồi quay xuống dưới xem bây giờ Claude phản hồi như thế nào. Được rồi, đây trông giống một câu trả lời tốt hơn nhiều. Thay vì nói thẳng cho học sinh biết bài toán được giải ra sao, giờ đây Claude đang gợi ý để người dùng tự đi qua lời giải từng bước một. Claude hỏi học sinh có lẽ trước tiên nên cô lập x ở một vế của phương trình, rồi hỏi học sinh xem chúng ta có thể làm điều đó bằng cách nào. Như vậy bây giờ chúng ta đã có một trải nghiệm tương tác cao hơn nhiều cho học sinh. Và điều này sẽ giúp

> **EN [03:51]:** them hopefully help them learn what's going on here a little bit better than just giving them a direct answer. Alright, so clearly using a system prompt is a powerful tool for steering Claude in a particular direction on how it should answer a given user input. Before we move on, I want to do a little bit of a refactor to our chat function. Rather than having a hard-coded system prompt inside of here, I want to be able to specify a system prompt whenever we call the chat function. So in other words, I want to cut this right here, put it down inside the cell underneath, And then I want to be able to pass in a system prompt like so. So now we have a much more reusable chat function that we can use on a wide variety of different problems in the future without having a hard-coded system prompt inside of it. So now we need to make sure that we take this system argument and pass it into the create function. Now, doing so is going to require just a little bit more work than you might think. Let me show you why. I'm going to very quickly add in a system keyword argument to the chat function, and I'll default it to be none. If I now run the cell, and then run the cell down here, everything is going to work fine, exactly as expected.

**VI [03:51]:** hy vọng sẽ giúp họ hiểu rõ hơn điều gì đang diễn ra ở đây thay vì chỉ đưa ra câu trả lời trực tiếp. Được rồi, rõ ràng việc sử dụng system prompt là một công cụ mạnh mẽ để điều hướng Claude cách trả lời một đầu vào cụ thể của người dùng theo hướng nhất định. Trước khi chuyển sang phần tiếp theo, tôi muốn refactor nhẹ một chút cho hàm chat của chúng ta. Thay vì hard-code sẵn một system prompt bên trong đây, tôi muốn có thể chỉ định system prompt mỗi khi chúng ta gọi hàm chat. Nói cách khác, tôi muốn cắt đoạn này ngay tại đây, đặt xuống bên dưới trong cell tiếp theo, rồi có thể truyền vào một system prompt như thế này. Nhờ vậy, giờ đây chúng ta đã có một hàm chat dễ tái sử dụng hơn nhiều, có thể áp dụng cho đa dạng các bài toán khác nhau trong tương lai mà không bị gắn cứng system prompt bên trong. Bây giờ, chúng ta cần đảm bảo nhận tham số system này và truyền nó vào hàm create. Tuy nhiên, làm vậy sẽ cần thêm một chút xử lý so với bạn nghĩ đấy. Để tôi chỉ cho bạn thấy tại sao. Tôi sẽ thêm nhanh một keyword argument là system vào hàm chat và đặt mặc định là None. Nếu giờ tôi chạy cell này, rồi chạy cell bên dưới đây, mọi thứ vẫn hoạt động ổn thỏa, đúng như mong đợi.

> **EN [04:55]:** However, if I go down to the chat function and I decide that I do not want to provide a system prompt here at all, so if I delete that and then run the cell, I'll end up getting an error message. So we are not allowed to pass in a system prompt of none. So we need to assemble our parameters. We're going to pass into the create function a little bit more dynamically. And if we have a system of none, we do not want to include this parameter at all. So let me show you how we are going to do that with a small refactor. First, I'm going to make a parameter dictionary right above. I'm going to cut and paste in model max tokens and messages. I'm going to convert this to dictionary syntax. So I use double quote, double quote, colons, like so. I'll then check and see if a system prompt was passed in. So if one was passed in, then I want to add it in as the system key inside of the params dictionary, like so. Then I'm going to update the create call down here to star star parameters. And that's

**VI [04:55]:** Tuy nhiên, nếu tôi xuống phần hàm chat và quyết định hoàn toàn không truyền system prompt ở đây — tức là xóa phần đó đi rồi chạy lại cell — thì tôi sẽ nhận được một thông báo lỗi. Như vậy, chúng ta không được phép truyền system prompt có giá trị None. Vì thế, chúng ta cần lắp ghép các tham số truyền vào hàm create một cách linh hoạt hơn một chút. Và nếu system có giá trị là None, chúng ta hoàn toàn không muốn đưa tham số này vào. Hãy để tôi chỉ cho bạn cách thực hiện điều đó qua một bước refactor nhỏ. Đầu tiên, tôi sẽ tạo một dictionary tham số ngay phía trên. Tôi sẽ cắt và dán model, max tokens và messages vào đó. Tôi sẽ chuyển đoạn này sang cú pháp dictionary, dùng dấu ngoặc kép, dấu ngoặc kép và dấu hai chấm như thế này. Sau đó, tôi sẽ kiểm tra xem có system prompt nào được truyền vào hay không. Nếu có, tôi sẽ thêm nó vào làm key system bên trong dictionary params như thế này. Tiếp theo, tôi sẽ cập nhật lời gọi create ở bên dưới thành **parameters. Và thế là

> **EN [05:58]:** it. So now I'm going to rerun that cell. I'll go back down to the next one. And if I call chat without any system keyword argument being passed in, no problem. Everything is going to work just fine. And if I decide that I do want to provide a system prompt, yep, that's going to work just fine as well. OK, so this looks good. So we now got support for a system prompt inside of our chat function.

**VI [05:58]:** xong. Giờ tôi sẽ chạy lại cell đó. Tôi sẽ quay xuống cell tiếp theo. Và nếu tôi gọi chat mà không truyền keyword argument system nào thì cũng không vấn đề gì. Mọi thứ đều chạy ổn. Còn nếu tôi quyết định truyền một system prompt, vâng, cách đó cũng hoạt động hoàn toàn bình thường. OK, trông ổn rồi đấy. Vậy là giờ chúng ta đã hỗ trợ system prompt bên trong hàm chat của mình.

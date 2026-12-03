# 2.5 — System prompts
**Tiêu đề (VI):** System prompt
- **Khóa học:** Claude with Amazon Bedrock · **Chương 2:** Working with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276726
- **Bản tiếng Anh nguyên gốc:** [`05-system-prompts.en.md`](./05-system-prompts.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building AI chatbots for specific use cases, you need a way to control how the AI responds. System prompts are the key to transforming a general-purpose AI into a specialized assistant that follows specific guidelines and stays on topic.

**VI:** Khi xây dựng chatbot AI cho các trường hợp sử dụng cụ thể, bạn cần có cách kiểm soát cách AI phản hồi. System prompt (prompt hệ thống) chính là chìa khóa để biến một AI đa dụng thành trợ lý chuyên biệt, tuân thủ đúng các nguyên tắc đề ra và bám sát chủ đề.

## The Problem with User-Level Instructions
## Hạn chế của việc đặt hướng dẫn ở cấp độ người dùng

> **EN:**
> You might think the solution is to include all your requirements in the user message itself. For example, telling the AI in each conversation to "mention AWS services" and "don't mention competitors." This approach has serious limitations:

**VI:** Bạn có thể nghĩ giải pháp là đưa toàn bộ yêu cầu vào ngay trong tin nhắn của người dùng (user message). Chẳng hạn, dặn AI trong mỗi cuộc hội thoại rằng hãy "đề cập đến các dịch vụ AWS" và "không nhắc tới đối thủ cạnh tranh." Cách tiếp cận này có những hạn chế nghiêm trọng:

> **EN:**
> - You'd need to anticipate every possible question and edge case

**VI:** - Bạn phải lường trước mọi câu hỏi và trường hợp biên (edge case) có thể xảy ra

> **EN:**
> - The instruction list becomes unwieldy and repetitive

**VI:** - Danh sách hướng dẫn trở nên cồng kềnh và lặp đi lặp lại

> **EN:**
> - Users see all the internal instructions, making conversations cluttered

**VI:** - Người dùng nhìn thấy toàn bộ hướng dẫn nội bộ, khiến cuộc hội thoại trở nên rối rắm

> **EN:**
> - Requirements change based on the specific question being asked

**VI:** - Các yêu cầu thay đổi tùy theo từng câu hỏi cụ thể được đặt ra

## System Prompts: A Better Approach
## System Prompt: Một cách tiếp cận tốt hơn

> **EN:**
> System prompts solve this problem by giving Claude a role to play. Instead of listing specific do's and don'ts, you tell Claude to act like a particular type of professional. The AI then responds as that person would naturally respond.

**VI:** System prompt giải quyết vấn đề này bằng cách giao cho Claude một vai trò cụ thể. Thay vì liệt kê chi tiết những điều nên làm và không nên làm, bạn yêu cầu Claude đóng vai một chuyên gia trong lĩnh vực nhất định. Khi đó, AI sẽ phản hồi một cách tự nhiên như chính người ở vai trò đó.

> **EN:**
> System prompts provide several key benefits:

**VI:** System prompt mang lại nhiều lợi ích quan trọng:

> **EN:**
> - Claude gets guidance on how to respond consistently

**VI:** - Claude có định hướng rõ ràng để phản hồi một cách nhất quán

> **EN:**
> - The AI adopts the mindset and constraints of the specified role

**VI:** - AI tiếp thu tư duy và các giới hạn của vai trò được chỉ định

> **EN:**
> - Responses stay focused and on-brand automatically

**VI:** - Câu trả lời tự động bám sát trọng tâm và phù hợp với thương hiệu

> **EN:**
> - You don't need to anticipate every possible scenario

**VI:** - Bạn không cần phải dự đoán trước mọi kịch bản có thể xảy ra

## Implementing System Prompts
## Triển khai System Prompt

> **EN:**
> To add a system prompt to your Claude conversation, you pass it as a parameter to the `converse` function:

**VI:** Để thêm system prompt vào cuộc hội thoại với Claude, bạn truyền nó dưới dạng tham số cho hàm `converse`:

```
system_prompt = """
You are an AWS cloud support specialist. Your job is to answer user queries related
to cloud hosting services on AWS.
"""

response = client.converse(
    modelId=model_id,
    messages=messages,
    system=[{"text": system_prompt}]
)
```

> **EN:**
> The system prompt gets passed as a list containing a dictionary with a "text" key. This tells Claude what role to adopt before it sees any user messages.

**VI:** System prompt được truyền vào dưới dạng một list chứa một dictionary với khóa "text". Điều này cho Claude biết cần đảm nhận vai trò nào trước khi đọc bất kỳ tin nhắn nào của người dùng.

## Building a Flexible Chat Function
## Xây dựng hàm Chat linh hoạt

> **EN:**
> Here's a reusable chat function that handles system prompts elegantly:

**VI:** Dưới đây là một hàm chat có thể tái sử dụng, giúp xử lý system prompt một cách gọn gàng:

```
def chat(messages, system=None):
    params = {"modelId": model_id, "messages": messages}

    if system:
        params["system"] = [{"text": system}]

    response = client.converse(**params)

    return response["output"]["message"]["content"][0]["text"]
```

> **EN:**
> This approach lets you optionally include a system prompt. When no system prompt is provided, Claude responds as its default self. When you include one, Claude adopts that specific role.

**VI:** Cách làm này cho phép bạn tùy chọn truyền vào system prompt hoặc không. Khi không có system prompt, Claude sẽ phản hồi theo cách mặc định. Khi bạn truyền vào một system prompt, Claude sẽ nhập vai đúng theo vai trò đó.

## System Prompts in Action
## System Prompt trong thực tế

> **EN:**
> The difference is immediately apparent when you test the same question with and without a system prompt. Ask "How do I host a Postgres database?" without a system prompt, and you'll get a comprehensive answer covering multiple cloud providers and self-hosting options.

**VI:** Sự khác biệt thể hiện rõ ngay lập tức khi bạn thử cùng một câu hỏi lúc có và lúc không có system prompt. Nếu hỏi "How do I host a Postgres database?" (Làm thế nào để lưu trữ cơ sở dữ liệu Postgres?) mà không có system prompt, bạn sẽ nhận được câu trả lời toàn diện bao gồm nhiều nhà cung cấp đám mây khác nhau cũng như các tùy chọn tự lưu trữ (self-hosting).

> **EN:**
> With an AWS support specialist system prompt, the response focuses exclusively on AWS solutions like RDS, Aurora, and EC2-based deployments. No competitors mentioned, and the answer includes AWS-specific setup steps.

**VI:** Với system prompt đóng vai chuyên viên hỗ trợ AWS, phản hồi chỉ tập trung hoàn toàn vào các giải pháp của AWS như RDS, Aurora và triển khai trên EC2. Không có đối thủ cạnh tranh nào được nhắc tới, và câu trả lời còn đi kèm các bước thiết lập riêng cho AWS.

> **EN:**
> Even more impressive is how system prompts handle off-topic questions. Ask for a bread recipe with the AWS specialist prompt active, and Claude politely declines while staying in character:

**VI:** Ấn tượng hơn nữa là cách system prompt xử lý những câu hỏi ngoài chủ đề. Nếu bạn hỏi công thức làm bánh mì khi prompt chuyên viên AWS đang được kích hoạt, Claude sẽ lịch sự từ chối mà vẫn giữ đúng vai trò của mình:

## Important Technical Details
## Một số lưu ý kỹ thuật quan trọng

> **EN:**
> When working with system prompts, keep these requirements in mind:

**VI:** Khi làm việc với system prompt, hãy ghi nhớ các yêu cầu sau:

> **EN:**
> - System prompts cannot be empty strings - they must contain at least one character

**VI:** - System prompt không được là chuỗi rỗng — phải chứa ít nhất một ký tự

> **EN:**
> - The system parameter expects a list of dictionaries with "text" keys

**VI:** - Tham số system yêu cầu một list các dictionary có khóa "text"

> **EN:**
> - System prompts are processed before any user messages in the conversation

**VI:** - System prompt được xử lý trước mọi tin nhắn của người dùng trong cuộc hội thoại

> **EN:**
> - You can update the system prompt between conversations, but not mid-conversation

**VI:** - Bạn có thể cập nhật system prompt giữa các cuộc hội thoại, nhưng không thể thay đổi giữa chừng trong cùng một cuộc hội thoại

> **EN:**
> System prompts give you powerful control over AI behavior without complex rule systems. By assigning Claude a specific professional role, you get consistent, appropriate responses that naturally follow the constraints and expertise of that role.

**VI:** System prompt mang lại cho bạn khả năng kiểm soát mạnh mẽ hành vi của AI mà không cần đến các hệ thống quy tắc phức tạp. Bằng cách giao cho Claude một vai trò chuyên môn cụ thể, bạn sẽ nhận được những câu trả lời nhất quán, phù hợp và tuân thủ tự nhiên theo đúng phạm vi giới hạn cũng như chuyên môn của vai trò đó.

#### Downloads
#### Tải xuống

> **EN:**
> - [002_System_Messages.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276726) *(tải từ trang bài học)*

**VI:** - [002_System_Messages.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276726) *(tải từ trang bài học)*

> **EN:**
> - [002_System_Messages_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276726) *(tải từ trang bài học)*

**VI:** - [002_System_Messages_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276726) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Earlier on inside this module, we discussed making a web-based chat interface. Now, I want to revisit that example with a little twist. I want to imagine how we could take that example and turn it into a kind of AWS support specialist chatbot. So maybe a user would ask a question like, "How do I host a Postgres database?" Then our answer that we get back should probably satisfy some requirements. So for example, our response we get back and show to the user should probably directly answer the user's question and list out some different ways of hosting Postgres on AWS. It might even want to guide the user through some of those different initial steps. And then finally, it might also want to mention some related AWS services that the user might be interested in.

**VI [00:00]:** Trước đó trong học phần này, chúng ta đã thảo luận về việc tạo một giao diện chat trên nền web. Bây giờ, tôi muốn quay lại ví dụ đó với một chút biến tấu. Hãy thử hình dung cách chúng ta có thể biến ví dụ ấy thành một chatbot chuyên viên hỗ trợ AWS. Chẳng hạn, người dùng có thể đặt câu hỏi như: "Làm thế nào để lưu trữ cơ sở dữ liệu Postgres?" Khi đó, câu trả lời nhận về cần đáp ứng một số yêu cầu nhất định. Ví dụ, phản hồi hiển thị cho người dùng nên trả lời trực tiếp vào câu hỏi và liệt kê một số cách lưu trữ Postgres trên AWS. Thậm chí, nó có thể hướng dẫn người dùng qua một vài bước thiết lập ban đầu. Và cuối cùng, phản hồi cũng có thể gợi ý thêm một số dịch vụ AWS liên quan mà người dùng có thể quan tâm.

> **EN [00:41]:** Now, just as much as we want our response to include some content, there's also some kinds of content that our response definitely should not include. So for example, we would not want to see any kind of answer that mentions how to host Postgres with a competitor solution. We would also not really want to see any kind of answers related to questions that are not about cloud services in some way. So if a user asks, "How do I fix my car?" We would probably want our chatbot to very politely refuse to answer that question. Now, we're going to take a look at two different possible ways of implementing a chatbot like this. So a user can ask a question and then get back some answers that follow some specific requirements.

**VI [00:41]:** Bên cạnh những nội dung muốn đưa vào, cũng có những loại nội dung mà câu trả lời tuyệt đối không được đề cập. Chẳng hạn, chúng ta không muốn thấy bất kỳ câu trả lời nào nhắc đến cách lưu trữ Postgres bằng giải pháp của đối thủ cạnh tranh. Chúng ta cũng không muốn chatbot trả lời những câu hỏi chẳng liên quan gì đến dịch vụ đám mây. Vì vậy, nếu người dùng hỏi: "Làm thế nào để sửa xe ô tô của tôi?" thì chúng ta muốn chatbot lịch sự từ chối trả lời câu hỏi đó. Bây giờ, hãy cùng xem xét hai cách khả thi để triển khai một chatbot như vậy, giúp người dùng đặt câu hỏi và nhận lại câu trả lời tuân thủ đúng các yêu cầu đặt ra.

> **EN [01:20]:** Option number one, which is maybe not the best option, but we'll take a look at it anyways, we could write out a user message that lists all these different requirements. So inside of a user message, we could say, "Make sure that you mention how to host things on AWS." And we could also say, "Do not mention how to host services outside of AWS." And also don't answer questions that are not related to AWS in any way. Now, using option number one would just be really tedious, because we would have to think up of a very comprehensive list of do's and don'ts that would address every possible different question a user might ever ask us.

**VI [01:20]:** Cách thứ nhất — có lẽ không phải lựa chọn tối ưu nhưng chúng ta vẫn cứ xem xét — là viết một user message (tin nhắn người dùng) liệt kê toàn bộ các yêu cầu đó. Trong user message, chúng ta có thể viết: "Hãy đảm bảo bạn đề cập đến cách lưu trữ trên AWS." Rồi thêm: "Không được nhắc đến cách lưu trữ dịch vụ bên ngoài AWS." Và cũng đừng trả lời những câu hỏi không liên quan gì đến AWS. Tuy nhiên, dùng cách thứ nhất sẽ rất rườm rà và tốn công, vì chúng ta phải tự nghĩ ra một danh sách cực kỳ đầy đủ những điều nên và không nên làm để bao quát mọi câu hỏi mà người dùng có thể đặt ra.

> **EN [01:56]:** So maybe this isn't the best solution here. Maybe there's a better way we could handle this. With that in mind, let me show you option number two, which is going to be a better way of solving this problem. In option number two, we're going to provide a system prompt to that converse function call. A system prompt is going to provide Claude some guidance on exactly how to respond. And it does so by assigning a role to Claude. By role, I mean to say that we're going to essentially tell Claude to pretend as though it has an actual real life job. So in this case, our system prompt might say, "You are an AWS cloud support specialist." This is going to force Claude to pretend as though it is a real life cloud support specialist.

**VI [01:56]:** Vậy nên đây có lẽ chưa phải giải pháp tốt nhất, hẳn phải có cách xử lý hiệu quả hơn. Với suy nghĩ đó, hãy để tôi giới thiệu cách thứ hai, một hướng giải quyết tốt hơn nhiều cho bài toán này. Ở cách thứ hai, chúng ta sẽ truyền một system prompt vào lời gọi hàm converse. System prompt sẽ cung cấp cho Claude định hướng cụ thể về cách phản hồi, bằng cách gán cho Claude một vai trò. Vai trò ở đây có nghĩa là về cơ bản chúng ta bảo Claude đóng vai như thể nó đang làm một công việc thực thụ ngoài đời. Trong trường hợp này, system prompt của chúng ta có thể là: "You are an AWS cloud support specialist" (Bạn là một chuyên viên hỗ trợ đám mây AWS). Điều này sẽ buộc Claude nhập vai như một chuyên viên hỗ trợ đám mây thực thụ.

> **EN [02:35]:** And it's going to attempt to respond in the same way that a real life support specialist would respond. So presumably, a real life specialist would never try to answer with competitor solutions and would probably refuse very politely to answer questions that are not related to cloud services. By just assigning this system prompt, Claude is going to try to do the same thing. It's going to try to respond in the same way that a real life support specialist would respond. Now, the best way to get a hold of system prompts is to write out some code. So let's go back over to our Jupiter notebooks and get a little bit of experience with system prompts. So back over here, I have made a new notebook, but it has pretty much the same code we had previously.

**VI [02:35]:** Và Claude sẽ cố gắng phản hồi theo đúng cách mà một chuyên viên hỗ trợ ngoài đời vẫn làm. Thông thường, một chuyên viên thực thụ sẽ không bao giờ trả lời bằng giải pháp của đối thủ cạnh tranh, và chắc chắn sẽ từ chối một cách rất lịch sự đối với các câu hỏi không liên quan đến dịch vụ đám mây. Chỉ bằng việc gán system prompt này, Claude cũng sẽ hành xử tương tự và cố gắng phản hồi như một chuyên viên hỗ trợ thực sự. Cách tốt nhất để nắm vững system prompt là bắt tay vào viết code. Vậy nên hãy quay lại Jupyter notebook của chúng ta để thực hành một chút với system prompt nhé. Ở đây, tôi đã tạo một notebook mới, nhưng phần lớn code vẫn giống như trước.

> **EN [03:15]:** So I'm still making a client, a model ID, and then defining those three helper functions. I've also put together another cell here where I'm just asking a very simple question, how do I host a Postgres database? Now, at this point in time, I do not have any system message hooked up whatsoever. So if I run this, I'll expect to see a response come back that's kind of like a general purpose Claude answer. It's going to respond as Claude normally would by giving a really well rounded answer. And it's not going to fulfill some of our big requirements for our chatbot. Namely, if I take a look at the response here, it's probably going to end up mentioning some competitors, which is not really what we want. So one way that we could fix this up is by adding in that system message.

**VI [03:15]:** Tức là tôi vẫn khởi tạo một client, một model ID, rồi định nghĩa ba hàm trợ giúp (helper function) như trước. Tôi cũng chuẩn bị thêm một cell khác ở đây chỉ để hỏi một câu rất đơn giản: làm thế nào để lưu trữ cơ sở dữ liệu Postgres? Tại thời điểm này, tôi chưa gắn bất kỳ system message nào cả. Vì vậy, nếu chạy cell này, tôi dự đoán câu trả lời trả về sẽ giống như một phản hồi đa dụng thông thường của Claude. Nó sẽ trả lời theo cách mặc định bằng một câu trả lời khá toàn diện, và sẽ không đáp ứng được những yêu cầu cốt lõi cho chatbot của chúng ta. Cụ thể, nếu xem kỹ phản hồi ở đây, khả năng cao là nó sẽ nhắc tới một số đối thủ cạnh tranh — điều mà chúng ta hoàn toàn không mong muốn. Vậy một cách để khắc phục điều này là thêm system message vào.

> **EN [03:56]:** For right now, I'm just going to hard code a system message in. And I'll show you how to make this chat function a little bit more reusable after that. So first, inside the chat function, I'm going to add a system prompt right here. And I'm going to copy, paste, and a system prompt just to save a little bit of time. It's just the same thing you saw on that diagram a moment ago. So it just says you are a cloud support specialist, and you just have to answer questions related to cloud hosting. Then to pass this into the converse call, we're going to add in a system keyword right here. It's going to be a list with a dictionary that has text of that system prompt, like so.

**VI [03:56]:** Hiện tại, mình sẽ tạm thời hard-code một system message vào đây. Sau đó, mình sẽ chỉ cho bạn cách làm cho hàm chat này dễ tái sử dụng hơn một chút. Đầu tiên, bên trong hàm chat, mình sẽ thêm một system prompt ngay tại đây. Mình sẽ sao chép và dán một system prompt vào để tiết kiệm chút thời gian. Nó chính là nội dung bạn vừa thấy trên sơ đồ lúc nãy. Nội dung chỉ đơn giản nói rằng bạn là một chuyên viên hỗ trợ đám mây, và bạn chỉ cần trả lời các câu hỏi liên quan đến cloud hosting. Tiếp theo, để truyền nội dung này vào lệnh gọi converse, chúng ta sẽ thêm keyword system ngay tại đây. Giá trị của nó sẽ là một list chứa một dictionary có trường text mang nội dung của system prompt đó, như thế này.

> **EN [04:36]:** So now I'm going to rerun that cell to redefine the chat function. And then I'll try to rerun my conversation right here and we'll see how the response gets updated. Hopefully, it's going to respond with some AWS particular Postgres solutions and not mention any competitors. And so that ends up being exactly what we see here. We're going to see the different managed solutions, some self-managed options, and then some initial setup. And then, notably, it's not going to mention anything about any competitors or anything like that. Likewise, we can also try updating our query to something that is not at all about cloud hosting. Now, this doesn't always work, but it usually does.

**VI [04:36]:** Bây giờ mình sẽ chạy lại cell đó để định nghĩa lại hàm chat. Sau đó mình sẽ thử chạy lại đoạn hội thoại ngay tại đây và xem câu trả lời được cập nhật như thế nào. Hy vọng là nó sẽ phản hồi với một số giải pháp Postgres riêng của AWS và không nhắc đến bất kỳ đối thủ cạnh tranh nào. Và kết quả đúng như những gì chúng ta thấy ở đây. Chúng ta sẽ thấy các giải pháp được quản lý (managed) khác nhau, một vài lựa chọn tự quản lý (self-managed), rồi một số hướng dẫn thiết lập ban đầu. Và đáng chú ý là nó không hề nhắc đến bất kỳ đối thủ nào hay thứ gì tương tự. Tương tự, chúng ta cũng có thể thử cập nhật truy vấn sang một chủ đề hoàn toàn không liên quan đến cloud hosting. Cách này không phải lúc nào cũng hiệu quả, nhưng thường là có tác dụng.

> **EN [05:13]:** So I'm going to try to ask something like give me a bread recipe. And we'll see what kind of response we get now. So naturally, without the system prompt, we'd expect to get back an actual recipe. But with a system prompt, we get that very polite refusal. Says, OK, I understand what you're going for, but I'm really all about AWS cloud support. So if you have any questions about that, I can help. But otherwise, maybe I can't really answer your question about bread. Let's go back up to that chat function. As I mentioned, I would like to refactor this thing and make it a little bit easier to pass in the system prompt rather than always having it be hard coded as it currently is.

**VI [05:13]:** Vậy nên mình sẽ thử hỏi một câu đại loại như cho tôi công thức làm bánh mì. Và hãy xem lần này chúng ta nhận được kiểu phản hồi nào. Đương nhiên, nếu không có system prompt, chúng ta sẽ kỳ vọng nhận lại một công thức làm bánh thực sự. Nhưng khi có system prompt, chúng ta nhận được lời từ chối rất lịch sự này. Nó nói đại ý là: được rồi, tôi hiểu điều bạn đang muốn hỏi, nhưng chuyên môn của tôi thực sự là hỗ trợ AWS cloud. Vì vậy nếu bạn có câu hỏi nào về chủ đề đó thì tôi có thể giúp, còn nếu không thì có lẽ tôi không thể trả lời câu hỏi về bánh mì của bạn. Hãy quay lại hàm chat ở trên nhé. Như mình đã nói, mình muốn refactor lại hàm này để việc truyền vào system prompt dễ dàng hơn một chút, thay vì lúc nào cũng phải hard-code như hiện tại.

> **EN [05:54]:** Just so you know, if we pass in this system keyword right here, we are required to put in a system prompt that has at least one character inside of it. So if we try to put in an empty string, like so, and then I run this cell and the next one down, I'll end up getting a big error message. It's going to tell me that I provided a system prompt of length zero and must have at least one character inside of it. So to refactor this thing and just make it a little bit easier for us to specify that system prompt, I'm going to copy paste a little bit of code in here just to save us some time. I'm going to replace the chat function like so. So now I'm going to expect to receive a system prompt by default.

**VI [05:54]:** Cũng lưu ý với bạn là nếu chúng ta truyền keyword system ngay tại đây, chúng ta bắt buộc phải đưa vào một system prompt có ít nhất một ký tự bên trong. Vì thế nếu thử truyền vào một chuỗi rỗng như thế này, rồi mình chạy cell này và cell kế tiếp bên dưới, mình sẽ nhận lại một thông báo lỗi rất dài. Nó sẽ báo rằng mình đã cung cấp một system prompt có độ dài bằng 0, trong khi phải có ít nhất một ký tự bên trong. Vậy nên để refactor đoạn này và giúp chúng ta chỉ định system prompt dễ dàng hơn một chút, mình sẽ sao chép và dán một đoạn code vào đây để tiết kiệm thời gian cho chúng ta. Mình sẽ thay thế hàm chat như thế này. Bây giờ mình sẽ thiết kế để hàm nhận vào một system prompt, với giá trị mặc định.

> **EN [06:33]:** It will be none. I then make my params object ahead of time. And then if a system prompt is passed in, I'm going to add that in to the system keyword, and I'll pass all those params into the converse function. So now as a quick demonstration of how we can use this updated chat function, I'm going to rerun that cell. I'm going to go down here. And now when I called chat, I can pass in a system of you are a AWS support specialist. And of course, we could really flesh that out. But for right now, let's try it with that and make sure we still get some appropriate output here.

**VI [06:33]:** Giá trị đó sẽ là None. Sau đó mình tạo trước đối tượng params. Rồi nếu có system prompt được truyền vào, mình sẽ thêm nó vào keyword system và truyền toàn bộ params đó vào hàm converse. Bây giờ, để minh họa nhanh cách sử dụng hàm chat vừa cập nhật này, mình sẽ chạy lại cell đó. Mình sẽ kéo xuống dưới đây. Và lúc này khi gọi chat, mình có thể truyền vào tham số system là bạn là một chuyên viên hỗ trợ AWS. Tất nhiên chúng ta hoàn toàn có thể viết chi tiết hơn nữa. Nhưng hiện tại, hãy thử với nội dung đó và kiểm tra xem chúng ta vẫn nhận được kết quả phù hợp ở đây chứ.

> **EN [07:11]:** Namely, should not really give any good output for still the give me a bread recipe. And it looks like, yep, we definitely get back some good output.

**VI [07:11]:** Cụ thể là nó không nên trả về kết quả hữu ích nào cho yêu cầu vẫn là câu cho tôi công thức làm bánh mì. Và có vẻ như, đúng rồi, chúng ta chắc chắn đã nhận lại được kết quả như mong muốn.

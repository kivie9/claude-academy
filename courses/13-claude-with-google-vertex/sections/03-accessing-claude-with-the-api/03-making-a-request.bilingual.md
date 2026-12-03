# 3.3 — Making a request
**Tiêu đề (VI):** Gửi một request
- **Khóa học:** Claude on Google Cloud · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/making-a-request
- **Bản tiếng Anh nguyên gốc:** [`03-making-a-request.en.md`](./03-making-a-request.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> %pip install "anthropic[vertex]<1"
>
> from anthropic import AnthropicVertex
>
> client = AnthropicVertex(region="global", project_id="your-project-id")
> model = "claude-haiku-4-5@20251001"
> ```

**Bản dịch ghi chú cập nhật (VI):** Đoạn mã thiết lập/model được cập nhật trên Claude Academy:
```python
%pip install "anthropic[vertex]<1"

from anthropic import AnthropicVertex

client = AnthropicVertex(region="global", project_id="your-project-id")
model = "claude-haiku-4-5@20251001"
```

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now it's time to get hands-on with the Anthropic Python SDK and make your first request to Claude through Vertex AI. We'll walk through three essential steps: installing the SDK, creating a client, and making your first API call.

**VI:** Giờ là lúc bắt tay vào thực hành với Anthropic Python SDK và gửi request đầu tiên tới Claude thông qua Vertex AI. Chúng ta sẽ đi qua ba bước thiết yếu: cài đặt SDK, khởi tạo client và thực hiện lệnh gọi API đầu tiên.

## Installing the Anthropic Python SDK
## Cài đặt Anthropic Python SDK

> **EN:**
> First, you'll need to install the Anthropic SDK with Vertex AI support. In your Jupyter notebook, run this magic command:

**VI:** Đầu tiên, bạn cần cài đặt Anthropic SDK có hỗ trợ Vertex AI. Trong Jupyter notebook của bạn, hãy chạy magic command sau:

```
%pip install "anthropic[vertex]"
```

> **EN:**
> The `[vertex]` part ensures you get the specific components needed to connect to Google Cloud's Vertex AI platform.

**VI:** Phần `[vertex]` đảm bảo bạn cài đặt đúng các thành phần cần thiết để kết nối với nền tảng Vertex AI của Google Cloud.

## Creating an API Client
## Khởi tạo API Client

> **EN:**
> Next, import and create a client instance specifically designed for Vertex AI:

**VI:** Tiếp theo, import và khởi tạo một instance client được thiết kế riêng cho Vertex AI:

```
from anthropic import AnthropicVertex

client = AnthropicVertex(region="global", project_id="your-project-id")
model = "claude-sonnet-4@20250514"
```

> **EN:**
> You'll need to replace `"your-project-id"` with your actual Google Cloud project ID, which you can find in the Google Cloud Console's project selector. Setting the model as a variable saves you from typing it repeatedly throughout your notebooks.

**VI:** Bạn cần thay `"your-project-id"` bằng project ID Google Cloud thực tế của mình; bạn có thể tìm thấy ID này trong bộ chọn project của Google Cloud Console. Việc gán tên model vào một biến giúp bạn không phải gõ lặp đi lặp lại trong suốt các notebook của mình.

## Understanding the Create Function
## Tìm hiểu về hàm Create

> **EN:**
> The core of making requests to Claude is the `create` function, which requires three key parameters:

**VI:** Trọng tâm của việc gửi request tới Claude là hàm `create`, hàm này yêu cầu ba tham số chính:

> **EN:**
> - model - The name of the Claude model you want to use

**VI:** - model - Tên của model Claude mà bạn muốn sử dụng

> **EN:**
> - max_tokens - A safety limit on response length (Claude won't try to hit this target, it just won't exceed it)

**VI:** - max_tokens - Giới hạn an toàn cho độ dài phản hồi (Claude sẽ không cố đạt tới con số này, mà chỉ không vượt quá nó)

> **EN:**
> - messages - The conversation history you're sending to Claude

**VI:** - messages - Lịch sử hội thoại mà bạn gửi tới Claude

> **EN:**
> Think of `max_tokens` as a budget rather than a goal. If you set it to 1000, Claude will write whatever response it thinks is appropriate, but stop if it would exceed 1000 tokens.

**VI:** Hãy coi `max_tokens` như một ngân sách (budget) thay vì một mục tiêu. Nếu bạn đặt giá trị là 1000, Claude sẽ viết phản hồi với độ dài mà nó thấy phù hợp, nhưng sẽ dừng lại nếu sắp vượt quá 1000 token.

## Understanding Messages
## Tìm hiểu về Messages

> **EN:**
> Messages represent the back-and-forth conversation between you and Claude, just like in a chat application:

**VI:** Messages đại diện cho cuộc hội thoại qua lại giữa bạn và Claude, giống hệt như trong một ứng dụng chat:

> **EN:**
> There are two types of messages:

**VI:** Có hai loại message:

> **EN:**
> - User messages - Content written by humans that you want to feed into Claude

**VI:** - User message - Nội dung do con người viết mà bạn muốn đưa vào cho Claude

> **EN:**
> - Assistant messages - Content that Claude has generated and sent back to you

**VI:** - Assistant message - Nội dung do Claude tạo ra và gửi lại cho bạn

## Making Your First Request
## Gửi request đầu tiên của bạn

> **EN:**
> Here's how to structure a basic request:

**VI:** Dưới đây là cách cấu trúc một request cơ bản:

```
message = client.messages.create(
    model=model,
    max_tokens=1000,
    messages=[
        {
            "role": "user",
            "content": "What is quantum computing? Answer in one sentence"
        }
    ]
)
```

> **EN:**
> Each message is a dictionary with a `role` (either "user" or "assistant") and `content` (the actual text).

**VI:** Mỗi message là một dictionary gồm `role` ("user" hoặc "assistant") và `content` (nội dung văn bản thực tế).

## Extracting the Response
## Trích xuất phản hồi

> **EN:**
> When you run the request, you'll get back a complex response object with lots of metadata. To get just the text that Claude generated, use:

**VI:** Khi chạy request, bạn sẽ nhận lại một đối tượng response phức tạp chứa rất nhiều metadata. Để chỉ lấy phần văn bản mà Claude đã tạo ra, hãy dùng:

```
message.content[0].text
```

> **EN:**
> This gives you clean, readable output instead of the full response object with all its technical details. You'll use this pattern frequently when working with Claude's responses.

**VI:** Cách này trả về đầu ra gọn gàng, dễ đọc thay vì toàn bộ đối tượng response với đầy đủ các chi tiết kỹ thuật. Bạn sẽ dùng mẫu này rất thường xuyên khi làm việc với các phản hồi của Claude.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** I think we've done enough talking, so it's time for us to actually write out some code and get our hands dirty. In this video, we're going to go through three different steps in order to make a request off to Vertex. Step one, we're going to first create a notebook and install the Anthropic Python SDK. This SDK is going to allow us to make a request off to Vertex. I've already created a notebook ahead of time, and I would encourage you to do the same so you can follow along. So for step one up here, we're going to write out a magic command so we can install the Anthropic SDK. We're going to do that with a percent, pip install, and then inside of double quotes, Anthropic, square brackets, vertex. I'm going to run that cell. Alright, after that, we're going to create an API client. From the Anthropic package that we just installed, I'm going to import Anthropic Vertex. This is a special version of the Anthropic client that is designed to connect specifically to Vertex. I'm going to create an instance of that. And whenever we create this instance, we also have to pass in two keyword arguments. The first will be region. I'm going to put

**VI [00:00]:** Tôi nghĩ chúng ta đã nói lý thuyết đủ rồi, giờ là lúc thực sự viết một ít code và bắt tay vào làm. Trong video này, chúng ta sẽ đi qua ba bước khác nhau để gửi một request tới Vertex. Bước một, trước tiên chúng ta sẽ tạo một notebook và cài đặt Anthropic Python SDK. SDK này sẽ cho phép chúng ta gửi request tới Vertex. Tôi đã tạo sẵn một notebook từ trước, và tôi khuyến khích bạn cũng làm tương tự để có thể thực hành theo. Vậy cho bước một ở đây, chúng ta sẽ viết một magic command để cài đặt Anthropic SDK. Chúng ta làm điều đó bằng dấu phần trăm, pip install, rồi bên trong dấu ngoặc kép là Anthropic, ngoặc vuông, vertex. Tôi sẽ chạy cell đó. Được rồi, sau đó chúng ta sẽ tạo một API client. Từ package Anthropic vừa cài đặt, tôi sẽ import AnthropicVertex. Đây là phiên bản đặc biệt của Anthropic client được thiết kế riêng để kết nối tới Vertex. Tôi sẽ khởi tạo một instance của lớp đó. Và mỗi khi khởi tạo instance này, chúng ta cũng phải truyền vào hai keyword argument. Tham số đầu tiên là region. Tôi sẽ điền

> **EN [01:03]:** in global and our project ID. Now, your project ID is not going to be the same as mine. You will have to go over to your Google Cloud console and look up your project ID using the project selector in the header. For me, my project ID is course 460319. But again, you're not going to use the same ID as I. After that, I'm going to specify the specific model version that I want to use and assign it to a variable just so I don't have to type this out everywhere repeatedly throughout all the following notebooks we make inside this course. So to model, I'm going to assign the specific model version that I want to run. I'm going to use Claude, Sonnet, Dash 4, then AtSign, and 20, 25, 0, 5, 1, 4. Now, before we move on to step number three, where we are going to make a request, I want to go over just a little bit of terminology. So the first thing to understand here is that we are going to access Claude by using the create function inside the Anthropic SDK. This function requires three different keyword arguments, a model, max tokens, and messages. The model keyword argument is

**VI [01:03]:** là global và project ID của chúng ta. Lưu ý là project ID của bạn sẽ không giống của tôi. Bạn sẽ phải vào Google Cloud console và tra cứu project ID của mình bằng bộ chọn project trên thanh tiêu đề. Với tôi, project ID là course 460319. Nhưng nhắc lại, bạn sẽ không dùng chung ID với tôi. Sau đó, tôi sẽ chỉ định phiên bản model cụ thể mà tôi muốn dùng và gán nó vào một biến để không phải gõ đi gõ lại ở khắp mọi nơi trong tất cả các notebook tiếp theo của khóa học này. Vì vậy, với biến model, tôi sẽ gán phiên bản model cụ thể mà mình muốn chạy. Tôi sẽ dùng Claude, Sonnet, gạch ngang 4, rồi ký tự @, và 20250514. Giờ, trước khi chuyển sang bước ba để thực hiện request, tôi muốn điểm qua một chút về mặt thuật ngữ. Điều đầu tiên cần hiểu ở đây là chúng ta sẽ truy cập Claude thông qua hàm create trong Anthropic SDK. Hàm này yêu cầu ba keyword argument khác nhau: model, max_tokens và messages. Keyword argument model

> **EN [02:08]:** just going to be the name of the model we want to run. We already defined that variable ahead of time in our previous cell. The second required keyword argument is max underscore tokens. This sets a maximum budget on a number of tokens that Claude can generate. For example, if we pass in a max tokens of 1000, if Claude tries to generate anything longer than that, then the generation will be automatically stopped, and we will receive back the first 1000 tokens that were generated. One thing to note here is that Claude doesn't try to target your number of max tokens. In other words, Claude won't try to write a response of 1000 tokens, it'll just write whatever response it thinks is appropriate.

**VI [02:08]:** chính là tên của model mà chúng ta muốn chạy. Chúng ta đã định nghĩa sẵn biến đó ở cell trước rồi. Keyword argument bắt buộc thứ hai là max_tokens. Tham số này đặt mức ngân sách tối đa cho số lượng token mà Claude có thể tạo ra. Ví dụ, nếu chúng ta truyền max_tokens là 1000, thì nếu Claude cố gắng tạo ra nội dung dài hơn mức đó, quá trình sinh văn bản sẽ tự động dừng lại và chúng ta sẽ nhận về 1000 token đầu tiên đã được tạo. Một điểm cần lưu ý ở đây là Claude không cố nhắm tới con số max_tokens của bạn. Nói cách khác, Claude sẽ không cố viết một phản hồi dài đúng 1000 token, mà chỉ viết phản hồi nào nó cho là phù hợp.

> **EN [02:46]:** And as such, you should really view max tokens as being like a safety mechanism to ensure that you're not generating too much text. Finally, messages. And this is the part that I really want to focus on because messages are going to be a huge focus for us in the coming videos. To understand what messages are all about, I would like you to think back to the chat application we discussed a moment ago. So a user might type in some question to Claude and then expect to get an answer back. The messages that we're talking about when we pass these things into this create function are meant to represent exchanges like this. There are two types of messages, a user message and assistant message. User messages contain text that we want to feed into Claude.

**VI [02:46]:** Và do đó, bạn thực sự nên xem max_tokens như một cơ chế an toàn để đảm bảo bạn không tạo ra quá nhiều văn bản. Cuối cùng là messages. Và đây là phần mà tôi thực sự muốn tập trung vì messages sẽ là trọng tâm lớn của chúng ta trong các video sắp tới. Để hiểu messages là gì, tôi muốn bạn nhớ lại ứng dụng chat mà chúng ta đã thảo luận lúc nãy. Một người dùng có thể gõ một câu hỏi nào đó gửi cho Claude và mong đợi nhận lại câu trả lời. Những message mà chúng ta nói tới khi truyền vào hàm create này dùng để biểu diễn các lượt trao đổi như vậy. Có hai loại message: user message và assistant message. User message chứa văn bản mà chúng ta muốn đưa vào cho Claude.

> **EN [03:29]:** The content inside of a user message is text that either a user or you and I as developers have authored. So in other words, a user message will contain text that has been written by some person. The second type of message is an assistant message. These messages contain text that have been produced by a model and sent back to us. Now, at this point, I think we have enough knowledge to at least make our first request. So let's do that and then discuss messages a little bit more. Back inside of my notebook, in the very last cell, I'm going to declare a variable of message. Now we'll come from client messages create. And I'm going to pass in those different arguments that we just discussed.

**VI [03:29]:** Nội dung bên trong user message là văn bản do người dùng hoặc chính bạn và tôi với tư cách lập trình viên soạn ra. Nói cách khác, một user message sẽ chứa văn bản được viết bởi một con người. Loại message thứ hai là assistant message. Những message này chứa văn bản do model tạo ra và gửi lại cho chúng ta. Giờ thì đến đây, tôi nghĩ chúng ta đã có đủ kiến thức để ít nhất thực hiện request đầu tiên của mình. Vậy hãy làm điều đó rồi thảo luận thêm một chút về messages. Quay lại bên trong notebook của tôi, ở cell cuối cùng, tôi sẽ khai báo một biến là message. Biến này sẽ nhận kết quả từ client.messages.create. Và tôi sẽ truyền vào những tham số khác nhau mà chúng ta vừa thảo luận.

> **EN [04:08]:** So I'll put in a model of model, a max tokens, and I'll use 1000 here, which I think is definitely a safe limit, and then a list of input messages. So inside here, I'm going to put in one single user message, and it will contain my question or my query that I want to send off to Claude. To create a user message, we'll create a dictionary that will have a role of user, and then a content that will contain the actual string that we want to send into Claude. So in this case, I'm going to ask Claude to define quantum computing with something like what is quantum computing answer in one sentence. Then I'm going to run this. We'll take a moment or two to run because we are actually accessing Claude here. And then in the next cell down, I'm going to try to print out the message variable. We'll see what we get. All right, so inside of here, we can see there's a lot of stuff coming out, but noticeably, we have a definition right around here of what quantum computing actually is. So inside of this message variable that we got back, our text is kind of deeply nested.

**VI [04:08]:** Vậy tôi sẽ truyền vào model bằng model, max_tokens thì tôi sẽ dùng 1000 ở đây, mức này tôi nghĩ chắc chắn là một giới hạn an toàn, và sau đó là một danh sách các input message. Bên trong đó, tôi sẽ đặt một user message duy nhất, chứa câu hỏi hoặc truy vấn mà tôi muốn gửi tới Claude. Để tạo một user message, chúng ta sẽ tạo một dictionary có role là user, và content chứa chuỗi văn bản thực tế mà chúng ta muốn gửi cho Claude. Trong trường hợp này, tôi sẽ yêu cầu Claude định nghĩa về điện toán lượng tử bằng câu đại loại như: điện toán lượng tử là gì, trả lời trong một câu. Sau đó tôi sẽ chạy cell này. Sẽ mất một vài giây để chạy vì lúc này chúng ta đang thực sự kết nối tới Claude. Rồi ở cell tiếp theo bên dưới, tôi sẽ thử in biến message ra. Hãy xem chúng ta nhận được gì. Được rồi, bên trong đây, chúng ta thấy có rất nhiều thứ được trả về, nhưng đáng chú ý là chúng ta có phần định nghĩa ngay chỗ này về điện toán lượng tử thực chất là gì. Như vậy bên trong biến message nhận về, phần văn bản của chúng ta đang nằm lồng khá sâu.

> **EN [05:09]:** We very often want to get just the text that Claude has generated, and very often we don't really care about any of these other properties that are contained inside this thing. So to access just the generated text, we would write out message.content[0].text like so. And if I run that cell again, now I'll see just the generated text and nothing else.

**VI [05:09]:** Chúng ta rất thường chỉ muốn lấy phần văn bản mà Claude đã tạo ra, và rất thường không thực sự quan tâm đến bất kỳ thuộc tính nào khác nằm bên trong đối tượng này. Vì vậy, để chỉ truy cập vào phần văn bản được tạo ra, chúng ta sẽ viết là message.content[0].text như thế này. Và nếu tôi chạy lại cell đó, giờ tôi sẽ chỉ thấy mỗi phần văn bản được tạo ra chứ không còn gì khác nữa.

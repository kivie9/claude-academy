# 3.1 — Accessing the API
**Tiêu đề (VI):** Truy cập API
- **Khóa học:** Building with the Claude API · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287726
- **Bản tiếng Anh nguyên gốc:** [`01-accessing-the-api.en.md`](./01-accessing-the-api.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 00:00 05:18

**VI:** 00:00 05:18

> **EN:**
> When building applications with Claude, understanding the complete request lifecycle helps you make better architectural decisions and debug issues more effectively. Let's walk through what happens from the moment a user clicks "send" in your chat interface to when Claude's response appears on screen.

**VI:** Khi xây dựng ứng dụng với Claude, việc nắm rõ toàn bộ vòng đời của một request sẽ giúp bạn đưa ra các quyết định kiến trúc tốt hơn và gỡ lỗi hiệu quả hơn. Hãy cùng theo dõi những gì diễn ra từ khoảnh khắc người dùng nhấn nút "gửi" trong giao diện chat cho đến khi phản hồi của Claude hiển thị trên màn hình.

## The Five-Step Request Flow
## Quy trình xử lý Request gồm 5 bước

> **EN:**
> Every interaction with Claude follows a predictable pattern with five distinct phases: request to server, request to Anthropic API, model processing, response to server, and response to client.

**VI:** Mọi tương tác với Claude đều tuân theo một quy trình nhất quán gồm năm giai đoạn riêng biệt: gửi request đến server, gửi request đến Anthropic API, xử lý tại model, trả response về server và trả response về client.

## Why You Need a Server
## Vì sao bạn cần có một Server

> **EN:**
> You should never make requests to the Anthropic API directly from client-side code. Here's why:

**VI:** Bạn không bao giờ nên gửi request trực tiếp đến Anthropic API từ mã nguồn phía client (client-side). Dưới đây là lý do:

> **EN:**
> - API requests require a secret API key for authentication

**VI:** - Các API request yêu cầu một API key bí mật để xác thực

> **EN:**
> - Exposing this key in client code creates a serious security vulnerability

**VI:** - Việc để lộ key này trong mã nguồn phía client sẽ tạo ra lỗ hổng bảo mật nghiêm trọng

> **EN:**
> - Anyone could extract the key and make unauthorized requests

**VI:** - Bất kỳ ai cũng có thể trích xuất key đó và thực hiện các request trái phép

> **EN:**
> Instead, your web or mobile app sends requests to your own server, which then communicates with the Anthropic API using the securely stored key.

**VI:** Thay vào đó, ứng dụng web hoặc di động của bạn sẽ gửi request đến server riêng của bạn, sau đó server này mới giao tiếp với Anthropic API bằng key được lưu trữ an toàn.

## Making API Requests
## Thực hiện API Request

> **EN:**
> When your server contacts the Anthropic API, you can use either an official SDK or make plain HTTP requests. Anthropic provides SDKs for Python, TypeScript, JavaScript, Go, and Ruby.

**VI:** Khi server của bạn gọi đến Anthropic API, bạn có thể sử dụng một SDK chính thức hoặc gửi HTTP request thuần. Anthropic cung cấp các SDK cho Python, TypeScript, JavaScript, Go và Ruby.

> **EN:**
> Every request must include these essential fields:

**VI:** Mọi request đều phải bao gồm các trường thiết yếu sau:

> **EN:**
> - **API Key** - Identifies your request to Anthropic

**VI:** - **API Key** - Định danh request của bạn với Anthropic

> **EN:**
> - **Model** - Name of the model to use (like "claude-3-sonnet")

**VI:** - **Model** - Tên model cần sử dụng (chẳng hạn như "claude-3-sonnet")

> **EN:**
> - **Messages** - List containing the user's input text

**VI:** - **Messages** - Danh sách chứa văn bản đầu vào của người dùng

> **EN:**
> - **Max Tokens** - Limit for how many tokens Claude can generate

**VI:** - **Max Tokens** - Giới hạn số lượng token tối đa mà Claude có thể tạo ra

## Inside Claude's Processing
## Bên trong quá trình xử lý của Claude

> **EN:**
> Once Anthropic receives your request, Claude processes it through four main stages: tokenization, embedding, contextualization, and generation.

**VI:** Sau khi Anthropic nhận được request của bạn, Claude sẽ xử lý qua bốn giai đoạn chính: tokenization (tách token), embedding (biểu diễn vector), contextualization (ngữ cảnh hóa) và generation (sinh văn bản).

### Tokenization
### Tokenization

> **EN:**
> Claude first breaks your input text into smaller chunks called tokens. These can be whole words, parts of words, spaces, or symbols. For simplicity, think of each word as one token.

**VI:** Đầu tiên, Claude chia nhỏ văn bản đầu vào của bạn thành các mảnh nhỏ hơn gọi là token. Chúng có thể là cả một từ, một phần của từ, khoảng trắng hoặc ký hiệu. Để đơn giản, bạn có thể hình dung mỗi từ tương ứng với một token.

### Embedding
### Embedding

> **EN:**
> Each token gets converted into an embedding - a long list of numbers that represents all possible meanings of that word. Think of embeddings as numerical definitions that capture semantic relationships.

**VI:** Mỗi token được chuyển đổi thành một embedding — một danh sách dài các con số đại diện cho tất cả các nghĩa có thể có của từ đó. Hãy hình dung embedding như những định nghĩa bằng số học giúp nắm bắt các mối quan hệ ngữ nghĩa.

> **EN:**
> Words often have multiple meanings. For example, "quantum" could refer to:

**VI:** Các từ thường có nhiều nghĩa. Ví dụ, từ "quantum" có thể đề cập đến:

> **EN:**
> - A discrete unit of physical quantity (physics)

**VI:** - Một đơn vị rời rạc của đại lượng vật lý (vật lý học)

> **EN:**
> - Quantum mechanics or quantum physics concepts

**VI:** - Các khái niệm về cơ học lượng tử hoặc vật lý lượng tử

> **EN:**
> - Something extremely small or subatomic

**VI:** - Một thứ gì đó cực kỳ nhỏ hoặc ở cấp độ hạ nguyên tử

> **EN:**
> - Quantum computing applications

**VI:** - Các ứng dụng điện toán lượng tử

### Contextualization
### Contextualization

> **EN:**
> Claude refines each embedding based on surrounding words to determine the most likely meaning in context. This process adjusts the numerical representations to highlight the appropriate definition.

**VI:** Claude tinh chỉnh từng embedding dựa trên các từ xung quanh để xác định nghĩa hợp lý nhất trong ngữ cảnh. Quá trình này điều chỉnh các biểu diễn số học nhằm làm nổi bật định nghĩa phù hợp.

### Generation
### Generation

> **EN:**
> The contextualized embeddings pass through an output layer that calculates probabilities for each possible next word. Claude doesn't always pick the highest probability word - it uses a mix of probability and controlled randomness to create natural, varied responses.

**VI:** Các embedding đã được ngữ cảnh hóa sẽ đi qua một lớp đầu ra (output layer) để tính toán xác suất cho từng từ tiếp theo có thể xuất hiện. Claude không phải lúc nào cũng chọn từ có xác suất cao nhất — nó kết hợp giữa xác suất và yếu tố ngẫu nhiên có kiểm soát để tạo ra các phản hồi tự nhiên và đa dạng.

> **EN:**
> After selecting each word, Claude adds it to the sequence and repeats the entire process for the next word.

**VI:** Sau khi chọn được mỗi từ, Claude thêm từ đó vào chuỗi và lặp lại toàn bộ quy trình cho từ tiếp theo.

## When Claude Stops Generating
## Khi nào Claude dừng sinh văn bản

> **EN:**
> After each token, Claude checks several conditions to decide whether to continue:

**VI:** Sau mỗi token, Claude kiểm tra một số điều kiện để quyết định có tiếp tục hay không:

> **EN:**
> - **Max tokens reached** - Has it hit the limit you specified?

**VI:** - **Đạt giới hạn max tokens** - Liệu đã chạm mức giới hạn bạn chỉ định chưa?

> **EN:**
> - **Natural ending** - Did it generate an end-of-sequence token?

**VI:** - **Kết thúc tự nhiên** - Liệu nó đã sinh ra token kết thúc chuỗi (end-of-sequence token) chưa?

> **EN:**
> - **Stop sequence** - Did it encounter a predefined stop phrase?

**VI:** - **Stop sequence** - Liệu nó có bắt gặp một cụm từ dừng được định nghĩa trước không?

## The API Response
## Phản hồi từ API (API Response)

> **EN:**
> When generation completes, the API sends back a structured response containing:

**VI:** Khi quá trình sinh văn bản hoàn tất, API sẽ trả về một phản hồi có cấu trúc bao gồm:

> **EN:**
> - **Message** - The generated text

**VI:** - **Message** - Đoạn văn bản đã được tạo

> **EN:**
> - **Usage** - Count of input and output tokens

**VI:** - **Usage** - Số lượng token đầu vào và đầu ra

> **EN:**
> - **Stop Reason** - Why generation ended

**VI:** - **Stop Reason** - Lý do quá trình sinh văn bản kết thúc

> **EN:**
> Your server receives this response and forwards the generated text back to your client application, where it appears in the user interface.

**VI:** Server của bạn nhận phản hồi này và chuyển tiếp văn bản đã tạo về ứng dụng client, nơi nội dung đó sẽ hiển thị trên giao diện người dùng.

## Key Takeaways
## Điểm chính cần nhớ

> **EN:**
> Understanding this flow helps you:

**VI:** Việc hiểu rõ quy trình này sẽ giúp bạn:

> **EN:**
> - Design secure architectures that protect your API keys

**VI:** - Thiết kế các kiến trúc bảo mật giúp bảo vệ API key của bạn

> **EN:**
> - Set appropriate token limits for your use case

**VI:** - Thiết lập giới hạn token phù hợp cho bài toán của bạn

> **EN:**
> - Handle different stop reasons in your application logic

**VI:** - Xử lý các stop reason khác nhau trong logic ứng dụng

> **EN:**
> - Debug issues by understanding where they might occur in the pipeline

**VI:** - Gỡ lỗi sự cố dễ dàng hơn nhờ hiểu rõ chúng có thể phát sinh ở giai đoạn nào trong pipeline

> **EN:**
> Don't worry about memorizing every detail - the goal is familiarizing yourself with the terminology and overall process you'll encounter when working with Claude's API.

**VI:** Bạn đừng lo lắng về việc phải ghi nhớ từng chi tiết — mục tiêu là làm quen với các thuật ngữ và quy trình tổng thể mà bạn sẽ gặp khi làm việc với API của Claude.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this module, we are going to examine how we access Claude and use it to generate some text. To help you understand how this works, I'm going to walk you through the full lifecycle of requests to the Anthropic API. We are going to also take a brief look at what is going on behind the scenes inside of Claude. To get started with this walkthrough, we are going to consider a straightforward, standard chatbot app. Let's imagine that you are building a web app and want to show a chat window to a user in the web browser. When the user enters a message and clicks send, their expectation is that some response will just magically appear. Like I said, I want to examine what is going on behind the scenes here to generate this text and display it on the screen. We are going to break this down into five separate steps. which I've outlined at the top of this diagram. And we're going to walk through each step one by one. When a user enters some text and clicks send, that text is going to be sent off to a server that you, the developer, implement. I mentioned this step just to make one thing clear. You should not attempt to access the Anthropic API directly from a web or mobile app. Whenever you make a request to the API, you are required to include

**VI [00:00]:** Trong mô-đun này, chúng ta sẽ tìm hiểu cách truy cập Claude và sử dụng nó để tạo văn bản. Để giúp bạn hiểu cách thức hoạt động, tôi sẽ hướng dẫn bạn đi qua toàn bộ vòng đời của các request gửi đến Anthropic API. Chúng ta cũng sẽ lướt qua những gì diễn ra đằng sau hậu trường bên trong Claude. Để bắt đầu phần hướng dẫn này, hãy cùng xét một ứng dụng chatbot tiêu chuẩn và đơn giản. Hãy tưởng tượng bạn đang xây dựng một ứng dụng web và muốn hiển thị một cửa sổ chat cho người dùng trên trình duyệt. Khi người dùng nhập tin nhắn và nhấn gửi, kỳ vọng của họ là một phản hồi nào đó sẽ tự động xuất hiện. Như tôi đã nói, tôi muốn phân tích xem chuyện gì đang diễn ra phía sau để tạo ra đoạn văn bản này và hiển thị nó lên màn hình. Chúng ta sẽ chia quy trình này thành năm bước riêng biệt như tôi đã phác thảo ở phần trên của sơ đồ này, và cùng đi qua từng bước một. Khi người dùng nhập văn bản và nhấn gửi, nội dung đó sẽ được gửi đến một server do chính bạn — người lập trình viên — triển khai. Tôi nhắc đến bước này chỉ để làm rõ một điều: bạn không nên cố gắng truy cập Anthropic API trực tiếp từ ứng dụng web hoặc di động. Bất cứ khi nào bạn gửi request đến API, bạn đều bắt buộc phải đính kèm

> **EN [01:03]:** a secret API key. And the best way to make sure that this key stays secret is by never including it inside of your client-side app, and only making a request to the API through a server that you implement. On to step two. Once your server has received a request from the client, the server will make a request directly to the Anthropic API. Usually, you'll make this request through one of the SDKs that Anthropic has published. There are official SDK implementations for Python, TypeScript, JavaScript, Go, and Ruby. Now you don't have to use an SDK if you don't want to. You can also make a plain HTTP request if you wish. When you make this request, you are required to pass along several pieces of data. In particular, you need to include an API key, the name of the model you wish to run, a list of messages, which will include the text that your user submitted, and a max tokens value, which limits the length of the text that Claude will generate. Next up is the Anthropic API, which is where our text will actually be generated. This is where we are going to go into a little bit of detail on the text generation process within the language model. This

**VI [01:03]:** một API key bí mật. Và cách tốt nhất để đảm bảo key này luôn được giữ bí mật là không bao giờ đưa nó vào bên trong ứng dụng phía client, mà chỉ gửi request đến API thông qua một server do bạn triển khai. Sang bước hai. Khi server của bạn đã nhận được request từ client, server sẽ gửi request trực tiếp đến Anthropic API. Thông thường, bạn sẽ thực hiện request này thông qua một trong các SDK mà Anthropic đã phát hành. Hiện có các bản triển khai SDK chính thức cho Python, TypeScript, JavaScript, Go và Ruby. Dĩ nhiên bạn không bắt buộc phải dùng SDK nếu không muốn; bạn hoàn toàn có thể gửi một HTTP request thuần nếu thích. Khi thực hiện request này, bạn cần truyền kèm một số thông tin dữ liệu. Cụ thể, bạn phải cung cấp một API key, tên của model bạn muốn chạy, một danh sách các message bao gồm nội dung văn bản mà người dùng đã gửi, và một giá trị max tokens để giới hạn độ dài văn bản mà Claude sẽ tạo ra. Tiếp theo là bước xử lý tại Anthropic API, nơi văn bản của chúng ta thực sự được tạo ra. Đây là lúc chúng ta sẽ đi sâu hơn một chút vào quy trình sinh văn bản bên trong mô hình ngôn ngữ (language model). Quá trình này

> **EN [02:08]:** process is complex, so I'm going to give you a simplified high-level overview. We are going to break down the text generation process into four separate stages. In the first stage, the user's input will be broken down into smaller strings. Each of these text chunks are referred to as a token. These tokens can be whole words, or a part of word, or even a space or a symbol. To keep things clear, we are going to assume that each word forms one single token. Each token is then converted into an embedding. An embedding is a long list of numbers, and you could think of these lists as being like a number-based definition of a given word. Now, an interesting aspect of written language is that a single word can have many possible meanings, and it is only the word's position in a sentence and presence of other words around it that narrows the definition down to one particular meaning. For example, quantum is a word that has many different definitions, and when we see this word, we don't really know what it means until we see other words around it. Likewise, each embedding can be thought of as containing all possible meanings of each word. to refine each embedding down to a single precise definition, a process known

**VI [02:08]:** khá phức tạp, nên tôi sẽ trình bày cho bạn một cái nhìn tổng quan đơn giản hóa ở mức khái niệm. Chúng ta sẽ chia quy trình sinh văn bản thành bốn giai đoạn riêng biệt. Ở giai đoạn đầu tiên, dữ liệu đầu vào của người dùng sẽ được chia thành các chuỗi nhỏ hơn. Mỗi mảnh văn bản như vậy được gọi là một token. Các token này có thể là cả một từ, một phần của từ, hoặc thậm chí là khoảng trắng hay ký hiệu. Để dễ hình dung, chúng ta tạm giả định rằng mỗi từ tạo thành một token duy nhất. Sau đó, mỗi token được chuyển đổi thành một embedding. Embedding là một danh sách dài các con số, và bạn có thể xem những danh sách này giống như định nghĩa dưới dạng số của một từ nhất định. Một điểm thú vị của ngôn ngữ viết là một từ đơn lẻ có thể mang nhiều nghĩa khác nhau, và chính vị trí của từ trong câu cùng sự hiện diện của các từ xung quanh mới giúp thu hẹp định nghĩa đó về một nghĩa cụ thể. Ví dụ, "quantum" là một từ có rất nhiều định nghĩa khác nhau, và khi nhìn thấy từ này, chúng ta thực sự chưa biết nó mang nghĩa gì cho đến khi xem xét các từ xung quanh nó. Tương tự, mỗi embedding có thể được hiểu là đang chứa đựng tất cả các nghĩa có thể có của từng từ. Để tinh chỉnh mỗi embedding về một định nghĩa chính xác duy nhất, người ta sử dụng một quá trình gọi là

> **EN [03:13]:** as contextualization is used. In contextualization, each embedding is adjusted based upon other embeddings around it. This process helps highlight the meaning of each embedding that makes the most sense given its neighbors. The last step is generation, which is where the text actually gets written. By this point, each of the embeddings has absorbed a tremendous amount of information from their neighbors. The final processed embeddings are then passed to an output layer, which produces probabilities for each possible next word. Now, the model doesn't automatically pick the highest probability. Instead, it uses a mix of probability and randomness to select words, which helps create more natural and varied responses.

**VI [03:13]:** contextualization (ngữ cảnh hóa). Trong quá trình contextualization, mỗi embedding được điều chỉnh dựa trên các embedding khác xung quanh nó. Quá trình này giúp làm nổi bật ý nghĩa hợp lý nhất của từng embedding khi đặt cạnh các từ lân cận. Bước cuối cùng là generation (sinh văn bản), đây là nơi văn bản thực sự được viết ra. Đến thời điểm này, mỗi embedding đã hấp thụ một lượng thông tin khổng lồ từ các từ lân cận. Các embedding sau khi xử lý hoàn chỉnh sẽ được đưa qua một lớp đầu ra (output layer), nơi tính toán xác suất cho từng từ tiếp theo có thể xuất hiện. Lưu ý là model không tự động chọn từ có xác suất cao nhất. Thay vào đó, nó kết hợp giữa xác suất và tính ngẫu nhiên để lựa chọn từ ngữ, giúp tạo ra các phản hồi tự nhiên và đa dạng hơn.

> **EN [03:52]:** The selected word is then added onto the end of our list of embeddings and the entire process repeats itself all over. After generating each output token, the model will then pause and ask itself several questions to decide if it is done generating text. First, it will count the number of tokens it has generated and see if it is larger than the max tokens parameter that was provided with the input request. This max tokens parameter will limit the total number of tokens that the model will generate. There is also a special end of sequence token that the model can generate. This is not a regular word. It is a special signal that the model uses to indicate that it has reached what it considers to be a natural end to its generation and that it should stop. Once the generation is complete, the API will send response back to your server. The response will contain a message which has the generated text inside it, along with usage and stop reason.

**VI [03:52]:** Từ được chọn sau đó sẽ được thêm vào cuối danh sách các embedding của chúng ta, và toàn bộ quá trình này lại lặp lại từ đầu. Sau khi tạo ra mỗi output token, model sẽ tạm dừng và tự đặt ra một vài câu hỏi để quyết định xem nó đã tạo xong văn bản hay chưa. Đầu tiên, nó sẽ đếm số lượng token đã tạo và kiểm tra xem con số đó có lớn hơn tham số max tokens được cung cấp cùng với yêu cầu đầu vào hay không. Tham số max tokens này sẽ giới hạn tổng số token mà model sẽ tạo ra. Ngoài ra còn có một end of sequence token (token kết thúc chuỗi) đặc biệt mà model có thể tạo ra. Đây không phải là một từ thông thường. Đó là một tín hiệu đặc biệt mà model sử dụng để báo hiệu rằng nó đã đạt đến điểm mà nó coi là kết thúc tự nhiên cho quá trình tạo văn bản và cần phải dừng lại. Khi quá trình tạo hoàn tất, API sẽ gửi phản hồi trở lại server của bạn. Phản hồi này sẽ chứa một message có văn bản được tạo bên trong, cùng với usage (mức sử dụng) và stop reason (lý do dừng).

> **EN [04:42]:** The usage is a count of the number of tokens that you fed into the model and the number of tokens that were generated. The stop reason will tell you exactly why the model decided to stop generating text, whether it hits a natural end of sequence token, or maybe it exceeded the allotted number of tokens. Once your server has received this response, it will send the generated text back to your web or mobile app, where you will display it on a screen. So that is the entire flow. Now, we covered many topics in this video. I don't expect you to memorize any of this just yet. The only goal is to start to get you familiar with some common terminology around accessing Claude through the API.

**VI [04:42]:** Thông tin usage là số lượng token bạn đã đưa vào model và số lượng token đã được tạo ra. Còn stop reason sẽ cho bạn biết chính xác lý do tại sao model quyết định ngừng tạo văn bản: liệu có phải do nó gặp một end of sequence token tự nhiên, hay có thể là do đã vượt quá số lượng token được phân bổ. Khi server của bạn nhận được phản hồi này, nó sẽ gửi văn bản được tạo về lại ứng dụng web hoặc di động của bạn để hiển thị lên màn hình. Vậy đó là toàn bộ luồng hoạt động. Trong video này, chúng ta đã đi qua rất nhiều chủ đề. Tôi chưa kỳ vọng bạn phải ghi nhớ bất kỳ điều nào trong số này ngay lúc này. Mục tiêu duy nhất chỉ là giúp bạn bước đầu làm quen với một số thuật ngữ phổ biến xoay quanh việc truy cập Claude thông qua API.

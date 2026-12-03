# 3.1 — Accessing the API
**Tiêu đề (VI):** Truy cập API
- **Khóa học:** Claude on Google Cloud · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289151
- **Bản tiếng Anh nguyên gốc:** [`01-accessing-the-api.en.md`](./01-accessing-the-api.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building applications with Claude, understanding the complete request lifecycle helps you architect better systems and debug issues more effectively. Let's walk through what happens when a user sends a message to your AI-powered chat application.

**VI:** Khi xây dựng ứng dụng với Claude, việc hiểu rõ toàn bộ vòng đời của một request giúp bạn thiết kế hệ thống tốt hơn và gỡ lỗi (debug) hiệu quả hơn. Hãy cùng đi qua những gì xảy ra khi người dùng gửi tin nhắn đến ứng dụng chat tích hợp AI của bạn.

## The Complete Request Flow
## Luồng xử lý Request hoàn chỉnh

> **EN:**
> The journey from user input to AI response involves five distinct steps: Request to Server, Request to Vertex, Model Processing, Response to Server, and Response to Client. Each step plays a crucial role in delivering that "magical" response users expect.

**VI:** Hành trình từ đầu vào của người dùng đến phản hồi của AI gồm năm bước riêng biệt: Gửi Request đến Server (Request to Server), Gửi Request đến Vertex (Request to Vertex), Xử lý trên Mô hình (Model Processing), Trả Response về Server (Response to Server) và Trả Response về Client (Response to Client). Mỗi bước đều đóng vai trò quan trọng trong việc mang lại phản hồi "kỳ diệu" mà người dùng mong đợi.

## Why You Need a Server
## Vì sao bạn cần có một Server

> **EN:**
> Never make API requests directly from client-side code. Here's why:

**VI:** Tuyệt đối không gửi request API trực tiếp từ mã nguồn phía client. Lý do là:

> **EN:**
> - API requests require secret credentials that must stay secure

**VI:** - Các request API yêu cầu thông tin xác thực bí mật cần được bảo vệ an toàn

> **EN:**
> - Exposing credentials in client code makes them visible to anyone

**VI:** - Để lộ thông tin xác thực trong mã phía client sẽ khiến bất kỳ ai cũng có thể xem được

> **EN:**
> - Your server acts as a secure intermediary between your app and Vertex

**VI:** - Server của bạn đóng vai trò là lớp trung gian bảo mật giữa ứng dụng và Vertex

> **EN:**
> Always route requests through your own server that you control and secure.

**VI:** Hãy luôn định tuyến các request thông qua server riêng do bạn kiểm soát và bảo mật.

## Making the API Request
## Gửi Request API

> **EN:**
> Your server communicates with Vertex using either Anthropic's SDKs or Google's official Vertex SDKs. Anthropic provides official SDKs for Python, TypeScript, Go, and Ruby.

**VI:** Server của bạn giao tiếp với Vertex bằng SDK của Anthropic hoặc các Vertex SDK chính thức của Google. Anthropic cung cấp SDK chính thức cho Python, TypeScript, Go và Ruby.

> **EN:**
> Every request must include these key fields:

**VI:** Mỗi request phải bao gồm các trường quan trọng sau:

> **EN:**
> - API Key - Identifies your request to Anthropic

**VI:** - API Key - Định danh request của bạn với Anthropic

> **EN:**
> - Model - Name of the specific model to use

**VI:** - Model - Tên của mô hình cụ thể cần sử dụng

> **EN:**
> - Messages - List containing the user's input text

**VI:** - Messages - Danh sách chứa nội dung văn bản đầu vào của người dùng

> **EN:**
> - Max Tokens - Limits how many tokens the model can generate

**VI:** - Max Tokens - Giới hạn số lượng token tối đa mà mô hình có thể sinh ra

> **EN:**
> The user's input gets placed inside a "user" message, which then goes into a list of messages sent to the API.

**VI:** Nội dung đầu vào của người dùng được đặt bên trong một message có vai trò "user", sau đó đưa vào danh sách các message gửi tới API.

## Inside Claude: Text Generation Process
## Bên trong Claude: Quy trình sinh văn bản

> **EN:**
> Once Vertex receives your request, Claude processes it through four stages: Tokenization, Embedding, Contextualization, and Generation.

**VI:** Ngay khi Vertex nhận được request của bạn, Claude xử lý nó qua bốn giai đoạn: Tokenization (tách token), Embedding (nhúng vector), Contextualization (ngữ cảnh hóa) và Generation (sinh văn bản).

### Tokenization
### Tokenization

> **EN:**
> Claude first breaks down the input text into smaller chunks called tokens. These can be whole words, parts of words, spaces, or symbols. For simplicity, think of each word as one token.

**VI:** Đầu tiên, Claude chia nhỏ văn bản đầu vào thành các phần nhỏ hơn gọi là token. Chúng có thể là toàn bộ từ, một phần của từ, khoảng trắng hoặc ký hiệu. Để đơn giản, bạn có thể hình dung mỗi từ tương ứng với một token.

### Embedding
### Embedding

> **EN:**
> Each token gets converted into an embedding - a long list of numbers that represents all possible meanings of that word. Think of embeddings as number-based definitions.

**VI:** Mỗi token được chuyển đổi thành một embedding — một danh sách dài các con số biểu diễn tất cả các nghĩa có thể có của từ đó. Hãy coi embedding như các định nghĩa bằng số.

### Contextualization
### Contextualization

> **EN:**
> Since words can have multiple meanings, Claude uses context to determine the right interpretation. The word "quantum" could refer to physics, computing, or just mean "very small" - context from surrounding words clarifies the intended meaning.

**VI:** Vì một từ có thể mang nhiều nghĩa, Claude sử dụng ngữ cảnh để xác định cách hiểu đúng. Chẳng hạn, từ "quantum" có thể liên quan đến vật lý, điện toán, hoặc chỉ đơn giản mang nghĩa "rất nhỏ" — ngữ cảnh từ các từ xung quanh sẽ làm rõ ý nghĩa thực sự.

> **EN:**
> During contextualization, each embedding gets adjusted based on its neighbors, highlighting the meaning that makes most sense given the context.

**VI:** Trong quá trình ngữ cảnh hóa, mỗi embedding được điều chỉnh dựa trên các từ lân cận, làm nổi bật ý nghĩa phù hợp nhất với ngữ cảnh hiện tại.

### Generation
### Generation

> **EN:**
> The contextualized embeddings pass through an output layer that produces probabilities for each possible next word. Claude doesn't always pick the highest probability word - it uses a mix of probability and randomness to create more natural, varied responses.

**VI:** Các embedding đã được ngữ cảnh hóa đi qua một lớp đầu ra (output layer) để tính toán xác suất cho từng từ tiếp theo có thể xuất hiện. Claude không phải lúc nào cũng chọn từ có xác suất cao nhất — nó kết hợp giữa xác suất và yếu tố ngẫu nhiên để tạo ra câu trả lời tự nhiên và đa dạng hơn.

> **EN:**
> After selecting a word, Claude adds it to the sequence and repeats the entire process for the next word.

**VI:** Sau khi chọn được một từ, Claude thêm từ đó vào chuỗi hiện tại và lặp lại toàn bộ quy trình cho từ tiếp theo.

## When Generation Stops
## Khi nào quá trình sinh văn bản dừng lại

> **EN:**
> After generating each token, Claude checks several conditions to decide whether to continue:

**VI:** Sau khi sinh ra mỗi token, Claude kiểm tra một số điều kiện để quyết định có tiếp tục hay không:

> **EN:**
> - Max tokens reached - Has it hit the limit you specified?

**VI:** - Đạt giới hạn Max tokens - Đã chạm ngưỡng tối đa bạn chỉ định chưa?

> **EN:**
> - Natural ending - Did it generate an end-of-sequence token?

**VI:** - Kết thúc tự nhiên - Mô hình đã sinh ra token kết thúc chuỗi (end-of-sequence token) chưa?

> **EN:**
> - Stop sequence - Did it encounter a predefined stop phrase?

**VI:** - Chuỗi dừng (Stop sequence) - Mô hình có gặp cụm từ dừng được định nghĩa trước không?

> **EN:**
> The end-of-sequence token is a special signal (not visible text) that Claude uses to indicate it has reached a natural conclusion.

**VI:** Token kết thúc chuỗi là một tín hiệu đặc biệt (không hiển thị thành văn bản) mà Claude sử dụng để báo hiệu rằng câu trả lời đã đi đến kết thúc tự nhiên.

## The Response
## Phản hồi (Response)

> **EN:**
> Once generation completes, Vertex sends a response back to your server containing:

**VI:** Khi quá trình sinh văn bản hoàn tất, Vertex gửi phản hồi về server của bạn, bao gồm:

> **EN:**
> - Message - The generated text

**VI:** - Message - Văn bản được sinh ra

> **EN:**
> - Usage - Count of input and output tokens

**VI:** - Usage - Số lượng token đầu vào và đầu ra

> **EN:**
> - Stop Reason - Why the model stopped generating

**VI:** - Stop Reason - Lý do mô hình dừng sinh văn bản

> **EN:**
> Your server then forwards the generated text to your client application, where it appears in the chat interface.

**VI:** Sau đó, server của bạn chuyển tiếp văn bản vừa sinh ra đến ứng dụng client để hiển thị trên giao diện chat.

## The Complete Picture
## Bức tranh tổng thể

> **EN:**
> This entire process - from user input through tokenization, embedding, contextualization, generation, and back to the user - happens in seconds. Understanding this flow helps you build more robust applications and troubleshoot issues when they arise.

**VI:** Toàn bộ quy trình này — từ đầu vào của người dùng qua các bước tokenization, embedding, contextualization, generation cho đến khi trả về cho người dùng — diễn ra chỉ trong vài giây. Hiểu rõ luồng hoạt động này giúp bạn xây dựng ứng dụng ổn định hơn và xử lý sự cố hiệu quả khi có vấn đề phát sinh.

> **EN:**
> The key takeaway: always use a server as an intermediary, understand that text generation is an iterative process, and pay attention to the response metadata to monitor usage and understand model behavior.

**VI:** Điểm cốt lõi cần nhớ: luôn sử dụng server làm lớp trung gian, hiểu rằng quá trình sinh văn bản diễn ra theo từng bước lặp, và chú ý đến metadata trong phản hồi để theo dõi mức sử dụng cũng như nắm bắt hành vi của mô hình.

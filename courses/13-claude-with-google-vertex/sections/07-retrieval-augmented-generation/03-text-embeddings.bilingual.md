# 7.3 — Text embeddings
**Tiêu đề (VI):** Text embeddings (Nhúng văn bản)
- **Khóa học:** Claude on Google Cloud · **Chương 7:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289188
- **Bản tiếng Anh nguyên gốc:** [`03-text-embeddings.en.md`](./03-text-embeddings.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> After extracting text chunks from a document, the next step in a RAG pipeline is finding which chunks are most relevant to a user's question. This is essentially a search problem - you need to look through all your chunks and identify the ones that relate to what the user is asking about.

**VI:** Sau khi trích xuất các đoạn văn bản (chunk) từ một tài liệu, bước tiếp theo trong RAG pipeline là tìm ra những đoạn nào liên quan nhất đến câu hỏi của người dùng. Về bản chất, đây là một bài toán tìm kiếm — bạn cần rà soát toàn bộ các chunk và xác định những đoạn liên quan đến nội dung mà người dùng đang hỏi.

## Semantic Search
## Semantic Search (Tìm kiếm ngữ nghĩa)

> **EN:**
> The most common approach for finding relevant chunks is semantic search. Unlike traditional keyword-based search, semantic search uses text embeddings to understand the actual meaning of both the user's question and each text chunk. This allows the system to find conceptually related content even when the exact words don't match.

**VI:** Cách tiếp cận phổ biến nhất để tìm các chunk liên quan là semantic search (tìm kiếm ngữ nghĩa). Khác với tìm kiếm theo từ khóa truyền thống, semantic search sử dụng text embedding để hiểu ý nghĩa thực sự của cả câu hỏi từ người dùng lẫn từng đoạn văn bản. Nhờ đó, hệ thống có thể tìm thấy nội dung liên quan về mặt khái niệm ngay cả khi các từ ngữ không khớp chính xác.

## What Are Text Embeddings?
## Text Embedding là gì?

> **EN:**
> A text embedding is a numerical representation of the meaning contained in some text. Think of it as converting words and sentences into a format that computers can work with mathematically.

**VI:** Một **text embedding** là dạng biểu diễn bằng số cho ý nghĩa chứa trong một đoạn văn bản. Bạn có thể hình dung đây là quá trình chuyển đổi từ ngữ và câu chữ sang một định dạng mà máy tính có thể xử lý bằng toán học.

> **EN:**
> Here's how the process works:

**VI:** Quy trình hoạt động như sau:

> **EN:**
> - You feed text into an embedding model

**VI:** - Bạn đưa văn bản vào một embedding model (mô hình nhúng)

> **EN:**
> - The model outputs a long list of numbers (the embedding)

**VI:** - Mô hình trả về một danh sách dài các con số (chính là embedding)

> **EN:**
> - Each number ranges from -1 to +1

**VI:** - Mỗi con số có giá trị nằm trong khoảng từ -1 đến +1

> **EN:**
> - These numbers represent different qualities or features of the input text

**VI:** - Các con số này đại diện cho những tính chất hoặc đặc trưng khác nhau của văn bản đầu vào

## Understanding the Numbers
## Hiểu về các con số trong Embedding

> **EN:**
> Each number in an embedding is essentially a "score" for some quality of the input text. However, here's the important caveat: we don't actually know what each specific number represents.

**VI:** Mỗi con số trong một embedding về bản chất là một "điểm số" cho một đặc tính nào đó của văn bản đầu vào. Tuy nhiên, có một điểm cần lưu ý quan trọng: trên thực tế, chúng ta không biết mỗi con số cụ thể đại diện cho điều gì.

> **EN:**
> While it's helpful to imagine that one number might represent "how happy the text is" and another might represent "how much the text talks about oceans," these are just conceptual examples. The embedding model learns these features during training, but they're not explicitly labeled or interpretable to us.

**VI:** Dù sẽ rất hữu ích nếu bạn hình dung rằng một con số đại diện cho "mức độ vui vẻ của văn bản" và một con số khác đại diện cho "mức độ văn bản nói về đại dương", đó chỉ là những ví dụ mang tính khái niệm. Embedding model học được các đặc trưng này trong quá trình huấn luyện, nhưng chúng không được gắn nhãn rõ ràng hay có thể diễn giải trực tiếp với chúng ta.

> **EN:**
> Despite this opacity, embeddings are incredibly powerful because they capture semantic meaning in a way that allows for mathematical comparison between different pieces of text.

**VI:** Bất chấp tính chất khó diễn giải này, embedding vẫn cực kỳ mạnh mẽ vì chúng nắm bắt được ý nghĩa ngữ nghĩa theo cách cho phép thực hiện các phép so sánh toán học giữa những đoạn văn bản khác nhau.

## Embeddings on Vertex AI
## Embeddings trên Vertex AI

> **EN:**
> Claude can't generate embeddings directly. Instead, you need to use a specialized embedding model. On Vertex AI, the model we'll use is called `text-embedding-005`.

**VI:** Claude không thể tự tạo embedding trực tiếp. Thay vào đó, bạn cần sử dụng một embedding model chuyên biệt. Trên Vertex AI, model chúng ta sẽ dùng có tên là `text-embedding-005`.

## Implementation
## Triển khai

> **EN:**
> To work with embeddings on Vertex AI, you'll need to install the Google GenAI SDK:

**VI:** Để làm việc với embedding trên Vertex AI, bạn cần cài đặt Google GenAI SDK:

```
pip install google-genai
```

> **EN:**
> Here's the basic setup for generating embeddings:

**VI:** Dưới đây là cấu hình cơ bản để tạo embedding:

```
from google import genai

client = genai.Client(
    project="YOUR_PROJECT_ID",
    location="global",
    vertexai=True
)

def generate_embedding(text):
    response = client.models.embed_content(
        model="text-embedding-005",
        contents=text
    )

    if not response.embeddings:
        return []

    return [e.values for e in response.embeddings]
```

> **EN:**
> When you run this function with a text chunk, you'll get back a list of floating-point numbers representing the semantic meaning of that text. These embeddings form the foundation for implementing semantic search in your RAG system.

**VI:** Khi chạy hàm này với một đoạn văn bản, bạn sẽ nhận lại một danh sách các số thực dấu phẩy động (floating-point) đại diện cho ý nghĩa ngữ nghĩa của văn bản đó. Những embedding này chính là nền tảng để triển khai semantic search trong hệ thống RAG của bạn.

> **EN:**
> The next step is understanding how to use these embeddings to actually find the most relevant chunks for a user's question, which involves comparing embeddings mathematically to determine similarity.

**VI:** Bước tiếp theo là hiểu cách sử dụng các embedding này để thực sự tìm ra những chunk liên quan nhất cho câu hỏi của người dùng — việc này liên quan đến so sánh các embedding về mặt toán học nhằm xác định mức độ tương đồng.

#### Downloads
#### Tải xuống

> **EN:**
> - [002_embeddings.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289188) *(tải từ trang bài học)*

**VI:** - [002_embeddings.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289188) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** After extracting some number of text chunks out of a source document, the next step inside of our rag pipeline is to wait for a user to submit a question or query or something like that. And whenever that occurs, we need to take a look at all of our different text chunks and find some number that seems to be somehow related to the user's question so that we can add them as context into our prompt. Now, this process of finding some number of text chunks that are related to the user's question, oh, there's a lot of complexity hidden there. But when we really think about it, this truly is a search problem. We want to take the user's question and search through all of our different chunks until we find some related content and then surface those in some way. The most common way of implementing this inside of a rag pipeline is by implementing a system known as semantic search. Semantic search utilizes something called text embeddings to better understand what each chunk of text is all about and somehow find the chunk of text most related to the user's question. Now we're going to spend a decent amount of time now to focus on text embeddings and really understand what they are

**VI [00:00]:** Sau khi trích xuất một số đoạn văn bản từ tài liệu nguồn, bước tiếp theo trong RAG pipeline của chúng ta là chờ người dùng gửi một câu hỏi, truy vấn hoặc nội dung tương tự. Và bất cứ khi nào điều đó xảy ra, chúng ta cần xem xét toàn bộ các đoạn văn bản khác nhau của mình và tìm ra một số đoạn có vẻ liên quan đến câu hỏi của người dùng để đưa vào prompt làm ngữ cảnh. Quá trình tìm kiếm những đoạn văn bản liên quan đến câu hỏi của người dùng ẩn chứa rất nhiều sự phức tạp. Nhưng khi thực sự suy xét kỹ, đây hoàn toàn là một bài toán tìm kiếm. Chúng ta muốn lấy câu hỏi của người dùng và tìm kiếm qua tất cả các chunk khác nhau cho đến khi thấy nội dung liên quan rồi đưa chúng lên bằng một cách nào đó. Cách phổ biến nhất để triển khai bước này trong một RAG pipeline là xây dựng hệ thống được gọi là semantic search. Semantic search sử dụng thứ gọi là text embedding để hiểu rõ hơn mỗi đoạn văn bản đang nói về điều gì, và bằng cách nào đó tìm ra đoạn văn bản liên quan nhất đến câu hỏi của người dùng. Bây giờ chúng ta sẽ dành khá nhiều thời gian để tập trung vào text embedding và thực sự hiểu chúng đang

> **EN [01:02]:** doing for us. So let's take a look at a couple of diagrams. A text embedding is a numerical representation of the meaning contained in some text. These text embeddings are generated by something called an embedding model. We feed text into an embedding model, such as I'm very happy today, and the embedding model is going to spit out a long list of numbers. That long list of numbers is our actual embedding. The numbers inside the embedding can range from negative 1 up to positive 1. So now the question is, what do these numbers really mean? Each number inside of an embedding represents a score of some quality of the input text. Now, this is where things get a little confusing because I'm showing two conflicting ideas in this diagram. Let me break this down for you and just be super clear. In reality, we do not know what quality each number inside the embedding is actually tied to. So when I label that first number and say, this is a score of how happy the text is, that's not entirely accurate. We simply don't know what that first number truly represents.

**VI [01:02]:** làm gì cho chúng ta. Hãy cùng xem qua một vài sơ đồ. Một text embedding là biểu diễn dạng số cho ý nghĩa chứa trong một đoạn văn bản. Các text embedding này được tạo ra bởi một thứ gọi là embedding model. Chúng ta đưa văn bản vào embedding model, chẳng hạn như "I'm very happy today", và embedding model sẽ trả ra một danh sách dài các con số. Danh sách dài các con số đó chính là embedding của chúng ta. Các con số bên trong embedding có thể nằm trong khoảng từ âm 1 đến dương 1. Vậy câu hỏi đặt ra là những con số này thực sự có ý nghĩa gì? Mỗi con số bên trong một embedding đại diện cho điểm số của một đặc tính nào đó thuộc văn bản đầu vào. Đây là chỗ mọi thứ hơi gây bối rối một chút vì tôi đang trình bày hai ý tưởng có vẻ trái ngược nhau trong sơ đồ này. Hãy để tôi giải thích rõ ràng hơn cho bạn. Trên thực tế, chúng ta không biết mỗi con số bên trong embedding thực sự gắn với đặc tính nào. Vì vậy, khi tôi gắn nhãn cho con số đầu tiên và nói rằng đây là điểm số đánh giá mức độ vui vẻ của văn bản, điều đó không hoàn toàn chính xác. Đơn giản là chúng ta không biết con số đầu tiên đó thực sự đại diện cho điều gì.

> **EN [02:02]:** Nonetheless, it is very helpful to think of these numbers in that way. It is helpful to imagine that the first number might be one score of how happy the text is. And the second is how much the text is talking about fruit, et cetera. Again, these labels are completely made up by me, and we don't actually know what each number represents, but it's extremely helpful to think about embeddings in this way. So that's how you really want to picture each of these numbers. They are kind of like scores of some different qualities of the input text. The last thing you need to understand is how to actually generate these embeddings. And Claude cannot make the embeddings. Instead, on Vertex, we're going to use a slightly different model. One dedicated, solely to a generation of text embeddings. The name of the model that we're going to use is Claude 3.7 Sonnet. Let's take a look at a notebook that's going to show you how to make use of this model to generate some embeddings. So back over here, I've made a new notebook called 002 underscore embeddings. To access this model, we need to make use of the Vertex SDK. You can install this by running PIP install Google-GenAI.

**VI [02:02]:** Tuy vậy, việc hình dung các con số theo cách đó lại rất hữu ích. Sẽ rất có ích nếu tưởng tượng con số đầu tiên có thể là điểm số cho mức độ vui vẻ của văn bản, và con số thứ hai là mức độ văn bản đang nói về trái cây, v.v. Một lần nữa, những nhãn này hoàn toàn do tôi tự đặt ra, và chúng ta thực sự không biết mỗi con số đại diện cho điều gì, nhưng nghĩ về embedding theo cách này lại cực kỳ hữu ích. Đó là cách bạn nên hình dung về từng con số này: chúng giống như điểm số cho một số đặc tính khác nhau của văn bản đầu vào. Điều cuối cùng bạn cần hiểu là cách thực sự tạo ra các embedding này. Claude không thể tạo embedding. Thay vào đó, trên Vertex, chúng ta sẽ sử dụng một model hơi khác một chút — một model chuyên biệt chỉ dành cho việc tạo text embedding. Tên của model mà chúng ta sẽ sử dụng là Claude 3.7 Sonnet. Hãy cùng xem một notebook minh họa cách sử dụng model này để tạo một số embedding. Quay lại đây, tôi đã tạo một notebook mới có tên 002_embeddings. Để truy cập model này, chúng ta cần sử dụng Vertex SDK. Bạn có thể cài đặt nó bằng cách chạy pip install google-genai.

> **EN [03:02]:** We'll then create a client specifically to access this particular model. You'll need to fill in your project ID or right there. To actually make an embedding, I've put together a helper function for us called generate_embedding. This is going to take in some amount of text, pass it through the model, and then return our embeddings. To test this thing out, I've got a little bit of code down here that's going to load up our report.txt file, chunk it by section, and then just pass the first chunk into that helper function. So I'm going to run this now, and we'll see what we get back in return. In our response, we get our big list of embeddings back. So as you can see, generation of embeddings is not particularly hard. It's really understanding how we actually use them. So let's come back the next video and really understand how these embeddings fit into the larger picture.

**VI [03:02]:** Sau đó chúng ta sẽ tạo một client chuyên biệt để truy cập vào model cụ thể này. Bạn cần điền project ID của mình ngay tại đó. Để thực sự tạo embedding, tôi đã chuẩn bị sẵn cho chúng ta một hàm trợ giúp gọi là generate_embedding. Hàm này sẽ nhận vào một lượng văn bản nhất định, truyền qua model, rồi trả về các embedding của chúng ta. Để kiểm thử hàm này, tôi có một đoạn code ngắn ở bên dưới để tải file report.txt lên, chia chunk theo từng phần, rồi chỉ truyền chunk đầu tiên vào hàm trợ giúp đó. Bây giờ tôi sẽ chạy đoạn code này và xem kết quả trả về là gì. Trong phần phản hồi, chúng ta nhận lại một danh sách lớn các embedding. Như bạn thấy đấy, việc tạo embedding không hề khó. Điều thực sự quan trọng là hiểu cách chúng ta sử dụng chúng. Vậy hãy quay lại ở video tiếp theo để thực sự hiểu các embedding này khớp vào bức tranh tổng thể như thế nào.

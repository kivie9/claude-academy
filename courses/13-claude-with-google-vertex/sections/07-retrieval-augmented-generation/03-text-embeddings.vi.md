# 7.3 — Text embeddings (Nhúng văn bản)

- **Khóa học:** Claude trên Google Cloud · **Chương 7:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289188
- **Bản tiếng Anh gốc:** [`03-text-embeddings.en.md`](./03-text-embeddings.en.md)

---

Sau khi trích xuất các đoạn văn bản (chunk) từ một tài liệu, bước tiếp theo trong RAG pipeline là tìm ra những đoạn nào liên quan nhất đến câu hỏi của người dùng. Về bản chất, đây là một bài toán tìm kiếm — bạn cần rà soát toàn bộ các chunk và xác định những đoạn liên quan đến nội dung mà người dùng đang hỏi.

## Semantic Search (Tìm kiếm ngữ nghĩa)

Cách tiếp cận phổ biến nhất để tìm các chunk liên quan là semantic search (tìm kiếm ngữ nghĩa). Khác với tìm kiếm theo từ khóa truyền thống, semantic search sử dụng text embedding để hiểu ý nghĩa thực sự của cả câu hỏi từ người dùng lẫn từng đoạn văn bản. Nhờ đó, hệ thống có thể tìm thấy nội dung liên quan về mặt khái niệm ngay cả khi các từ ngữ không khớp chính xác.

## Text Embedding là gì?

Một **text embedding** là dạng biểu diễn bằng số cho ý nghĩa chứa trong một đoạn văn bản. Bạn có thể hình dung đây là quá trình chuyển đổi từ ngữ và câu chữ sang một định dạng mà máy tính có thể xử lý bằng toán học.

Quy trình hoạt động như sau:

- Bạn đưa văn bản vào một embedding model (mô hình nhúng)

- Mô hình trả về một danh sách dài các con số (chính là embedding)

- Mỗi con số có giá trị nằm trong khoảng từ -1 đến +1

- Các con số này đại diện cho những tính chất hoặc đặc trưng khác nhau của văn bản đầu vào

## Hiểu về các con số trong Embedding

Mỗi con số trong một embedding về bản chất là một "điểm số" cho một đặc tính nào đó của văn bản đầu vào. Tuy nhiên, có một điểm cần lưu ý quan trọng: trên thực tế, chúng ta không biết mỗi con số cụ thể đại diện cho điều gì.

Dù sẽ rất hữu ích nếu bạn hình dung rằng một con số đại diện cho "mức độ vui vẻ của văn bản" và một con số khác đại diện cho "mức độ văn bản nói về đại dương", đó chỉ là những ví dụ mang tính khái niệm. Embedding model học được các đặc trưng này trong quá trình huấn luyện, nhưng chúng không được gắn nhãn rõ ràng hay có thể diễn giải trực tiếp với chúng ta.

Bất chấp tính chất khó diễn giải này, embedding vẫn cực kỳ mạnh mẽ vì chúng nắm bắt được ý nghĩa ngữ nghĩa theo cách cho phép thực hiện các phép so sánh toán học giữa những đoạn văn bản khác nhau.

## Embeddings trên Vertex AI

Claude không thể tự tạo embedding trực tiếp. Thay vào đó, bạn cần sử dụng một embedding model chuyên biệt. Trên Vertex AI, model chúng ta sẽ dùng có tên là `text-embedding-005`.

## Triển khai

Để làm việc với embedding trên Vertex AI, bạn cần cài đặt Google GenAI SDK:

```
pip install google-genai
```

Dưới đây là cấu hình cơ bản để tạo embedding:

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

Khi chạy hàm này với một đoạn văn bản, bạn sẽ nhận lại một danh sách các số thực dấu phẩy động (floating-point) đại diện cho ý nghĩa ngữ nghĩa của văn bản đó. Những embedding này chính là nền tảng để triển khai semantic search trong hệ thống RAG của bạn.

Bước tiếp theo là hiểu cách sử dụng các embedding này để thực sự tìm ra những chunk liên quan nhất cho câu hỏi của người dùng — việc này liên quan đến so sánh các embedding về mặt toán học nhằm xác định mức độ tương đồng.

#### Tải xuống

- [002_embeddings.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289188) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Sau khi trích xuất một số đoạn văn bản từ tài liệu nguồn, bước tiếp theo trong RAG pipeline của chúng ta là chờ người dùng gửi một câu hỏi, truy vấn hoặc nội dung tương tự. Và bất cứ khi nào điều đó xảy ra, chúng ta cần xem xét toàn bộ các đoạn văn bản khác nhau của mình và tìm ra một số đoạn có vẻ liên quan đến câu hỏi của người dùng để đưa vào prompt làm ngữ cảnh. Quá trình tìm kiếm những đoạn văn bản liên quan đến câu hỏi của người dùng ẩn chứa rất nhiều sự phức tạp. Nhưng khi thực sự suy xét kỹ, đây hoàn toàn là một bài toán tìm kiếm. Chúng ta muốn lấy câu hỏi của người dùng và tìm kiếm qua tất cả các chunk khác nhau cho đến khi thấy nội dung liên quan rồi đưa chúng lên bằng một cách nào đó. Cách phổ biến nhất để triển khai bước này trong một RAG pipeline là xây dựng hệ thống được gọi là semantic search. Semantic search sử dụng thứ gọi là text embedding để hiểu rõ hơn mỗi đoạn văn bản đang nói về điều gì, và bằng cách nào đó tìm ra đoạn văn bản liên quan nhất đến câu hỏi của người dùng. Bây giờ chúng ta sẽ dành khá nhiều thời gian để tập trung vào text embedding và thực sự hiểu chúng đang

**[01:02]** làm gì cho chúng ta. Hãy cùng xem qua một vài sơ đồ. Một text embedding là biểu diễn dạng số cho ý nghĩa chứa trong một đoạn văn bản. Các text embedding này được tạo ra bởi một thứ gọi là embedding model. Chúng ta đưa văn bản vào embedding model, chẳng hạn như "I'm very happy today", và embedding model sẽ trả ra một danh sách dài các con số. Danh sách dài các con số đó chính là embedding của chúng ta. Các con số bên trong embedding có thể nằm trong khoảng từ âm 1 đến dương 1. Vậy câu hỏi đặt ra là những con số này thực sự có ý nghĩa gì? Mỗi con số bên trong một embedding đại diện cho điểm số của một đặc tính nào đó thuộc văn bản đầu vào. Đây là chỗ mọi thứ hơi gây bối rối một chút vì tôi đang trình bày hai ý tưởng có vẻ trái ngược nhau trong sơ đồ này. Hãy để tôi giải thích rõ ràng hơn cho bạn. Trên thực tế, chúng ta không biết mỗi con số bên trong embedding thực sự gắn với đặc tính nào. Vì vậy, khi tôi gắn nhãn cho con số đầu tiên và nói rằng đây là điểm số đánh giá mức độ vui vẻ của văn bản, điều đó không hoàn toàn chính xác. Đơn giản là chúng ta không biết con số đầu tiên đó thực sự đại diện cho điều gì.

**[02:02]** Tuy vậy, việc hình dung các con số theo cách đó lại rất hữu ích. Sẽ rất có ích nếu tưởng tượng con số đầu tiên có thể là điểm số cho mức độ vui vẻ của văn bản, và con số thứ hai là mức độ văn bản đang nói về trái cây, v.v. Một lần nữa, những nhãn này hoàn toàn do tôi tự đặt ra, và chúng ta thực sự không biết mỗi con số đại diện cho điều gì, nhưng nghĩ về embedding theo cách này lại cực kỳ hữu ích. Đó là cách bạn nên hình dung về từng con số này: chúng giống như điểm số cho một số đặc tính khác nhau của văn bản đầu vào. Điều cuối cùng bạn cần hiểu là cách thực sự tạo ra các embedding này. Claude không thể tạo embedding. Thay vào đó, trên Vertex, chúng ta sẽ sử dụng một model hơi khác một chút — một model chuyên biệt chỉ dành cho việc tạo text embedding. Tên của model mà chúng ta sẽ sử dụng là Claude 3.7 Sonnet. Hãy cùng xem một notebook minh họa cách sử dụng model này để tạo một số embedding. Quay lại đây, tôi đã tạo một notebook mới có tên 002_embeddings. Để truy cập model này, chúng ta cần sử dụng Vertex SDK. Bạn có thể cài đặt nó bằng cách chạy pip install google-genai.

**[03:02]** Sau đó chúng ta sẽ tạo một client chuyên biệt để truy cập vào model cụ thể này. Bạn cần điền project ID của mình ngay tại đó. Để thực sự tạo embedding, tôi đã chuẩn bị sẵn cho chúng ta một hàm trợ giúp gọi là generate_embedding. Hàm này sẽ nhận vào một lượng văn bản nhất định, truyền qua model, rồi trả về các embedding của chúng ta. Để kiểm thử hàm này, tôi có một đoạn code ngắn ở bên dưới để tải file report.txt lên, chia chunk theo từng phần, rồi chỉ truyền chunk đầu tiên vào hàm trợ giúp đó. Bây giờ tôi sẽ chạy đoạn code này và xem kết quả trả về là gì. Trong phần phản hồi, chúng ta nhận lại một danh sách lớn các embedding. Như bạn thấy đấy, việc tạo embedding không hề khó. Điều thực sự quan trọng là hiểu cách chúng ta sử dụng chúng. Vậy hãy quay lại ở video tiếp theo để thực sự hiểu các embedding này khớp vào bức tranh tổng thể như thế nào.

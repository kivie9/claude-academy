# 7.3 — Text embeddings (Nhúng văn bản)

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 7:** RAG và Agentic Search
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287759
- **Bản tiếng Anh gốc:** [`03-text-embeddings.en.md`](./03-text-embeddings.en.md)

---

Sau khi chia nhỏ tài liệu thành các **chunk** (đoạn văn bản), bước tiếp theo trong một RAG pipeline là tìm ra những chunk nào liên quan nhất đến câu hỏi của người dùng. Về bản chất, đây là một bài toán tìm kiếm — bạn cần rà soát toàn bộ các đoạn văn bản và xác định những đoạn có liên hệ với nội dung mà người dùng đang hỏi.

## Semantic Search (Tìm kiếm ngữ nghĩa)

Phương pháp phổ biến nhất để tìm các chunk liên quan là **semantic search** (tìm kiếm ngữ nghĩa). Khác với tìm kiếm theo từ khóa vốn chỉ dò tìm các từ khớp chính xác, semantic search sử dụng **text embeddings** (vector biểu diễn văn bản) để hiểu ý nghĩa và ngữ cảnh của cả câu hỏi người dùng lẫn từng đoạn văn bản.

## Text Embeddings

Một **text embedding** là dạng biểu diễn bằng số cho ý nghĩa chứa trong một đoạn văn bản. Bạn có thể hình dung đây là quá trình chuyển đổi từ ngữ và câu chữ sang một định dạng mà máy tính có thể xử lý bằng toán học.

Quy trình hoạt động như sau:

- Bạn đưa văn bản vào một embedding model (mô hình nhúng)

- Mô hình trả về một danh sách dài các con số (chính là embedding)

- Mỗi con số có giá trị nằm trong khoảng từ -1 đến +1

- Các con số này đại diện cho những tính chất hoặc đặc trưng khác nhau của văn bản đầu vào

## Hiểu về các con số trong Embedding

Về cơ bản, mỗi con số trong một embedding là một "điểm số" đánh giá một tính chất nào đó của văn bản đầu vào. Tuy nhiên, có một lưu ý quan trọng: chúng ta không biết chính xác từng con số đại diện cho tính chất gì.

Dù việc hình dung một con số thể hiện "mức độ vui vẻ của văn bản" hay "mức độ văn bản đề cập đến đại dương" khá hữu ích, đó chỉ là những ví dụ mang tính minh họa. Ý nghĩa thực sự của từng chiều (dimension) được mô hình tự học trong quá trình huấn luyện và con người không thể diễn giải trực tiếp được.

## Sử dụng VoyageAI để tạo Embeddings

Vì hiện tại Anthropic chưa cung cấp tính năng tạo embedding, nhà cung cấp được khuyến nghị là VoyageAI. Bạn sẽ cần:

- Đăng ký một tài khoản VoyageAI riêng

- Lấy một API key (miễn phí khi bắt đầu)

- Thêm key này vào các biến môi trường (environment variables) của bạn

Trong file `.env` của bạn, hãy thêm:

```
VOYAGE_API_KEY="your_key_here"
```

## Triển khai

Đầu tiên, cài đặt thư viện VoyageAI:

```
%pip install voyageai
```

Sau đó thiết lập client và tạo một hàm để sinh embeddings:

```
from dotenv import load_dotenv
import voyageai

load_dotenv()
client = voyageai.Client()

def generate_embedding(text, model="voyage-3-large", input_type="query"):
result = client.embed([text], model=model, input_type=input_type)
return result.embeddings[0]
```

Khi chạy hàm này trên một đoạn văn bản, bạn sẽ nhận lại một danh sách các số thực dấu phẩy động (floating-point) biểu diễn cho embedding đó. Quá trình này diễn ra nhanh chóng và đơn giản — thách thức thực sự nằm ở việc hiểu cách sử dụng hiệu quả các embedding này trong RAG pipeline để tìm ra nội dung liên quan nhất.

Bước tiếp theo là học cách so sánh các embedding để xác định những chunk nào tương đồng nhất với câu hỏi của người dùng — đây chính là phần cốt lõi của quy trình semantic search.

#### Tải xuống

- [002_embeddings.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287759) *(tải từ trang bài học)*

- [VoyageAI API Key Directions.pdf](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287759) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Sau khi trích xuất một số lượng các đoạn văn bản (chunk) từ tài liệu nguồn, bước tiếp theo trong RAG pipeline của chúng ta là chờ người dùng gửi một câu hỏi, truy vấn hoặc nội dung tương tự. Và mỗi khi điều đó xảy ra, chúng ta cần xem xét toàn bộ các đoạn văn bản hiện có và tìm ra một vài đoạn có liên quan đến câu hỏi của người dùng để đưa chúng vào làm ngữ cảnh (context) trong prompt. Quá trình tìm kiếm một số đoạn văn bản liên quan đến câu hỏi của người dùng nghe có vẻ ẩn chứa rất nhiều sự phức tạp. Nhưng khi suy nghĩ kỹ lại, đây thực chất là một bài toán tìm kiếm. Chúng ta muốn lấy câu hỏi của người dùng, tìm kiếm qua tất cả các chunk khác nhau cho đến khi thấy một số nội dung liên quan rồi đưa chúng ra. Cách phổ biến nhất để triển khai việc này trong một RAG pipeline là xây dựng một hệ thống gọi là semantic search (tìm kiếm ngữ nghĩa). Semantic search sử dụng thứ gọi là text embeddings để hiểu rõ hơn mỗi đoạn văn bản đang nói về điều gì, từ đó tìm ra đoạn văn bản liên quan nhất đến câu hỏi của người dùng.

**[00:57]** Bây giờ chúng ta sẽ dành khá nhiều thời gian để tập trung vào text embeddings và thực sự hiểu chúng đang làm gì cho chúng ta. Hãy cùng xem qua một vài sơ đồ. Text embedding là một dạng biểu diễn bằng số cho ý nghĩa chứa trong một đoạn văn bản. Những text embedding này được tạo ra bởi thứ gọi là embedding model. Chúng ta đưa văn bản vào một embedding model, chẳng hạn như "I'm very happy today", và embedding model sẽ xuất ra một danh sách dài các con số. Danh sách dài các con số đó chính là embedding của chúng ta. Các con số bên trong embedding có thể nằm trong khoảng từ -1 đến +1. Vậy câu hỏi đặt ra là những con số này thực sự có ý nghĩa gì? Mỗi con số bên trong một embedding đại diện cho điểm số của một tính chất nào đó của văn bản đầu vào. Đây là chỗ có thể hơi gây bối rối vì tôi đang minh họa hai ý tưởng hơi mâu thuẫn nhau trong sơ đồ này. Hãy để tôi giải thích cặn kẽ và thật rõ ràng cho bạn. Trên thực tế, chúng ta không biết mỗi con số bên trong embedding thực sự gắn với tính chất nào. Vì vậy, khi tôi gắn nhãn cho con số đầu tiên đó và nói rằng đây là điểm số đánh giá mức độ vui vẻ của văn bản, điều đó không hoàn toàn chính xác. Đơn giản là chúng ta không biết con số đầu tiên đó thực sự đại diện cho điều gì.

**[02:02]** Tuy nhiên, việc nghĩ về các con số này theo cách đó lại rất hữu ích. Sẽ rất có ích khi hình dung rằng con số đầu tiên có thể là điểm số cho mức độ vui vẻ của văn bản, và con số thứ hai là mức độ văn bản nói về trái cây, v.v. Một lần nữa, những nhãn này hoàn toàn do tôi tự đặt ra và chúng ta thực sự không biết mỗi con số đại diện cho điều gì, nhưng tư duy về embeddings theo cách này cực kỳ hữu ích. Vậy nên đó chính là cách bạn nên hình dung về từng con số này: chúng giống như điểm số của một số tính chất khác nhau thuộc văn bản đầu vào. Điều cuối cùng bạn cần nắm là cách thực sự tạo ra các embedding này. Hiện tại Claude không cung cấp tính năng tạo embedding. Thay vào đó, nhà cung cấp được khuyến nghị là Voyage AI. Đây là một công ty riêng biệt, nên bạn cần đăng ký một tài khoản riêng và một API key khác. Tuy nhiên, bạn có thể bắt đầu sử dụng miễn phí và cách dùng cũng cực kỳ đơn giản. Đính kèm với bài giảng này là một file PDF hướng dẫn bạn từng bước quy trình tạo tài khoản và lấy API key. Sau khi đã tạo được API key, bạn cần thêm nó vào file `.env` ngay bên cạnh Anthropic API key hiện có của mình.

**[03:00]** Hãy đảm bảo bạn gán nó cho một biến có tên là `VOYAGE_API_KEY`. Ngay tại đó, bạn dán key vừa tạo được vào. Sau khi đã cập nhật xong file `.env`, tôi cũng khuyến khích bạn tải xuống file notebook mới đính kèm trong bài giảng này có tên `002_embeddings`. Ở ngay phần đầu tiên, bạn sẽ thấy một câu lệnh cần chạy để cài đặt Voyage AI SDK, vì vậy hãy nhớ chạy lệnh đó để cài đặt thư viện. Ở phía dưới trong notebook này, tôi đã viết sẵn cho chúng ta một hàm có tên là `generate_embedding`. Hàm này nhận vào một đoạn văn bản rồi trả về một embedding cho đoạn văn bản đó, đơn giản hết mức có thể. Nếu tôi chạy tất cả các cell ở đây rồi chạy cell dưới cùng — cell này hiện đang mở bản báo cáo, chia nhỏ báo cáo thành các chunk, sau đó lấy chunk đầu tiên và truyền vào `generate_embedding` — thì khi chạy cell đó, tôi sẽ nhận lại được danh sách các giá trị embedding. Như bạn thấy đấy, việc tạo embeddings khá nhanh chóng và nhẹ nhàng.

**[03:53]** Vì vậy, thách thức thực sự ở đây không nằm ở việc tạo ra các embedding, mà là hiểu cách chúng thực sự khớp vào tổng thể RAG pipeline của chúng ta như thế nào. Đó sẽ là chủ đề tiếp theo mà chúng ta tìm hiểu.

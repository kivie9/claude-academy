# 6.5 — Triển khai luồng RAG

- **Khóa học:** Claude với Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276781
- **Bản tiếng Anh gốc:** [`05-implementing-the-rag-flow.en.md`](./05-implementing-the-rag-flow.en.md)

---

Phần hướng dẫn này minh họa cách triển khai hoàn chỉnh RAG (Retrieval-Augmented Generation) qua một ví dụ thực tế. Chúng ta sẽ tự xây dựng một vector database từ đầu và thực hiện toàn bộ năm bước trong quy trình RAG dựa trên một tài liệu báo cáo mẫu.

## Thiết lập Vector Database

Phần triển khai này sử dụng một class `VectorIndex` tùy chỉnh để xử lý việc lưu trữ các embedding và thực hiện tìm kiếm độ tương đồng (similarity search). Class này cung cấp các chức năng cốt lõi cần thiết cho những thao tác trên vector database của chúng ta.

## Quy trình triển khai RAG năm bước

### Bước 1: Chia nhỏ văn bản theo từng mục

Đầu tiên, chúng ta nạp và chia nhỏ tài liệu nguồn bằng cách tiếp cận chia đoạn (chunking) theo từng mục giống như trước đó:

```
with open("./report.md", "r") as f:
    text = f.read()

chunks = chunk_by_section(text)
```

Cách này chia báo cáo của chúng ta thành các phần hợp lý để có thể xử lý độc lập.

### Bước 2: Tạo Embedding cho từng Chunk

Tiếp theo, chúng ta tạo embedding cho từng chunk bằng list comprehension:

```
embeddings = [generate_embedding(chunk) for chunk in chunks]
```

Bước này thực hiện nhiều lời gọi API, nên sẽ mất một chút thời gian để hoàn thành. Mỗi chunk được chuyển đổi thành một biểu diễn vector dạng số.

### Bước 3: Lưu trữ Embedding vào Vector Database

Bây giờ chúng ta tạo vector store và đưa vào đó cả các embedding lẫn đoạn văn bản tương ứng:

```
store = VectorIndex()

for embedding, chunk in zip(embeddings, chunks):
    store.add_vector(embedding, {"content": chunk})
```

Điểm mấu chốt ở đây là chúng ta lưu trữ cả embedding lẫn văn bản gốc. Việc chỉ nhận lại một danh sách các con số không có nhiều giá trị — chúng ta cần nội dung văn bản thực tế tương ứng với các embedding đó. Phần metadata này cho phép chúng ta truy xuất được kết quả có ý nghĩa về sau.

### Bước 4: Tạo Embedding cho câu truy vấn của người dùng

Khi người dùng đặt một câu hỏi, chúng ta chuyển đổi câu hỏi đó sang cùng định dạng embedding:

```
user_embedding = generate_embedding("What did the software engineering dept do last year?")
```

Thao tác này tạo ra biểu diễn vector cho câu hỏi của người dùng để có thể so sánh với các embedding đã lưu trữ.

### Bước 5: Tìm kiếm và truy xuất các Chunk liên quan

Cuối cùng, chúng ta tìm kiếm trong vector store để tìm ra nội dung tương đồng nhất:

```
results = store.search(user_embedding, 2)

for doc, distance in results:
    print(distance, "\n", doc["content"][0:200], "\n")
```

Thao tác này trả về hai chunk liên quan nhất kèm theo điểm khoảng cách cosine (cosine distance). Khoảng cách càng nhỏ thì độ tương đồng càng cao.

## Đọc hiểu kết quả

Kết quả tìm kiếm được sắp xếp theo mức độ liên quan. Trong ví dụ của chúng ta, mục kỹ thuật phần mềm (software engineering) có khoảng cách thấp nhất (0.71), nên đây là kết quả khớp nhất. Mục phương pháp luận (methodology) đứng thứ hai với khoảng cách 0.72.

Chỉ số khoảng cách giúp bạn đánh giá mức độ tự tin của hệ thống về sự liên quan của từng kết quả. Khoảng cách càng gần đồng nghĩa với việc kết quả càng khớp với truy vấn của người dùng.

## Tại sao cần lưu văn bản cùng với Embedding

Một quyết định thiết kế quan trọng là lưu trữ văn bản gốc đi kèm với mỗi embedding. Nếu không làm vậy, bạn sẽ chỉ nhận lại các mảng số, vốn không dùng được để tạo câu trả lời. Bằng cách lưu kèm văn bản nguồn, bạn có thể sử dụng ngay các chunk truy xuất được để cung cấp ngữ cảnh cho mô hình ngôn ngữ (language model).

Như vậy là hoàn tất quy trình RAG cốt lõi, dù vẫn còn những tối ưu hóa và cải tiến bổ sung để nâng cao hiệu năng trong các kịch bản thực tế.

#### Tải xuống

- [003_vectordb_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276781) *(tải từ trang bài học)*

- [003_vectordb.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276781) *(tải từ trang bài học)*

- [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276781) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Giờ khi đã hiểu toàn bộ quy trình RAG, chúng ta sẽ đi qua một ví dụ trong một notebook khác có tên là `003_vectordb`. Trong notebook này, tôi đã cung cấp sẵn một bản triển khai mẫu của vector database, gọi là class `VectorIndex` ngay tại đây. Nếu muốn, bạn cứ tự nhiên xem qua, nhưng tôi sẽ giải thích mọi thứ bạn cần nắm về nó. Trong notebook này, chúng ta sẽ đi qua toàn bộ quy trình RAG bằng cách triển khai năm bước khác nhau — đúng năm bước chúng ta vừa trao đổi ở video trước. Nào, hãy bắt đầu. Ở bước một, tôi đã mở sẵn file và đọc nội dung văn bản từ đó, cụ thể là file `report.md` vốn nằm cùng thư mục với notebook này.

**[00:40]** Vậy ở bước một, chúng ta sẽ chia nhỏ văn bản theo từng mục. Tôi đã thêm sẵn một hàm để hỗ trợ việc đó, chính là hàm `chunk_by_section` mà chúng ta đã dùng trước đây. Để thực hiện quá trình chia chunk, tôi sẽ viết `chunks = chunk_by_section` và truyền toàn bộ văn bản vào. Bây giờ, để kiểm tra và đảm bảo mọi thứ hoạt động đúng, tôi sẽ thử in ra `chunks` ở vị trí thứ hai, và chúng ta sẽ thấy phần mục lục được in ra. Rồi nếu chuyển sang vị trí thứ ba, tôi sẽ thấy mục tiếp theo bên dưới, và cứ thế tiếp tục.

**[01:19]** Tiếp theo, hãy xử lý bước hai. Ở bước hai, chúng ta sẽ duyệt qua tất cả các chunk vừa tạo và tạo một embedding cho mỗi chunk. Để làm vậy, tôi sẽ viết `embeddings` bằng `generate_embedding` và truyền vào `chunk` cho từng `chunk` trong `chunks`. Chúng ta đã xem qua hàm `generate_embedding` cách đây ít phút rồi. Tất cả những gì hàm này làm là nhận vào một đoạn văn bản ngắn và tạo embedding cho nó. Khi tôi chạy đoạn code này, nó sẽ mất một chút thời gian để thực thi vì chúng ta đang gửi một API request cho mỗi chunk văn bản. Và nếu muốn, tất nhiên tôi cũng có thể in ra `embeddings` ở vị trí 0 để xác nhận rằng đúng là chúng ta đã nhận được các embedding.

**[02:00]** Vâng, chúng ở ngay đây rồi. Bây giờ ở bước ba, chúng ta sẽ tạo vector store và lưu toàn bộ các embedding này vào bên trong nó. Tôi sẽ khởi tạo một instance của `VectorIndex` như thế này. Sau đó, tôi sẽ duyệt qua tất cả các embedding vừa tạo và thêm từng cái một vào store này. Chúng ta sẽ viết vòng lặp cho `embedding` và `chunk`, sử dụng `zip` để ghép cặp `embeddings` và `chunks`. Và với mỗi cặp đó, tôi sẽ thêm vector của `embedding` cùng với một dictionary chứa `content` là `chunk`.

**[02:39]** Để tôi giải thích chính xác lý do tại sao chúng ta làm như vậy. Tại sao chúng ta lại dùng thao tác `zip`, và tại sao lại đưa thêm dictionary này vào đây? Như chúng ta vừa thảo luận, đến một lúc nào đó, chúng ta sẽ truy vấn vector database và nhận lại một danh sách các embedding có liên quan đến đầu vào. Khi nhận về danh sách này, việc chỉ có các con số, chỉ có mỗi embedding thôi thì thực sự không hữu ích với chúng ta, vì bản thân embedding không mang nhiều ý nghĩa trực tiếp đối với các lập trình viên như bạn và tôi. Thứ chúng ta thực sự quan tâm là đoạn văn bản gắn liền với embedding đó. Vì vậy, thông thường mỗi khi lưu trữ các embedding khác nhau vào vector database, bạn cũng sẽ lưu kèm phần văn bản của chunk đã tạo ra embedding đó, hoặc ít nhất là ID của chunk.

**[03:21]** Tức là một thứ gì đó ít nhất có thể trỏ ngược về văn bản gốc của chunk. Trong trường hợp này, tôi sẽ lưu kèm trực tiếp văn bản gốc của chunk cùng với mỗi embedding. Một lần nữa, làm vậy là để khi chúng ta tra cứu về sau và nhận lại các chunk tương đồng nhất, chúng ta có ngay đoạn văn bản thực tế mà mình đang tìm kiếm. Được rồi, tôi sẽ chạy đoạn này, nó chỉ mất một lát thôi. Và bây giờ là bước bốn: giả sử một thời gian sau, cuối cùng sẽ có người dùng đặt một câu hỏi. Lúc này chúng ta muốn tạo một embedding cho câu hỏi đó. Vậy ta sẽ gán `user_embedding` bằng `generate_embedding`. Và câu hỏi ở đây, tôi sẽ truyền vào dưới dạng một chuỗi văn bản thuần túy.

**[04:00]** Tôi sẽ hỏi một câu đại loại như: "Bộ phận kỹ thuật phần mềm đã làm gì vào năm ngoái?" Chạy đoạn này để lấy embedding. Và cuối cùng, đây là lúc chúng ta đi tìm các tài liệu liên quan. Tôi muốn tìm kiếm trong store bằng embedding đó, và tôi muốn tìm hai chunk liên quan nhất, không chỉ một chunk liên quan nhất. Tôi muốn lấy hai chunk có vẻ liên quan nhất đến câu hỏi này. Để làm điều đó, tôi sẽ gán kết quả bằng `store.search`, truyền vào `user_embedding`, và truyền thêm một tham số nữa là `2`, vì tôi muốn tìm hai chunk liên quan nhất.

**[04:41]** Sau đó tôi sẽ in ra kết quả: với từng `doc` và `distance` trong `results`, tôi in ra `distance`, một dòng mới, rồi đến nội dung của tài liệu; và vì mỗi chunk ở đây rất, rất dài, nên tôi sẽ chỉ in ra 200 ký tự đầu tiên, rồi thêm một dòng mới nữa như thế này. Tôi sẽ chạy đoạn này, và đây là kết quả của chúng ta. Chúng ta nhận về mục hai là kết quả tốt nhất. Chúng ta cũng thấy khoảng cách cosine ở đây là 0.71. Và chunk gần nhất tiếp theo ở mức 0.72, đó chính là mục phương pháp luận (methodology).

**[05:19]** Vậy đó là hai chunk được tìm thấy có liên quan nhất đến truy vấn người dùng mà chúng ta vừa gửi. Được rồi, đó là toàn bộ quy trình RAG của chúng ta. Mọi thứ hiện tại đều hoạt động tốt, nhưng vẫn có một hoặc hai kịch bản mà mọi thứ chưa hoạt động hoàn toàn như mong đợi. Do đó, vẫn còn một vài cải tiến chúng ta có thể bổ sung vào quy trình này, và hãy cùng bắt đầu thảo luận về chúng ngay sau đây.

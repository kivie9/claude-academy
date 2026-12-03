# 7.5 — Triển khai luồng RAG

- **Khóa học:** Claude trên Google Cloud · **Chương 7:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289186
- **Bản tiếng Anh gốc:** [`05-implementing-the-rag-flow.en.md`](./05-implementing-the-rag-flow.en.md)

---

Giờ đây khi đã nắm được luồng hoạt động của RAG về mặt khái niệm, hãy cùng triển khai từng bước qua một ví dụ thực tế. Bạn sẽ đi qua toàn bộ năm giai đoạn của quy trình RAG, từ bước **chunking** (chia nhỏ văn bản) cho đến tìm kiếm các tài liệu liên quan cho truy vấn của người dùng.

## Thiết lập Vector Database

Trong phần triển khai này, chúng ta sẽ sử dụng class tùy chỉnh VectorIndex, cung cấp các chức năng cơ bản cần thiết để lưu trữ và tìm kiếm embedding. Class này xử lý việc lưu trữ vector, tính toán khoảng cách (sử dụng cosine similarity) và truy xuất tài liệu.

## Quy trình triển khai RAG năm bước

Hãy cùng đi qua từng bước của quy trình RAG:

### Bước 1: Chia nhỏ văn bản theo từng mục

Đầu tiên, chúng ta cần chia tài liệu nguồn thành các chunk dễ quản lý. Bạn sẽ sử dụng lại phương pháp chia chunk theo từng mục (section) như ở phần trước:

```
chunks = chunk_by_section(text)
```

Thao tác này tách file report.md thành các mục logic để bạn có thể xử lý riêng lẻ từng phần.

### Bước 2: Tạo Embedding cho từng Chunk

Tiếp theo, chúng ta chuyển đổi mỗi chunk văn bản thành một embedding dạng số để nắm bắt ý nghĩa ngữ nghĩa của nó:

```
embeddings = generate_embedding(chunks)
```

Các embedding này cho phép chúng ta thực hiện các phép so sánh toán học giữa những đoạn văn bản khác nhau.

### Bước 3: Lưu trữ Embedding vào Vector Database

Bây giờ, chúng ta tạo vector store và đưa các embedding cùng với văn bản tương ứng của chúng vào đó:

```
store = VectorIndex()

for embedding, chunk in zip(embeddings, chunks):
    store.add_vector(embedding, {"content": chunk})
```

Lưu ý rằng chúng ta lưu cả embedding lẫn nội dung văn bản gốc. Điều này rất quan trọng vì khi truy xuất các embedding tương đồng sau này, bạn cần truy cập vào văn bản thực tế chứ không chỉ là các vector số. Với lập trình viên, bản thân embedding đơn lẻ không hữu ích — thứ chúng ta cần là nội dung có thể đọc hiểu mà nó đại diện.

### Bước 4: Tạo Embedding cho truy vấn của người dùng

Khi người dùng đặt câu hỏi, chúng ta cần chuyển đổi truy vấn của họ vào cùng không gian embedding với các tài liệu đã lưu trữ:

```
user_embedding = generate_embedding("What did the software engineering dept do last year?")
```

### Bước 5: Tìm kiếm tài liệu liên quan

Cuối cùng, chúng ta tìm kiếm trong vector store để lấy ra các chunk liên quan nhất:

```
results = store.search(user_embedding, 2)

for doc, distance in results:
    print(distance, "\n", doc["content"][0:200], "\n")
```

Kết quả trả về hai chunk tương đồng nhất kèm theo điểm khoảng cách cosine (cosine distance) của chúng.

Sơ đồ trên minh họa cách vector database xử lý truy vấn của người dùng. Khi bạn đặt một câu hỏi, nó được chuyển đổi thành một vector embedding, và cơ sở dữ liệu sẽ tìm các vector đã lưu nằm "gần" nhất với vector đó trong không gian nhiều chiều.

## Đọc hiểu kết quả

Khi chạy ví dụ này với truy vấn về bộ phận kỹ thuật phần mềm (software engineering), chúng ta nhận được hai mục liên quan:

- Mục 2: Software Engineering - Project Phoenix Stability Enhancements (khoảng cách: 0.71)

- Mục Methodology (khoảng cách: 0.72)

Điểm khoảng cách càng thấp thì nội dung càng tương đồng với truy vấn của bạn. Cả hai kết quả đều liên quan đến câu hỏi về những gì bộ phận kỹ thuật phần mềm đã đạt được.

## Vì sao cần lưu trữ nội dung cùng với Embedding

Bạn có thể thắc mắc vì sao chúng ta lại lưu văn bản gốc bên cạnh mỗi embedding. Lý do rất thực tế: embedding chỉ là các mảng số không mang ý nghĩa trực tiếp đối với con người. Khi quá trình tìm kiếm trả về các embedding tương đồng nhất, chúng ta cần nội dung văn bản thực tế để hiểu được nội dung tìm thấy và dùng nó để tạo câu trả lời.

Một số cách triển khai chỉ lưu một ID trỏ ngược về văn bản gốc, nhưng để đơn giản, ở đây chúng ta lưu trực tiếp nội dung cùng với mỗi vector.

## Bước tiếp theo

Phần triển khai này đã bao quát luồng công việc RAG cốt lõi, nhưng vẫn còn những điểm chúng ta có thể cải thiện. Trong các ứng dụng thực tế, bạn có thể gặp những tình huống mà cách tiếp cận cơ bản này không hoạt động như mong đợi, và chúng ta sẽ tìm hiểu các cải tiến đó trong các phần tiếp theo.

#### Tải xuống

- [003_vectordb.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289186) *(tải từ trang bài học)*

- [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289186) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Giờ khi đã hiểu toàn bộ luồng RAG, chúng ta sẽ cùng đi qua một ví dụ bên trong một notebook khác có tên là 003 VectorDB. Trong notebook này, tôi đã cung cấp sẵn một bản triển khai mẫu của vector database và đặt tên cho nó là Claude vector index ngay tại đây. Nếu muốn, bạn cứ xem qua một lượt, nhưng tôi sẽ giải thích mọi thứ bạn cần hiểu về nó. Trong notebook này, chúng ta sẽ đi qua toàn bộ luồng RAG bằng cách triển khai năm bước khác nhau — chính là năm bước mà chúng ta vừa nói đến ở video trước. Hãy bắt đầu nhé. Ở bước một, tôi đã mở sẵn file và đọc nội dung văn bản từ đó, cụ thể là file report.md, nằm trong cùng thư mục với notebook.

**[00:40]** Vậy ở bước một, chúng ta sẽ chia chunk văn bản theo từng mục. Tôi đã thêm sẵn một hàm hỗ trợ việc đó, chính là hàm chunk by section như trước đây. Để thực hiện quá trình chunking, tôi sẽ gán chunks bằng chunk by section rồi truyền toàn bộ văn bản vào. Bây giờ để kiểm tra thử và đảm bảo mọi thứ hoạt động đúng, tôi sẽ thử in ra chunks ở vị trí số 2 và kết quả sẽ hiển thị phần mục lục. Nếu chuyển sang vị trí số 3, bạn sẽ thấy mục kế tiếp bên dưới, rồi mục tiếp theo nữa, cứ thế tiếp tục. Tiếp theo, chuyển sang bước hai. Ở bước hai, chúng ta sẽ tạo một embedding cho mỗi chunk. Chúng ta sẽ gọi hàm generate embedding, truyền vào tất cả các chunk, rồi gán kết quả cho biến embeddings.

**[01:30]** Tiếp theo, ở bước ba, chúng ta sẽ tạo một instance của vector store. Sau khi store được tạo, chúng ta sẽ lặp qua tất cả các cặp chunk và embedding. Chúng ta sẽ ghép đôi chúng bằng zip, rồi lần lượt đưa từng cặp vào store bằng vòng lặp for embedding và chunk trong zip của embeddings và chunks. Và với mỗi cặp embedding và chunk đó, chúng ta gọi phương thức add vector của store, truyền embedding vào, và ở đối số thứ hai chúng ta truyền vào một dictionary chứa content là chunk. Vừa rồi tôi đi qua bước này hơi nhanh, nên hãy dừng lại một chút để giải thích vì sao chúng ta phải lặp qua tất cả những thứ này, vì sao phải chunking, và vì sao lại thêm dictionary phụ chứa content của chunk. Như chúng ta vừa thảo luận, đến một lúc nào đó, chúng ta sẽ truy vấn vector database và nhận về một danh sách tất cả các embedding liên quan đến đầu vào. Lúc nhận về danh sách này, việc chỉ có các con số đơn thuần, tức là chỉ nhận về embedding thôi, sẽ không thực sự hữu ích cho chúng ta vì bản thân embedding không mang nhiều ý nghĩa đối với bạn và

**[02:33]** tôi với tư cách là lập trình viên. Thứ chúng ta thực sự quan tâm là đoạn văn bản gắn liền với embedding đó. Vì vậy thông thường, bất cứ khi nào lưu các embedding khác nhau vào trong vector database, bạn cũng sẽ lưu kèm phần văn bản của chunk đã dùng để tạo ra embedding đó, hoặc ít nhất là ID của chunk — thứ gì đó tối thiểu có thể trỏ ngược về văn bản chunk gốc. Trong trường hợp này, tôi sẽ lưu kèm văn bản chunk gốc cùng với mỗi embedding. Một lần nữa, điều này giúp khi tra cứu sau này và nhận về những chunk tương đồng nhất, bạn sẽ có sẵn nội dung văn bản thực sự mà mình đang tìm. Giờ chuyển sang bước bốn. Ở bước bốn, tại một thời điểm nào đó sau này, người dùng sẽ đặt cho chúng ta một câu hỏi. Chúng ta cần lấy câu hỏi đó và tạo embedding cho nó. Vì vậy tôi sẽ tạo user embedding bằng cách gọi Claude 3.7 Sonnet, và câu hỏi ở đây sẽ là: bộ phận kỹ thuật phần mềm đã làm gì trong năm ngoái. Cuối cùng, chuyển sang bước năm, nơi chúng ta sẽ tìm kiếm một số tài liệu liên quan.

**[03:32]** Tôi muốn tìm kiếm trong store bằng embedding đó để lấy ra hai chunk liên quan nhất. Không chỉ một chunk liên quan nhất, tôi muốn lấy hai chunk có vẻ liên quan nhất đến câu hỏi này. Để làm vậy, tôi sẽ gán results bằng store.search, truyền vào user embedding, và truyền thêm đối số thứ hai là 2 vì tôi muốn tìm hai chunk liên quan nhất. Sau đó tôi sẽ lặp for doc và distance trong results để in ra giá trị distance, xuống dòng, rồi đến nội dung của tài liệu. Và vì mỗi chunk ở đây rất lớn, tôi sẽ chỉ in ra 200 ký tự đầu tiên, rồi thêm một dòng trống nữa như thế này. Bây giờ tôi sẽ chạy đoạn code này, và đây là kết quả của chúng ta.

**[04:24]** Chúng ta nhận được mục hai làm kết quả tốt nhất. Bạn cũng thấy khoảng cách cosine ở đây là 0.71. Và chunk gần nhất tiếp theo có khoảng cách là 0.72, đó là mục phương pháp luận (methodology). Vậy đây là hai chunk được tìm thấy là liên quan nhất đối với truy vấn người dùng mà chúng ta vừa gửi. Được rồi, đó là toàn bộ quy trình RAG của chúng ta. Tất cả phần này đều chạy được, nhưng vẫn có một hoặc hai tình huống mà mọi thứ không hoạt động hoàn toàn như mong đợi. Vì vậy vẫn còn một vài cải tiến chúng ta có thể bổ sung vào quy trình này, và chúng ta sẽ bắt đầu thảo luận về chúng ngay sau đây.

# 7.5 — Triển khai luồng RAG

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 7:** RAG và Agentic Search
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287761
- **Bản tiếng Anh gốc:** [`05-implementing-the-rag-flow.en.md`](./05-implementing-the-rag-flow.en.md)

---

Giờ khi đã hiểu luồng RAG về mặt khái niệm, chúng ta hãy triển khai nó từng bước một. Bạn sẽ đi qua một ví dụ hoàn chỉnh minh họa cách chia nhỏ (chunk) văn bản, tạo embedding, lưu trữ chúng trong vector database và thực hiện tìm kiếm theo độ tương đồng.

## Quy trình triển khai RAG năm bước

Quá trình triển khai của chúng ta tuân theo năm bước giống như đã thảo luận trước đó:

- Chia nhỏ văn bản theo từng phần (section)

- Tạo embedding cho mỗi chunk

- Khởi tạo vector store và thêm từng embedding vào đó

- Tạo embedding cho câu hỏi của người dùng

- Tìm kiếm trong store để lấy ra các chunk liên quan nhất

Sơ đồ này minh họa cách chúng ta chuyển đổi câu truy vấn của người dùng thành embedding và tìm kiếm trong vector database để xác định nội dung phù hợp nhất.

## Bước 1: Chia nhỏ văn bản (Chunking)

Đầu tiên, chúng ta nạp tài liệu và tách nó thành các phần dễ quản lý:

```
with open("./report.md", "r") as f:
text = f.read()

chunks = chunk_by_section(text)
chunks[2] # Test to see the table of contents
```

Chúng ta sử dụng lại hàm `chunk_by_section` như trước đó để tách tài liệu thành các phần hợp lý về mặt nội dung.

## Bước 2: Tạo Embedding

Tiếp theo, chúng ta tạo embedding cho toàn bộ các chunk cùng một lúc:

```
embeddings = generate_embedding(chunks)
```

Hàm tạo embedding đã được cập nhật để xử lý được cả chuỗi đơn lẻ lẫn danh sách các chuỗi, giúp việc xử lý theo lô (batch) hiệu quả hơn.

## Bước 3: Lưu trữ vào Vector Database

Bây giờ, chúng ta khởi tạo vector store và đưa các embedding cùng văn bản tương ứng vào đó:

```
store = VectorIndex()

for embedding, chunk in zip(embeddings, chunks):
store.add_vector(embedding, {"content": chunk})
```

Lưu ý rằng chúng ta lưu cả embedding lẫn nội dung văn bản gốc. Điều này rất quan trọng vì khi tìm kiếm sau này, chúng ta cần trả về đoạn văn bản thực tế chứ không chỉ là các giá trị số của embedding.

## Tại sao phải lưu văn bản gốc?

Khi truy vấn vector database, việc chỉ nhận lại các con số embedding không mang lại nhiều giá trị sử dụng. Chúng ta cần chính đoạn văn bản đã dùng để tạo ra các embedding đó. Vì vậy, chúng ta lưu kèm văn bản gốc của chunk (hoặc ít nhất là một tham chiếu tới nó) bên cạnh mỗi embedding trong cơ sở dữ liệu.

## Bước 4: Xử lý câu truy vấn của người dùng

Khi người dùng đặt câu hỏi, chúng ta tạo một embedding cho câu truy vấn của họ:

```
user_embedding = generate_embedding("What did the software engineering dept do last year?")
```

## Bước 5: Tìm nội dung liên quan

Cuối cùng, chúng ta tìm kiếm trong vector store để lấy ra các chunk tương đồng nhất:

```
results = store.search(user_embedding, 2)

for doc, distance in results:
print(distance, "\n", doc["content"][0:200], "\n")
```

Lệnh tìm kiếm này trả về hai chunk liên quan nhất kèm theo điểm tương đồng (khoảng cách cosine).

Kết quả tìm kiếm cho chúng ta biết những phần nào của tài liệu liên quan nhất đến câu hỏi của người dùng, đi kèm với điểm số tương đồng.

## Đọc hiểu kết quả

Khi chạy câu truy vấn mẫu về bộ phận kỹ thuật phần mềm (software engineering), chúng ta nhận được:

- Phần 2: Software Engineering với khoảng cách 0.71 (khớp nhất)

- Phần Methodology với khoảng cách 0.72 (khớp thứ hai)

Giá trị khoảng cách càng nhỏ thì độ tương đồng càng cao, vì vậy Phần 2 là nội dung liên quan nhất đến câu truy vấn của chúng ta.

## Bước tiếp theo là gì?

Cách triển khai này hoạt động tốt cho các trường hợp cơ bản, nhưng vẫn có những tình huống nó chưa đạt kết quả như kỳ vọng. Trong các phần tiếp theo, chúng ta sẽ khám phá những cải tiến giúp hệ thống RAG trở nên vững chắc và chính xác hơn.

Điểm cốt lõi cần nhớ là bản chất của RAG xoay quanh việc chuyển đổi văn bản thành các con số (embedding), lưu trữ chúng một cách hiệu quả, rồi sử dụng độ tương đồng toán học để tìm ra nội dung phù hợp khi người dùng đặt câu hỏi.

#### Tải xuống

- [003_vectordb.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287761) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Bây giờ khi đã hiểu toàn bộ luồng RAG, chúng ta sẽ đi qua một ví dụ trong một notebook khác có tên là 003 VectorDB. Trong notebook này, tôi đã cung cấp sẵn một bản triển khai mẫu của vector database và đặt tên là Claude vector index ngay tại đây. Nếu muốn, bạn cứ thoải mái xem qua, nhưng tôi cũng sẽ giải thích mọi thứ bạn cần nắm về nó. Trong notebook này, chúng ta sẽ thực hành toàn bộ luồng RAG bằng cách triển khai năm bước khác nhau — chính là năm bước chúng ta vừa nói ở video trước. Bắt đầu thôi nào. Ở bước một, tôi đã mở sẵn file và đọc nội dung văn bản từ đó, cụ thể là file report.md nằm cùng thư mục với notebook.

**[00:40]** Ở bước một, chúng ta sẽ chia nhỏ văn bản theo từng phần (section). Tôi đã thêm sẵn một hàm hỗ trợ việc này, chính là hàm chunk_by_section như trước đây. Để thực hiện quá trình chunking, tôi sẽ gán chunks bằng kết quả gọi hàm chunk_by_section và truyền toàn bộ văn bản vào. Để kiểm tra thử và đảm bảo mọi thứ chạy đúng, tôi sẽ in ra chunks ở vị trí index 2 và ta sẽ thấy phần mục lục được in ra. Tiếp theo nếu xem index 3, ta sẽ thấy phần nội dung kế tiếp, rồi các phần tiếp theo nữa. Giờ chuyển sang bước hai. Ở bước hai, chúng ta sẽ tạo embedding cho từng chunk. Lưu ý nhỏ là tôi đã viết lại hàm tạo embedding một chút để giờ có thể truyền vào một chuỗi đơn lẻ hoặc một danh sách các chuỗi. Nếu truyền vào một danh sách chuỗi, hàm sẽ tạo embedding cho từng chuỗi và trả về dưới dạng danh sách các embedding. Để triển khai bước hai, chúng ta sẽ gọi generate_embedding, truyền toàn bộ các chunks vào rồi gán kết quả cho biến embeddings.

**[01:45]** Tiếp theo, ở bước ba, chúng ta sẽ khởi tạo một instance của vector store. Sau khi store được tạo, chúng ta sẽ lặp qua tất cả các cặp chunk và embedding. Chúng ta ghép đôi chúng lại bằng zip, rồi lần lượt đưa từng cặp vào store. Cụ thể, ta dùng vòng lặp for embedding, chunk in zip(embeddings, chunks). Với mỗi cặp embedding và chunk đó, chúng ta gọi store.add(vector=embedding, metadata={"content": chunk}), truyền embedding vào và tham số thứ hai là một dictionary chứa content của chunk. Lúc nãy tôi đi qua bước này hơi nhanh, nên hãy dừng lại một chút để giải thích vì sao ta phải lặp qua tất cả những thứ này, vì sao phải chia chunk, và vì sao lại thêm dictionary chứa content của chunk. Như đã bàn trước đó, đến một lúc nào đó chúng ta sẽ truy vấn vào vector database và nhận về một danh sách các embedding có liên quan đến đầu vào. Tuy nhiên, khi nhận lại danh sách này, việc chỉ có các con số hay chỉ có embedding thôi thì không thực sự hữu ích, vì bản thân các embedding không mang lại ý nghĩa rõ ràng cho bạn và

**[02:49]** tôi với tư cách là lập trình viên. Thứ chúng ta thực sự quan tâm là đoạn văn bản gắn với embedding đó. Vì vậy, thông thường mỗi khi lưu các embedding vào vector database, bạn cũng sẽ lưu kèm luôn đoạn văn bản của chunk đã sinh ra embedding đó, hoặc ít nhất là ID của chunk — một thứ gì đó giúp trỏ ngược về văn bản chunk gốc. Trong trường hợp này, tôi sẽ lưu kèm văn bản gốc của chunk cùng với mỗi embedding. Một lần nữa, làm vậy để khi tra cứu sau này và nhận về các chunk tương đồng nhất, tôi có sẵn ngay nội dung văn bản thực tế mình đang tìm. Giờ sang bước bốn. Ở bước bốn, tại một thời điểm nào đó, người dùng sẽ đặt cho chúng ta một câu hỏi. Ta cần lấy câu hỏi đó và tạo embedding cho nó. Ta sẽ tạo một user embedding bằng cách gọi generate_embedding với câu hỏi ở đây là: bộ phận kỹ thuật phần mềm đã làm gì trong năm ngoái. Cuối cùng là bước năm, nơi chúng ta tìm kiếm các tài liệu liên quan. Tôi muốn tìm trong store bằng embedding vừa tạo và lấy ra hai chunk

**[03:52]** liên quan nhất, chứ không chỉ một chunk duy nhất. Tôi muốn lấy hai chunk có vẻ phù hợp nhất với câu hỏi này. Để làm vậy, tôi sẽ viết results = store.search( truyền vào user embedding và truyền thêm một tham số nữa là 2 vì tôi muốn tìm hai chunk liên quan nhất. Sau đó, tôi sẽ in kết quả bằng vòng lặp for doc, distance in results:, in ra distance, xuống dòng, rồi đến nội dung tài liệu. Và vì mỗi chunk ở đây rất dài, tôi sẽ chỉ in ra 200 ký tự đầu tiên, rồi xuống dòng thêm một lần nữa như thế này. Giờ tôi sẽ chạy đoạn code này. Và đây là kết quả của chúng ta.

**[04:39]** Chúng ta nhận được phần hai là kết quả khớp nhất. Ta cũng thấy khoảng cách cosine ở đây là 0.71. Và chunk gần tiếp theo có khoảng cách là 0.72, đó là phần phương pháp luận (methodology). Đây chính là hai chunk được tìm thấy có mức độ liên quan cao nhất với câu truy vấn người dùng mà chúng ta vừa gửi vào. Vậy là xong toàn bộ luồng RAG của chúng ta. Dù toàn bộ quy trình này hoạt động ổn, vẫn có một vài tình huống mà mọi thứ chưa chạy đúng như mong đợi. Vì thế vẫn còn một số cải tiến chúng ta có thể bổ sung vào luồng xử lý này, và hãy cùng bắt đầu thảo luận về chúng ngay sau đây.

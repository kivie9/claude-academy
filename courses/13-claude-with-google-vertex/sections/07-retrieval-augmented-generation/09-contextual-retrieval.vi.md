# 7.9 — Truy xuất theo ngữ cảnh (Contextual retrieval)

- **Khóa học:** Claude trên Google Cloud · **Chương 7:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289187
- **Bản tiếng Anh gốc:** [`09-contextual-retrieval.en.md`](./09-contextual-retrieval.en.md)

---

Contextual retrieval (truy xuất theo ngữ cảnh) là một kỹ thuật giúp cải thiện độ chính xác của RAG pipeline bằng cách giải quyết một vấn đề cốt lõi: khi bạn chia một tài liệu thành nhiều chunk (đoạn văn bản nhỏ), mỗi chunk sẽ mất đi sự liên kết với ngữ cảnh tổng thể của tài liệu đó.

## Vấn đề của phương pháp chunking tiêu chuẩn

Khi bạn tách một tài liệu nguồn thành các chunk (đoạn văn bản) để đưa vào cơ sở dữ liệu vector, từng đoạn riêng lẻ sẽ không còn biết mình xuất phát từ đâu hay có mối liên hệ gì với phần còn lại của tài liệu. Điều này có thể làm giảm độ chính xác khi truy xuất (retrieval) vì các chunk thiếu thông tin ngữ cảnh quan trọng.

## Cách hoạt động của Contextual Retrieval

Contextual retrieval bổ sung một bước tiền xử lý trước khi đưa các chunk vào cơ sở dữ liệu truy xuất của bạn. Quy trình thực hiện như sau:

- Lấy từng chunk riêng lẻ cùng với tài liệu nguồn ban đầu

- Gửi cả hai cho Claude kèm theo một prompt cụ thể yêu cầu bổ sung ngữ cảnh

- Claude sẽ tạo ra một đoạn văn bản ngắn giúp "định vị" chunk đó trong tổng thể tài liệu lớn hơn

- Kết hợp phần ngữ cảnh này với chunk gốc để tạo thành một "contextualized chunk" (chunk đã được bổ sung ngữ cảnh)

- Sử dụng contextualized chunk này cho các chỉ mục (index) vector và BM25 của bạn

Ví dụ: nếu bạn có một mục về kỹ thuật phần mềm có nhắc đến một sự cố năm 2023, Claude có thể tạo ra phần ngữ cảnh như sau: "Mục này trích từ một báo cáo lớn hơn về một nhóm liên ngành. Nội dung có đề cập đến sự cố INC-2023-04-011, vốn cũng được nhắc tới trong mục Phân tích An ninh mạng (Cybersecurity Analysis)."

## Xử lý tài liệu kích thước lớn

Một vấn đề thường gặp là tài liệu nguồn quá lớn, không thể đưa vừa vào context window (cửa sổ ngữ cảnh) của Claude. Bạn vẫn có thể áp dụng contextual retrieval bằng cách cung cấp một tập ngữ cảnh thu gọn hơn:

Thay vì đưa vào toàn bộ tài liệu, hãy cung cấp:

- Một vài chunk ở phần đầu tài liệu (thường chứa phần tóm tắt hoặc tổng quan)

- Các chunk nằm ngay trước chunk bạn đang bổ sung ngữ cảnh

Cách tiếp cận này cung cấp cho Claude đủ thông tin để hiểu cấu trúc tài liệu và ngữ cảnh liền kề mà không làm quá tải prompt.

## Ví dụ triển khai

Dưới đây là một hàm cơ bản để bổ sung ngữ cảnh cho các chunk:

```
def add_context(text_chunk, source_text):
    prompt = """
Write a short and succinct snippet of text to situate this chunk within the
overall source document for the purposes of improving search retrieval of the chunk.

Here is the original source document:
<document>
{source_text}
</document>

Here is the chunk we want to situate within the whole document:
<chunk>
{text_chunk}
</chunk>

Answer only with the succinct context and nothing else.
"""

    messages = []
    add_user_message(messages, prompt)
    result = chat(messages)

    return result["text"] + "\n" + text_chunk
```

Với các tài liệu lớn, bạn có thể triển khai một chiến lược chọn lọc các chunk ngữ cảnh liên quan:

```
# Add context to each chunk, then add to the retriever
num_start_chunks = 2
num_prev_chunks = 2

for i, chunk in enumerate(chunks):
    context_parts = []

    # Initial set of chunks from the start of the doc
    context_parts.extend(chunks[: min(num_start_chunks, len(chunks))])

    # Additional chunks ahead of the current chunk we're contextualizing
    start_idx = max(0, i - num_prev_chunks)
    context_parts.extend(chunks[start_idx:i])

    context = "\n".join(context_parts)

    contextualized_chunk = add_context(chunk, context)
    retriever.add_document({"content": contextualized_chunk})
```

## Khi nào nên sử dụng Contextual Retrieval

Kỹ thuật này phát huy giá trị cao nhất khi:

- Tài liệu của bạn có mối liên hệ nội tại phức tạp giữa các mục

- Các chunk tham chiếu đến những khái niệm được định nghĩa ở vị trí khác trong tài liệu

- Việc nắm bắt cấu trúc tài liệu đóng vai trò quan trọng để truy xuất chính xác

- Bạn đang xử lý các tài liệu kỹ thuật, báo cáo hoặc bài báo học thuật

Mặc dù contextual retrieval làm tăng thời gian xử lý và chi phí (do bạn phải thực hiện thêm các lệnh gọi API), kỹ thuật này có thể cải thiện đáng kể độ chính xác khi truy xuất đối với những tài liệu phức tạp mà ngữ cảnh đóng vai trò then chốt.

#### Tải xuống

- [007_contextual.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289187) *(tải từ trang bài học)*

- [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289187) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này, chúng ta sẽ tìm hiểu một kỹ thuật khác giúp cải thiện độ chính xác cho pipeline RAG của mình. Kỹ thuật này có tên là contextual retrieval (truy xuất theo ngữ cảnh). Ý tưởng ở đây là bất cứ khi nào chúng ta lấy tài liệu nguồn ban đầu và chia nhỏ thành các chunk, từng chunk riêng lẻ sẽ không còn giữ được ngữ cảnh của tài liệu gốc nữa. Contextual retrieval giải quyết vấn đề này bằng cách thêm một bước tiền xử lý trước khi đưa từng đoạn văn bản vào cơ sở dữ liệu truy xuất. Cụ thể, chúng ta sẽ lấy từng chunk đã tạo ra cùng với tài liệu nguồn ban đầu, đưa cả hai vào prompt này rồi gửi cho Claude. Như bạn có thể thấy, prompt này yêu cầu Claude xem xét đoạn văn bản riêng lẻ đó trong mối tương quan với nội dung tổng thể của tài liệu nguồn. Sau đó, chúng ta yêu cầu Claude viết ra một đoạn ngắn nhằm định vị hoặc bổ sung ngữ cảnh cho chunk đó. Tiếp theo, chúng ta lặp lại quy trình này cho từng chunk văn bản ở phía bên trái đây.

**[00:54]** Để minh họa cho kết quả có thể nhận được, hãy hình dung chúng ta đưa vào Mục 1 về kỹ thuật phần mềm ở đây, trong đó có nhắc đến sự cố năm 2023. Và ở Mục 2 về phân tích an ninh mạng bên dưới cũng có một đề cập tương tự. Phần ngữ cảnh bổ sung mà Claude tạo ra có thể trông như thế này: đại loại như đây là một mục trích từ một báo cáo lớn hơn, mục này có nhắc đến sự cố đó, và sự cố này cũng được đề cập trong mục kia. Như vậy, chúng ta đang lấy chunk đầu vào và tạo thêm các mối liên kết với tài liệu lớn hơn. Khi Claude đã tạo ra đoạn ngữ cảnh bổ sung này, chúng ta sẽ ghép phần ngữ cảnh đó với văn bản đầu vào để tạo thành thứ gọi là contextualized chunk. Phần này chính là ngữ cảnh bổ sung do Claude tạo ra, còn phần ngoài này là văn bản gốc của chunk. Sau đó, chúng ta sẽ sử dụng contextualized chunk này làm đầu vào cho cả chỉ mục vector lẫn chỉ mục BM25. Tuy nhiên, có một vấn đề rất phổ biến mà bạn gần như chắc chắn sẽ gặp phải ngay lập tức. Với tài liệu nguồn ban đầu ở đây, chúng ta đang muốn lấy toàn bộ văn bản từ

**[01:58]** tài liệu gốc đó, đưa hết vào một prompt duy nhất rồi gửi cho Claude. Trong nhiều trường hợp, tài liệu nguồn ban đầu có thể quá lớn nên không thể đưa trọn vẹn vào Claude. Nếu gặp tình huống đó, bạn đừng lo, chúng ta vẫn có cách áp dụng contextual retrieval. Nếu tài liệu nguồn quá lớn để gói gọn trong một prompt, chúng ta có thể làm như sau. Hãy giả sử bạn đang muốn bổ sung ngữ cảnh cho chunk 9 ở dưới này. Đây là đoạn mà chúng ta thực sự muốn đưa vào Claude, và lý tưởng nhất là cung cấp toàn bộ tài liệu nguồn gốc. Nhưng thay vào đó, chúng ta có thể chọn lọc đưa vào một số chunk ngay từ đầu tài liệu — chẳng hạn các chunk 1, 2 và 3 ở đây — cùng với một vài chunk nằm ngay trước chunk 9.

**[02:36]** Ý tưởng ở đây là những chunk mở đầu ở phần trên cùng của tài liệu thường chứa phần tóm tắt, khái quát hoặc nội dung giải thích tổng quan toàn bộ tài liệu nói về gì. Còn những chunk nằm ngay trước chunk 9 sẽ cung cấp ngữ cảnh trực tiếp cho bản thân chunk 9. Trong khi đó, các chunk 4, 5, 6 tuy có thể quan trọng nhưng nhiều khả năng không mang lại nhiều ngữ cảnh bằng những phần còn lại mà chúng ta giữ lại cho chunk 9. Nhờ vậy, chúng ta có thể cắt giảm đáng kể lượng văn bản cần gửi cho Claude để tạo ngữ cảnh cho chunk 9. Bây giờ, hãy cùng mở một Jupyter notebook lên để hiểu rõ hơn cách hoạt động thực tế của kỹ thuật này. Được rồi, quay lại đây, tôi đã mở một notebook mới có tên 007_contextual. Chúng ta vẫn có sẵn rất nhiều đoạn mã hỗ trợ, và tôi đã thêm một cell mới chứa hàm có tên add_context. Hàm này sẽ nhận vào một chunk văn bản đơn lẻ mà chúng ta muốn tạo ngữ cảnh, cùng với một phần văn bản nguồn.

**[03:32]** Đó chính là văn bản từ tài liệu nguồn ban đầu. Chúng ta sẽ yêu cầu Claude viết ra một đoạn ngữ cảnh súc tích nhằm định vị hoặc giúp hiểu rõ hơn đoạn văn bản cụ thể này thực sự nói về điều gì trong bối cảnh của tài liệu lớn hơn. Sau đó chúng ta nhận về phản hồi, ghép phần phản hồi đó với chunk văn bản gốc rồi trả về kết quả. Giờ tôi sẽ chạy cell này — tôi đã chạy tất cả các cell phía trên rồi. Hãy thử kiểm tra nhanh kết quả nhé. Tôi sẽ chia chunk tài liệu nguồn như thế này. Tiếp theo, tôi thêm một cell mới ở đây và gọi hàm add_context với chunks tại vị trí 5 và văn bản báo cáo. Hãy xem kết quả nhận được là gì.

**[04:18]** Được rồi, đây là kết quả đầu ra. Trông có vẻ hơi dài, nhưng hãy nhớ rằng đây là sự kết hợp của cả phần ngữ cảnh được bổ sung — thực chất chỉ là đoạn ngay đây — cộng với văn bản của chunk gốc, tức là Mục 2 về kỹ thuật phần mềm ở phía dưới. Trong trường hợp này, phần ngữ cảnh được thêm vào cho biết đây là một chunk thuộc Mục 2 của báo cáo lớn hơn, nằm ngay sau phần phương pháp luận và trước phần phân tích tài chính, đồng thời thuộc về một báo cáo tổng thể bao quát 10 lĩnh vực nghiên cứu riêng biệt. Có thể nói đây là phần ngữ cảnh rất hiệu quả. Nó thực sự giúp chúng ta hình dung rõ hơn mục riêng lẻ này thuộc về phần nào, cũng như bản chất của báo cáo hay tài liệu bao quanh nó. Tiếp theo, ở cell bên dưới, tôi vẫn sẽ tạo hai chỉ mục và bộ truy xuất (retriever), và từ đây mọi thứ bắt đầu trở nên thú vị hơn. Một lần nữa, nếu chúng ta có một tài liệu nguồn quá lớn không thể đưa hết vào một prompt duy nhất, chúng ta có thể áp dụng thêm chiến lược nhỏ này: chỉ đưa vào một vài chunk mở đầu cùng các chunk nằm ngay trước chunk mà chúng ta đang cần định vị. Điều đó

**[05:22]** những gì đoạn code ngay đây thực hiện. Tôi có một vài biến cấu hình ở đây, vì vậy chúng ta sẽ lấy hai chunk (đoạn văn bản) ngay từ đầu báo cáo, rồi lấy thêm hai chunk ngay trước chunk mà chúng ta đang cần bổ sung ngữ cảnh. Tiếp theo, tôi có một đoạn code để đảm bảo không bị trùng lặp hay phát sinh vấn đề tương tự. Tôi sẽ lấy toàn bộ phần ngữ cảnh đó từ báo cáo, ghép chúng lại với nhau, rồi truyền vào hàm add_context cùng với chunk hiện tại đang xử lý. Khi nhận lại được chunk đã bổ sung ngữ cảnh, chúng ta sẽ thêm nó vào retriever của mình. Giờ tôi sẽ chạy đoạn này. Quá trình này sẽ mất một lúc để hoàn tất vì chúng ta đang tạo ngữ cảnh cho mọi phần bên trong báo cáo. Khi chạy xong, chúng ta có thể kéo xuống dưới và kiểm thử.

**[06:02]** Trong trường hợp này, khi dùng lại đúng câu truy vấn ở đây là nhóm entering đã làm gì với Incident 2023, có lẽ chúng ta vẫn sẽ nhận được kết quả rất tốt vì vốn dĩ đầu ra trước đó đã tốt sẵn rồi. Nhưng bạn có thể hình dung rằng nhờ việc đưa thêm phần ngữ cảnh này vào, nếu chúng ta xử lý một tài liệu phức tạp hơn nhiều với các chunk văn bản riêng lẻ hoặc những phần có nhiều mối liên hệ qua lại với tổng thể tài liệu, thì khi đó tôi kỳ vọng kỹ thuật contextual retrieval (truy xuất theo ngữ cảnh) này sẽ giúp đạt được độ chính xác cao hơn.

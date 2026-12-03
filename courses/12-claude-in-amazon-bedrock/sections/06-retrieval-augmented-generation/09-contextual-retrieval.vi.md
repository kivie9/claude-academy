# 6.9 — Truy xuất theo ngữ cảnh (Contextual retrieval)

- **Khóa học:** Claude với Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778
- **Bản tiếng Anh gốc:** [`09-contextual-retrieval.en.md`](./09-contextual-retrieval.en.md)

---

Contextual retrieval (truy xuất theo ngữ cảnh) là một kỹ thuật giúp cải thiện độ chính xác của RAG pipeline bằng cách giải quyết một vấn đề cốt lõi: khi bạn chia một tài liệu thành nhiều chunk (đoạn văn bản nhỏ), mỗi chunk sẽ mất đi sự liên kết với ngữ cảnh tổng thể của tài liệu đó.

Ý tưởng cơ bản rất đơn giản. Sau khi chia nhỏ tài liệu gốc thành các chunk, bạn yêu cầu Claude bổ sung ngữ cảnh cho từng chunk trước khi lưu vào cơ sở dữ liệu truy xuất (retriever database). Bước tiền xử lý này giúp "định vị" mỗi chunk trong bối cảnh của tài liệu lớn hơn.

## Cách hoạt động

Với mỗi chunk văn bản, bạn gửi cả chunk đó lẫn tài liệu gốc ban đầu cho Claude kèm theo một prompt như sau:

```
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
```

Claude có thể tạo ra phần ngữ cảnh như sau: "Phần này thuộc một báo cáo lớn hơn về một nhóm liên ngành. Trong đó có đề cập đến mã sự cố INC-2023-04-011, vốn cũng được nhắc tới trong mục Cybersecurity Analysis."

Sau đó, bạn kết hợp phần ngữ cảnh vừa được tạo này với nội dung chunk gốc để tạo thành một "contextualized chunk" (chunk đã được bổ sung ngữ cảnh) và lưu vào các chỉ mục vector index và BM25 index của bạn.

## Xử lý tài liệu kích thước lớn

Nếu tài liệu gốc của bạn quá lớn để đưa gọn vào một prompt duy nhất, bạn có thể cung cấp một tập ngữ cảnh rút gọn thay vì toàn bộ tài liệu.

Với bất kỳ chunk nào bạn đang bổ sung ngữ cảnh, hãy đính kèm:

- Một vài chunk ở phần đầu tài liệu (thường chứa phần tóm tắt hoặc tổng quan)

- Các chunk nằm ngay trước chunk mục tiêu (cung cấp ngữ cảnh cục bộ)

Cách tiếp cận này cung cấp cho Claude đủ thông tin để tạo ra ngữ cảnh có ý nghĩa mà không làm quá tải prompt bằng toàn bộ tài liệu.

## Ví dụ triển khai

Dưới đây là một ví dụ triển khai cơ bản cho hàm contextual retrieval:

```
def add_context(text_chunk, source_text):
    prompt = f"""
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

Khi xử lý các chunk của tài liệu, bạn sẽ lặp qua từng chunk và tạo ra các phiên bản đã được bổ sung ngữ cảnh:

```
# Add context to each chunk, then add to the retriever
for i, chunk in enumerate(chunks):
    # Build context from start chunks and preceding chunks
    context_parts = []
    context_parts.extend(chunks[:min(num_start_chunks, len(chunks))])

    start_idx = max(0, i - num_prev_chunks)
    context_parts.extend(chunks[start_idx:i])

    context = "\n".join(context_parts)

    contextualized_chunk = add_context(chunk, context)
    retriever.add_document({"content": contextualized_chunk})
```

## Kết quả kỳ vọng

Phần ngữ cảnh được tạo ra cung cấp thông tin giá trị về cấu trúc và mối liên hệ trong tài liệu. Ví dụ, Claude có thể mô tả một chunk là "Mục 2 của Báo cáo Đánh giá Nghiên cứu Liên ngành Thường niên, trình bày chi tiết các nỗ lực kỹ thuật phần mềm nhằm khắc phục sự cố ổn định trong Dự án Phoenix. Phần này nằm sau mục Methodology và đứng trước mục Financial Analysis, thuộc một báo cáo toàn diện bao quát mười lĩnh vực nghiên cứu trong toàn tổ chức."

Ngữ cảnh bổ sung này giúp hệ thống truy xuất hiểu rõ hơn không chỉ nội dung bên trong từng chunk, mà còn cách chunk đó khớp vào cấu trúc tài liệu lớn hơn và liên hệ với các phần khác ra sao. Dù với những tài liệu đơn giản bạn có thể chưa thấy sự cải thiện rõ rệt, nhưng contextual retrieval sẽ ngày càng phát huy giá trị khi tài liệu của bạn trở nên phức tạp hơn với nhiều tham chiếu chéo và phụ thuộc đan xen giữa các phần.

#### Tải xuống

- [007_contextual.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778) *(tải từ trang bài học)*

- [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này, chúng ta sẽ tìm hiểu thêm một kỹ thuật khác để cải thiện độ chính xác cho RAG pipeline. Kỹ thuật này được gọi là contextual retrieval (truy xuất theo ngữ cảnh). Ý tưởng ở đây là bất cứ khi nào chúng ta lấy tài liệu gốc ban đầu và chia nhỏ thành các chunk, từng chunk riêng lẻ sẽ không còn giữ được ngữ cảnh của tài liệu gốc nữa. Contextual retrieval giải quyết vấn đề này bằng cách thêm vào một bước tiền xử lý trước khi chèn từng chunk văn bản vào cơ sở dữ liệu truy xuất. Cụ thể, chúng ta sẽ lấy từng chunk đã tạo cùng với tài liệu gốc ban đầu, đưa vào prompt này rồi gửi đến Claude. Như bạn có thể thấy, prompt này sẽ yêu cầu Claude xem xét chunk văn bản riêng lẻ đó cùng với nội dung tổng thể của tài liệu gốc.

**[00:41]** Sau đó, chúng ta yêu cầu Claude viết ra một đoạn ngắn để định vị hoặc bổ sung ngữ cảnh cho chunk văn bản riêng lẻ đó. Chúng ta sẽ lặp lại quy trình này cho từng chunk văn bản ở phía bên trái. Để minh họa cho kết quả đầu ra có thể nhận được, hãy hình dung chúng ta đưa vào mục một, software engineering ở đây, trong đó có nhắc đến sự cố năm 2023. Và bên dưới ở mục hai, cybersecurity analysis, cũng có một đề cập tương tự. Phần ngữ cảnh bổ sung mà Claude tạo ra có thể trông như thế này: đại loại như đây là một phần trích từ báo cáo lớn hơn, phần này có đề cập đến sự cố này và sự cố đó cũng được nhắc đến trong một mục khác.

**[01:22]** Như vậy, chúng ta đang lấy chunk đầu vào này và bổ sung thêm các mối liên kết với tài liệu lớn hơn. Một khi Claude tạo ra đoạn ngữ cảnh ngắn này, chúng ta sẽ ghép phần ngữ cảnh đó với văn bản đầu vào thành thứ gọi là contextualized chunk (chunk đã được bổ sung ngữ cảnh). Ngay tại đây là phần ngữ cảnh bổ sung do Claude tạo ra, còn bên ngoài này là nội dung chunk gốc. Sau đó, chúng ta sẽ dùng contextualized chunk này làm đầu vào cho cả vector index và BM25 index. Tuy nhiên, có một vấn đề rất phổ biến mà bạn có thể gặp ngay lập tức: với tài liệu gốc ở đây, chúng ta đang nói đến việc lấy toàn bộ văn bản từ tài liệu gốc đó, đưa vào một prompt duy nhất rồi gửi đến Claude.

**[02:02]** Trong nhiều trường hợp, bản thân tài liệu gốc này có thể quá lớn để đưa trọn vẹn vào Claude. Nếu rơi vào tình huống đó, bạn đừng lo, vẫn có cách để chúng ta áp dụng contextual retrieval. Nếu tài liệu gốc quá lớn để vừa trong một prompt duy nhất, đây là cách chúng ta có thể làm. Hãy hình dung chúng ta đang muốn bổ sung ngữ cảnh cho chunk số chín ở dưới này. Đây là chunk mà chúng ta thực sự muốn đưa vào Claude, và lý tưởng nhất là cung cấp toàn bộ tài liệu gốc ban đầu. Nhưng thay vào đó, chúng ta có thể chọn đính kèm một vài chunk từ ngay phần đầu tài liệu, chẳng hạn như chunk một, hai và ba ở đây, cùng với một số chunk nằm ngay trước chunk số chín. Ý tưởng là các chunk mở đầu ở phần trên cùng của tài liệu sẽ cung cấp phần tóm tắt, tổng quan hoặc thông tin giúp giải thích toàn bộ tài liệu nói về điều gì.

**[02:46]** Còn các chunk ngay trước chunk số chín sẽ cung cấp ngữ cảnh trực tiếp cho chính chunk số chín. Trong khi đó, các chunk bốn, năm và sáu tuy có thể quan trọng nhưng nhiều khả năng sẽ không cung cấp nhiều ngữ cảnh hữu ích cho chunk số chín bằng những chunk kia. Nhờ vậy, chúng ta có thể cắt giảm đáng kể lượng văn bản cần gửi cho Claude để tạo ngữ cảnh khi xử lý chunk số chín. Bây giờ, hãy cùng xem lại một Jupyter notebook để hiểu rõ hơn cách hoạt động của kỹ thuật này. Được rồi, quay lại đây, tôi đã mở một notebook mới tên là `007_contextual`. Chúng ta vẫn có sẵn rất nhiều mã hỗ trợ, và tôi đã thêm một cell mới chứa hàm tên là `add context`.

**[03:25]** Hàm này sẽ nhận vào một chunk văn bản mà chúng ta đang muốn tạo ngữ cảnh cùng với văn bản gốc — tức là nội dung từ tài liệu gốc ban đầu. Tiếp theo, chúng ta sẽ yêu cầu Claude viết ra một phần ngữ cảnh súc tích để định vị và giúp hiểu rõ hơn chunk văn bản này thực sự nói về điều gì trong bối cảnh của tài liệu lớn hơn. Sau đó, chúng ta nhận lại phản hồi, ghép phần phản hồi thu được với chunk văn bản gốc rồi trả về kết quả. Giờ tôi sẽ chạy cell này, và tôi cũng đã chạy toàn bộ các cell phía trên rồi. Hãy kiểm tra nhanh nhé. Tôi sẽ chia nhỏ tài liệu gốc thành các chunk như thế này.

**[04:04]** Tôi sẽ thêm một cell mới ngay tại đây và gọi hàm `add context` với `chunks` ở vị trí số 5 và phần văn bản báo cáo. Hãy xem chúng ta nhận được gì nhé. Rồi, đây là kết quả đầu ra. Trông có vẻ khá dài, nhưng hãy nhớ rằng kết quả này bao gồm cả phần ngữ cảnh được bổ sung — thực chất chỉ là đoạn ngay ở đây — cộng với nội dung từ chunk gốc, tức là mục hai software engineering ngay bên dưới. Trong trường hợp này, phần ngữ cảnh bổ sung cho biết: đây là một chunk thuộc mục hai của báo cáo lớn hơn, nằm sau phần phương pháp luận (methodology), đứng trước phần phân tích tài chính (financial analysis) và là một phần của báo cáo lớn bao quát 10 lĩnh vực nghiên cứu riêng biệt.

**[04:45]** Có thể nói đây là một phần ngữ cảnh khá hiệu quả. Nó thực sự giúp chúng ta hiểu rõ hơn phần riêng lẻ này thuộc về đâu, cũng như bản chất của báo cáo hay tài liệu bao quanh nó. Được rồi, tiếp theo ở cell bên dưới, tôi vẫn sẽ tạo hai index và retriever của mình. Và từ đây mọi thứ bắt đầu trở nên thú vị. Một lần nữa, nếu chúng ta có một tài liệu nguồn rất lớn không thể đưa toàn bộ vào trong một prompt duy nhất, chúng ta có thể dùng thêm chiến lược nhỏ này: chỉ đưa vào một vài chunk mở đầu và các chunk nằm ngay trước chunk mà chúng ta đang cần định vị ngữ cảnh. Đó chính là những gì đoạn mã này thực hiện.

**[05:23]** Tôi có một vài biến có thể cấu hình ngay tại đây. Chúng ta sẽ thử lấy hai chunk từ ngay phần đầu của báo cáo, sau đó lấy thêm hai chunk nằm ngay trước chunk mà chúng ta đang muốn bổ sung ngữ cảnh. Tiếp theo tôi có một đoạn mã để đảm bảo không bị trùng lặp hay gặp vấn đề tương tự. Tôi sẽ lấy toàn bộ phần ngữ cảnh đó từ báo cáo, ghép chúng lại với nhau rồi truyền vào hàm add context cùng với chunk mà chúng ta đang xử lý. Sau khi nhận lại chunk đã được bổ sung ngữ cảnh, chúng ta sẽ thêm nó vào retriever. Bây giờ tôi sẽ chạy đoạn mã này. Quá trình này sẽ mất một lúc để hoàn tất vì chúng ta đang tạo ngữ cảnh cho mọi phần bên trong báo cáo. Nhưng sau khi xong, chúng ta có thể kéo xuống và kiểm thử ngay.

**[06:01]** Trong trường hợp này, khi sử dụng cùng một truy vấn ngay tại đây là đội ngũ kỹ thuật đã làm gì với sự cố 2023, có lẽ chúng ta vẫn sẽ nhận được kết quả rất tốt vì vốn dĩ kết quả trước đó đã tốt rồi. Nhưng bạn có thể hình dung rằng nhờ việc đưa thêm phần ngữ cảnh bổ sung này vào, nếu chúng ta nạp một tài liệu phức tạp hơn nhiều với các chunk văn bản hoặc các phần riêng lẻ có nhiều mối liên hệ chặt chẽ hơn với tổng thể tài liệu, thì tôi kỳ vọng kỹ thuật contextual retrieval này sẽ mang lại độ chính xác cao hơn.

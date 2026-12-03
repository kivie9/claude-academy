# 7.1 — Giới thiệu về Retrieval Augmented Generation

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 7:** RAG và Agentic Search
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287763
- **Bản tiếng Anh gốc:** [`01-introducing-retrieval-augmented-generation.en.md`](./01-introducing-retrieval-augmented-generation.en.md)

---

Retrieval Augmented Generation (RAG — tạo sinh tăng cường truy xuất) là một kỹ thuật giúp bạn làm việc với các tài liệu dung lượng lớn, vượt quá kích thước của một prompt đơn lẻ. Thay vì nhồi nhét toàn bộ nội dung vào một prompt khổng lồ, RAG chia tài liệu thành từng đoạn nhỏ (chunk) và chỉ đưa vào những phần liên quan nhất khi trả lời câu hỏi.

## Vấn đề với các tài liệu lớn

Hãy tưởng tượng bạn có một tài liệu tài chính dài 800 trang và muốn hỏi Claude những câu hỏi cụ thể về nó, chẳng hạn như "Công ty này có những yếu tố rủi ro nào?". Bằng cách nào đó, bạn cần cung cấp thông tin liên quan từ tài liệu cho Claude, nhưng lượng văn bản bạn có thể đưa vào một prompt luôn có giới hạn.

## Phương án 1: Đưa toàn bộ nội dung vào prompt

Cách tiếp cận đầu tiên rất trực diện: trích xuất toàn bộ văn bản từ tài liệu và đưa hết vào prompt cùng với câu hỏi của người dùng. Prompt của bạn có thể trông như sau:

```
Answer the user's question about the financial document.

<user_question>
{user_question}
</user_question>

<financial_document>
{financial_document}
</financial_document>
```

Cách tiếp cận này có những hạn chế nghiêm trọng:

- Độ dài prompt có giới hạn cứng — tài liệu của bạn có thể quá dài

- Claude hoạt động kém hiệu quả hơn khi prompt quá dài

- Prompt càng lớn thì chi phí xử lý càng cao

- Prompt càng lớn thì thời gian xử lý càng lâu

## Phương án 2: Chia nhỏ tài liệu thành các chunk

RAG áp dụng một cách tiếp cận thông minh hơn. Trước tiên, bạn chia tài liệu thành các chunk nhỏ hơn trong bước tiền xử lý. Sau đó, khi người dùng đặt câu hỏi, bạn tìm các chunk liên quan nhất đến câu hỏi đó và chỉ đưa chúng vào prompt.

Cách hoạt động như sau: nếu ai đó hỏi "Công ty này đối mặt với những rủi ro nào?", bạn sẽ tìm kiếm trong các chunk của mình, xác định phần "Yếu tố rủi ro" (Risk Factors) và chỉ đưa riêng chunk liên quan đó vào prompt.

## Lợi ích của RAG

- Claude có thể tập trung vào đúng phần nội dung liên quan nhất

- Mở rộng tốt cho các tài liệu cực kỳ lớn

- Hoạt động hiệu quả với nhiều tài liệu cùng lúc

- Prompt nhỏ hơn giúp tiết kiệm chi phí và chạy nhanh hơn

## Thách thức khi dùng RAG

- Đòi hỏi bước tiền xử lý để chia nhỏ tài liệu thành các chunk

- Cần có cơ chế tìm kiếm để xác định các chunk "liên quan"

- Các chunk được chọn có thể không chứa đầy đủ ngữ cảnh mà Claude cần

- Có nhiều cách chia nhỏ văn bản — đâu là phương pháp tốt nhất?

Ví dụ, bạn có thể chia tài liệu thành các phần có kích thước bằng nhau, hoặc tạo chunk dựa trên cấu trúc tài liệu như tiêu đề và các mục. Mỗi phương pháp đều có những đánh đổi riêng mà bạn cần cân nhắc cho trường hợp sử dụng cụ thể của mình.

## Khi nào nên sử dụng RAG

RAG đòi hỏi nhiều quyết định kỹ thuật và tốn nhiều công sức triển khai hơn so với việc chỉ đưa toàn bộ nội dung vào prompt. Bạn cần phân tích xem lợi ích mang lại có vượt trội hơn độ phức tạp đối với ứng dụng cụ thể của mình hay không. Kỹ thuật này đặc biệt hữu ích khi bạn làm việc với tài liệu rất lớn, nhiều tài liệu, hoặc khi cần tối ưu hóa chi phí và hiệu năng.

Điểm cốt lõi cần nắm là RAG đánh đổi sự đơn giản để lấy khả năng mở rộng và tính hiệu quả. Dù đòi hỏi nhiều công sức chuẩn bị ban đầu để triển khai đúng cách, kỹ thuật này cho phép bạn xử lý những tập tài liệu mà cách nhồi nhét toàn bộ nội dung vào prompt thông thường không thể nào giải quyết được.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong mô-đun này, chúng ta sẽ tìm hiểu chuyên sâu về một kỹ thuật gọi là Retrieval Augmented Generation, hay viết tắt là RAG. Riêng trong video này, tôi muốn giúp bạn nắm được một bức tranh thật rõ ràng về bản chất của RAG. Để bạn dễ hình dung, chúng ta sẽ cùng đi qua một ví dụ nhanh. Hãy tưởng tượng bạn có một tài liệu tài chính rất lớn, giống như tài liệu hiển thị ở phía bên phải. Tài liệu này có thể chứa lượng văn bản khổng lồ, dài từ khoảng một trăm cho đến một nghìn trang. Và chúng ta muốn hỏi Claude những câu hỏi rất cụ thể về các phần nội dung nhất định trong tài liệu đó. Chẳng hạn như: công ty này có những yếu tố rủi ro nào? Giả sử tài liệu này có chứa thông tin liên quan bên trong. Vậy vấn đề cốt lõi cần giải quyết ở đây là: làm thế nào để trích xuất thông tin từ tài liệu và đưa cho Claude nhằm giúp chúng ta trả lời câu hỏi? Tôi sẽ giới thiệu cho bạn hai cách khả dĩ để giải quyết bài toán này.

**[00:57]** Với phương án thứ nhất, chúng ta có thể lấy toàn bộ văn bản từ tài liệu và đặt thẳng vào trong một prompt, như bạn thấy ở phía bên phải. Tức là chúng ta yêu cầu Claude trả lời câu hỏi của người dùng, đưa câu hỏi đó vào, rồi lấy toàn bộ văn bản từ tài liệu và nhét cả vào prompt. Tuy nhiên, đây có lẽ không phải giải pháp tối ưu. Nó có thể hiệu quả, nhưng cũng có thể không. Cần lưu ý rằng lượng văn bản chúng ta có thể truyền cho Claude có một giới hạn cứng. Vì vậy, nếu tài liệu cực kỳ dài mà bạn lấy toàn bộ văn bản để nạp vào Claude, bạn có thể gặp lỗi ngay lập tức — đồng nghĩa giải pháp này hoàn toàn bất khả thi ngay từ đầu với những tài liệu quá dài. Vấn đề thứ hai là Claude sẽ hoạt động kém hiệu quả hơn đôi chút khi prompt ngày càng dài ra. Nếu bạn đưa một lượng văn bản khổng lồ vào prompt, Claude sẽ khó nắm bắt chính xác điều bạn muốn và khó trả lời câu hỏi hơn vì có quá nhiều thông tin bên trong prompt. Và cuối cùng, prompt càng lớn thì chi phí xử lý càng cao và thời gian xử lý cũng lâu hơn.

**[02:02]** Như vậy sẽ phát sinh cả gánh nặng về chi phí lẫn trải nghiệm người dùng, vì họ phải chờ đợi lâu hơn để nhận được câu trả lời. Tóm lại, phương án thứ nhất có thể dùng được trong vài tình huống, nhưng sẽ thất bại hoàn toàn ở những tình huống khác. Lúc này, hãy cùng xem xét phương án thứ hai. Phương án thứ hai phức tạp hơn một chút và gồm hai bước tách biệt. Ở bước một, chúng ta lấy toàn bộ văn bản từ tài liệu và chia nhỏ thành các chunk. Sau đó, mỗi khi người dùng đặt câu hỏi, ta vẫn đưa câu hỏi của họ vào prompt như trước, nhưng thực hiện thêm một bước phụ: xem xét thật kỹ câu hỏi của người dùng và tìm ra chunk văn bản có vẻ liên quan nhất đến câu hỏi đó.

**[02:47]** Trong trường hợp này, nếu người dùng hỏi công ty này đang đối mặt với những rủi ro nào, và chúng ta có ngay một chunk văn bản đề cập đến các yếu tố rủi ro, ta sẽ lấy chunk đó đưa vào prompt. Nhờ vậy, toàn bộ sự chú ý của Claude được dồn vào đúng một đoạn trích rất nhỏ trong tổng thể tài liệu tài chính. Và kỳ vọng là Claude sẽ trả lời câu hỏi tốt hơn hẳn so với lúc chúng ta nhồi toàn bộ nội dung tài liệu vào prompt. Phương án thứ hai này có những ưu điểm và nhược điểm rất rõ rệt. Về ưu điểm: thứ nhất, Claude chỉ cần tập trung vào phần nội dung liên quan. Thứ hai, cách này có thể mở rộng cho những tài liệu cực kỳ lớn với số lượng trang đồ sộ, và cũng hoạt động tốt khi bạn có nhiều tài liệu. Chúng ta có thể tách tất cả các tài liệu khác nhau thành từng chunk, rồi một lần nữa chỉ đưa những chunk liên quan đến câu hỏi của người dùng vào prompt. Kỹ thuật này thường giúp prompt gọn nhẹ hơn nhiều, đồng nghĩa thời gian chạy nhanh hơn và chi phí thấp hơn đáng kể. Tuy nhiên, phương án này

**[03:50]** cũng có những nhược điểm lớn. Trước hết, bản chất của nó phức tạp hơn nhiều. Bạn cần có một bước tiền xử lý để trích xuất toàn bộ văn bản từ tài liệu và chia thành các chunk. Chúng ta cũng phải xây dựng cách thức tìm kiếm qua toàn bộ các chunk này để lọc ra những phần liên quan nhất đến câu hỏi của người dùng, thậm chí còn phải định nghĩa thế nào là "liên quan" đến câu hỏi. Khi đã tìm được các chunk liên quan và đưa vào prompt, cũng không có gì đảm bảo chúng chứa toàn bộ ngữ cảnh mà Claude thực sự cần để trả lời câu hỏi. Chẳng hạn, nếu người dùng hỏi công ty đối mặt với rủi ro gì mà ta chỉ đưa vào phần yếu tố rủi ro, ta có thể bỏ sót một phần quan trọng khác của tài liệu — chẳng hạn phần định hướng chiến lược — nơi một số rủi ro đó được đề cập theo một cách nào đó. Và cuối cùng, có rất nhiều cách khác nhau để chia nhỏ văn bản; chẳng hạn ta có thể lấy toàn bộ nội dung tài liệu rồi chia thành các phần có kích thước bằng nhau.

**[04:44]** Hoặc chúng ta có thể duyệt qua tài liệu, tìm tất cả các tiêu đề khác nhau này và quy ước rằng với mỗi tiêu đề, ta sẽ tạo một chunk mới. Như vậy, ta có thể có chunk một, rồi chunk hai, và chunk ba ở đâu đó phía dưới này. Có rất nhiều cách khác nhau để định nghĩa thế nào là một chunk. Vì thế, chúng ta cần thực hiện một chút đánh giá để quyết định kỹ thuật nào phù hợp nhất cho ứng dụng cụ thể của mình. Như bạn có thể đoán ra, lựa chọn số hai chính là RAG — tức Retrieval Augmented Generation (tạo sinh tăng cường truy xuất). Như chúng ta vừa thảo luận, RAG có nhiều ưu điểm lớn nhưng cũng đi kèm không ít nhược điểm lớn. Có rất nhiều thách thức kỹ thuật xoay quanh phương pháp này. Nó đòi hỏi một bước tiền xử lý. Chúng ta cũng phải xây dựng một cơ chế tìm kiếm nào đó để tìm ra những chunk liên quan.

**[05:25]** Chúng ta phải chia nhỏ (chunk) các tài liệu. Nhìn chung, khối lượng công việc nhiều hơn hẳn so với lựa chọn số một. Vì vậy, bất cứ khi nào cân nhắc triển khai RAG trong một ứng dụng, chúng ta thực sự cần phân tích kỹ tất cả các bước khác nhau này và xác định xem liệu nó có phù hợp với use case cụ thể của mình hay không. Được rồi, vậy là bây giờ chúng ta đã có cái nhìn rất tổng quan về bản chất của RAG. Hãy cùng bắt đầu xem xét cách triển khai thực tế của quy trình này ngay sau đây.

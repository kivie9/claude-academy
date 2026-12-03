# 7.2 — Chiến lược chia nhỏ văn bản

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 7:** RAG và Agentic Search
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287776
- **Bản tiếng Anh gốc:** [`02-text-chunking-strategies.en.md`](./02-text-chunking-strategies.en.md)

---

Chia nhỏ văn bản (text chunking) là một trong những bước quan trọng nhất khi xây dựng pipeline RAG (Retrieval Augmented Generation). Cách bạn tách tài liệu ảnh hưởng trực tiếp đến chất lượng của toàn bộ hệ thống. Một chiến lược chunking kém có thể dẫn đến việc đưa ngữ cảnh không liên quan vào các prompt của bạn, khiến AI trả lời sai hoàn toàn.

Hãy xem xét ví dụ sau: bạn có một tài liệu gồm các phần về nghiên cứu y khoa và kỹ thuật phần mềm. Nếu bạn chia chunk không tốt, một người dùng hỏi "Năm nay các kỹ sư đã sửa bao nhiêu bug?" có thể nhận lại thông tin về nghiên cứu y khoa thay vì kỹ thuật phần mềm, chỉ vì phần y khoa tình cờ có từ "bug" trong một ngữ cảnh khác.

Đây là lý do vì sao việc chọn đúng chiến lược chunking lại quan trọng đến vậy. Hãy cùng khám phá ba cách tiếp cận chính.

## Chunking theo kích thước (Size-Based Chunking)

Chunking theo kích thước là cách tiếp cận đơn giản nhất — bạn chia văn bản thành các chuỗi có độ dài bằng nhau. Nếu bạn có một tài liệu dài 325 ký tự, bạn có thể tách nó thành ba chunk, mỗi chunk khoảng 108 ký tự.

Phương pháp này dễ triển khai và hoạt động với mọi loại tài liệu, nhưng có những nhược điểm rõ ràng:

- Từ bị cắt ngang giữa câu

- Các chunk mất đi ngữ cảnh quan trọng từ phần văn bản xung quanh

- Tiêu đề mục có thể bị tách rời khỏi nội dung của nó

Để khắc phục các vấn đề này, bạn có thể thêm phần chồng lấp (overlap) giữa các chunk. Điều này có nghĩa là mỗi chunk sẽ bao gồm một số ký tự từ các chunk lân cận, giúp cung cấp ngữ cảnh tốt hơn và đảm bảo giữ trọn vẹn từ ngữ cũng như câu văn.

Dưới đây là một cách triển khai cơ bản:

```
def chunk_by_char(text, chunk_size=150, chunk_overlap=20):
chunks = []
start_idx = 0

while start_idx < len(text):
end_idx = min(start_idx + chunk_size, len(text))
chunk_text = text[start_idx:end_idx]
chunks.append(chunk_text)

start_idx = (
end_idx - chunk_overlap if end_idx < len(text) else len(text)
)

return chunks
```

## Chunking theo cấu trúc (Structure-Based Chunking)

Chunking theo cấu trúc chia văn bản dựa trên cấu trúc tự nhiên của tài liệu — như tiêu đề, đoạn văn và các mục. Cách này hoạt động rất tốt khi bạn có những tài liệu được định dạng chuẩn như file Markdown.

Với một tài liệu Markdown, bạn có thể tách dựa trên các dấu hiệu tiêu đề:

```
def chunk_by_section(document_text):
pattern = r"\n## "
return re.split(pattern, document_text)
```

Cách tiếp cận này mang lại cho bạn những chunk sạch sẽ và giàu ý nghĩa nhất vì mỗi chunk đại diện cho một mục hoàn chỉnh. Tuy nhiên, nó chỉ hiệu quả khi bạn có thể đảm bảo về cấu trúc của tài liệu. Nhiều tài liệu thực tế ở dạng văn bản thuần hoặc PDF không có các dấu hiệu phân tách cấu trúc rõ ràng.

## Chunking theo ngữ nghĩa (Semantic-Based Chunking)

Chunking theo ngữ nghĩa là cách tiếp cận tinh vi nhất. Bạn chia văn bản thành từng câu, sau đó sử dụng xử lý ngôn ngữ tự nhiên để xác định mức độ liên quan giữa các câu liên tiếp. Bạn xây dựng các chunk từ những nhóm câu có liên quan với nhau.

Phương pháp này tốn kém về mặt tính toán nhưng tạo ra các chunk phù hợp nhất. Nó đòi hỏi khả năng hiểu ý nghĩa của từng câu riêng lẻ và phức tạp hơn để triển khai so với các chiến lược khác.

## Chunking theo câu (Sentence-Based Chunking)

Một giải pháp trung hòa thiết thực là chia chunk theo câu. Bạn tách văn bản thành từng câu riêng lẻ bằng biểu thức chính quy (regular expression), rồi nhóm chúng thành các chunk có hoặc không có phần overlap:

```
def chunk_by_sentence(text, max_sentences_per_chunk=5, overlap_sentences=1):
sentences = re.split(r"(?<=[.!?])\s+", text)

chunks = []
start_idx = 0

while start_idx < len(sentences):
end_idx = min(start_idx + max_sentences_per_chunk, len(sentences))
current_chunk = sentences[start_idx:end_idx]
chunks.append(" ".join(current_chunk))

start_idx += max_sentences_per_chunk - overlap_sentences

if start_idx < 0:
start_idx = 0

return chunks
```

## Lựa chọn chiến lược phù hợp

Lựa chọn của bạn phụ thuộc hoàn toàn vào trường hợp sử dụng (use case) và mức độ đảm bảo về cấu trúc tài liệu:

- Theo cấu trúc: Cho kết quả tốt nhất khi bạn kiểm soát được định dạng tài liệu (như các báo cáo nội bộ của công ty)

- Theo câu: Là giải pháp trung hòa tốt cho hầu hết các tài liệu văn bản

- Theo kích thước: Là phương án dự phòng đáng tin cậy nhất, hoạt động với mọi loại nội dung, bao gồm cả mã nguồn

Chunking theo kích thước có overlap thường là lựa chọn ưu tiên trong môi trường production vì tính đơn giản, đáng tin cậy và hoạt động được với mọi loại tài liệu. Tuy có thể không cho kết quả hoàn hảo, nó vẫn tạo ra các chunk hợp lý một cách nhất quán và không làm gián đoạn pipeline của bạn.

Hãy nhớ rằng: không có một chiến lược chunking nào là "tốt nhất" cho mọi trường hợp. Cách tiếp cận phù hợp phụ thuộc vào tài liệu cụ thể, trường hợp sử dụng của bạn, và sự đánh đổi bạn sẵn sàng chấp nhận giữa độ phức tạp khi triển khai với chất lượng chunk.

#### Tải xuống

- [001_chunking.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287776) *(tải từ trang bài học)*

- [report.md](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287776) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này và vài video tiếp theo, chúng ta sẽ bắt đầu tự triển khai quy trình RAG tùy chỉnh của riêng mình qua một loạt các notebook khác nhau. Trước tiên, chúng ta sẽ tập trung vào việc tạo ra một thiết lập RAG cơ bản và đơn giản nhất có thể, rồi sau đó bổ sung thêm các bước khác theo thời gian. Nhắc lại một chút thì để đơn giản hóa tối đa, một pipeline RAG điển hình trông như thế này: chúng ta lấy một tài liệu nguồn, tách nó thành các chunk văn bản, rồi mỗi khi người dùng đặt câu hỏi, chúng ta tìm một chunk văn bản liên quan, đưa vào prompt, và về cơ bản toàn bộ quy trình chỉ có vậy. Vì thế bước đầu tiên của toàn bộ luồng này là lấy tài liệu nguồn và chia nhỏ thành các chunk văn bản. Tin hay không thì tùy, quá trình lấy một tài liệu và tách thành các chunk riêng biệt lại là một trong những bước phức tạp hơn cả trong toàn bộ pipeline RAG. Đơn giản là vì cách chúng ta chia chunk tài liệu có tác động rất lớn đến chất lượng của pipeline RAG. Và tôi muốn đưa ra cho bạn một ví dụ ngay lập tức để giúp bạn hiểu tại sao lại như vậy. Hãy nhìn vào tài liệu nguồn này. Nó chỉ có vài dòng ngắn ngủi, đại diện cho một dạng báo cáo nào đó của công ty chẳng hạn. Và chỉ cần đọc lướt

**[01:04]** qua thật nhanh, chúng ta có thể thấy nhìn chung có ba phần chính. Chúng ta có một tiêu đề, một phần về nghiên cứu y khoa, và sau đó là một phần về kỹ thuật phần mềm. Hiện có nhiều cách để chúng ta chia tài liệu này thành các chunk riêng biệt, nhưng tôi sẽ gợi ý một cách. Giả sử cứ mỗi dòng riêng biệt trong tài liệu này, chúng ta tạo thành một chunk riêng. Như vậy chúng ta sẽ có khoảng năm chunk tách biệt giống như những gì bạn thấy ngay tại đây. Bây giờ nếu bạn xem xét từng chunk khác nhau này, bạn sẽ nhận ra một điều rất thú vị. Chunk văn bản thứ ba ngay tại đây hoàn toàn nói về nghiên cứu y khoa. Đó là chủ đề của đoạn văn bản này. Nó nằm bên trong phần nghiên cứu y khoa. Nhưng nó lại chứa từ "bug". Vậy nên ở góc độ tổng quan, nếu bạn chỉ liếc qua riêng đoạn này, trông nó gần như đang nói về kỹ thuật phần mềm, chỉ vì nó có chứa từ "bug". Và tương tự, ở dưới đây, chúng ta có phần kỹ thuật phần mềm, và bên trong nó lại có cụm từ "infection vectors" (tác nhân lây nhiễm). "Infection vectors" nghe giống một thuật ngữ y khoa hơn một chút. Vậy một lần nữa, chúng ta có một phần nói về kỹ thuật phần mềm, nhưng ngôn từ bên trong nó lại hơi giống về nghiên cứu y khoa.

**[02:05]** Bây giờ chúng tôi muốn bạn nghĩ xem chuyện gì sẽ xảy ra nếu chúng ta lấy các chunk này và đưa vào pipeline RAG của mình. Hãy tưởng tượng một người dùng hỏi một câu đại loại như: năm nay các kỹ sư đã sửa bao nhiêu bug? Lúc này nhiệm vụ của chúng ta trong pipeline RAG sẽ là tìm ra những chunk văn bản liên quan nhất đến câu hỏi của người dùng. Chà, người dùng có nhắc đến "bug". Vậy nên thoáng nhìn qua, chunk văn bản ngay tại đây có vẻ rất liên quan, chỉ vì nó chứa từ "bug". Do đó chúng ta có thể quyết định lấy chunk văn bản này và thêm nó làm ngữ cảnh vào prompt tổng thể. Và như bạn có thể nhận ra ngay lập tức, đây là một sai lầm nghiêm trọng.

**[02:43]** Người dùng muốn tìm hiểu một thông tin về kỹ thuật phần mềm từ bản báo cáo. Vậy nên chắc chắn chúng ta muốn lấy phần này, nhưng kết quả lại lấy nhầm sang thông tin về nghiên cứu y khoa. Đây là một ví dụ cho thấy chiến lược chunking có thể dễ dàng gây ra những lỗi lớn và chèn các ngữ cảnh rất tệ vào prompt của bạn. Vì vậy, để giải quyết vấn đề này, chúng ta sẽ dành nhiều thời gian suy nghĩ về cách lấy tài liệu nguồn ban đầu và chia nhỏ nó thành các chunk văn bản khác nhau. Trong video này, chúng ta sẽ tìm hiểu ba chiến lược hay phương pháp chunking khác nhau để chia tài liệu thành các chunk văn bản riêng biệt, mỗi phương pháp đều có một đặc điểm hoặc kỹ thuật riêng nhằm giải quyết vấn đề chúng ta vừa thấy. Cụ thể, chúng ta sẽ thảo luận về chunking theo kích thước (size-based), theo cấu trúc (structure-based) và theo ngữ nghĩa (semantic-based).

**[03:27]** Chiến lược đầu tiên chúng ta sẽ tìm hiểu là chunking theo kích thước. Đây là cách chúng ta lấy tài liệu lớn ban đầu — tức một khối văn bản lớn — rồi chia đều nó thành một số chuỗi có độ dài bằng nhau. Cho đến nay đây là kỹ thuật dễ triển khai nhất, và ở một góc độ nào đó, có lẽ cũng là kỹ thuật bạn sẽ gặp thường xuyên nhất trong các hệ thống triển khai thực tế (production). Vậy hãy cùng xem cách thực hiện chunking theo kích thước. Với chunking theo kích thước, chúng ta sẽ lấy tài liệu gốc và chia nó thành một số lượng chuỗi có độ dài xấp xỉ nhau. Trong trường hợp cụ thể của chúng ta, tài liệu nguồn có khoảng 325 ký tự. Vì vậy chúng ta có thể quyết định một cách hoàn toàn tùy ý là chia nó thành ba chunk riêng biệt. Điều đó có nghĩa là mỗi chunk sẽ dài khoảng 108 ký tự.

**[04:09]** Vì vậy, chúng ta có thể lấy 108 ký tự đầu tiên đưa vào chunk 1, 108 ký tự tiếp theo đưa vào chunk 2, và cứ lặp lại như vậy cho toàn bộ tài liệu. Đây là một kỹ thuật rất đơn giản, nhưng ngay lập tức nó bộc lộ một nhược điểm lớn. Đó là mỗi chunk nhiều khả năng sẽ chứa một số từ bị cắt dở bên trong. Bạn có thể thấy ngay chunk đầu tiên có từ "significant" bị cắt dở. Trong chunk đầu tiên chỉ còn "significant key.", rồi phần kết của từ đó lại nằm ở chunk tiếp theo. Ngoài ra, mỗi chunk còn bị thiếu ngữ cảnh. Chẳng hạn, chunk thứ ba ở dưới đây đáng tiếc là không bao gồm tiêu đề mục nằm ngay phía trên nó. Trong khi tiêu đề mục đó lẽ ra đã cung cấp rất nhiều ngữ cảnh về điều mà đoạn văn bản này thực sự đang đề cập. Vì thế, để giải quyết vấn đề phát sinh ngay lập tức khi bạn dùng size-based chunking (chia chunk theo kích thước), chúng ta có thể áp dụng chiến lược overlap (chồng lấn).

**[04:58]** Chiến lược overlap là cách chúng ta vẫn chia chunk theo kích thước, nhưng đồng thời lấy thêm một phần chồng lấn từ các chunk lân cận. Chẳng hạn, chúng ta có chunk 1 ban đầu ở đây, nhưng có thể quyết định lấy thêm một số ký tự từ chunk kế tiếp bên dưới. Trong trường hợp này, ta có thể lấy nốt phần còn lại của từ "significant" cùng với phần cuối của cả câu đó. Nhờ vậy, ta sẽ thu được một chunk trông như thế này và có ý nghĩa đầy đủ hơn một chút. Còn với chunk 2, phần thân chính vẫn là vùng này, nhưng chúng ta sẽ lấy thêm một đoạn chồng lấn gồm một số ký tự ở trước và sau chunk đó. Với chiến lược này, chúng ta sẽ có một lượng văn bản bị lặp lại đáng kể. Ví dụ, trong trường hợp này, phần "section 1 medical research" xuất hiện trong chunk thứ hai, đồng thời cũng đã nằm trong chunk đầu tiên.

**[05:44]** Như vậy tuy có sự trùng lặp văn bản, nhưng điểm cộng ở đây là nhìn chung mỗi chunk văn bản đều có thêm ngữ cảnh. Loại chiến lược tiếp theo mà bạn sẽ thấy là structure-based chunking (chia chunk dựa trên cấu trúc). Đây là cách chúng ta chia nhỏ văn bản dựa trên cấu trúc tổng thể của tài liệu. Chẳng hạn, ta có thể tìm các tiêu đề, đoạn văn hoặc các mục lớn và dùng chúng làm ranh giới phân tách cho từng chunk. Việc triển khai chiến lược chia chunk này với tài liệu của chúng ta sẽ rất dễ dàng vì tài liệu được viết bằng cú pháp Markdown. Ta biết điều đó vì ở đây có các dấu thăng, cụ thể là hai dấu thăng cho mỗi mục. Vì vậy, ta có thể tìm các ký hiệu dấu thăng này và quy ước rằng mỗi khi gặp ký hiệu đó nghĩa là một mục hoàn toàn mới đang bắt đầu. Ta có thể dễ dàng viết một đoạn code để tự động tách chuỗi dựa trên hai ký tự dấu thăng. Kết quả thu được sẽ là các mục có cấu trúc khá chuẩn chỉnh, như những gì bạn thấy ngay tại đây. Nghe thì có vẻ là một chiến lược tuyệt vời, nhưng đáng tiếc là thực tế lại không thường xuyên thuận lợi như vậy.

**[06:39]** Trong nhiều trường hợp, bạn sẽ phải xử lý đầu vào là những tài liệu hoàn toàn không được định dạng bằng cú pháp Markdown. Chúng có thể chỉ là các tệp PDF thuần túy chứa văn bản thô, và khi đó bạn sẽ không có sẵn những mục được phân định rõ ràng như vậy. Vì thế, một lần nữa, dù đây có vẻ là một kỹ thuật rất hay, việc triển khai nó có thể rất thách thức, đặc biệt nếu bạn không có bất kỳ đảm bảo nào về cấu trúc của các tài liệu khác nhau. Chiến lược chia chunk cuối cùng mà chúng ta sẽ thảo luận là semantic-based chunking (chia chunk dựa trên ngữ nghĩa). Ở đây, bạn có thể lấy toàn bộ văn bản, tách thành các câu hoặc các đoạn, rồi dùng một kỹ thuật xử lý ngôn ngữ tự nhiên nào đó để xác định mức độ liên quan giữa các câu liền kề nhau.

**[07:17]** Sau đó, bạn sẽ gộp các nhóm câu hoặc đoạn có liên quan với nhau thành từng chunk. Như bạn có thể thấy ngay qua phần mô tả, đây chắc chắn là một kỹ thuật nâng cao hơn hẳn, nên chúng ta sẽ không đi sâu vào phần triển khai thực tế. Lý do duy nhất tôi nhắc đến nó là để làm rõ rằng thực tế không có một số lượng cố định, hữu hạn các chiến lược chia chunk nào cả. Có vô số cách khác nhau để chúng ta quyết định phân chia văn bản của mình. Vì vậy, việc lựa chọn phương pháp nào thực sự phụ thuộc vào trường hợp sử dụng cụ thể của bạn và những gì được đảm bảo về cấu trúc của các tài liệu bạn cần xử lý. Trước khi chuyển sang phần tiếp theo, tôi muốn cùng bạn xem qua một ví dụ rất nhanh. Tôi đã chuẩn bị sẵn một Jupyter notebook có cài đặt ba chiến lược chia chunk khác nhau bên trong. Bạn hãy tìm notebook có tên 001 chunking. Đồng thời, hãy đảm bảo bạn tải xuống tệp report.md đi kèm và đặt nó trong cùng thư mục với notebook đó. Tệp report.md này chứa một báo cáo mẫu hư cấu nhỏ mà chúng ta sẽ dùng cho mục đích kiểm thử khi tìm hiểu cách triển khai một RAG pipeline. Vậy thì

**[08:20]** bên trong đây, bạn sẽ thấy một vài cell khác nhau. Cell đầu tiên chứa một ví dụ triển khai cho chunk by character (chia chunk theo ký tự). Đây là cách triển khai dựa trên chiến lược theo kích thước, trong đó ta sẽ chia văn bản thành các chuỗi có độ dài bằng nhau và có một phần chồng lấn nhất định. Bạn sẽ thấy các tham số truyền vào gồm có văn bản, kích thước của mỗi chunk và độ dài phần chồng lấn (chunk overlap). Nhắc lại, đó chính là số lượng ký tự mà chúng ta muốn lấy thêm ở hai phía của chunk. Cell tiếp theo minh họa cách chúng ta có thể chia chunk theo câu (chunk by sentence). Ý tưởng rất tương tự, nhưng lúc này tôi dùng biểu thức chính quy (regular expression) để tách văn bản thành từng câu riêng lẻ, và sau đó mỗi chunk sẽ được tạo thành từ một số lượng câu nhất định, kèm theo tùy chọn có thêm một phần chồng lấn nhỏ ở mỗi phía.

**[09:03]** Và cuối cùng, nếu có những đảm bảo thực sự chắc chắn về cấu trúc tài liệu cũng như nội dung chính xác của nó, chúng ta có thể thử dùng chunk by section (chia chunk theo mục) — một ví dụ của chia chunk dựa trên cấu trúc. Trong ví dụ này, code sẽ tìm ký tự xuống dòng, theo sau là hai dấu thăng và một khoảng trắng. Đó sẽ là tiêu chí phân tách của chúng ta. Nhờ vậy, phần tóm tắt điều hành (executive summary) sẽ trở thành chunk đầu tiên — à, về mặt kỹ thuật thì là chunk thứ hai, vì phần trên này mới là chunk đầu tiên. Nhưng sau đó ta sẽ lấy được toàn bộ nội dung trong phần tóm tắt điều hành kéo dài xuống tận phần mục lục, nơi bắt đầu chunk tiếp theo. Rồi chunk kế nữa sẽ là phần phương pháp luận (methodology), tiếp theo là mục một, v.v. Cách này mang lại định dạng tốt nhất cho mỗi chunk vì mỗi chunk sẽ bao gồm chính xác một mục, nhưng nó thực sự chỉ hiệu quả khi ta có sự đảm bảo về cấu trúc của tài liệu. Chúng ta biết nó là Markdown, và biết rằng chuỗi xuống dòng, hai dấu thăng, khoảng trắng đó chỉ xuất hiện khi bắt đầu một mục mới. Bây giờ hãy kiểm thử nhanh từng cách này. Quay lại notebook của tôi, tôi sẽ kéo xuống cell cuối cùng và thử nghiệm chunk by character trước. Vậy

**[10:07]** tôi sẽ mở tệp lên và lấy toàn bộ văn bản bên trong ra. Tôi sẽ chia chunk theo ký tự rồi in ra từng chunk kèm một đường phân cách nhỏ giữa chúng. Bây giờ tôi chạy đoạn code đó, và thấy rằng chúng ta nhận được chunk đầu tiên ở đây, chunk thứ hai, v.v. Và ngay lập tức, bạn có thể thấy các thiết lập mặc định không tạo ra các chunk thực sự tốt. Thiết lập mặc định là độ dài chunk 150 với phần overlap là 20. Trong trường hợp này, mỗi chunk không mang lại quá nhiều ý nghĩa. Chẳng hạn, câu ngay tại đây thực sự giúp ích được gì cho chúng ta? Và liệu ta có thể dùng nó để trả lời câu hỏi nào của người dùng không? Chắc là không rồi. Vì vậy, chúng ta có thể quyết định thay đổi mạnh các thiết lập mặc định ở đây. Chẳng hạn, tôi muốn độ dài chunk là 500 với phần overlap là 150. Hãy xem liệu điều đó có mang lại kết quả khá hơn một chút không. Được rồi, kết quả này đã khá hơn trước một chút. Bây giờ tôi bắt đầu thấy sự hình thành của các mục riêng lẻ thực thụ cung cấp cho chúng ta một lượng thông tin nhất định. Bạn cũng sẽ nhanh chóng nhận thấy các phần chồng lấn. Ví dụ như tôi có thể thấy cụm "addressing complex challenges".

**[11:10]** Hóa ra cụm từ đó lại nằm chính xác trong chunk ngay phía trên. Đó là một ví dụ về phần chồng lặp (overlapping) mà chúng ta nhận được. Được rồi, tiếp theo hãy thử chiến lược thứ hai của chúng ta: chia chunk theo câu (chunk by sentence). Một lần nữa, mình sẽ giữ nguyên các tham số mặc định. Cách này thực sự có vẻ khá hiệu quả. Theo mặc định, nó sẽ chia mỗi chunk gồm 5 câu với 1 câu overlap. Ở đây chúng ta đang dùng regular expression để tách từng câu, nên có thể có những trường hợp câu không được tách chính xác. Nhưng thoạt nhìn thì kết quả này trông khá ổn. Mỗi chunk dường như đều cung cấp một lượng thông tin vững chắc. Và cuối cùng, chúng ta có thể thử chiến lược chia chunk theo mục (chunk by section).

**[11:52]** Bây giờ hãy chạy thử đoạn này. Chúng ta có thể thấy chunk đầu tiên sẽ không chứa nhiều thông tin hữu ích, nhưng mọi thứ sau đó thì thực sự rất tốt, vì mỗi lần chúng ta lấy được chính xác trọn vẹn một phần duy nhất. Mình nhận được riêng phần tóm tắt tổng quan (executive summary), rồi đến mục lục, tiếp theo là phần một, phần hai, phần ba, v.v. Một lần nữa, việc bạn chọn chiến lược nào phụ thuộc hoàn toàn vào bản chất của tài liệu và mức độ đảm bảo về mặt cấu trúc của nó. Với tài liệu của chúng ta, chia chunk theo mục trông rất tuyệt vời. Nhưng nếu chúng ta dự kiến nhận vào các tài liệu do người dùng cung cấp — nơi không có gì đảm bảo về định dạng của từng tài liệu — thì về lâu dài, việc chia chunk theo mục có lẽ sẽ không hiệu quả. Trong trường hợp đó, chúng ta có thể chuyển sang phương án dự phòng là chia chunk theo câu. Tuy nhiên, ngay cả cách này cũng có thể không hoạt động tốt lắm. Ví dụ, hãy tưởng tượng chúng ta đang cố chia chunk cho mã nguồn do người dùng cung cấp chẳng hạn.

**[12:43]** Nếu chúng ta cố gắng tách mã nguồn thành từng câu riêng lẻ, rất có thể sẽ gặp phải hàng loạt kết quả ngoài ý muốn, bởi vì trong code thường xuất hiện dấu chấm ở những vị trí rất bất ngờ. Vì vậy, điều đó có nghĩa là chúng ta chỉ cần quay về giải pháp tiêu chuẩn lâu đời và đáng tin cậy nhất: chia chunk theo ký tự (chunk by character). Chia chunk theo ký tự không đảm bảo sẽ cho bạn kết quả tốt nhất, nhưng nó sẽ hoạt động ổn định trong phần lớn trường hợp và cho ra kết quả khá hợp lý.

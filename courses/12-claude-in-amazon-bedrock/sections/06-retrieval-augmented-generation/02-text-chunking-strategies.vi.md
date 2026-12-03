# 6.2 — Chiến lược chia nhỏ văn bản

- **Khóa học:** Claude với Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276782
- **Bản tiếng Anh gốc:** [`02-text-chunking-strategies.en.md`](./02-text-chunking-strategies.en.md)

---

Chia nhỏ văn bản (text chunking) là một trong những bước quan trọng nhất khi xây dựng pipeline RAG (Retrieval Augmented Generation). Cách bạn tách tài liệu ảnh hưởng trực tiếp đến chất lượng của toàn bộ hệ thống. Một chiến lược chunking kém có thể dẫn đến việc đưa ngữ cảnh không liên quan vào các prompt của bạn, khiến AI trả lời sai hoàn toàn.

Hãy xem xét ví dụ sau: bạn có một tài liệu gồm các phần về nghiên cứu y khoa và kỹ thuật phần mềm. Nếu bạn chia chunk không tốt, một người dùng hỏi "Năm nay các kỹ sư đã sửa bao nhiêu bug?" có thể nhận lại thông tin về nghiên cứu y khoa thay vì kỹ thuật phần mềm, chỉ vì phần y khoa tình cờ có từ "bug" trong một ngữ cảnh khác.

Điều này cho thấy lý do vì sao chiến lược chunking (chia nhỏ văn bản) lại quan trọng đến vậy. Mục tiêu là tạo ra các chunk vừa duy trì được tính mạch lạc về mặt ngữ nghĩa, vừa cung cấp ngữ cảnh hữu ích khi được truy xuất.

## Ba chiến lược chunking chính

Có ba hướng tiếp cận chính để chia văn bản thành các chunk:

- Dựa trên kích thước (Size-based): Chia văn bản thành các chuỗi có độ dài bằng nhau

- Dựa trên cấu trúc (Structure-based): Tách dựa theo cấu trúc tài liệu (tiêu đề, đoạn văn, các mục)

- Dựa trên ngữ nghĩa (Semantic-based): Nhóm các câu hoặc phần liên quan lại với nhau bằng các kỹ thuật NLP

## Chunking theo kích thước (Size-Based Chunking)

Chunking dựa trên kích thước là cách tiếp cận đơn giản nhất. Bạn chỉ cần chia tài liệu thành các chunk có số lượng ký tự hoặc số từ gần bằng nhau. Cách này dễ triển khai và hoạt động ổn định trên nhiều loại tài liệu khác nhau.

Tuy nhiên, cách tiếp cận này có những nhược điểm rõ rệt:

- Từ bị cắt ngang giữa câu

- Các chunk mất đi ngữ cảnh quan trọng từ phần văn bản xung quanh

- Nội dung liên quan có thể bị tách rời sang nhiều chunk khác nhau

## Thêm phần chồng lấp (Overlap)

Để giải quyết vấn đề thiếu ngữ cảnh, bạn có thể áp dụng chiến lược chồng lấp (overlap). Mỗi chunk sẽ bao gồm một số ký tự từ các chunk lân cận, giúp bổ sung ngữ cảnh và đảm bảo thông tin quan trọng không bị mất tại ranh giới giữa các chunk.

Dù cách này tạo ra một phần nội dung trùng lặp, sự đánh đổi này thường rất xứng đáng nhờ ngữ cảnh của mỗi chunk được cải thiện rõ rệt.

## Chunking theo cấu trúc (Structure-Based Chunking)

Khi tài liệu của bạn có định dạng nhất quán (như Markdown với các tiêu đề rõ ràng), chunking dựa trên cấu trúc có thể mang lại kết quả rất tốt. Bạn tách văn bản theo các thành phần cấu trúc như tiêu đề, tạo ra các chunk khớp với bố cục tự nhiên của tài liệu.

Cách này hoạt động rất hiệu quả với các tài liệu được định dạng tốt, nhưng đòi hỏi cấu trúc tài liệu phải được đảm bảo. Nó sẽ không hoạt động ổn định với các file văn bản thuần túy (plain text) hoặc tài liệu có định dạng thiếu nhất quán.

## Ví dụ triển khai

Dưới đây là ba hàm chunking thực tế mà bạn có thể triển khai:

### Chunking theo ký tự (Character-Based)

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

### Chunking theo câu (Sentence-Based)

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

### Chunking theo mục (Section-Based)

```
def chunk_by_section(document_text):
pattern = r"\n## "
return re.split(pattern, document_text)
```

## Chọn chiến lược phù hợp

Việc lựa chọn chiến lược chunking phụ thuộc hoàn toàn vào trường hợp sử dụng (use case) cụ thể của bạn:

- Theo ký tự: Phương án dự phòng đáng tin cậy nhất, hoạt động với mọi loại tài liệu

- Theo câu: Cân bằng tốt giữa ngữ cảnh và ý nghĩa đối với văn bản thông thường

- Theo mục: Cho kết quả xuất sắc khi bạn có các tài liệu được cấu trúc rõ ràng

Đối với tài liệu do người dùng tải lên và không có đảm bảo về định dạng, chunking theo ký tự thường là lựa chọn an toàn nhất. Với tài liệu nội bộ có cấu trúc tốt, chunking theo mục có thể mang lại kết quả vượt trội. Chunking theo câu hoạt động tốt với hầu hết các văn bản văn xuôi nhưng có thể gặp khó khăn với mã nguồn hoặc tài liệu kỹ thuật sử dụng dấu chấm theo những cách không thông thường.

Hãy nhớ rằng chunking thường là một quá trình lặp đi lặp lại để cải thiện. Hãy bắt đầu với một cách tiếp cận đơn giản, kiểm thử trên các tài liệu và trường hợp sử dụng cụ thể của bạn, rồi tinh chỉnh dần dựa trên chất lượng kết quả thu được từ hệ thống RAG.

#### Tải xuống

- [001_chunking.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276782) *(tải từ trang bài học)*

- [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276782) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này và một vài video tiếp theo, chúng ta sẽ bắt đầu triển khai quy trình RAG tùy chỉnh của riêng mình thông qua một loạt notebook khác nhau. Trước tiên, chúng ta sẽ tập trung xây dựng thiết lập RAG cơ bản và đơn giản nhất có thể, sau đó mới bổ sung thêm các bước xử lý theo thời gian. Để nhắc lại, nếu nói một cách thật đơn giản, một pipeline RAG điển hình sẽ trông như thế này: chúng ta lấy một tài liệu nguồn, chia nó thành các chunk văn bản; sau đó mỗi khi người dùng đặt câu hỏi, chúng ta tìm các chunk văn bản liên quan, đưa vào prompt, và về cơ bản toàn bộ quy trình là như vậy. Như vậy, bước đầu tiên của toàn bộ luồng này là lấy tài liệu nguồn và chia nhỏ thành các chunk văn bản. Tin hay không thì tùy, quá trình lấy một tài liệu rồi chia thành các chunk riêng biệt lại là một trong những bước phức tạp nhất của cả pipeline RAG, đơn giản vì cách chúng ta chunk tài liệu có tác động rất lớn đến chất lượng của pipeline RAG.

**[00:50]** Và tôi muốn đưa cho bạn một ví dụ ngay để bạn hiểu vì sao lại như vậy. Hãy nhìn vào tài liệu nguồn này. Nó chỉ gồm vài dòng ngắn, đại diện cho một dạng báo cáo công ty hay tài liệu tương tự. Đọc lướt qua thật nhanh, ta có thể thấy có ba phần chính: một tiêu đề, một mục về nghiên cứu y khoa, và một mục về kỹ thuật phần mềm. Có rất nhiều cách để chia tài liệu này thành các chunk riêng biệt, nhưng tôi sẽ thử đề xuất một cách: với mỗi dòng tách biệt trong tài liệu này, ta sẽ tạo thành một chunk riêng. Khi đó ta sẽ có khoảng năm chunk riêng biệt như bạn thấy ở đây.

**[01:26]** Giờ nếu xem xét từng chunk khác nhau này, bạn sẽ nhận ra một điều rất thú vị. Chunk văn bản thứ ba ở đây hoàn toàn nói về nghiên cứu y khoa — đó là chủ đề của đoạn văn bản này, nằm trong mục nghiên cứu y khoa — nhưng nó lại chứa từ "bug" (lỗi/vi khuẩn). Vì vậy ở góc độ tổng quan, nếu chỉ liếc qua riêng đoạn này, trông nó gần như đang nói về kỹ thuật phần mềm, chỉ vì có chứa từ "bug". Tương tự, ở bên dưới, chúng ta có mục kỹ thuật phần mềm, và bên trong nó lại có cụm từ "infection vectors" (véc-tơ lây nhiễm). "Infection vectors" nghe giống thuật ngữ y khoa hơn. Một lần nữa, chúng ta có một mục nói về kỹ thuật phần mềm, nhưng ngôn từ bên trong lại mang hơi hướng nghiên cứu y khoa.

**[02:05]** Bây giờ hãy nghĩ xem điều gì sẽ xảy ra nếu ta lấy các chunk này và đưa vào pipeline RAG của mình. Giả sử người dùng hỏi một câu đại loại như: các kỹ sư đã sửa được bao nhiêu bug trong năm nay? Nhiệm vụ của chúng ta trong pipeline RAG là tìm ra những chunk văn bản liên quan nhất đến câu hỏi của người dùng. Vì người dùng có nhắc đến "bug", nên thoạt nhìn, chunk văn bản ở đây có vẻ liên quan chỉ vì nó chứa từ "bug". Thế là ta có thể chọn lấy chunk văn bản này và đưa vào làm ngữ cảnh trong prompt tổng thể. Và như bạn có thể thấy ngay, đây là một sai sót rất lớn.

**[02:43]** Người dùng muốn tìm hiểu thông tin về kỹ thuật phần mềm từ báo cáo. Vì vậy lẽ ra ta phải lấy được mục này, nhưng lại lấy nhầm sang nội dung về nghiên cứu y khoa. Đây là một ví dụ cho thấy chiến lược chunking kém có thể dễ dàng gây ra sai sót lớn và chèn ngữ cảnh rất tệ vào prompt của bạn. Do đó, để giải quyết vấn đề này, chúng ta sẽ dành nhiều thời gian cân nhắc cách chia tài liệu nguồn ban đầu thành các chunk văn bản khác nhau. Trong video này, chúng ta sẽ tìm hiểu ba chiến lược hay phương pháp chunking khác nhau để chia tài liệu thành các chunk riêng biệt, mỗi cách đều có đặc điểm hoặc kỹ thuật nhằm khắc phục vấn đề ta vừa thấy.

**[03:22]** Chúng ta sẽ thảo luận về chunking dựa trên kích thước (size-based), dựa trên cấu trúc (structure-based) và dựa trên ngữ nghĩa (semantic-based). Phương pháp đầu tiên là chunking dựa trên kích thước. Ở đây ta lấy toàn bộ tài liệu lớn — tức một khối văn bản lớn — và chia nó thành một số chuỗi có độ dài bằng nhau. Đây là kỹ thuật dễ triển khai nhất, và có lẽ cũng là kỹ thuật bạn sẽ thấy phổ biến nhất trong các hệ thống triển khai thực tế (production). Hãy xem chunking dựa trên kích thước hoạt động như thế nào. Với cách này, ta lấy tài liệu gốc và chia thành một số chuỗi có độ dài ít nhiều bằng nhau. Trong trường hợp cụ thể này, ta có một tài liệu nguồn dài khoảng 325 ký tự. Ta có thể tùy ý quyết định chia nó thành 3 chunk riêng biệt, nghĩa là mỗi chunk sẽ dài khoảng 108 ký tự.

**[04:09]** Vậy ta có thể lấy 108 ký tự đầu tiên đưa vào chunk một, 108 ký tự tiếp theo đưa vào chunk hai, và cứ lặp lại như vậy cho toàn bộ tài liệu. Kỹ thuật này rất đơn giản, nhưng ngay lập tức bộc lộ một nhược điểm lớn: mỗi chunk nhiều khả năng sẽ chứa một số từ bị cắt ngang. Bạn có thể thấy ngay chunk đầu tiên có từ "significant" bị cắt ngang — chunk đầu chỉ còn lại phần "significant key", rồi phần cuối của từ mới nằm ở chunk kế tiếp. Ngoài ra, mỗi chunk còn bị thiếu ngữ cảnh. Ví dụ, chunk thứ ba ở dưới đây đáng tiếc là không bao gồm tiêu đề mục nằm ngay phía trên nó, trong khi tiêu đề mục đó lẽ ra đã cung cấp rất nhiều ngữ cảnh cho biết đoạn văn bản này thực sự đang nói về điều gì.

**[04:51]** Để giải quyết vấn đề nảy sinh ngay lập tức khi bạn sử dụng size-based chunking (chia chunk theo kích thước), chúng ta có thể áp dụng chiến lược overlap (gối đầu). Với chiến lược overlap, bạn vẫn chia chunk theo kích thước, nhưng đồng thời lấy thêm một phần nội dung gối đầu từ các chunk lân cận. Ví dụ, chúng ta có chunk 1 ban đầu ngay tại đây, và bạn có thể quyết định lấy thêm một vài ký tự từ chunk kế tiếp bên dưới. Trong trường hợp này, bạn có thể lấy nốt phần còn lại của từ significant cùng với phần cuối của toàn bộ câu đó. Kết quả thu được sẽ là một chunk như thế này, có ngữ nghĩa đầy đủ hơn một chút. Tương tự với chunk 2, phần nội dung chính vẫn nằm ở đoạn này, nhưng chúng ta sẽ lấy thêm phần gối đầu gồm một số ký tự từ cả trước lẫn sau chunk.

**[05:33]** Như vậy, với chiến lược này, kết quả sẽ có một lượng văn bản bị trùng lặp đáng kể. Ví dụ, trong trường hợp này, cụm "section one medical research" nằm trong chunk thứ hai nhưng cũng đã xuất hiện ở chunk đầu tiên. Dù có sự trùng lặp văn bản, mặt tích cực là nhìn chung mỗi chunk văn bản sẽ có thêm ngữ cảnh đi kèm. Chiến lược tiếp theo mà bạn sẽ gặp là structure-based chunking (chia chunk theo cấu trúc). Đây là cách chia văn bản dựa trên cấu trúc tổng thể của tài liệu. Bạn có thể tìm các tiêu đề, đoạn văn hoặc các mục chung để làm ranh giới phân tách cho từng chunk. Việc triển khai chiến lược chunking này với tài liệu của chúng ta sẽ rất dễ dàng vì tài liệu được viết bằng cú pháp Markdown.

**[06:13]** Chúng ta biết điều đó nhờ các ký hiệu dấu thăng ngay tại đây — hai dấu thăng cho mỗi mục. Vì thế, bạn có thể tìm các ký hiệu dấu thăng này và quy ước rằng mỗi khi gặp ký hiệu đó, nghĩa là một mục hoàn toàn mới đang bắt đầu. Bạn có thể dễ dàng viết một đoạn code để tự động tách văn bản theo các ký tự hai dấu thăng đó, và kết quả sẽ là các mục được định dạng khá chỉn chu, giống như những gì bạn thấy ở đây. Nghe thì có vẻ đây là một chiến lược tuyệt vời, nhưng đáng tiếc là thực tế không phải lúc nào cũng thuận lợi như vậy. Trong nhiều trường hợp, bạn sẽ phải nạp các tài liệu hoàn toàn không được định dạng bằng cú pháp Markdown. Chúng có thể là các tệp PDF thông thường chỉ chứa văn bản thuần túy, khi đó bạn sẽ không có được các mục được phân tách rõ ràng như thế.

**[06:53]** Do đó, một lần nữa, dù đây có vẻ là một kỹ thuật rất hay, việc triển khai nó lại có thể rất thách thức, đặc biệt khi bạn không có bất kỳ đảm bảo nào về cấu trúc của các tài liệu khác nhau. Chiến lược chunking cuối cùng mà chúng ta sẽ thảo luận là semantic-based chunking (chia chunk theo ngữ nghĩa). Với cách này, bạn lấy toàn bộ văn bản, tách thành các câu hoặc các đoạn, sau đó dùng một kỹ thuật xử lý ngôn ngữ tự nhiên nào đó để xác định mức độ liên quan giữa các câu liên tiếp. Tiếp theo, bạn ghép các nhóm câu hoặc đoạn có liên quan với nhau thành từng chunk. Như bạn có thể thấy ngay từ phần mô tả, đây chắc chắn là kỹ thuật nâng cao hơn hẳn, vì vậy chúng ta sẽ không đi sâu vào chi tiết cách triển khai thực tế.

**[07:31]** Lý do duy nhất tôi nhắc đến nó chỉ để làm rõ rằng thực sự không có một tập hợp hữu hạn cố định

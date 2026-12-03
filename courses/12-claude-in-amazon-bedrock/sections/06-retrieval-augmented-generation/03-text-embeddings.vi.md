# 6.3 — Text embeddings (Nhúng văn bản)

- **Khóa học:** Claude với Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276777
- **Bản tiếng Anh gốc:** [`03-text-embeddings.en.md`](./03-text-embeddings.en.md)

---

Sau khi chia tài liệu thành các chunk (đoạn văn bản), bước tiếp theo trong một pipeline RAG là tìm ra những chunk nào liên quan nhất đến câu hỏi của người dùng. Về bản chất, đây là một bài toán tìm kiếm — bạn cần duyệt qua toàn bộ các chunk văn bản và xác định những đoạn có liên quan đến điều người dùng đang hỏi.

## Tìm kiếm các chunk liên quan

Thách thức nằm ở việc xác định xem những chunk nào thực sự "liên quan" đến câu hỏi của người dùng. Việc này không đơn giản chỉ là khớp từ khóa — bạn cần hiểu được ý nghĩa và ngữ cảnh của cả câu hỏi lẫn các chunk.

Giải pháp phổ biến nhất là semantic search (tìm kiếm ngữ nghĩa), sử dụng text embedding để hiểu nội dung thực sự của từng đoạn văn bản thay vì chỉ tìm các từ khớp chính xác.

## Text Embedding là gì?

Một **text embedding** là dạng biểu diễn bằng số cho ý nghĩa chứa trong một đoạn văn bản. Bạn có thể hình dung đây là quá trình chuyển đổi từ ngữ và câu chữ sang một định dạng mà máy tính có thể xử lý bằng toán học.

Cách hoạt động như sau:

- Bạn đưa văn bản vào một embedding model (mô hình nhúng)

- Model trả về một danh sách dài các con số (thường gồm 1024 số)

- Mỗi con số đại diện cho một "điểm số" đánh giá một đặc tính nào đó của văn bản đầu vào

- Các con số nằm trong khoảng từ -1 đến +1

## Hiểu về các con số trong Embedding

Mỗi con số trong một embedding giống như điểm số cho một khía cạnh nào đó của văn bản. Dù chúng ta không biết chính xác từng vị trí đại diện cho điều gì, việc hình dung chúng như thước đo các đặc tính khác nhau sẽ rất hữu ích.

Ví dụ, một con số có thể chấm điểm "mức độ vui vẻ của văn bản", trong khi một con số khác đo lường "mức độ văn bản nói về đại dương". Điểm mấu chốt là chúng ta thực sự không biết mỗi con số đại diện cho gì — embedding model tự học các quy luật này trong quá trình huấn luyện và con người không thể diễn giải trực tiếp chúng.

## Tạo Embedding bằng code

Việc tạo embedding rất đơn giản. Dưới đây là quy trình cơ bản:

```
def generate_embedding(
text,
embedding_model_id="amazon.titan-embed-text-v2:0",
dimensions=1024,
normalize=True,
):
request_body = {
"inputText": text,
"dimensions": dimensions,
"normalize": normalize,
}

request_json = json.dumps(request_body)
response = client.invoke_model(
modelId=embedding_model_id,
body=request_json,
accept="application/json",
contentType="application/json",
)

response_body = json.loads(response.get("body").read())
return response_body["embedding"]
```

Khi bạn chạy hàm này trên một chunk văn bản, bạn sẽ nhận lại một danh sách gồm 1024 con số đại diện cho ý nghĩa ngữ nghĩa của đoạn văn bản đó.

Lưu ý rằng bạn có thể cần yêu cầu cấp quyền truy cập vào Titan embedding model trong AWS Bedrock console. Nếu phiên bản 2 chưa khả dụng, phiên bản 1 vẫn hoạt động tốt cho mục đích học tập.

## Tại sao Embedding lại quan trọng với RAG

Sức mạnh của embedding thể hiện rõ khi bạn nhận ra rằng những văn bản có nội dung tương đồng sẽ có các giá trị embedding gần giống nhau. Điều này có nghĩa là bạn có thể so sánh về mặt toán học giữa câu hỏi của người dùng và các chunk tài liệu để tìm ra những đoạn tương đồng nhất về mặt ngữ nghĩa — ngay cả khi chúng không dùng chung các từ giống hệt nhau.

Chính cách biểu diễn bằng số này giúp semantic search trở nên khả thi và hiệu quả hơn nhiều so với việc khớp từ khóa đơn thuần khi tìm kiếm ngữ cảnh liên quan trong các hệ thống RAG.

#### Tải xuống

- [002_embeddings.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276777) *(tải từ trang bài học)*

- [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276777) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Sau khi trích xuất một số chunk văn bản từ tài liệu nguồn, bước tiếp theo trong pipeline RAG của chúng ta là chờ người dùng gửi một câu hỏi hay một truy vấn nào đó. Và mỗi khi điều đó xảy ra, chúng ta cần xem xét tất cả các chunk văn bản khác nhau của mình để tìm ra một vài chunk có vẻ liên quan đến câu hỏi của người dùng, nhằm đưa chúng làm ngữ cảnh vào prompt. Quá trình tìm kiếm một số chunk văn bản liên quan đến câu hỏi của người dùng thoạt nghe có vẻ ẩn chứa rất nhiều sự phức tạp. Nhưng khi ngẫm kỹ lại, đây thực sự là một bài toán tìm kiếm. Chúng ta muốn lấy câu hỏi của người dùng, tìm kiếm qua tất cả các chunk khác nhau cho đến khi thấy những nội dung liên quan rồi đưa chúng ra theo một cách nào đó.

**[00:40]** Cách phổ biến nhất để triển khai việc này trong một pipeline RAG là xây dựng một hệ thống gọi là semantic search (tìm kiếm ngữ nghĩa). Semantic search sử dụng thứ gọi là text embedding để hiểu rõ hơn nội dung thực sự của từng chunk văn bản và tìm ra chunk liên quan nhất đến câu hỏi của người dùng. Bây giờ, chúng ta sẽ dành khá nhiều thời gian tập trung vào text embedding để thực sự hiểu chúng đang làm gì cho mình. Hãy cùng xem qua một vài sơ đồ nhé. Text embedding là một cách biểu diễn bằng số cho ý nghĩa chứa đựng trong một đoạn văn bản. Các text embedding này được tạo ra bởi một thứ gọi là embedding model. Chúng ta đưa văn bản vào embedding model, chẳng hạn như "I'm very happy today", và embedding model sẽ trả ra một danh sách dài các con số.

**[01:23]** Danh sách dài các con số đó chính là embedding của chúng ta. Các con số bên trong embedding có giá trị từ âm một đến dương một. Vậy câu hỏi đặt ra là, những con số này thực sự có ý nghĩa gì? Mỗi con số trong một embedding đại diện cho điểm số của một đặc tính nào đó thuộc văn bản đầu vào. Đây là chỗ dễ gây hơi bối rối vì tôi đang minh họa hai ý tưởng hơi mâu thuẫn nhau trong sơ đồ này. Để tôi giải thích cặn kẽ và thật rõ ràng cho bạn nhé. Trên thực tế, chúng ta không biết mỗi con số trong embedding thực sự gắn với đặc tính nào. Vì vậy, khi tôi gắn nhãn cho con số đầu tiên và nói: "Đây là điểm số thể hiện mức độ vui vẻ của văn bản", điều đó không hoàn toàn chính xác. Đơn giản là chúng ta không biết con số đầu tiên đó thực sự đại diện cho cái gì.

**[02:02]** Tuy nhiên, việc hình dung các con số theo cách đó lại rất hữu ích. Sẽ rất dễ hiểu nếu bạn tưởng tượng con số đầu tiên có thể là điểm số cho mức độ vui vẻ của văn bản, còn con số thứ hai thể hiện mức độ văn bản nói về trái cây, v.v. Một lần nữa, những nhãn này hoàn toàn là do tôi tự nghĩ ra và chúng ta thực sự không biết mỗi con số đại diện cho điều gì, nhưng tư duy về embedding theo cách này lại cực kỳ hữu ích. Đó chính là cách bạn nên hình dung từng con số này: chúng giống như điểm số cho các đặc tính khác nhau của văn bản đầu vào. Giờ thì chúng ta đã có hình dung sơ bộ về embedding, hãy quay trở lại notebook của mình. Chúng ta sẽ thử tạo một embedding và nắm rõ hơn những gì chúng có thể làm cho mình. Được rồi, quay lại đây, tôi đã mở một notebook mới tên là 002_embeddings.

**[02:44]** Bạn hãy nhớ mở notebook đó lên nhé. Ở ngay phần đầu trong này, tôi đang tạo một Bedrock client, giống như những gì chúng ta đã làm nhiều lần trước đây. Rồi xuống dưới một chút, tôi đã tạo một hàm tên là generate embedding. Đây là hàm mà chúng ta có thể gọi, truyền vào một đoạn văn bản, và nó sẽ gọi tới AWS Bedrock để tạo embedding cho chúng ta. Để sử dụng hàm này, tôi sẽ kéo xuống phía dưới. Và ở đây, điều đầu tiên tôi muốn lưu ý là bạn cần chỉ định một embedding model ID. Như tôi đã đề cập lúc nãy, có nhiều embedding model khác nhau, nên trong trường hợp này chúng ta muốn dùng một model rất cụ thể.

**[03:22]** Đó là Titan embed text V2. Có thể bạn chưa được cấp quyền truy cập mặc định vào model này. Nếu chưa, không sao cả. Bạn có thể vào Bedrock console để yêu cầu cấp quyền truy cập cho nó. Và nếu bạn vẫn chưa thể làm vậy, bạn hoàn toàn có thể dùng phiên bản một, cũng rất ổn. Với mục đích học tập của chúng ta, phiên bản một hoạt động tốt không kém gì phiên bản hai. Tiếp theo trong phần còn lại của notebook, tôi sẽ mở lại tệp report.md một lần nữa. Tôi sẽ chia nó thành các chunk theo từng phần (section), rồi truyền chunk đầu tiên vào hàm generate embedding. Hãy chạy thử xem chúng ta nhận lại được gì nhé. Vậy là chúng ta nhận được một danh sách khổng lồ các con số.

**[03:59]** Đây chính là từng giá trị embedding của chúng ta. Nếu cuộn xuống một chút, bạn sẽ thấy danh sách này kéo dài khá lâu. Theo mặc định, bạn sẽ nhận lại một danh sách embedding dài 1024 phần tử. Như bạn thấy đấy, việc tạo embedding cực kỳ dễ dàng và trực quan. Thực sự không có nhiều sự phức tạp ở đây. Vậy câu hỏi thực sự mà chúng ta cần hiểu không hẳn là làm thế nào để tạo ra một embedding, mà là embedding mang lại lợi ích gì cho chúng ta, và chúng hữu ích như thế nào trong pipeline RAG? Hãy nhớ rằng chúng ta bắt đầu tìm hiểu toàn bộ chủ đề này khi nói về semantic search. Vì vậy, chúng ta sẽ tạm dừng nhanh ở đây nhé.

**[04:36]** Chúng ta sẽ quay lại ngay sau đây, phác thảo toàn bộ pipeline RAG một cách chi tiết hơn. Và tôi sẽ chỉ cho bạn thấy embedding thực sự nằm ở đâu trong toàn bộ quy trình đó, cũng như tại sao ý tưởng biểu diễn một chunk văn bản dưới dạng toán học hay các con số lại hữu ích đến vậy.

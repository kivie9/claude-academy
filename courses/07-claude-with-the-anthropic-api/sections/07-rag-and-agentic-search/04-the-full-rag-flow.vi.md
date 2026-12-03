# 7.4 — Quy trình RAG hoàn chỉnh

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 7:** RAG và Agentic Search
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287764
- **Bản tiếng Anh gốc:** [`04-the-full-rag-flow.en.md`](./04-the-full-rag-flow.en.md)

---

Sau khi đã tìm hiểu những kiến thức cơ bản về RAG, chia nhỏ văn bản (text chunking) và embeddings, hãy cùng đi qua từng bước của toàn bộ pipeline RAG. Ví dụ này sẽ cho bạn thấy chính xác cách tất cả các thành phần này phối hợp với nhau để truy xuất thông tin liên quan và tạo câu trả lời.

## Bước 1: Chia nhỏ văn bản nguồn

Đầu tiên, chúng ta lấy tài liệu nguồn và chia nó thành các đoạn (chunk) dễ quản lý. Trong ví dụ này, chúng ta sẽ sử dụng hai đoạn văn bản đơn giản:

- Phần 1: Nghiên cứu Y khoa - "Năm nay chứng kiến những bước tiến đáng kể trong việc tìm hiểu về XDR-47, một 'bug' mà chúng ta chưa từng thấy trước đây."

- Phần 2: Kỹ thuật Phần mềm - "Bộ phận này đã dành nhiều nỗ lực để nghiên cứu các vector lây nhiễm (infection vectors) khác nhau trong các hệ thống phân tán của chúng ta"

## Bước 2: Tạo Embeddings

Tiếp theo, chúng ta chuyển đổi từng đoạn văn bản thành các embedding dạng số bằng một mô hình embedding. Để dễ hình dung hơn, hãy tưởng tượng chúng ta có một mô hình embedding hoàn hảo luôn trả về chính xác hai con số, và chúng ta biết rõ mỗi con số đại diện cho điều gì.

Trong mô hình giả định của chúng ta:

- Con số đầu tiên thể hiện mức độ văn bản nói về lĩnh vực y khoa

- Con số thứ hai thể hiện mức độ văn bản nói về kỹ thuật phần mềm

Với phần nghiên cứu y khoa, chúng ta có thể nhận được `[0.97, 0.34]` — tập trung rất mạnh vào y khoa nhưng có chút yếu tố phần mềm do xuất hiện từ "bug". Với phần kỹ thuật phần mềm, ta nhận được `[0.30, 0.97]` — nghiêng hẳn về phần mềm nhưng vẫn mang sắc thái y khoa từ cụm "infection vectors".

## Chuẩn hóa (Normalization)

API embedding thường thực hiện bước chuẩn hóa (normalization) để điều chỉnh độ lớn của mỗi vector về đúng 1.0. Bạn không cần bận tâm về phần toán học ở đây — việc này được xử lý tự động. Kết quả sẽ cho ra các vector đã chuẩn hóa như `[0.944, 0.331]` và `[0.295, 0.955]`.

Chúng ta có thể trực quan hóa các embedding này trên một đường tròn đơn vị (unit circle), trong đó mỗi điểm đại diện cho một đoạn văn bản.

## Bước 3: Lưu trữ trong Vector Database

Chúng ta lưu các embedding này vào vector database (cơ sở dữ liệu vector) — một loại cơ sở dữ liệu chuyên dụng được tối ưu hóa để lưu trữ, so sánh và tìm kiếm trên những danh sách số dài như các embedding của chúng ta.

Tại thời điểm này, chúng ta tạm dừng. Toàn bộ công việc từ đầu đến giờ là quá trình tiền xử lý được thực hiện trước. Bây giờ chúng ta chờ người dùng gửi truy vấn.

## Bước 4: Xử lý truy vấn của người dùng

Khi người dùng đặt một câu hỏi như "Tôi đang tò mò về công ty. Cụ thể, bộ phận kỹ thuật phần mềm đã làm gì trong năm nay?", chúng ta đưa truy vấn của họ qua chính mô hình embedding đó.

Truy vấn này được chuyển thành embedding có dạng như `[0.1, 0.89]` — điểm y khoa thấp, điểm kỹ thuật phần mềm cao. Sau khi chuẩn hóa, chúng ta thu được `[0.112, 0.993]`.

## Bước 5: Tìm các Embeddings tương đồng

Chúng ta gửi embedding truy vấn của người dùng tới vector database và yêu cầu tìm những embedding đã lưu trữ có độ tương đồng cao nhất.

Cơ sở dữ liệu trả về phần kỹ thuật phần mềm vì đó là kết quả khớp nhất với nội dung người dùng đã hỏi.

## Cách hoạt động của độ tương đồng: Cosine Similarity

Vector database sử dụng độ tương đồng cosine (cosine similarity) để xác định những embedding nào giống nhau nhất. Phép đo này tính giá trị cosine của góc giữa hai vector.

Các điểm chính về cosine similarity:

- Kết quả nằm trong khoảng từ -1 đến 1

- Giá trị gần 1 nghĩa là độ tương đồng cao

- Giá trị gần -1 nghĩa là rất khác biệt

- 0 nghĩa là vuông góc (không có mối liên hệ)

Trong ví dụ của chúng ta, cosine similarity giữa truy vấn của người dùng và đoạn kỹ thuật phần mềm là 0.983 — độ tương đồng rất cao. Trong khi đó, độ tương đồng với đoạn nghiên cứu y khoa chỉ là 0.398 — thấp hơn nhiều.

## Cosine Distance

Bạn sẽ thường thấy thuật ngữ "cosine distance" (khoảng cách cosine) trong tài liệu của các vector database. Giá trị này đơn giản được tính bằng `(1 - cosine similarity)`. Với cosine distance:

- Giá trị gần 0 nghĩa là độ tương đồng cao

- Giá trị càng lớn nghĩa là độ tương đồng càng thấp

Cách điều chỉnh này giúp các con số dễ diễn giải hơn trong nhiều ngữ cảnh.

## Bước 6: Tạo Prompt cuối cùng

Cuối cùng, chúng ta lấy câu hỏi của người dùng và đoạn văn bản liên quan nhất vừa tìm được, kết hợp chúng thành một prompt rồi gửi tới Claude để nhận câu trả lời.

Prompt có thể trông như sau:

```
Answer the user's question about the financial document.

<user_question>
How many bugs did engineers fix this year?
</user_question>

<report>
## Section 2: Software Engineering
This division dedicated significant effort to studying various infection vectors in our distributed systems
</report>
```

Và đó là toàn bộ pipeline RAG hoàn chỉnh! Hệ thống đã truy xuất thành công thông tin liên quan nhất dựa trên độ tương đồng ngữ nghĩa và cung cấp nó làm ngữ cảnh để tạo ra câu trả lời chính xác.

---

## Phụ đề / Lời giảng Video

**[00:00]** Ở phần này của học phần, tôi đã giới thiệu cho bạn cái nhìn tổng quan ở mức cao về cách pipeline RAG hoạt động. Chúng ta cũng đã nói sơ qua về chia nhỏ văn bản (text chunking) và làm quen bước đầu với text embeddings. Bây giờ, chúng ta sẽ gộp cả ba chủ đề này lại — tổng quan về quy trình RAG, text embeddings và text chunking — để hiểu thật sâu toàn bộ pipeline RAG. Chúng ta sẽ đi qua một ví dụ RAG hoàn chỉnh với rất nhiều chi tiết để nắm rõ từng bước một. Nào, hãy bắt đầu. Bước một, cũng như trước đây, chúng ta lấy một tài liệu nguồn và chia nó thành các đoạn văn bản riêng biệt. Trong ví dụ này, tôi giả sử mình chỉ có hai đoạn văn bản: phần một là nghiên cứu y khoa và phần hai là kỹ thuật phần mềm. Bước hai, chúng ta sẽ tạo embeddings cho từng đoạn văn bản này. Trong ví dụ này, hãy giả sử chúng ta có một mô hình embedding siêu hoàn hảo trong tưởng tượng. Mô hình embedding này có hai đặc điểm rất quan trọng. Thứ nhất, chúng ta giả sử nó luôn trả về các embedding có độ dài bằng hai, tức là chỉ gồm hai con số riêng biệt. Và chúng ta cũng giả sử rằng mình biết

**[01:03]** chính xác mỗi con số đó thực sự đang chấm điểm khía cạnh nào của văn bản nguồn. Hãy nhớ rằng trong thực tế không phải như vậy, nhưng trong kịch bản này, ta sẽ tưởng tượng mình biết rõ ý nghĩa của từng con số. Vậy ta quy ước con số thứ nhất thể hiện mức độ văn bản nói về lĩnh vực y khoa, và con số thứ hai thể hiện mức độ văn bản nói về kỹ thuật phần mềm. Với đoạn văn bản đầu tiên, khi tạo embedding cho nó, đoạn này chắc chắn đang nói về nghiên cứu y khoa. Vì vậy tôi có thể cho nó điểm khoảng 0.97 để thể hiện rằng đúng vậy, nội dung này nói rất nhiều về lĩnh vực y khoa. Ngoài ra nó cũng dùng từ "bug", vốn mang một chút sắc thái của kỹ thuật phần mềm, hơn nữa bản thân ngành y khoa cũng gắn khá chặt với kỹ thuật phần mềm. Do đó tôi sẽ cho nó điểm 0.344 về kỹ thuật phần mềm. Tiếp theo là đoạn văn bản thứ hai. Đoạn này chắc chắn nói về kỹ thuật phần mềm, nên tôi cho điểm 0.97 ở khía cạnh đó. Đồng thời nó cũng nhắc đến "infection vectors" (vector lây nhiễm), vốn mang sắc thái y khoa, nên tôi sẽ cho nó một điểm số y khoa nhỉnh lên một chút là 0.3. Sau khi đã tạo xong các embedding này, chúng ta sẽ đi qua

**[02:07]** thêm một bước toán học nhỏ nữa gọi là chuẩn hóa (normalization). Thực ra bạn không cần phải hiểu quá sâu về chuẩn hóa đâu. Trong đại đa số trường hợp, bước này đã được thực hiện sẵn bởi API embedding mà bạn đang dùng. Bước chuẩn hóa này sẽ co giãn độ lớn của mỗi cặp vector về 1.0. Và nếu bạn chưa quen với thuật ngữ đó thì hoàn toàn bình thường, đừng quá lo lắng. Chỉ cần hiểu rằng chúng ta thực hiện một điều chỉnh nhỏ lên độ lớn thực tế của mỗi con số. Một khi đã tạo xong và chuẩn hóa các embedding này, chúng ta có thể trực quan hóa chúng trên một biểu đồ như thế này. Trên biểu đồ này, tôi đã vẽ một đường tròn đơn vị, và mỗi điểm đại diện cho hai embedding của chúng ta sẽ nằm chính xác trên đường tròn vì ta đã chuẩn hóa độ dài của chúng về đúng bằng 1. Như vậy ta có phần kỹ thuật phần mềm ở phía trên này, còn phần nghiên cứu y khoa nằm ở bên đây. Bây giờ khi đã có các embedding này, hãy chuyển sang bước tiếp theo. Ở bước này, chúng ta sẽ đưa các embedding này vào lưu trữ bên trong thứ gọi là vector database. Đây là một loại cơ sở dữ liệu được tối ưu hóa cho việc lưu trữ, so sánh và tra cứu những danh sách số dài giống hệt như

**[03:11]** ...các embedding của chúng ta trông như thế nào. Tại thời điểm này, chúng ta tạm dừng một chút vì toàn bộ phần vừa rồi đều là công việc tiền xử lý được thực hiện từ trước. Vì vậy lúc này, ta chỉ việc chờ người dùng thực sự gửi một truy vấn (query) tới ứng dụng. Hãy hình dung rằng cuối cùng cũng có một người dùng truy cập vào ứng dụng và nhập câu hỏi hay truy vấn của họ vào chatbot hoặc giao diện tương tự. Chẳng hạn trong trường hợp này, câu hỏi của họ có thể là: "Tôi muốn tìm hiểu về công ty, cụ thể là bộ phận kỹ thuật phần mềm đã làm gì trong năm nay?" Lúc này, chúng ta sẽ lấy câu hỏi đó của người dùng và đưa qua chính mô hình embedding giả định lúc nãy. Trong kịch bản này, vì câu hỏi đề cập trực tiếp đến kỹ thuật phần mềm, tôi sẽ chấm cho nó điểm số 0.89 ở khía cạnh đó. Và vì nó cũng nhắc tới công ty — mà mảng kỹ thuật phần mềm ở đây lại có liên hệ phần nào với lĩnh vực y tế — tôi sẽ cho thêm một điểm số rất nhỏ về y tế là 0.1. Khi đã có embedding này, chúng ta sẽ lặp lại bước chuẩn hóa (normalization) như trước. Và cuối cùng, ta sẽ sử dụng đến vector...

**[04:16]** ...database. Chúng ta sẽ đưa truy vấn của người dùng vào vector database và yêu cầu nó tìm kiếm trong toàn bộ các vector đang lưu trữ để trả về vector có bản chất gần nhất với vector truy vấn này. Trong trường hợp của chúng ta, tôi kỳ vọng sẽ nhận lại được Phần 2 về kỹ thuật phần mềm, bởi đó chính là nội dung mà người dùng đang hỏi. Nhưng để tôi giải thích chính xác điều gì đang diễn ra bên trong vector database giúp nó trả về được kết quả sát nghĩa đến vậy. Chỗ này sẽ có một chút toán học, nhưng đừng lo, không quá phức tạp đâu. Khi chúng ta đặt truy vấn của người dùng lên biểu đồ này, về mặt trực quan ta có thể thấy ngay rằng nó nằm rất gần với kỹ thuật phần mềm. Với tư cách là con người, bạn và tôi chỉ cần nhìn vào biểu đồ là thấy ngay hai điểm này rõ ràng rất gần nhau — truy vấn của người dùng rất giống với chủ đề kỹ thuật phần mềm. Vì thế, hiển nhiên là nếu muốn tìm các chunk trong vector database có liên quan đến câu hỏi của người dùng, đây chính là chunk chúng ta cần.

**[05:13]** Tất nhiên, ở đây chúng ta đang làm việc với máy tính, và máy tính không hề vẽ ra một biểu đồ như thế này rồi nhìn vào đó để đoán. Đằng sau hậu trường có những phép tính thực sự đang diễn ra. Vậy hãy cùng xem chính xác phép tính đó là gì. Việc bạn nắm được điều này khá quan trọng, bởi sau này khi bắt tay vào sử dụng vector database, bạn sẽ gặp rất nhiều thuật ngữ gắn liền với phần toán học bên dưới đó. Để làm việc hiệu quả với vector database, bạn cần hiểu ít nhất ở mức cơ bản về phép toán này. Đó là lý do tôi muốn bạn nắm vững nó. Được rồi, đây là cái nhìn tổng quan về phép tính được thực hiện bên trong vector database của bạn. Để tìm ra những embedding nào giống với truy vấn của người dùng nhất, chúng ta cần tính một giá trị gọi là **cosine similarity** (độ tương đồng cosin). Đây là cosin của góc giữa vector truy vấn và từng embedding khác được lưu trong database. Như vậy, ta sẽ cần xác định góc A ngay tại đây rồi tính cosin của nó, và góc B ngay tại đây rồi tính cosin của nó. Công thức toán học được minh họa ở phía bên phải. Kết quả của phép tính này sẽ là một số nằm trong khoảng từ -1 đến 1. Nếu nhận được kết quả gần với 1,

**[06:17]** như trường hợp ngay tại đây, điều đó có nghĩa là ta đã tìm thấy một embedding rất giống với truy vấn của người dùng. Ngược lại, kết quả càng gần -1 nghĩa là embedding tìm được hoàn toàn không tương đồng với truy vấn của người dùng. Trong ví dụ của chúng ta, cosine similarity giữa truy vấn và chunk về kỹ thuật phần mềm là 0.983, cho thấy hai embedding này rất giống nhau. Đây chính là dấu hiệu cho biết ta nên lấy đoạn văn bản về kỹ thuật phần mềm đó để đưa vào prompt cùng với câu hỏi của người dùng. Trước khi đi tiếp, có một điểm nhỏ nữa ban đầu có thể hơi dễ gây nhầm lẫn, nhưng sẽ cực kỳ hữu ích sau này khi bạn làm việc với vector database. Trong rất nhiều tài liệu về vector database, bạn sẽ thấy người ta nhắc tới khái niệm **cosine distance** (khoảng cách cosin). Giá trị này khác với cosine similarity — nó được tính bằng 1 trừ đi cosine similarity. Sự điều chỉnh này thường được dùng chỉ để tạo ra một con số dễ diễn giải hơn. Với cosine distance, giá trị càng gần 0 có nghĩa là độ tương đồng càng lớn, còn giá trị càng lớn hơn thì độ tương đồng càng thấp.

**[07:19]** Một lần nữa, đây là điều bạn sẽ gặp rất thường xuyên trong tài liệu của các vector database, nên hãy lưu ý phân biệt mỗi khi thấy hai thuật ngữ cosine distance và cosine similarity. Giờ thì khi đã hiểu sơ lược về phần toán học này ở mức tổng quan, hãy quay lại mạch chính. Một khi đã tìm được chunk văn bản có độ tương đồng cao với câu hỏi của người dùng, chúng ta sẽ đưa câu hỏi của người dùng vào prompt, đồng thời chèn thêm chunk văn bản liên quan nhất vừa tìm được vào prompt đó. Sau đó, ta gửi prompt này tới Claude. Và đó là toàn bộ quy trình một cách cực kỳ chi tiết. Bây giờ bạn đã nắm được mọi thứ từ đầu đến cuối, bao gồm các công nghệ vận hành đằng sau và cả một phần toán học nền tảng, chúng ta sẽ bắt đầu triển khai quy trình này trong một notebook ngay sau đây.

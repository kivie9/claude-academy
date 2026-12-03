# 6.4 — Quy trình RAG hoàn chỉnh

- **Khóa học:** Claude với Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276774
- **Bản tiếng Anh gốc:** [`04-the-full-rag-flow.en.md`](./04-the-full-rag-flow.en.md)

---

Sau khi đã nắm được các kiến thức cơ bản về RAG, chia nhỏ văn bản (text chunking) và embedding, hãy cùng đi qua từng bước của một quy trình RAG hoàn chỉnh. Ví dụ chi tiết này sẽ giúp bạn thấy chính xác cách các thành phần phối hợp với nhau trong thực tế.

## Bước 1: Chia nhỏ văn bản nguồn

Đầu tiên, chúng ta lấy tài liệu nguồn và chia nó thành các đoạn (chunk) dễ quản lý. Trong ví dụ này, chúng ta sẽ sử dụng hai đoạn văn bản đơn giản:

- Phần 1: Nghiên cứu Y khoa - "Năm nay chứng kiến những bước tiến đáng kể trong việc tìm hiểu về XDR-47, một 'bug' mà chúng ta chưa từng thấy trước đây."

- Phần 2: Kỹ thuật Phần mềm - "Bộ phận này đã dành nhiều nỗ lực để nghiên cứu các vector lây nhiễm (infection vectors) khác nhau trong các hệ thống phân tán của chúng ta"

## Bước 2: Tạo Embedding

Tiếp theo, ta chuyển đổi từng đoạn văn bản (text chunk) thành các embedding dạng số. Để dễ hình dung, hãy giả sử ta có một mô hình embedding lý tưởng luôn trả về chính xác hai con số và ta biết rõ ý nghĩa của từng con số đó:

Trong mô hình giả định của chúng ta:

- Số thứ nhất: Mức độ nội dung nói về lĩnh vực y khoa

- Số thứ hai: Mức độ nội dung nói về kỹ thuật phần mềm

Như vậy, phần nghiên cứu y khoa sẽ có embedding là `[0.97, 0.34]` — đậm tính y khoa và có phần liên quan đến phần mềm do xuất hiện từ "bug". Phần kỹ thuật phần mềm nhận được `[0.30, 0.97]` — tập trung chủ yếu vào phần mềm, nhưng cụm "infection vectors" lại mang hàm ý y khoa.

## Chuẩn hóa (Normalization)

Trước khi được lưu trữ, các embedding này sẽ trải qua quá trình chuẩn hóa (normalization) để đưa độ lớn của mỗi vector về mức 1.0. Quá trình này thường được embedding API tự động xử lý, nhưng bạn cần nắm được rằng bước này có diễn ra.

Sau khi chuẩn hóa, các embedding của ta trở thành `[0.944, 0.331]` và `[0.295, 0.955]`. Ta có thể trực quan hóa chúng trên một đường tròn đơn vị, nơi mỗi điểm đều nằm chính xác trên viền đường tròn.

## Bước 3: Lưu trữ vào Vector Database

Các embedding đã chuẩn hóa sẽ được lưu vào một **vector database** (cơ sở dữ liệu vector) — loại cơ sở dữ liệu chuyên dụng được tối ưu cho việc lưu trữ, so sánh và tìm kiếm trên những danh sách số dài như các embedding của chúng ta.

Tại thời điểm này, chúng ta tạm dừng. Toàn bộ công việc từ đầu đến giờ là quá trình tiền xử lý được thực hiện trước. Bây giờ chúng ta chờ người dùng gửi truy vấn.

## Bước 4: Xử lý truy vấn của người dùng

Khi người dùng đặt một câu hỏi như "Tôi đang tò mò về công ty. Cụ thể, bộ phận kỹ thuật phần mềm đã làm gì trong năm nay?", chúng ta đưa truy vấn của họ qua chính mô hình embedding đó.

Truy vấn này được chuyển thành embedding `[0.1, 0.89]` — điểm y khoa thấp, điểm kỹ thuật phần mềm cao. Sau khi chuẩn hóa, nó trở thành `[0.112, 0.993]`.

## Bước 5: Tìm các Embeddings tương đồng

Bây giờ ta yêu cầu vector database: "Hãy tìm embedding đã lưu gần với embedding truy vấn này của người dùng nhất." Cơ sở dữ liệu sẽ trả về phần kỹ thuật phần mềm vì đây là phần có độ tương đồng cao nhất.

## Cách hoạt động của độ tương đồng: Cosine Similarity

Vector database sử dụng độ tương đồng cosine (cosine similarity) để xác định những embedding nào giống nhau nhất. Phép đo này tính giá trị cosine của góc giữa hai vector.

Các điểm chính về cosine similarity:

- Kết quả nằm trong khoảng từ -1 đến 1

- Giá trị gần 1 nghĩa là rất giống nhau

- Giá trị gần 0 nghĩa là vuông góc (không liên quan)

- Giá trị gần -1 nghĩa là hoàn toàn trái ngược

Phép tính này sử dụng công thức tích vô hướng (dot product): `cos(a) = (A · B) / (||A|| · ||B||)`

Trong ví dụ này, truy vấn của người dùng có độ tương đồng cosine (cosine similarity) là 0.983 với đoạn kỹ thuật phần mềm và chỉ 0.398 với đoạn nghiên cứu y khoa. Rõ ràng đoạn kỹ thuật phần mềm phù hợp hơn hẳn.

## Cosine Distance

Bạn sẽ thường gặp khái niệm "cosine distance" (khoảng cách cosine) trong tài liệu của các vector database. Đây đơn giản là `1 - cosine similarity`, giúp tạo ra một con số dễ diễn giải hơn, trong đó:

- Giá trị gần 0 nghĩa là độ tương đồng cao

- Giá trị càng lớn nghĩa là độ tương đồng càng thấp

## Bước 6: Xây dựng Prompt cuối cùng

Cuối cùng, ta lấy câu hỏi của người dùng và đoạn văn bản liên quan nhất vừa tìm được, rồi kết hợp chúng thành một prompt gửi cho Claude:

Prompt này bao gồm cả câu hỏi của người dùng lẫn ngữ cảnh liên quan từ tài liệu, giúp Claude đưa ra câu trả lời chính xác dựa trên thông tin cụ thể trong cơ sở tri thức của bạn.

## Toàn bộ quy trình

Đó là toàn bộ quy trình RAG từ đầu đến cuối:

- Chia nhỏ tài liệu nguồn thành các đoạn (chunk)

- Tạo embedding cho mỗi chunk

- Lưu trữ các embedding vào vector database

- Khi người dùng đặt câu hỏi, tạo embedding cho truy vấn đó

- Tìm các embedding đã lưu có độ tương đồng cao nhất bằng cosine similarity

- Đưa các đoạn văn bản liên quan vào cùng câu hỏi của người dùng trong một prompt

- Gửi prompt đã được bổ sung ngữ cảnh này cho Claude để nhận câu trả lời

Hiểu rõ quy trình này cùng nền tảng toán học phía sau sẽ giúp bạn làm việc hiệu quả với các vector database và dễ dàng gỡ lỗi khi hệ thống RAG không trả về kết quả như mong đợi.

---

## Phụ đề / Lời giảng Video

**[00:00]** Đến đây trong học phần này, tôi đã giới thiệu cho bạn cái nhìn tổng quan về cách quy trình RAG hoạt động. Chúng ta cũng đã nói sơ qua về việc chia nhỏ văn bản (text chunking) và làm quen đôi chút với text embedding. Giờ đây, chúng ta sẽ kết hợp cả ba chủ đề này — tổng quan quy trình RAG, text embedding và text chunking — để hiểu tường tận toàn bộ quy trình RAG. Chúng ta sẽ cùng đi qua một ví dụ RAG hoàn chỉnh thật chi tiết để nắm rõ từng bước một. Bắt đầu thôi nào. Bước một, giống như trước, ta lấy một tài liệu nguồn và chia nó thành các đoạn văn bản riêng biệt. Trong ví dụ này, tôi giả sử mình chỉ có hai đoạn văn bản thôi: phần một về nghiên cứu y khoa và phần hai về kỹ thuật phần mềm. Bước hai, ta tạo embedding cho từng đoạn văn bản này. Trong ví dụ này, hãy giả định rằng ta có một mô hình embedding giả tưởng cực kỳ hoàn hảo. Mô hình này có hai đặc điểm rất quan trọng. Thứ nhất, ta giả sử nó luôn trả về embedding có độ dài bằng 2, tức là chỉ gồm hai con số riêng biệt. Và ta cũng giả sử rằng mình biết chính xác mỗi

**[01:04]** con số thực sự đang chấm điểm khía cạnh nào của văn bản gốc. Hãy nhớ rằng trong thực tế thì không phải như vậy. Nhưng ở tình huống này, hãy tưởng tượng chúng ta biết chính xác từng con số đang đại diện cho điều gì. Ta sẽ quy ước con số thứ nhất thể hiện mức độ văn bản nói về lĩnh vực y khoa, còn con số thứ hai thể hiện mức độ nói về kỹ thuật phần mềm. Với đoạn văn bản đầu tiên, khi tạo embedding, nội dung này chắc chắn đang nói về nghiên cứu y khoa. Vì vậy tôi sẽ cho nó điểm khoảng 0.97, khẳng định chắc chắn rằng đoạn này đề cập rất nhiều đến lĩnh vực y khoa. Ngoài ra, nó còn dùng thuật ngữ "bug", vốn mang một chút sắc thái của kỹ thuật phần mềm. Thêm vào đó, bản thân ngành y khoa hiện nay cũng gắn khá chặt với kỹ thuật phần mềm. Vậy nên tôi sẽ cho nó điểm 0.34 về kỹ thuật phần mềm. Tiếp theo, với đoạn văn bản thứ hai, rõ ràng nó đang nói về kỹ thuật phần mềm, nên tôi sẽ cho nó điểm 0.97 cho khía cạnh đó.

**[01:54]** Và đoạn này cũng có nhắc đến "infection vectors", cụm từ mang sắc thái y khoa. Do đó, tôi cũng sẽ cho nó điểm y khoa nhỉnh hơn một chút là 0.3. Sau khi đã tạo xong các embedding này, ta sẽ thực hiện thêm một bước toán học nhỏ nữa gọi là chuẩn hóa (normalization). Thực ra bạn không cần phải hiểu quá sâu về bước chuẩn hóa này, vì trong phần lớn trường hợp, embedding API bạn sử dụng đã tự động làm sẵn việc này rồi. Bước chuẩn hóa sẽ co giãn độ lớn của mỗi cặp vector này về đúng bằng 1.0. Nếu bạn chưa quen với các thuật ngữ đó thì cũng hoàn toàn bình thường, đừng quá bận tâm. Chỉ cần hiểu đơn giản là ta sẽ điều chỉnh nhẹ độ lớn thực tế của từng con số. Khi đã tạo và chuẩn hóa các embedding xong, ta có thể trực quan hóa chúng trên một biểu đồ như thế này. Trên biểu đồ, tôi đã vẽ một đường tròn đơn vị, và mỗi điểm đại diện cho hai embedding đó đều sẽ nằm chính xác trên đường tròn vì ta đã chuẩn hóa độ dài của chúng về đúng bằng 1. Vậy là ta có phần kỹ thuật phần mềm ở phía trên đây, còn phần nghiên cứu y khoa nằm ở

**[02:55]** đằng này. Bây giờ khi đã có các embedding này, ta sẽ chuyển sang bước tiếp theo. Ở bước này, ta đưa các embedding vào lưu trữ trong thứ gọi là vector database. Đây là loại cơ sở dữ liệu được tối ưu để lưu trữ, so sánh và tra cứu những danh sách số dài giống hệt như các embedding của chúng ta. Tới đây, ta tạm dừng lại một chút, vì tất cả những việc vừa rồi đều là bước tiền xử lý được thực hiện trước. Lúc này, ta chỉ việc chờ người dùng thực sự gửi một truy vấn tới ứng dụng của mình. Hãy hình dung đến một lúc nào đó, cuối cùng cũng có người dùng truy cập vào ứng dụng và gõ câu hỏi hoặc truy vấn của họ vào chatbot chẳng hạn. Trong trường hợp này, giả sử câu hỏi của họ là: "Tôi tò mò về công ty, cụ thể là bộ phận kỹ thuật phần mềm đã làm được gì trong năm nay?" Lúc này, ta sẽ lấy câu hỏi của người dùng và đưa qua chính mô hình embedding giả tưởng đó. Trong tình huống này, vì câu hỏi của người dùng hỏi cụ thể về kỹ thuật phần mềm, tôi sẽ cho nó điểm là 0.89. Và vì nó cũng đề cập đến

**[03:58]** ...của công ty, và vì kỹ thuật phần mềm cũng có chút liên quan đến lĩnh vực y tế nên mình sẽ chấm thêm một điểm y tế rất nhỏ là 0.1. Giờ khi đã có embedding này rồi, chúng ta sẽ đi qua lại bước chuẩn hóa (normalization) đó một lần nữa. Và cuối cùng, chúng ta sẽ sử dụng đến vector database của mình. Chúng ta sẽ lấy truy vấn của người dùng, đưa vào vector database và yêu cầu: hãy tìm kiếm trong toàn bộ các vector đang lưu trữ bên trong và trả về vector có bản chất gần nhất với vector này. Vì vậy trong trường hợp này, mình kỳ vọng sẽ nhận lại được phần Kỹ thuật phần mềm (Software Engineering), vì đó chính là điều người dùng đã hỏi ở đây.

**[04:36]** Nhưng hãy để mình giải thích chính xác điều gì đang diễn ra bên trong vector database giúp nó trả về được kết quả liên quan mật thiết như vậy. Được rồi, sẽ có một chút toán học ở đây, nhưng đừng lo, không quá nhiều đâu. Khi chúng ta lấy truy vấn của người dùng và đưa lên biểu đồ này, ta có thể thấy ngay về mặt trực quan là truy vấn của người dùng nằm rất gần mục Software Engineering. Với tư cách là con người, bạn và mình có thể nhìn vào biểu đồ này và nói: ồ đúng rồi, rõ ràng hai điểm này rất gần nhau. Truy vấn của người dùng rất tương đồng với Software Engineering. Vì thế hiển nhiên là nếu muốn tìm vài chunk trong vector database có liên quan đến truy vấn của người dùng, thì đây chính là đoạn chúng ta cần. Nhưng tất nhiên, ở đây chúng ta đang dùng máy tính. Và máy tính không chỉ vẽ một biểu đồ như thế này rồi nhìn vào nó, mà thực sự có những phép tính toán đang diễn ra ở phía sau.

**[05:21]** Vậy hãy cùng xem xét chính xác phép tính đó là gì. Và việc bạn nắm được điều này khá là quan trọng, bởi vì khi bạn bắt đầu sử dụng các vector database, chúng sẽ dùng rất nhiều thuật ngữ gắn liền với phần toán học diễn ra phía sau này. Để làm việc hiệu quả với vector database, bạn cần hiểu ít nhất ở mức cơ bản về phần toán đó. Đó là lý do mình muốn bạn nắm được nó. Rồi, đây là cái nhìn tổng quan về phép toán đang được thực hiện bên trong vector database của bạn. Để tìm ra embedding nào tương đồng nhất với truy vấn của người dùng, chúng ta cần tính một đại lượng gọi là cosine similarity (độ tương đồng cosin). Đây là giá trị cos của góc tạo bởi vector truy vấn của người dùng và từng embedding khác được lưu trong database. Vậy nên ta sẽ tìm góc A ngay tại đây rồi tính cos của nó, và góc B ngay tại đây rồi tính cos của nó. Công thức toán cho phần này được hiển thị ở phía bên phải. Kết quả của phép tính này sẽ là một con số nằm trong khoảng từ -1 đến 1. Nếu nhận được kết quả gần với 1, giống như ngay tại đây, điều đó có nghĩa là ta đã tìm thấy một embedding rất tương đồng với truy vấn của người dùng.

**[06:22]** Kết quả càng gần -1 nghĩa là ta đã tìm thấy một embedding hoàn toàn không tương đồng với truy vấn của người dùng. Trong trường hợp của chúng ta, cosine similarity giữa truy vấn của người dùng và chunk về Software Engineering là 0.983, đồng nghĩa với việc hai embedding này rất giống nhau. Đây là dấu hiệu cho thấy chúng ta nên lấy đoạn văn bản chunk về Software Engineering đó và đưa nó vào prompt cùng với câu hỏi của người dùng. Trước khi đi tiếp, có thêm một điểm nhỏ nữa — lúc này nghe có thể hơi rối một chút, nhưng sẽ cực kỳ hữu ích sau này khi bạn bắt đầu làm việc với các vector database. Trong rất nhiều tài liệu về vector database, bạn sẽ thấy người ta nhắc đến một khái niệm gọi là cosine distance (khoảng cách cosin). Khái niệm này khác với cosine similarity. Nó được tính bằng 1 trừ đi cosine similarity — phép điều chỉnh này thường được thực hiện chỉ để cho ra một con số dễ diễn giải hơn.

**[07:10]** Với cosine distance, các giá trị gần 0 có nghĩa là mức độ tương đồng cao, còn giá trị lớn hơn mức đó nghĩa là mức độ tương đồng thấp hơn. Một lần nữa, đây là điều bạn sẽ bắt gặp rất thường xuyên trong tài liệu của các vector database. Vì vậy, hãy lưu ý mỗi khi bạn nhìn thấy hai thuật ngữ cosine distance và cosine similarity. Giờ thì khi đã hiểu sơ qua về phần toán học này ở mức tổng quan, hãy quay lại với luồng chính. Sau khi tìm được một đoạn văn bản (text chunk) có độ tương đồng cao với câu hỏi của người dùng, chúng ta sẽ lấy câu hỏi của người dùng đưa vào prompt, đồng thời lấy đoạn văn bản liên quan nhất vừa tìm được đưa vào prompt luôn. Sau đó, ta lấy prompt đó và gửi cho Claude. Và đó là toàn bộ quy trình một cách vô cùng chi tiết. Giờ khi đã hiểu mọi thứ từ đầu đến cuối cùng toàn bộ công nghệ phía sau và cả một chút toán học, hãy bắt đầu triển khai quy trình này bên trong một notebook ngay sau đây.

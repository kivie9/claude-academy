# 7.4 — Quy trình RAG hoàn chỉnh

- **Khóa học:** Claude trên Google Cloud · **Chương 7:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289190
- **Bản tiếng Anh gốc:** [`04-the-full-rag-flow.en.md`](./04-the-full-rag-flow.en.md)

---

Sau khi đã nắm được các kiến thức cơ bản về RAG, chia nhỏ văn bản (text chunking) và embedding, hãy cùng đi qua từng bước của một quy trình RAG hoàn chỉnh. Ví dụ chi tiết này sẽ giúp bạn thấy chính xác cách các thành phần phối hợp với nhau trong thực tế.

## Bước 1: Chia nhỏ văn bản nguồn

Đầu tiên, chúng ta lấy tài liệu nguồn và chia nó thành các đoạn (chunk) dễ quản lý. Trong ví dụ này, chúng ta sẽ sử dụng hai đoạn văn bản đơn giản:

- Phần 1: Nghiên cứu Y khoa - "Năm nay chứng kiến những bước tiến đáng kể trong việc tìm hiểu về XDR-47, một 'bug' mà chúng ta chưa từng thấy trước đây."

- Phần 2: Kỹ thuật Phần mềm - "Bộ phận này đã dành nhiều nỗ lực để nghiên cứu các vector lây nhiễm (infection vectors) khác nhau trong các hệ thống phân tán của chúng ta"

## Bước 2: Tạo Embedding

Tiếp theo, chúng ta chuyển đổi từng đoạn văn bản (chunk) thành các embedding dạng số. Để dễ hình dung hơn, hãy giả sử chúng ta có một mô hình embedding hoàn hảo luôn trả về chính xác hai con số, và chúng ta biết rõ mỗi con số đại diện cho điều gì:

Trong mô hình giả định của chúng ta:

- Số thứ nhất: Mức độ văn bản đề cập đến y học

- Số thứ hai: Mức độ nội dung nói về kỹ thuật phần mềm

Vì vậy, phần nghiên cứu y học nhận được `[0.97, 0.34]` - đậm tính y học, hơi liên quan đến phần mềm do có từ "bug". Phần kỹ thuật phần mềm nhận được `[0.30, 0.97]` - tập trung mạnh vào phần mềm, nhưng cụm "infection vectors" (vector lây nhiễm) lại mang sắc thái y học.

## Chuẩn hóa (Normalization)

Trước khi được lưu trữ, các embedding này sẽ trải qua quá trình chuẩn hóa (normalization) để đưa độ lớn của mỗi vector về 1.0. Quá trình này thường được embedding API của bạn tự động xử lý, nhưng bạn cần hiểu rõ bước này có diễn ra.

Sau khi chuẩn hóa, các embedding của chúng ta trở thành `[0.944, 0.331]` và `[0.295, 0.955]`. Chúng ta có thể trực quan hóa chúng trên một đường tròn đơn vị, nơi cả hai điểm đều nằm chính xác trên đường biên của đường tròn.

## Bước 3: Lưu trữ vào Vector Database

Các embedding đã chuẩn hóa sẽ được lưu vào một **vector database** (cơ sở dữ liệu vector) — loại cơ sở dữ liệu chuyên dụng được tối ưu cho việc lưu trữ, so sánh và tìm kiếm trên những danh sách số dài như các embedding của chúng ta.

Tại thời điểm này, chúng ta tạm dừng. Toàn bộ công việc từ đầu đến giờ là quá trình tiền xử lý được thực hiện trước. Bây giờ chúng ta chờ người dùng gửi truy vấn.

## Bước 4: Xử lý truy vấn của người dùng

Khi người dùng đặt một câu hỏi như "Tôi đang tò mò về công ty. Cụ thể, bộ phận kỹ thuật phần mềm đã làm gì trong năm nay?", chúng ta đưa truy vấn của họ qua chính mô hình embedding đó.

Truy vấn này được chuyển thành embedding `[0.1, 0.89]` — điểm y khoa thấp, điểm kỹ thuật phần mềm cao. Sau khi chuẩn hóa, nó trở thành `[0.112, 0.993]`.

## Bước 5: Tìm các Embeddings tương đồng

Bây giờ ta yêu cầu vector database: "Hãy tìm embedding đã lưu gần với embedding truy vấn này của người dùng nhất." Cơ sở dữ liệu sẽ trả về phần kỹ thuật phần mềm vì đây là phần có độ tương đồng cao nhất.

Nhưng làm thế nào cơ sở dữ liệu xác định được điểm nào "gần nhất"? Nó sử dụng cosine similarity (độ tương đồng cosin).

## Cosine Similarity

Cơ sở dữ liệu vector tính cosin của góc giữa các vector để đo lường mức độ tương đồng. Phép tính này trả về một giá trị nằm trong khoảng từ -1 đến 1:

- 1.0 = các vector cùng hướng hoàn toàn (rất tương đồng)

- 0.0 = các vector vuông góc với nhau (không liên quan)

- -1.0 = các vector ngược hướng hoàn toàn (hoàn toàn khác biệt)

Trong ví dụ của chúng ta:

- Truy vấn của người dùng với Kỹ thuật phần mềm: cosine similarity = 0.983 (rất tương đồng!)

- Truy vấn của người dùng với Nghiên cứu y học: cosine similarity = 0.398 (ít tương đồng hơn)

## Cosine Distance

Bạn sẽ thường bắt gặp khái niệm "cosine distance" (khoảng cách cosin) trong tài liệu của các cơ sở dữ liệu vector. Giá trị này đơn giản là `1 - cosine similarity`, giúp đảo ngược thang đo sao cho số càng nhỏ thì mức độ tương đồng càng cao:

- 0.0 = rất tương đồng

- 1.0 = vuông góc

- 2.0 = hoàn toàn đối lập

## Bước 6: Xây dựng Prompt cuối cùng

Cuối cùng, chúng ta lấy câu hỏi của người dùng cùng đoạn văn bản liên quan nhất (phần kỹ thuật phần mềm) và kết hợp chúng thành một prompt gửi cho Claude:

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

Và đó là toàn bộ quy trình (pipeline) RAG hoàn chỉnh! Hệ thống đã tìm thấy thành công ngữ cảnh liên quan nhất cho câu hỏi về kỹ thuật phần mềm của người dùng và cung cấp ngữ cảnh đó cho Claude để tạo ra câu trả lời chính xác, có căn cứ.

Quy trình này diễn ra tự động mỗi khi người dùng gửi truy vấn, cho phép Claude trả lời câu hỏi dựa trên tài liệu riêng của bạn thay vì chỉ dựa vào kiến thức huấn luyện tổng quát.

---

## Phụ đề / Lời giảng Video

**[00:00]** Đến thời điểm này trong học phần, tôi đã giới thiệu cho bạn cái nhìn tổng quan ở mức cao về cách quy trình RAG hoạt động. Chúng ta cũng đã nói sơ qua về việc chia nhỏ văn bản (text chunking) và làm quen bước đầu với text embedding. Bây giờ, chúng ta sẽ kết hợp cả ba chủ đề này — tổng quan về quy trình RAG, text embedding và text chunking — để hiểu tường tận toàn bộ pipeline RAG. Chúng ta sẽ cùng đi qua một ví dụ RAG hoàn chỉnh thật chi tiết và tìm hiểu từng bước một. Nào, cùng bắt đầu nhé. Bước một, giống như trước đây, chúng ta sẽ lấy một tài liệu nguồn và chia nhỏ nó thành các đoạn văn bản riêng biệt. Trong ví dụ này, tôi giả sử mình chỉ có hai đoạn văn bản: phần một là nghiên cứu y học, và phần hai là kỹ thuật phần mềm. Bước hai, chúng ta sẽ tạo các embedding cho từng đoạn văn bản này. Trong ví dụ này, hãy giả sử chúng ta có một mô hình embedding giả tưởng siêu hoàn hảo với hai đặc tính rất quan trọng. Thứ nhất, mô hình này luôn trả về các embedding có độ dài bằng hai, tức là chỉ gồm hai con số riêng biệt. Và chúng ta cũng giả sử rằng mình biết

**[01:03]** chính xác mỗi con số đang chấm điểm khía cạnh nào của văn bản nguồn. Hãy nhớ rằng trong thực tế mọi chuyện không như vậy, nhưng trong kịch bản này, chúng ta sẽ hình dung là mình biết rõ từng con số đang thể hiện điều gì. Theo đó, số thứ nhất biểu thị mức độ văn bản nói về lĩnh vực y học, còn số thứ hai biểu thị mức độ văn bản nói về kỹ thuật phần mềm. Với đoạn văn bản đầu tiên, khi tạo embedding cho nó, rõ ràng nội dung này đang nói về nghiên cứu y học. Vì thế tôi sẽ chấm cho nó khoảng 0.97 để thể hiện rằng nội dung này mang đậm tính y học. Ngoài ra, đoạn văn cũng dùng thuật ngữ "bug", vốn mang đôi chút sắc thái của kỹ thuật phần mềm, và bản thân nghiên cứu y học ngày nay cũng ứng dụng khá nhiều kỹ thuật phần mềm, nên tôi sẽ chấm điểm kỹ thuật phần mềm là 0.34. Tiếp theo là đoạn văn bản thứ hai. Rõ ràng đoạn này đang nói về kỹ thuật phần mềm, nên tôi sẽ chấm cho nó điểm 0.97 ở khía cạnh đó. Bên cạnh đó, nó cũng nhắc đến "infection vectors", mang sắc thái y học, nên tôi sẽ chấm điểm y học nhỉnh hơn một chút ở mức 0.3. Giờ khi đã tạo xong các embedding này, chúng ta sẽ tiếp tục đi qua

**[02:07]** thêm một bước toán học nhỏ nữa gọi là chuẩn hóa (normalization). Thực ra bạn không cần phải hiểu quá sâu về chuẩn hóa đâu. Trong đại đa số trường hợp, bước này đã được thực hiện sẵn bởi API embedding mà bạn đang dùng. Bước chuẩn hóa này sẽ co giãn độ lớn của mỗi cặp vector về 1.0. Và nếu bạn chưa quen với thuật ngữ đó thì hoàn toàn bình thường, đừng quá lo lắng. Chỉ cần hiểu rằng chúng ta thực hiện một điều chỉnh nhỏ lên độ lớn thực tế của mỗi con số. Một khi đã tạo xong và chuẩn hóa các embedding này, chúng ta có thể trực quan hóa chúng trên một biểu đồ như thế này. Trên biểu đồ này, tôi đã vẽ một đường tròn đơn vị, và mỗi điểm đại diện cho hai embedding của chúng ta sẽ nằm chính xác trên đường tròn vì ta đã chuẩn hóa độ dài của chúng về đúng bằng 1. Như vậy ta có phần kỹ thuật phần mềm ở phía trên này, còn phần nghiên cứu y khoa nằm ở bên đây. Bây giờ khi đã có các embedding này, hãy chuyển sang bước tiếp theo. Ở bước này, chúng ta sẽ đưa các embedding này vào lưu trữ bên trong thứ gọi là vector database. Đây là một loại cơ sở dữ liệu được tối ưu hóa cho việc lưu trữ, so sánh và tra cứu những danh sách số dài giống hệt như

**[03:11]** ...các embedding của chúng ta trông như thế nào. Tại thời điểm này, chúng ta tạm dừng một chút vì toàn bộ phần vừa rồi đều là công việc tiền xử lý được thực hiện từ trước. Vì vậy lúc này, ta chỉ việc chờ người dùng thực sự gửi một truy vấn (query) tới ứng dụng. Hãy hình dung rằng cuối cùng cũng có một người dùng truy cập vào ứng dụng và nhập câu hỏi hay truy vấn của họ vào chatbot hoặc giao diện tương tự. Chẳng hạn trong trường hợp này, câu hỏi của họ có thể là: "Tôi muốn tìm hiểu về công ty, cụ thể là bộ phận kỹ thuật phần mềm đã làm gì trong năm nay?" Lúc này, chúng ta sẽ lấy câu hỏi đó của người dùng và đưa qua chính mô hình embedding giả định lúc nãy. Trong kịch bản này, vì câu hỏi đề cập trực tiếp đến kỹ thuật phần mềm, tôi sẽ chấm cho nó điểm số 0.89 ở khía cạnh đó. Và vì nó cũng nhắc tới công ty — mà mảng kỹ thuật phần mềm ở đây lại có liên hệ phần nào với lĩnh vực y tế — tôi sẽ cho thêm một điểm số rất nhỏ về y tế là 0.1. Khi đã có embedding này, chúng ta sẽ lặp lại bước chuẩn hóa (normalization) như trước. Và cuối cùng, ta sẽ sử dụng đến vector...

**[04:16]** ...database. Chúng ta sẽ đưa truy vấn của người dùng vào vector database và yêu cầu nó tìm kiếm trong toàn bộ các vector đang lưu trữ để trả về vector có bản chất gần nhất với vector truy vấn này. Trong trường hợp của chúng ta, tôi kỳ vọng sẽ nhận lại được Phần 2 về kỹ thuật phần mềm, bởi đó chính là nội dung mà người dùng đang hỏi. Nhưng để tôi giải thích chính xác điều gì đang diễn ra bên trong vector database giúp nó trả về được kết quả sát nghĩa đến vậy. Chỗ này sẽ có một chút toán học, nhưng đừng lo, không quá phức tạp đâu. Khi chúng ta đặt truy vấn của người dùng lên biểu đồ này, về mặt trực quan ta có thể thấy ngay rằng nó nằm rất gần với kỹ thuật phần mềm. Với tư cách là con người, bạn và tôi chỉ cần nhìn vào biểu đồ là thấy ngay hai điểm này rõ ràng rất gần nhau — truy vấn của người dùng rất giống với chủ đề kỹ thuật phần mềm. Vì thế, hiển nhiên là nếu muốn tìm các chunk trong vector database có liên quan đến câu hỏi của người dùng, đây chính là chunk chúng ta cần.

**[05:13]** Tất nhiên, ở đây chúng ta đang làm việc với máy tính, và máy tính không hề vẽ ra một biểu đồ như thế này rồi nhìn vào đó để đoán. Đằng sau hậu trường có những phép tính thực sự đang diễn ra. Vậy hãy cùng xem chính xác phép tính đó là gì. Việc bạn nắm được điều này khá quan trọng, bởi sau này khi bắt tay vào sử dụng vector database, bạn sẽ gặp rất nhiều thuật ngữ gắn liền với phần toán học bên dưới đó. Để làm việc hiệu quả với vector database, bạn cần hiểu ít nhất ở mức cơ bản về phép toán này. Đó là lý do tôi muốn bạn nắm vững nó. Được rồi, đây là cái nhìn tổng quan về phép tính được thực hiện bên trong vector database của bạn. Để tìm ra những embedding nào giống với truy vấn của người dùng nhất, chúng ta cần tính một giá trị gọi là **cosine similarity** (độ tương đồng cosin). Đây là cosin của góc giữa vector truy vấn và từng embedding khác được lưu trong database. Như vậy, ta sẽ cần xác định góc A ngay tại đây rồi tính cosin của nó, và góc B ngay tại đây rồi tính cosin của nó. Công thức toán học được minh họa ở phía bên phải. Kết quả của phép tính này sẽ là một số nằm trong khoảng từ -1 đến 1. Nếu nhận được kết quả gần với 1,

**[06:17]** như trường hợp ngay tại đây, điều đó có nghĩa là ta đã tìm thấy một embedding rất giống với truy vấn của người dùng. Ngược lại, kết quả càng gần -1 nghĩa là embedding tìm được hoàn toàn không tương đồng với truy vấn của người dùng. Trong ví dụ của chúng ta, cosine similarity giữa truy vấn và chunk về kỹ thuật phần mềm là 0.983, cho thấy hai embedding này rất giống nhau. Đây chính là dấu hiệu cho biết ta nên lấy đoạn văn bản về kỹ thuật phần mềm đó để đưa vào prompt cùng với câu hỏi của người dùng. Trước khi đi tiếp, có một điểm nhỏ nữa ban đầu có thể hơi dễ gây nhầm lẫn, nhưng sẽ cực kỳ hữu ích sau này khi bạn làm việc với vector database. Trong rất nhiều tài liệu về vector database, bạn sẽ thấy người ta nhắc tới khái niệm **cosine distance** (khoảng cách cosin). Giá trị này khác với cosine similarity — nó được tính bằng 1 trừ đi cosine similarity. Sự điều chỉnh này thường được dùng chỉ để tạo ra một con số dễ diễn giải hơn. Với cosine distance, giá trị càng gần 0 có nghĩa là độ tương đồng càng lớn, còn giá trị càng lớn hơn thì độ tương đồng càng thấp.

**[07:19]** Một lần nữa, đây là điều bạn sẽ gặp rất thường xuyên trong tài liệu của các vector database, nên hãy lưu ý phân biệt mỗi khi thấy hai thuật ngữ cosine distance và cosine similarity. Giờ thì khi đã hiểu sơ lược về phần toán học này ở mức tổng quan, hãy quay lại mạch chính. Một khi đã tìm được chunk văn bản có độ tương đồng cao với câu hỏi của người dùng, chúng ta sẽ đưa câu hỏi của người dùng vào prompt, đồng thời chèn thêm chunk văn bản liên quan nhất vừa tìm được vào prompt đó. Sau đó, ta gửi prompt này tới Claude. Và đó là toàn bộ quy trình một cách cực kỳ chi tiết. Bây giờ bạn đã nắm được mọi thứ từ đầu đến cuối, bao gồm các công nghệ vận hành đằng sau và cả một phần toán học nền tảng, chúng ta sẽ bắt đầu triển khai quy trình này trong một notebook ngay sau đây.

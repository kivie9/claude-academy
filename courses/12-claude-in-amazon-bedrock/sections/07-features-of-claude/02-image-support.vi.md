# 7.2 — Hỗ trợ hình ảnh

- **Khóa học:** Claude với Amazon Bedrock · **Chương 7:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276789
- **Bản tiếng Anh gốc:** [`02-image-support.en.md`](./02-image-support.en.md)

---

Khả năng thị giác (vision) của Claude cho phép bạn đính kèm hình ảnh vào tin nhắn và yêu cầu Claude phân tích, so sánh, đếm đối tượng hoặc thực hiện hầu như mọi tác vụ thị giác mà bạn có thể hình dung. Điều này mở ra nhiều ứng dụng mạnh mẽ, từ phân tích tài liệu cho đến đánh giá tự động.

## Kiến thức cơ bản về xử lý hình ảnh

Khi làm việc với hình ảnh trong Claude, bạn cần nắm rõ một vài giới hạn quan trọng sau:

- Tối đa 20 hình ảnh trên toàn bộ các tin nhắn trong một request

- Dung lượng tối đa 3.75MB

- Chiều cao/chiều rộng tối đa 8000px

- Mỗi hình ảnh được tính thành một số lượng token nhất định: `tokens = (width px × height px) / 750`

Để đính kèm hình ảnh, bạn chỉ cần thêm nó như một loại phần tử (part) khác của tin nhắn. Với mỗi hình ảnh muốn gửi, bạn thêm một phần tử hình ảnh vào user message (tin nhắn của người dùng). Cấu trúc sẽ trông như sau:

```
with open("image.png", "rb") as f:
    image_bytes = f.read()

add_user_message(messages, [
    {
        "image": {
            "format": "png",
            "source": {"bytes": image_bytes}
        }
    },
    {"text": "What do you see in this image?"}
])
```

## Nhiều hình ảnh

Bạn có thể gửi nhiều hình ảnh trong cùng một tin nhắn bằng cách thêm nhiều phần tử hình ảnh. Khi đó, Claude có thể phân tích mối liên hệ giữa các ảnh, so sánh chúng hoặc trả lời những câu hỏi đòi hỏi hiểu đồng thời nhiều dữ liệu đầu vào trực quan.

## Kỹ thuật Prompting

Điều quan trọng nhất cần hiểu về khả năng thị giác của Claude là mọi kỹ thuật prompt engineering đều có thể áp dụng cho hình ảnh. Bạn có thể cải thiện đáng kể độ chính xác khi xử lý hình ảnh của Claude bằng cách cung cấp hướng dẫn, các bước phân tích hoặc sử dụng ví dụ one-shot/multi-shot.

Ví dụ, thay vì chỉ hỏi đơn giản là "Có bao nhiêu viên bi trong bức ảnh này?", bạn có thể đưa ra một cách tiếp cận có cấu trúc:

```
Analyze this image of marbles and determine the exact count using this methodology:
1. Begin by identifying each unique marble one at a time. Assign each a number as you identify it.
2. Verify your result by counting with a different method. Start from the bottom-left corner and work row by row, from left to right.
What is the exact, verified number of marbles in this image?
```

Một kỹ thuật hiệu quả khác là one-shot prompting, trong đó bạn cung cấp một ảnh ví dụ kèm kết quả phân tích chính xác trước khi yêu cầu Claude phân tích bức ảnh mục tiêu:

## Ví dụ thực tế: Đánh giá rủi ro hỏa hoạn

Một ứng dụng thực tiễn của khả năng thị giác trên Claude là đánh giá tự động rủi ro hỏa hoạn cho các công ty bảo hiểm. Thay vì phải cử giám định viên đến từng bất động sản, các công ty có thể sử dụng ảnh vệ tinh độ phân giải cao và yêu cầu Claude đánh giá nguy cơ cháy.

Hệ thống có thể phân tích một số yếu tố chính sau:

- Cây cối rậm rạp, mọc sát nhau gần khu vực nhà ở

- Các tuyến đường tiếp cận khó khăn đối với xe cứu hộ khẩn cấp

- Cành cây vươn ra phía trên mái nhà

- Mật độ cây cối tổng thể và khoảng cách giữa các cây

Dưới đây là cách bạn có thể xây dựng cấu trúc cho một yêu cầu phân tích như vậy:

```
with open('./images/prop7.png', 'rb') as f:
    image_bytes = f.read()

messages = []

add_user_message(messages, [
    {"image": {"format": "png", "source": {"bytes": image_bytes}}},
    {"text": prompt}
])

response = chat(messages)
```

Chìa khóa thành công cho loại hình phân tích thị giác phức tạp này là cung cấp các prompt chi tiết, có cấu trúc rõ ràng nhằm dẫn dắt Claude đi qua từng bước phân tích cụ thể thay vì chỉ yêu cầu một đánh giá chung chung.

Hãy ghi nhớ: khi làm việc với hình ảnh, đừng mắc bẫy sử dụng các prompt quá đơn giản. Hãy áp dụng chính những kỹ thuật prompt engineering bạn đã học cho tương tác văn bản để cải thiện vượt bậc độ chính xác khi phân tích hình ảnh của Claude.

#### Tải xuống

- [002_images.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276789) *(tải từ trang bài học)*

- [002_images_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276789) *(tải từ trang bài học)*

- [images.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276789) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Khả năng nâng cao tiếp theo của Claude mà chúng ta sẽ tìm hiểu là khả năng thị giác (vision). Bất cứ khi nào gửi một user message cho Claude, bạn đều có thể tùy chọn đính kèm hình ảnh vào bên trong tin nhắn đó. Hãy hình dung với những hình ảnh này, chúng ta có thể yêu cầu Claude cho biết nội dung bên trong ảnh là gì, so sánh các bức ảnh khác nhau, hay đếm số lượng các đối tượng. Thực sự có rất nhiều khả năng ứng dụng ở đây. Điều đầu tiên tôi muốn bạn nắm rõ khi xử lý hình ảnh là một số giới hạn và yêu cầu kỹ thuật: chúng ta có thể gửi tối đa 20 hình ảnh trên toàn bộ các tin nhắn trong một request duy nhất. Ngoài ra cũng có những giới hạn về dung lượng cũng như chiều cao và chiều rộng của từng ảnh.

**[00:40]** Và cuối cùng, bạn cần hiểu rằng bất cứ khi nào gửi một hình ảnh cho Claude, hình ảnh đó sẽ được quy đổi thành một số lượng token nhất định mà bạn sẽ bị tính phí. Có một công thức giúp bạn ước tính số token bị tính phí dựa trên chiều cao và chiều rộng của ảnh theo đơn vị pixel. Để đính kèm bản thân hình ảnh, nó chỉ đơn giản là một loại phần tử (message part) khác. Trong danh sách các phần tử mà chúng ta thêm vào một user message, ta sẽ thêm một loại phần tử mới dành cho hình ảnh. Với mỗi hình ảnh muốn gửi cho Claude trong tin nhắn, ta sẽ đưa vào một phần tử hình ảnh tương ứng. Để tôi minh họa rõ hơn ý này: nếu chỉ muốn đính kèm một hình ảnh duy nhất, nghĩa là chúng ta gửi một user message có một phần tử hình ảnh; còn nếu muốn gửi tin nhắn chứa hai hình ảnh riêng biệt, đó sẽ là hai phần tử hình ảnh tách biệt. Ta cứ tiếp tục thêm chúng vào danh sách các phần tử bên trong user message. Bây giờ khi đã nắm được các giới hạn kỹ thuật và cách gửi ảnh đi, có một điều rất quan trọng mà tôi muốn đề cập ngay lập tức.

**[01:36]** Mỗi khi một kỹ sư bắt đầu sử dụng hình ảnh với Claude, tôi nhận thấy họ rất hay dùng những prompt cực kỳ đơn giản, thậm chí giống như prompt trong ví dụ ngay đây. Cách hàng đầu để nhận được kết quả tốt từ Claude khi làm việc với hình ảnh là tiếp tục chú trọng mạnh mẽ vào các kỹ thuật viết prompt. Nếu bạn chỉ ném một bức ảnh cho Claude kèm theo một prompt sơ sài, rất thường xuyên bạn sẽ không nhận được kết quả chính xác. Ví dụ, hãy xem đoạn hội thoại ở phía bên phải. Tôi đưa vào một bức ảnh có 12 viên bi — nhân tiện thì tôi đã tự thử nghiệm trường hợp này — và chỉ hỏi rất đơn giản là có bao nhiêu viên bi trong ảnh. Và quả nhiên, kết quả trả về lại đếm sai thành 13.

**[02:16]** Chúng ta có thể tăng mạnh độ chính xác của Claude khi xử lý hình ảnh bằng chính những kỹ thuật viết prompt mà bạn đã học trước đó trong khóa học này. Chẳng hạn như cung cấp các nguyên tắc hướng dẫn, đưa ra từng bước phân tích, hoặc sử dụng các ví dụ one-shot hay thậm chí là multi-shot. Hãy để tôi chỉ cho bạn hai cách rất dễ để cải thiện prompt này và thu về kết quả chính xác. Và một lần nữa, tôi đã trực tiếp kiểm chứng để đảm bảo những ví dụ này hoạt động đúng như mong đợi, ít nhất là trong trường hợp của tôi. Cách đầu tiên chúng ta có thể làm là cung cấp một chuỗi các bước để Claude thực hiện khi phân tích bức ảnh. Tất nhiên, cách này chỉ thực sự hiệu quả nếu chúng ta phần nào đã hiểu trước nội dung bức ảnh đưa vào cho Claude. Trong tình huống này, tôi có thể yêu cầu Claude trước tiên hãy quan sát, nhận diện từng viên bi riêng lẻ và đếm lần lượt từng viên một, sau đó yêu cầu đếm lại lần thứ hai để xác minh kết quả ban đầu bằng một cơ chế hoặc chiến lược đếm khác.

**[03:14]** Và cuối cùng ở phía dưới, tôi yêu cầu: được rồi, bây giờ hãy đối chiếu hai lần đếm khác nhau đó và xác định xem đâu là đáp án chính xác. Nhờ cung cấp một prompt chỉn chu và chi tiết hơn, tôi đã nhận được kết quả đếm đúng là 12 viên bi. Một kỹ thuật khác chúng ta có thể áp dụng ở đây là one-shot hoặc multi-shot prompting. Cách thức hoạt động như sau: bên trong user message, tôi có thể sắp xếp xen kẽ giữa phần tử hình ảnh và phần tử văn bản. Trong kịch bản này, tôi đặt một phần tử hình ảnh ở trên, một phần tử văn bản bên dưới, rồi tiếp theo là một ảnh nữa và một đoạn văn bản nữa. Ở cặp đầu tiên, tôi cung cấp một bức ảnh có 11 viên bi và nói rõ ràng rằng: bức ảnh phía trên có 11 viên bi. Việc đưa ra một ví dụ như vậy có thể dễ dàng cải thiện độ chính xác của Claude khi xử lý bức ảnh của bạn ở phía sau. Như thường lệ, tôi muốn thử nghiệm tính năng này của Claude bên trong một Jupyter notebook, nhưng lần này chúng ta sẽ đi vào một ví dụ phức tạp hơn một chút.

**[04:08]** Và tôi muốn bạn hiểu trước kịch bản mà chúng ta sẽ thực hành trong notebook thông qua một sơ đồ ngắn gọn. Được rồi, đây là một trường hợp sử dụng mẫu minh họa cách chúng ta có thể tận dụng khả năng hỗ trợ hình ảnh của Claude. Nếu bạn chưa biết, ở nhiều khu vực tại Hoa Kỳ có vấn đề cháy rừng rất nghiêm trọng, nơi đám cháy khởi phát, quét qua một vùng và thiêu rụi hàng loạt ngôi nhà. Vì đây là một rủi ro rất phổ biến, nhiều người muốn mua bảo hiểm hỏa hoạn để bảo vệ ngôi nhà của mình phòng trường hợp bị cháy. Tuy nhiên, các công ty bảo hiểm hiểu rất rõ rằng một ngôi nhà hoàn toàn có thể bị cháy ngay ngày mai, năm sau hoặc trong tương lai gần. Do đó, họ thường yêu cầu chủ nhà muốn mua bảo hiểm phải tỉa bớt cành cây hoặc thậm chí chặt bỏ hoàn toàn cây cối xung quanh nhà. Lúc này, công ty bảo hiểm cần thực sự kiểm tra và xác minh rằng chủ nhà đang xử lý cây cối đúng theo quy định.

**[05:01]** Nhưng để xác minh điều đó, họ có thể phải cử người đến kiểm tra từng bất động sản, có lẽ mỗi năm hoặc hai năm một lần. Chi phí cho việc này sẽ tăng lên rất nhanh. Vì vậy, một cách để chúng ta tự động hóa quy trình này là thu thập ảnh vệ tinh độ phân giải cao, được cập nhật mới nhất, rồi đưa vào Claude và yêu cầu Claude đánh giá rủi ro hỏa hoạn. Cụ thể, chúng ta có thể yêu cầu Claude thử nhận diện ngôi nhà chính trên khu đất đó. Nói cách khác, trong ảnh vệ tinh của một bất động sản, hãy tìm ngôi nhà chính được cho là nằm trong hợp đồng bảo hiểm. Sau đó kiểm tra xem có cành cây nào vươn ra che phủ trên ngôi nhà không — đây là một nguy cơ gây cháy rất phổ biến. Ngoài ra, có thể ước lượng mức độ khó khăn để lực lượng cứu hỏa tiếp cận ngôi nhà, tức là đảm bảo có một lối đi thông thoáng dẫn vào nhà.

**[05:46]** Đồng thời cũng cần xem xét cây cối xung quanh ngôi nhà để đảm bảo chúng không mọc quá dày hoặc san sát nhau, vì bản thân điều này cũng có thể là một nguy cơ hỏa hoạn. Được rồi, hãy chuyển sang notebook để xem chúng ta có thể triển khai việc này như thế nào. Tôi đang mở một notebook mới có tên 002 images. Trong đây, tôi đã soạn sẵn một prompt khởi đầu cho chúng ta. Hãy để ý rằng prompt này rất chi tiết và dẫn dắt Claude đi qua từng khía cạnh hoặc tiêu chí mà tôi muốn phân tích trong bức ảnh. Tôi hoàn toàn có thể viết một prompt rất đơn giản kiểu như hãy đưa ra điểm đánh giá rủi ro hỏa hoạn dựa trên ảnh vệ tinh của bất động sản này rồi dừng lại ở đó. Nhưng tôi gần như chắc chắn với bạn rằng làm vậy sẽ không cho ra kết quả tốt.

**[06:24]** Thay vào đó, tôi đã áp dụng một số kỹ thuật prompt engineering mà chúng ta đã tìm hiểu trước đây, đồng thời cung cấp một chuỗi các bước phân tích cụ thể để Claude thực hiện lần lượt. Bước một, trước tiên hãy xác định ngôi nhà chính thực tế trong ảnh vệ tinh. Bước hai, xem xét mật độ cây cối, sau đó đánh giá khả năng tiếp cận bất động sản của lực lượng cứu hỏa. Tiếp theo, kiểm tra xem có bao nhiêu cây — hay cụ thể hơn là cành cây — đang vươn ra che lên mái nhà, vì đây là nguy cơ hỏa hoạn rất phổ biến, và cuối cùng đưa ra mức xếp hạng rủi ro hỏa hoạn dựa trên tất cả những yếu tố này. Tôi cũng cung cấp một số tiêu chí để giúp mô hình quyết định mức điểm nên là một, hai, ba hay bốn. Và cuối cùng ở phần dưới cùng, viết một câu tóm tắt cho từng mục kèm theo điểm số cuối cùng. Đó là prompt của chúng ta. Tôi sẽ chạy cell này trước, rồi chúng ta kéo xuống dưới cùng để viết một đoạn code đọc vào một ảnh mẫu, đưa ảnh đó vào Claude cùng với prompt này và xem kết quả thu được như thế nào. Thêm một điểm nhỏ nữa: trong cùng thư mục với notebook 002 images này,

**[07:25]** bạn sẽ thấy một thư mục images. Bên trong đó, tôi có bảy file PNG khác nhau, mỗi file là một ảnh chụp vệ tinh của một ngôi nhà có cây cối xung quanh. Chẳng hạn như ảnh một, ảnh hai có rủi ro hỏa hoạn rất thấp, rồi ảnh ba thì rủi ro cực kỳ thấp. Chúng ta có thể xem qua một vài ví dụ khác nhau. Tôi thấy ảnh số bảy khá tệ, nên tôi kỳ vọng số bảy sẽ nhận điểm đánh giá rủi ro hỏa hoạn rất kém — nhưng hãy cùng chạy thử mọi thứ để xem nó hoạt động ra sao. Được rồi, trong cell bên dưới này, trước tiên tôi sẽ mở một trong các file ảnh đó và đọc nó dưới dạng một chuỗi byte để lấy dữ liệu ảnh thô. Tôi sẽ gọi with open với thư mục images, bắt đầu bằng property seven chỉ vì như chúng ta vừa thấy ảnh này đặc biệt nghiêm trọng, rồi đọc nội dung file đó vào biến image bytes. Sau đó tôi sẽ tạo danh sách messages, thêm một user message, và trong trường hợp này tôi sẽ đưa vào một ảnh duy nhất. Vậy

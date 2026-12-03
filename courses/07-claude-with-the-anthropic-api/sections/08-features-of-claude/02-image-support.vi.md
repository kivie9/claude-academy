# 8.2 — Hỗ trợ hình ảnh

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 8:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287778
- **Bản tiếng Anh gốc:** [`02-image-support.en.md`](./02-image-support.en.md)

---

Khả năng thị giác (vision) của Claude cho phép bạn đính kèm hình ảnh vào tin nhắn và yêu cầu Claude phân tích chúng theo vô số cách. Bạn có thể yêu cầu Claude mô tả nội dung trong ảnh, so sánh nhiều ảnh, đếm đối tượng hoặc thực hiện các tác vụ phân tích hình ảnh phức tạp.

## Kiến thức cơ bản về xử lý hình ảnh

Có một số giới hạn quan trọng bạn cần lưu ý khi làm việc với hình ảnh:

- Tối đa 100 hình ảnh trên toàn bộ các tin nhắn trong một request

- Dung lượng tối đa 5MB cho mỗi hình ảnh

- Khi gửi một ảnh: chiều cao/chiều rộng tối đa 8000px

- Khi gửi nhiều ảnh: chiều cao/chiều rộng tối đa 2000px

- Hình ảnh có thể được đính kèm dưới dạng mã hóa base64 hoặc URL trỏ đến ảnh

- Mỗi hình ảnh được tính thành token dựa trên kích thước của nó: `tokens = (width px × height px) / 750`

Để gửi hình ảnh cho Claude, bạn thêm một image block vào user message cùng với các text block. Cấu trúc như sau:

```
with open("image.png", "rb") as f:
image_bytes = base64.standard_b64encode(f.read()).decode("utf-8")

add_user_message(messages, [
# Image Block
{
"type": "image",
"source": {
"type": "base64",
"media_type": "image/png",
"data": image_bytes,
}
},
# Text Block
{
"type": "text",
"text": "What do you see in this image?"
}
])
```

## Luồng tin nhắn

Cuộc hội thoại hoạt động tương tự như các tương tác chỉ có văn bản. Server của bạn gửi một user message chứa cả image block và text block tới Claude, và Claude phản hồi lại bằng một text block chứa phần phân tích.

## Kỹ thuật Prompting

Chìa khóa để đạt được kết quả tốt với hình ảnh là áp dụng chính những kỹ thuật prompt engineering mà bạn dùng cho văn bản. Các prompt đơn giản thường cho kết quả kém. Ví dụ, chỉ hỏi "Có bao nhiêu viên bi trong ảnh này?" có thể trả về số lượng sai.

Bạn có thể cải thiện đáng kể độ chính xác của Claude bằng cách:

- Cung cấp hướng dẫn và các bước phân tích chi tiết

- Sử dụng ví dụ one-shot hoặc multi-shot

- Chia nhỏ các tác vụ phức tạp thành từng bước nhỏ hơn

### Phân tích từng bước

Thay vì đặt một câu hỏi đơn giản, hãy cung cấp cho Claude một phương pháp thực hiện:

```
Analyze this image of marbles and determine the exact count using this methodology:
1. Begin by identifying each unique marble one at a time. Assign each a number as you identify it.
2. Verify your result by counting with a different method. Start from the bottom-left corner and work row by row, from left to right.

What is the exact, verified number of marbles in this image?
```

### Ví dụ One-Shot

Bạn cũng có thể cải thiện độ chính xác bằng cách đưa vào các ví dụ ngay trong tin nhắn. Hãy đính kèm một hình ảnh đã biết trước số lượng, nêu rõ đáp án đúng, sau đó mới hỏi về hình ảnh mục tiêu của bạn. Cách này tạo cho Claude một điểm tham chiếu về kiểu phân tích bạn mong muốn.

## Ví dụ thực tế: Đánh giá rủi ro cháy nổ

Dưới đây là một ứng dụng thực tế: tự động hóa việc đánh giá rủi ro hỏa hoạn cho bảo hiểm nhà ở. Thay vì cử nhân viên thẩm định đến từng căn nhà, các công ty bảo hiểm có thể sử dụng ảnh vệ tinh kết hợp với khả năng phân tích của Claude.

Hệ thống phân tích ảnh vệ tinh để nhận diện:

- Cây cối rậm rạp, mọc sát nhau gần khu vực nhà ở

- Lối tiếp cận khó khăn cho lực lượng cứu hộ

- Cành cây vươn ra phía trên mái nhà

Thay vì một prompt đơn giản như "hãy đưa ra điểm rủi ro hỏa hoạn", một prompt có cấu trúc tốt sẽ chia nhỏ quá trình phân tích thành các bước cụ thể:

```
Analyze the attached satellite image of a property with these specific steps:

1. Residence identification: Locate the primary residence on the property by looking for:
- The largest roofed structure
- Typical residential features (driveway connection, regular geometry)
- Distinction from other structures (garages, sheds, pools)

2. Tree overhang analysis: Examine all trees near the primary residence:
- Identify any trees whose canopy extends directly over any portion of the roof
- Estimate the percentage of roof covered by overhanging branches (0-25%, 25-50%, 50-75%, 75%+)
- Note particularly dense areas of overhang

3. Fire risk assessment: For any overhanging trees, evaluate:
- Potential wildfire vulnerability (ember catch points, continuous fuel paths to structure)
- Proximity to chimneys, vents, or other roof openings if visible
- Areas where branches create a "bridge" between wildland vegetation and the structure

4. Defensible space identification: Assess the property's overall vegetative structure:
- Identify if trees connect to form a continuous canopy over or near the home
- Note any obvious fuel ladders (vegetation that can carry fire from ground to tree to roof)

5. Fire risk rating: Based on your analysis, assign a Fire Risk Rating from 1-4:
- Rating 1 (Low Risk): No tree branches overhanging the roof, good defensible space around the home
- Rating 2 (Moderate Risk): Minimal overhang (<25% of roof), some separation between tree canopies
- Rating 3 (High Risk): Significant overhang (25-50% of roof), connected tree canopies, multiple vulnerability points
- Rating 4 (Severe Risk): Extensive overhang (>50% of roof), dense vegetation against structure

For each item above (1-5), write one sentence summarizing your findings, with your final response being the numerical rating.
```

Prompt chi tiết này dẫn dắt Claude thực hiện phân tích một cách có hệ thống, mang lại kết quả đánh giá chính xác và hữu ích hơn nhiều so với một yêu cầu đơn giản.

Hãy nhớ: những kỹ thuật prompting hiệu quả với văn bản cũng áp dụng tương tự cho hình ảnh. Hãy đầu tư thời gian xây dựng các prompt chi tiết, có cấu trúc rõ ràng thay vì dựa vào những câu hỏi đơn giản nếu bạn muốn có kết quả đáng tin cậy.

#### Tải xuống

- [images.zip](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287778) *(tải từ trang bài học)*

- [002_images.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287778) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Khả năng nâng cao tiếp theo của Claude mà chúng ta sẽ tìm hiểu là năng lực thị giác (vision). Mỗi khi gửi một user message tới Claude, bạn có thể tùy chọn đính kèm hình ảnh ngay trong tin nhắn đó. Sau đó, bạn có thể yêu cầu Claude làm hầu như mọi thứ bạn có thể nghĩ ra với các hình ảnh này — chẳng hạn mô tả xem bên trong ảnh có gì, so sánh nhiều ảnh khác nhau, hay đếm các đối tượng. Thực sự có rất nhiều khả năng ứng dụng ở đây. Điều đầu tiên tôi muốn bạn nắm rõ về cách xử lý hình ảnh là một số giới hạn và yêu cầu kỹ thuật. Chúng ta có thể gửi tối đa 100 hình ảnh trên toàn bộ các tin nhắn trong một request duy nhất. Ngoài ra còn có các giới hạn về dung lượng của từng ảnh cũng như chiều cao và chiều rộng. Và cuối cùng, bạn cần biết rằng mỗi khi gửi một hình ảnh cho Claude, nó sẽ được quy đổi thành một lượng token nhất định và bạn sẽ bị tính phí cho số token đó. Có một công thức giúp bạn ước tính gần đúng số token sẽ bị tính dựa trên chiều cao và chiều rộng của hình ảnh theo đơn vị pixel.

**[00:51]** Để gửi một hình ảnh cho Claude, chúng ta sẽ thêm một loại block nữa vào bên trong user message, gọi là image block. Chúng ta có thể đính kèm nhiều image block khác nhau trong cùng một user message, mỗi image block giữ tham chiếu tới một hình ảnh duy nhất. Bên trong image block này, ta có thể đính kèm dữ liệu ảnh thô — như minh họa trong sơ đồ ở phía bên phải — hoặc cung cấp URL trỏ đến một hình ảnh đang được lưu trữ trực tuyến ở đâu đó. Giờ khi đã hiểu các giới hạn kỹ thuật cũng như cách gửi ảnh đi, có một điều rất quan trọng tôi muốn đề cập ngay. Khi các kỹ sư mới bắt đầu sử dụng hình ảnh với Claude, tôi nhận thấy họ rất hay dùng những prompt quá đơn giản, gần giống như ví dụ tôi đang hiển thị ở đây. Cách hàng đầu để nhận được kết quả tốt từ Claude khi làm việc với hình ảnh là tiếp tục chú trọng vào các kỹ thuật prompting. Nếu bạn chỉ ném một tấm ảnh cho Claude kèm theo một prompt sơ sài, rất thường xuyên bạn sẽ không nhận được kết quả tốt. Ví dụ, hãy xem đoạn hội thoại ở phía bên phải. Tôi

**[01:54]** đã đưa vào một hình ảnh có 12 viên bi. Nhân tiện, tôi thực sự đã thử nghiệm việc này và hỏi rất đơn giản rằng có bao nhiêu viên bi trong ảnh. Và quả nhiên, tôi nhận lại kết quả đếm sai là 13. Chúng ta có thể tăng đáng kể độ chính xác của Claude khi làm việc với hình ảnh bằng cách áp dụng chính những kỹ thuật prompting đã học ở phần trước của khóa học — như cung cấp hướng dẫn chi tiết, đưa ra các bước phân tích, hoặc dùng ví dụ one-shot hay thậm chí multi-shot. Vậy để tôi chỉ cho bạn hai cách rất đơn giản để cải thiện prompt này và thực sự nhận về kết quả đúng. Và một lần nữa, tôi đã tự kiểm chứng thực tế để đảm bảo ít nhất trong các thử nghiệm của tôi, những ví dụ này hoạt động đúng như kỳ vọng. Cách đầu tiên chúng ta có thể làm là đưa ra một chuỗi các bước để Claude lần lượt thực hiện khi phân tích ảnh. Tất nhiên, cách này chỉ thực sự hiệu quả khi bạn đã phần nào nắm được nội dung bên trong hình ảnh mà mình đưa cho Claude.

**[02:45]** Vì vậy trong tình huống này, tôi có thể yêu cầu Claude trước hết hãy quan sát, nhận diện từng viên bi riêng lẻ và đếm lần lượt từng viên một; sau đó yêu cầu nó đếm lại lần thứ hai để kiểm chứng kết quả ban đầu bằng một cơ chế hoặc chiến lược đếm khác. Cuối cùng ở phần dưới, tôi yêu cầu: được rồi, giờ hãy đối chiếu hai lần đếm đó để xác định đáp án chính xác. Nhờ cung cấp một prompt bài bản hơn như vậy, tôi đã thu được kết quả đếm đúng là 12 viên bi. Một kỹ thuật khác chúng ta có thể áp dụng ở đây là one-shot hoặc multi-shot prompting. Cách hoạt động của nó như sau: bên trong user message của mình, bạn có thể đặt xen kẽ một phần hình ảnh và một phần văn bản.

**[03:28]** Trong kịch bản này, tôi có một phần hình ảnh ở trên, một phần văn bản ngay bên dưới, rồi tiếp tục một hình ảnh khác và một phần văn bản nữa. Ở cặp đầu tiên, tôi cung cấp một bức ảnh có 11 viên bi và nêu rất rõ ràng: bức ảnh phía trên có 11 viên bi. Việc cung cấp một ví dụ mẫu như vậy có thể dễ dàng nâng cao độ chính xác của Claude khi xử lý hình ảnh của bạn ngay sau đó. Như thường lệ, tôi muốn thử nghiệm tính năng này của Claude trong một Jupyter notebook. Tuy nhiên lần này, chúng ta sẽ làm một ví dụ phức tạp hơn một chút. Và tôi muốn bạn hiểu trước kịch bản mà chúng ta sẽ đi qua trong notebook bằng cách xem nhanh một sơ đồ. Được rồi, đây là một trường hợp sử dụng mẫu minh họa cách tận dụng khả năng hỗ trợ hình ảnh của Claude. Nếu bạn chưa biết, ở nhiều khu vực tại Hoa Kỳ có vấn nạn cháy rừng rất nghiêm trọng, nơi các đám cháy có thể quét qua cả một khu vực và thiêu rụi hàng loạt ngôi nhà. Vì đây là rủi ro rất phổ biến, nhiều người muốn mua bảo hiểm cháy nổ cho ngôi nhà của mình phòng trường hợp bị thiêu rụi. Nhưng các công ty bảo hiểm hiểu rất rõ rằng một ngôi nhà hoàn toàn có thể gặp hỏa hoạn vào ngày mai hoặc năm sau

**[04:33]** hoặc rất sớm. Vì vậy, các công ty bảo hiểm này thường yêu cầu chủ nhà muốn mua bảo hiểm cho ngôi nhà của mình phải tỉa cành hoặc thậm chí chặt bỏ hoàn toàn cây cối xung quanh nhà. Lúc này, công ty bảo hiểm cần xác minh thực tế để đảm bảo chủ nhà đang xử lý cây cối đúng quy định. Nhưng để kiểm tra việc đó, họ có thể phải cử nhân viên đến tận nơi khảo sát từng bất động sản, có thể là một năm một lần hoặc hai năm một lần. Chi phí cho việc này sẽ tăng lên cực kỳ nhanh chóng. Vì thế, một cách để chúng ta tự động hóa quy trình này là thu thập ảnh vệ tinh độ phân giải cao mới nhất, đưa vào Claude và yêu cầu Claude đánh giá rủi ro hỏa hoạn. Cụ thể, chúng ta có thể yêu cầu Claude thử xác định ngôi nhà chính trên thửa đất. Nói cách khác, trong ảnh vệ tinh của một bất động sản, hãy tìm ngôi nhà chính nhiều khả năng được mua bảo hiểm. Sau đó, kiểm tra xem có cành cây nào vươn ra phía trên mái nhà hay không, vì đó là một nguy cơ gây cháy rất phổ biến.

**[05:25]** Có thể thử ước lượng mức độ khó khăn để lực lượng cứu hỏa tiếp cận ngôi nhà. Nói cách khác, hãy đảm bảo có lối đi thông thoáng dẫn vào nhà, đồng thời kiểm tra cây cối xung quanh để chắc chắn chúng không mọc quá dày đặc hay sát nhau, vì bản thân điều đó cũng là một nguy cơ hỏa hoạn. Được rồi, giờ chúng ta hãy chuyển sang notebook để xem cách triển khai bài toán này. Tôi đang ở trong một notebook mới tên là 002 images. Ở đây, tôi đã soạn sẵn một prompt khởi đầu cho chúng ta. Hãy để ý rằng prompt này rất chi tiết và dẫn dắt Claude đi qua từng điểm, từng khía cạnh mà tôi muốn phân tích trong bức ảnh. Tôi hoàn toàn có thể viết một prompt rất đơn giản kiểu như hãy chấm điểm nguy cơ cháy dựa trên ảnh vệ tinh của bất động sản này rồi dừng lại ở đó. Nhưng tôi gần như chắc chắn với bạn là kết quả thu được sẽ không tốt. Thay vào đó, tôi đã áp dụng một số kỹ thuật prompt engineering mà chúng ta đã học trước đây, và cung cấp một chuỗi các bước phân tích để Claude thực hiện lần lượt. Bước 1: Trước tiên, xác định ngôi nhà chính thực tế trong ảnh vệ tinh. Bước 2: Xem xét

**[06:28]** mật độ cây cối. Tiếp theo, xem xét khả năng tiếp cận bất động sản của lực lượng cứu hỏa. Kiểm tra xem có bao nhiêu cây, hoặc cụ thể là cành cây, đang vươn qua mái nhà — một rủi ro cháy rất phổ biến — và cuối cùng gán mức đánh giá rủi ro hỏa hoạn dựa trên tất cả những yếu tố này. Tôi cũng đưa ra các tiêu chí để giúp Claude quyết định xem mức điểm nên là 1, 2, 3 hay 4. Cuối cùng ở phần dưới cùng, viết một câu tóm tắt cho từng yếu tố kèm theo điểm số cuối cùng. Đó là toàn bộ prompt của chúng ta. Tôi sẽ chạy cell này trước. Sau đó, hãy kéo xuống phía dưới để viết một đoạn code đọc một ảnh mẫu, đưa vào Claude cùng với prompt đó và xem kết quả trả về như thế nào. Một lưu ý nhanh nữa: đính kèm với bài giảng này, bạn sẽ thấy một tệp nén zip tên là images.zip.

**[07:14]** Hãy nhớ giải nén tệp đó và đặt thư mục images vào cùng thư mục với notebook của bạn. Thư mục này chứa nhiều ảnh vệ tinh khác nhau của các ngôi nhà với lượng cây cối xung quanh khác nhau. Chẳng hạn, Ảnh 1 có một ngôi nhà với khá nhiều cành cây vươn trùm lên trên. Ảnh 2 có ít cây hơn hẳn, nhưng vẫn có một cây mọc hơi sát vào khu đất ngay đây. Bạn có thể xem qua các ảnh còn lại để kiểm tra và thấy đúng là chúng ta có bộ ảnh vệ tinh ở đây. Mục tiêu của chúng ta là gửi các bức ảnh này vào Claude và nhận về điểm đánh giá nguy cơ cháy cho từng ảnh. Quay lại notebook của tôi, trước tiên tôi sẽ mở một tệp ảnh và chuyển nội dung của nó sang base64. Tôi sẽ dùng with open. Trong thư mục images, tôi sẽ tìm cụ thể ảnh số 7. Tôi chọn ảnh này vì nó bị cây cối bao phủ hoàn toàn xung quanh. Đây là tệp prop7.png. Như bạn thấy, rõ ràng có rất nhiều vấn đề về nguy cơ cháy ở đây. Tôi sẽ lấy dữ liệu ảnh dưới dạng base64 bằng standard_b64encode, truyền vào f.

**[08:19]** read rồi giải mã sang utf-8. Tiếp theo, tôi sẽ khởi tạo một danh sách messages rỗng và thêm một user message vào đó. Message tôi thêm vào sẽ gồm hai block riêng biệt. Đầu tiên là một image block với cấu trúc chính xác như bạn thấy ở đây, và thứ hai là một text block. Text block sẽ chứa phần hướng dẫn thực tế mà tôi muốn gửi cho Claude. Vì vậy, trước hết tôi sẽ thêm một dictionary để biểu diễn image block: với type là image, kèm một dictionary lồng bên trong gán cho source có type là base64, media_type là image/png, và data là chuỗi byte của ảnh đã được mã hóa base64.

**[09:06]** Sau dictionary đó, tôi sẽ thêm phần prompt thực tế của mình. Tôi đặt cho block này type là text, rồi gán nội dung prompt cần gửi vào biến prompt ngay ở đó, tức là text nhận giá trị prompt. Cuối cùng, tôi sẽ gọi hàm chat và truyền vào danh sách messages. Giờ tôi sẽ chạy đoạn code này để xem kết quả ra sao. Nhìn vào phản hồi trả về, tôi kéo xuống tận cuối và sẽ thấy mức đánh giá rủi ro hỏa hoạn. Trong trường hợp này, tôi nhận được mức rủi ro hỏa hoạn là high (cao), cụ thể là điểm 3. Như vậy, tôi nghĩ Claude đã làm khá tốt việc đánh giá toàn bộ cây cối xung quanh ngôi nhà chính và nhận định rằng ở đây nhiều khả năng có vấn đề. Trước khi chuyển sang phần tiếp theo, có một điều cuối cùng tôi muốn nhắc bạn về việc làm việc với hình ảnh.

**[09:50]** Để có được kết quả tốt từ Claude khi đưa hình ảnh vào, mọi thứ đều phụ thuộc vào kỹ thuật viết prompt của bạn. Giống như chúng ta đã tìm hiểu nhiều cách cải thiện prompt khi làm việc với văn bản thuần túy, những kỹ thuật tương tự cũng áp dụng hoàn toàn cho hình ảnh. Vì thế, tôi thực sự khuyến khích bạn luôn đảm bảo mình xây dựng một prompt được đầu tư kỹ lưỡng và đánh giá cẩn thận. Bởi nếu bạn chỉ dựa vào những prompt đơn giản như ví dụ tôi gõ ở đây, kết quả có thể sẽ không tốt như bạn kỳ vọng.

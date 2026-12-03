# 7.2 — Image support
**Tiêu đề (VI):** Hỗ trợ hình ảnh
- **Khóa học:** Claude with Amazon Bedrock · **Chương 7:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276789
- **Bản tiếng Anh nguyên gốc:** [`02-image-support.en.md`](./02-image-support.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude's vision capabilities allow you to include images in your messages and ask Claude to analyze, compare, count objects, or perform virtually any visual task you can imagine. This opens up powerful possibilities for applications ranging from document analysis to automated assessments.

**VI:** Khả năng thị giác (vision) của Claude cho phép bạn đính kèm hình ảnh vào tin nhắn và yêu cầu Claude phân tích, so sánh, đếm đối tượng hoặc thực hiện hầu như mọi tác vụ thị giác mà bạn có thể hình dung. Điều này mở ra nhiều ứng dụng mạnh mẽ, từ phân tích tài liệu cho đến đánh giá tự động.

## Image Handling Basics
## Kiến thức cơ bản về xử lý hình ảnh

> **EN:**
> When working with images in Claude, you need to understand a few key limitations:

**VI:** Khi làm việc với hình ảnh trong Claude, bạn cần nắm rõ một vài giới hạn quan trọng sau:

> **EN:**
> - Up to 20 images across all messages in a single request

**VI:** - Tối đa 20 hình ảnh trên toàn bộ các tin nhắn trong một request

> **EN:**
> - Max size of 3.75MB

**VI:** - Dung lượng tối đa 3.75MB

> **EN:**
> - Max height/width of 8000px

**VI:** - Chiều cao/chiều rộng tối đa 8000px

> **EN:**
> - Each image counts as a certain number of tokens: `tokens = (width px × height px) / 750`

**VI:** - Mỗi hình ảnh được tính thành một số lượng token nhất định: `tokens = (width px × height px) / 750`

> **EN:**
> To include an image, you add it as another type of message part. For each image you want to send, you include one image part in your user message. The structure looks like this:

**VI:** Để đính kèm hình ảnh, bạn chỉ cần thêm nó như một loại phần tử (part) khác của tin nhắn. Với mỗi hình ảnh muốn gửi, bạn thêm một phần tử hình ảnh vào user message (tin nhắn của người dùng). Cấu trúc sẽ trông như sau:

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

## Multiple Images
## Nhiều hình ảnh

> **EN:**
> You can send multiple images in a single message by adding multiple image parts. Claude can then analyze relationships between images, compare them, or answer questions that require understanding multiple visual inputs.

**VI:** Bạn có thể gửi nhiều hình ảnh trong cùng một tin nhắn bằng cách thêm nhiều phần tử hình ảnh. Khi đó, Claude có thể phân tích mối liên hệ giữa các ảnh, so sánh chúng hoặc trả lời những câu hỏi đòi hỏi hiểu đồng thời nhiều dữ liệu đầu vào trực quan.

## Prompting Techniques
## Kỹ thuật Prompting

> **EN:**
> The most important thing to understand about Claude's vision capabilities is that all the same prompting engineering techniques apply to images. You can dramatically increase Claude's vision accuracy by providing guidelines, analysis steps, or using one-shot/multi-shot examples.

**VI:** Điều quan trọng nhất cần hiểu về khả năng thị giác của Claude là mọi kỹ thuật prompt engineering đều có thể áp dụng cho hình ảnh. Bạn có thể cải thiện đáng kể độ chính xác khi xử lý hình ảnh của Claude bằng cách cung cấp hướng dẫn, các bước phân tích hoặc sử dụng ví dụ one-shot/multi-shot.

> **EN:**
> For example, instead of simply asking "How many marbles are in this image?", you can provide a structured approach:

**VI:** Ví dụ, thay vì chỉ hỏi đơn giản là "Có bao nhiêu viên bi trong bức ảnh này?", bạn có thể đưa ra một cách tiếp cận có cấu trúc:

```
Analyze this image of marbles and determine the exact count using this methodology:
1. Begin by identifying each unique marble one at a time. Assign each a number as you identify it.
2. Verify your result by counting with a different method. Start from the bottom-left corner and work row by row, from left to right.
What is the exact, verified number of marbles in this image?
```

> **EN:**
> Another effective technique is one-shot prompting, where you provide an example image with the correct analysis before asking Claude to analyze your target image:

**VI:** Một kỹ thuật hiệu quả khác là one-shot prompting, trong đó bạn cung cấp một ảnh ví dụ kèm kết quả phân tích chính xác trước khi yêu cầu Claude phân tích bức ảnh mục tiêu:

## Real-World Example: Fire Risk Assessments
## Ví dụ thực tế: Đánh giá rủi ro hỏa hoạn

> **EN:**
> A practical application of Claude's vision capabilities is automated fire risk assessment for insurance companies. Instead of sending inspectors to each property, companies can use high-resolution satellite imagery and ask Claude to evaluate fire risks.

**VI:** Một ứng dụng thực tiễn của khả năng thị giác trên Claude là đánh giá tự động rủi ro hỏa hoạn cho các công ty bảo hiểm. Thay vì phải cử giám định viên đến từng bất động sản, các công ty có thể sử dụng ảnh vệ tinh độ phân giải cao và yêu cầu Claude đánh giá nguy cơ cháy.

> **EN:**
> The system can analyze several key factors:

**VI:** Hệ thống có thể phân tích một số yếu tố chính sau:

> **EN:**
> - Dense, close-packed trees near the residence

**VI:** - Cây cối rậm rạp, mọc sát nhau gần khu vực nhà ở

> **EN:**
> - Difficult access routes for emergency vehicles

**VI:** - Các tuyến đường tiếp cận khó khăn đối với xe cứu hộ khẩn cấp

> **EN:**
> - Branches overhanging the residence

**VI:** - Cành cây vươn ra phía trên mái nhà

> **EN:**
> - Overall tree density and spacing

**VI:** - Mật độ cây cối tổng thể và khoảng cách giữa các cây

> **EN:**
> Here's how you might structure such an analysis:

**VI:** Dưới đây là cách bạn có thể xây dựng cấu trúc cho một yêu cầu phân tích như vậy:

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

> **EN:**
> The key to success with this type of complex visual analysis is providing detailed, structured prompts that guide Claude through specific analysis steps rather than asking for a simple assessment.

**VI:** Chìa khóa thành công cho loại hình phân tích thị giác phức tạp này là cung cấp các prompt chi tiết, có cấu trúc rõ ràng nhằm dẫn dắt Claude đi qua từng bước phân tích cụ thể thay vì chỉ yêu cầu một đánh giá chung chung.

> **EN:**
> Remember: when working with images, don't fall into the trap of using simple prompts. Apply the same prompt engineering techniques you've learned for text-based interactions to dramatically improve Claude's visual analysis accuracy.

**VI:** Hãy ghi nhớ: khi làm việc với hình ảnh, đừng mắc bẫy sử dụng các prompt quá đơn giản. Hãy áp dụng chính những kỹ thuật prompt engineering bạn đã học cho tương tác văn bản để cải thiện vượt bậc độ chính xác khi phân tích hình ảnh của Claude.

#### Downloads
#### Tải xuống

> **EN:**
> - [002_images.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276789) *(tải từ trang bài học)*

**VI:** - [002_images.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276789) *(tải từ trang bài học)*

> **EN:**
> - [002_images_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276789) *(tải từ trang bài học)*

**VI:** - [002_images_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276789) *(tải từ trang bài học)*

> **EN:**
> - [images.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276789) *(tải từ trang bài học)*

**VI:** - [images.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276789) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next advanced capability of Claude that we are going to investigate is Claude's vision capabilities. Whenever we send a user message off to Claude, we can optionally include images inside of the message. imagine with those images, so we can ask Claude to tell us what is contained inside the image. We can ask Claude to compare different images. We can ask Claude to count different objects. Really, there's a lot of different possibilities here. The first thing I want you to understand around image handling is some of the different restrictions or requirements, so we can send up to 20 images across all the messages inside of a single request. There are some limitations around the size of each image and the height and width of each as well.

**VI [00:00]:** Khả năng nâng cao tiếp theo của Claude mà chúng ta sẽ tìm hiểu là khả năng thị giác (vision). Bất cứ khi nào gửi một user message cho Claude, bạn đều có thể tùy chọn đính kèm hình ảnh vào bên trong tin nhắn đó. Hãy hình dung với những hình ảnh này, chúng ta có thể yêu cầu Claude cho biết nội dung bên trong ảnh là gì, so sánh các bức ảnh khác nhau, hay đếm số lượng các đối tượng. Thực sự có rất nhiều khả năng ứng dụng ở đây. Điều đầu tiên tôi muốn bạn nắm rõ khi xử lý hình ảnh là một số giới hạn và yêu cầu kỹ thuật: chúng ta có thể gửi tối đa 20 hình ảnh trên toàn bộ các tin nhắn trong một request duy nhất. Ngoài ra cũng có những giới hạn về dung lượng cũng như chiều cao và chiều rộng của từng ảnh.

> **EN [00:40]:** And then finally, you need to understand that whenever we send an image off to Claude, that is going to count as some number of tokens that we are going to be charged for. And there is an equation you can use to roughly calculate how many tokens you'll be charged for based upon the height and the width of your image in pixels. Now to include an image itself, this is just yet another type of message part. So inside of our list of parts, we might add into a user message, we're going to add in a new type of image. We are going to include one image part for every image that we want to send to Claude inside of a message. So let me show you what I mean by that. If we want to include just one single image, that means we'll send a user message with one image part. And if we want to send a message off that has two separate images, those will be two separate image parts. We're just going to keep adding them to that list of parts inside of the user message. So now that we understand some of the technical limitations here and how we send an image off, there's something really important that I want to address right away.

**VI [00:40]:** Và cuối cùng, bạn cần hiểu rằng bất cứ khi nào gửi một hình ảnh cho Claude, hình ảnh đó sẽ được quy đổi thành một số lượng token nhất định mà bạn sẽ bị tính phí. Có một công thức giúp bạn ước tính số token bị tính phí dựa trên chiều cao và chiều rộng của ảnh theo đơn vị pixel. Để đính kèm bản thân hình ảnh, nó chỉ đơn giản là một loại phần tử (message part) khác. Trong danh sách các phần tử mà chúng ta thêm vào một user message, ta sẽ thêm một loại phần tử mới dành cho hình ảnh. Với mỗi hình ảnh muốn gửi cho Claude trong tin nhắn, ta sẽ đưa vào một phần tử hình ảnh tương ứng. Để tôi minh họa rõ hơn ý này: nếu chỉ muốn đính kèm một hình ảnh duy nhất, nghĩa là chúng ta gửi một user message có một phần tử hình ảnh; còn nếu muốn gửi tin nhắn chứa hai hình ảnh riêng biệt, đó sẽ là hai phần tử hình ảnh tách biệt. Ta cứ tiếp tục thêm chúng vào danh sách các phần tử bên trong user message. Bây giờ khi đã nắm được các giới hạn kỹ thuật và cách gửi ảnh đi, có một điều rất quan trọng mà tôi muốn đề cập ngay lập tức.

> **EN [01:36]:** Whenever a engineer starts making use of images with Claude, well, I noticed very often they start using prompts that are very simple, even kind of like the prompt I've got in this example right here. The number one way to get a good results out of Claude when you are making use of images is to continue to have a strong focus on prompting techniques. So if you just throw a image off to Claude and then put in a very simple prompt, very often you are not going to get back a good result. For example, consider the conversation on the right hand side . I put in an image with 12 marbles. I actually tested this by the way, and I asked it very simply how many marbles are in this image. And sure enough, I got back an incorrect count of 13.

**VI [01:36]:** Mỗi khi một kỹ sư bắt đầu sử dụng hình ảnh với Claude, tôi nhận thấy họ rất hay dùng những prompt cực kỳ đơn giản, thậm chí giống như prompt trong ví dụ ngay đây. Cách hàng đầu để nhận được kết quả tốt từ Claude khi làm việc với hình ảnh là tiếp tục chú trọng mạnh mẽ vào các kỹ thuật viết prompt. Nếu bạn chỉ ném một bức ảnh cho Claude kèm theo một prompt sơ sài, rất thường xuyên bạn sẽ không nhận được kết quả chính xác. Ví dụ, hãy xem đoạn hội thoại ở phía bên phải. Tôi đưa vào một bức ảnh có 12 viên bi — nhân tiện thì tôi đã tự thử nghiệm trường hợp này — và chỉ hỏi rất đơn giản là có bao nhiêu viên bi trong ảnh. Và quả nhiên, kết quả trả về lại đếm sai thành 13.

> **EN [02:16]:** We can dramatically increase Claude's accuracy when working with images by using the same kind of prompting techniques that we've already learned earlier on inside this course. So techniques like providing guidelines, providing analysis steps, or by using one shot or even multi shot examples. So let me show you two ways in which we could very easily enhance this prompt and actually get back the correct result. And again, I actually tested this out and made sure that these examples at least for me worked as expected. So the first thing we might do is provide a series of steps for Claude to go through in analyzing the image. Now, of course, this is only really going to work if we kind of already understand the content of the image that we're feeding into Claude. So in this scenario, I might ask Claude to first take a look and try to identify each individual marble and just count each of them one by one, and then ask it to recount a second time to verify the initial account and provide it a different mechanism or different strategy for counting the number of marbles.

**VI [02:16]:** Chúng ta có thể tăng mạnh độ chính xác của Claude khi xử lý hình ảnh bằng chính những kỹ thuật viết prompt mà bạn đã học trước đó trong khóa học này. Chẳng hạn như cung cấp các nguyên tắc hướng dẫn, đưa ra từng bước phân tích, hoặc sử dụng các ví dụ one-shot hay thậm chí là multi-shot. Hãy để tôi chỉ cho bạn hai cách rất dễ để cải thiện prompt này và thu về kết quả chính xác. Và một lần nữa, tôi đã trực tiếp kiểm chứng để đảm bảo những ví dụ này hoạt động đúng như mong đợi, ít nhất là trong trường hợp của tôi. Cách đầu tiên chúng ta có thể làm là cung cấp một chuỗi các bước để Claude thực hiện khi phân tích bức ảnh. Tất nhiên, cách này chỉ thực sự hiệu quả nếu chúng ta phần nào đã hiểu trước nội dung bức ảnh đưa vào cho Claude. Trong tình huống này, tôi có thể yêu cầu Claude trước tiên hãy quan sát, nhận diện từng viên bi riêng lẻ và đếm lần lượt từng viên một, sau đó yêu cầu đếm lại lần thứ hai để xác minh kết quả ban đầu bằng một cơ chế hoặc chiến lược đếm khác.

> **EN [03:14]:** And then finally, at the bottom, I ask, okay, now let's kind of compare those two different counts and figure out what the correct answer is. So by providing a more sophisticated prompt, I was able to get results with a correct count of 12 marbles. Another technique we might use here is one shot or multi shot prompting. So here's how that would work. Inside of my user message, I can alternate the presence of a image part and a text part. So in this scenario, I have a image part up here, a text part underneath it, and then another image, and then a text part. In the initial pair, I provide a image with 11 marbles and then say very plainly, the image above has 11 marbles inside of it. Providing an example like this can easily improve Claude 's accuracy when it goes to tackle your image later on. As usual, I would like to test out this feature in Claude inside of a Jupiter notebook. But this time around, we're going to have a little bit more complicated example.

**VI [03:14]:** Và cuối cùng ở phía dưới, tôi yêu cầu: được rồi, bây giờ hãy đối chiếu hai lần đếm khác nhau đó và xác định xem đâu là đáp án chính xác. Nhờ cung cấp một prompt chỉn chu và chi tiết hơn, tôi đã nhận được kết quả đếm đúng là 12 viên bi. Một kỹ thuật khác chúng ta có thể áp dụng ở đây là one-shot hoặc multi-shot prompting. Cách thức hoạt động như sau: bên trong user message, tôi có thể sắp xếp xen kẽ giữa phần tử hình ảnh và phần tử văn bản. Trong kịch bản này, tôi đặt một phần tử hình ảnh ở trên, một phần tử văn bản bên dưới, rồi tiếp theo là một ảnh nữa và một đoạn văn bản nữa. Ở cặp đầu tiên, tôi cung cấp một bức ảnh có 11 viên bi và nói rõ ràng rằng: bức ảnh phía trên có 11 viên bi. Việc đưa ra một ví dụ như vậy có thể dễ dàng cải thiện độ chính xác của Claude khi xử lý bức ảnh của bạn ở phía sau. Như thường lệ, tôi muốn thử nghiệm tính năng này của Claude bên trong một Jupyter notebook, nhưng lần này chúng ta sẽ đi vào một ví dụ phức tạp hơn một chút.

> **EN [04:08]:** And I want you to understand the scenario that we're going to walk through here inside of our notebook ahead of time by showing you a quick diagram. All right, so here is a sample use case of how we might use Claude's image support capability. So in case you 're not aware, in many parts of the United States, we have really bad wildfire problems where wildfire fire will begin, sweet through an area, and burn down a ton of houses. And because this is a very common risk, a lot of people want fire insurance to ensure their home in a case it gets burned down. But these insurers are very much aware that a house can absolutely be burned down tomorrow or next year or very shortly. So these insurers will very often require a homeowner who wants to ensure their home to trim trees or even cut trees down entirely around their house. Now , the insurer needs to actually verify and make sure that the homeowner is taking care of the trees appropriately.

**VI [04:08]:** Và tôi muốn bạn hiểu trước kịch bản mà chúng ta sẽ thực hành trong notebook thông qua một sơ đồ ngắn gọn. Được rồi, đây là một trường hợp sử dụng mẫu minh họa cách chúng ta có thể tận dụng khả năng hỗ trợ hình ảnh của Claude. Nếu bạn chưa biết, ở nhiều khu vực tại Hoa Kỳ có vấn đề cháy rừng rất nghiêm trọng, nơi đám cháy khởi phát, quét qua một vùng và thiêu rụi hàng loạt ngôi nhà. Vì đây là một rủi ro rất phổ biến, nhiều người muốn mua bảo hiểm hỏa hoạn để bảo vệ ngôi nhà của mình phòng trường hợp bị cháy. Tuy nhiên, các công ty bảo hiểm hiểu rất rõ rằng một ngôi nhà hoàn toàn có thể bị cháy ngay ngày mai, năm sau hoặc trong tương lai gần. Do đó, họ thường yêu cầu chủ nhà muốn mua bảo hiểm phải tỉa bớt cành cây hoặc thậm chí chặt bỏ hoàn toàn cây cối xung quanh nhà. Lúc này, công ty bảo hiểm cần thực sự kiểm tra và xác minh rằng chủ nhà đang xử lý cây cối đúng theo quy định.

> **EN [05:01]:** But to verify that, they might have to send out a person to inspect each property and probably do that inspection maybe once every year or once every two years. That would become expensive really, really quickly. So one way that we can automate this process is by getting high resolution up to date satellite imagery, and then feed it into Claude and ask Claude for a fire risk assessment. We might ask Claude in particular to try to detect the main residence on the property. So in other words, inside of a satellite image of a property, find the main home that is presumably insured. And then take a look for maybe tree branches that are overhanging the residence, which is a very common risk of fire. Maybe try to gauge how difficult it is for fire services to actually access the residence. So make sure in other words, there's kind of a clear path to get to the home.

**VI [05:01]:** Nhưng để xác minh điều đó, họ có thể phải cử người đến kiểm tra từng bất động sản, có lẽ mỗi năm hoặc hai năm một lần. Chi phí cho việc này sẽ tăng lên rất nhanh. Vì vậy, một cách để chúng ta tự động hóa quy trình này là thu thập ảnh vệ tinh độ phân giải cao, được cập nhật mới nhất, rồi đưa vào Claude và yêu cầu Claude đánh giá rủi ro hỏa hoạn. Cụ thể, chúng ta có thể yêu cầu Claude thử nhận diện ngôi nhà chính trên khu đất đó. Nói cách khác, trong ảnh vệ tinh của một bất động sản, hãy tìm ngôi nhà chính được cho là nằm trong hợp đồng bảo hiểm. Sau đó kiểm tra xem có cành cây nào vươn ra che phủ trên ngôi nhà không — đây là một nguy cơ gây cháy rất phổ biến. Ngoài ra, có thể ước lượng mức độ khó khăn để lực lượng cứu hỏa tiếp cận ngôi nhà, tức là đảm bảo có một lối đi thông thoáng dẫn vào nhà.

> **EN [05:46]:** And also take a look at the trees around the home and make sure that they are not too closely or tightly packed, which in its own right could be a fire risk as well. All right, so let's go over to notebook and see how we could implement this. I'm inside of a new notebook called 002 images. Inside of here, I have already put together a starter prompt for us. Now notice that this prompt is highly detailed and walks Claude through different points or different ideas that I want analyzed inside the image. I could have written out a very simple prompt of something like provide a fire risk score based upon the satellite image of this property and just left it there. I can almost guarantee you I would not get a good result.

**VI [05:46]:** Đồng thời cũng cần xem xét cây cối xung quanh ngôi nhà để đảm bảo chúng không mọc quá dày hoặc san sát nhau, vì bản thân điều này cũng có thể là một nguy cơ hỏa hoạn. Được rồi, hãy chuyển sang notebook để xem chúng ta có thể triển khai việc này như thế nào. Tôi đang mở một notebook mới có tên 002 images. Trong đây, tôi đã soạn sẵn một prompt khởi đầu cho chúng ta. Hãy để ý rằng prompt này rất chi tiết và dẫn dắt Claude đi qua từng khía cạnh hoặc tiêu chí mà tôi muốn phân tích trong bức ảnh. Tôi hoàn toàn có thể viết một prompt rất đơn giản kiểu như hãy đưa ra điểm đánh giá rủi ro hỏa hoạn dựa trên ảnh vệ tinh của bất động sản này rồi dừng lại ở đó. Nhưng tôi gần như chắc chắn với bạn rằng làm vậy sẽ không cho ra kết quả tốt.

> **EN [06:24]:** So instead, I applied some of the different prompt engineering techniques we have learned about previously, and I provided a series of different analysis steps for Claude to go through. Step one, first find the actual primary residence inside of the satellite photo. Step two, take a look at the tree density, then take a look at the ability for fire services to actually access the property. Take a look at how many trees or specifically branches are overhanging the roof, which is a very common fire risk, and then finally assign a fire risk rating based upon all these different qualities. And I provide some criteria on helping it decide whether it should be a one, two, three, or four. And then finally at the very bottom, write a one sentence summary for each with a final score. So that's our prompt. I'm going to make sure I run that cell, and then let's go down here to the bottom, and we're going to write out some code to read in a sample image and feed it into Claude with that prompt and see what kind of result we get. One other quick item in the same directory as this 002 images notebook,

**VI [06:24]:** Thay vào đó, tôi đã áp dụng một số kỹ thuật prompt engineering mà chúng ta đã tìm hiểu trước đây, đồng thời cung cấp một chuỗi các bước phân tích cụ thể để Claude thực hiện lần lượt. Bước một, trước tiên hãy xác định ngôi nhà chính thực tế trong ảnh vệ tinh. Bước hai, xem xét mật độ cây cối, sau đó đánh giá khả năng tiếp cận bất động sản của lực lượng cứu hỏa. Tiếp theo, kiểm tra xem có bao nhiêu cây — hay cụ thể hơn là cành cây — đang vươn ra che lên mái nhà, vì đây là nguy cơ hỏa hoạn rất phổ biến, và cuối cùng đưa ra mức xếp hạng rủi ro hỏa hoạn dựa trên tất cả những yếu tố này. Tôi cũng cung cấp một số tiêu chí để giúp mô hình quyết định mức điểm nên là một, hai, ba hay bốn. Và cuối cùng ở phần dưới cùng, viết một câu tóm tắt cho từng mục kèm theo điểm số cuối cùng. Đó là prompt của chúng ta. Tôi sẽ chạy cell này trước, rồi chúng ta kéo xuống dưới cùng để viết một đoạn code đọc vào một ảnh mẫu, đưa ảnh đó vào Claude cùng với prompt này và xem kết quả thu được như thế nào. Thêm một điểm nhỏ nữa: trong cùng thư mục với notebook 002 images này,

> **EN [07:25]:** you should find a images directory. And inside there, I have seven different PNG files that are each a satellite photo image of a house that has some trees around it . So we should have one, two has very low fire risk here, and then three, very, very low fire risk. And then we could go through and see some different examples. I think seven is pretty bad. So I would expect to see a very poor fire rating score on number seven, but let's test everything out and see if it works or not. All right, so inside of our cell down here, I'm going to first open up one of those image files and read it as a series of bytes. So I'm going to get the raw image data. I'll say with open images, and I'll start off with property seven, just because as we saw that one is particularly egregious, I'm going to read the contents of that file into a image bytes variable. I'll then make my list of messages. I'll add a user message. And in this case, I'm going to add in one single image. So

**VI [07:25]:** bạn sẽ thấy một thư mục images. Bên trong đó, tôi có bảy file PNG khác nhau, mỗi file là một ảnh chụp vệ tinh của một ngôi nhà có cây cối xung quanh. Chẳng hạn như ảnh một, ảnh hai có rủi ro hỏa hoạn rất thấp, rồi ảnh ba thì rủi ro cực kỳ thấp. Chúng ta có thể xem qua một vài ví dụ khác nhau. Tôi thấy ảnh số bảy khá tệ, nên tôi kỳ vọng số bảy sẽ nhận điểm đánh giá rủi ro hỏa hoạn rất kém — nhưng hãy cùng chạy thử mọi thứ để xem nó hoạt động ra sao. Được rồi, trong cell bên dưới này, trước tiên tôi sẽ mở một trong các file ảnh đó và đọc nó dưới dạng một chuỗi byte để lấy dữ liệu ảnh thô. Tôi sẽ gọi with open với thư mục images, bắt đầu bằng property seven chỉ vì như chúng ta vừa thấy ảnh này đặc biệt nghiêm trọng, rồi đọc nội dung file đó vào biến image bytes. Sau đó tôi sẽ tạo danh sách messages, thêm một user message, và trong trường hợp này tôi sẽ đưa vào một ảnh duy nhất. Vậy

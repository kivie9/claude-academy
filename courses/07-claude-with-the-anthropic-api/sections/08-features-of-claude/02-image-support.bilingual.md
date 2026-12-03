# 8.2 — Image support
**Tiêu đề (VI):** Hỗ trợ hình ảnh
- **Khóa học:** Building with the Claude API · **Chương 8:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287778
- **Bản tiếng Anh nguyên gốc:** [`02-image-support.en.md`](./02-image-support.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude's vision capabilities let you include images in your messages and ask Claude to analyze them in countless ways. You can ask Claude to describe what's in an image, compare multiple images, count objects, or perform complex visual analysis tasks.

**VI:** Khả năng thị giác (vision) của Claude cho phép bạn đính kèm hình ảnh vào tin nhắn và yêu cầu Claude phân tích chúng theo vô số cách. Bạn có thể yêu cầu Claude mô tả nội dung trong ảnh, so sánh nhiều ảnh, đếm đối tượng hoặc thực hiện các tác vụ phân tích hình ảnh phức tạp.

## Image Handling Basics
## Kiến thức cơ bản về xử lý hình ảnh

> **EN:**
> There are several important limitations to keep in mind when working with images:

**VI:** Có một số giới hạn quan trọng bạn cần lưu ý khi làm việc với hình ảnh:

> **EN:**
> - Up to 100 images across all messages in a single request

**VI:** - Tối đa 100 hình ảnh trên toàn bộ các tin nhắn trong một request

> **EN:**
> - Max size of 5MB per image

**VI:** - Dung lượng tối đa 5MB cho mỗi hình ảnh

> **EN:**
> - When sending one image: max height/width of 8000px

**VI:** - Khi gửi một ảnh: chiều cao/chiều rộng tối đa 8000px

> **EN:**
> - When sending multiple images: max height/width of 2000px

**VI:** - Khi gửi nhiều ảnh: chiều cao/chiều rộng tối đa 2000px

> **EN:**
> - Images can be included as base64 encoding or a URL to the image

**VI:** - Hình ảnh có thể được đính kèm dưới dạng mã hóa base64 hoặc URL trỏ đến ảnh

> **EN:**
> - Each image counts as tokens based on its dimensions: `tokens = (width px × height px) / 750`

**VI:** - Mỗi hình ảnh được tính thành token dựa trên kích thước của nó: `tokens = (width px × height px) / 750`

> **EN:**
> To send an image to Claude, you include an image block in your user message alongside text blocks. Here's the structure:

**VI:** Để gửi hình ảnh cho Claude, bạn thêm một image block vào user message cùng với các text block. Cấu trúc như sau:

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

## Message Flow
## Luồng tin nhắn

> **EN:**
> The conversation works just like text-only interactions. Your server sends a user message containing both image and text blocks to Claude, and Claude responds with a text block containing its analysis.

**VI:** Cuộc hội thoại hoạt động tương tự như các tương tác chỉ có văn bản. Server của bạn gửi một user message chứa cả image block và text block tới Claude, và Claude phản hồi lại bằng một text block chứa phần phân tích.

## Prompting Techniques
## Kỹ thuật Prompting

> **EN:**
> The key to getting good results with images is applying the same prompting engineering techniques you'd use with text. Simple prompts often lead to poor results. For example, asking "How many marbles are in this image?" might return an incorrect count.

**VI:** Chìa khóa để đạt được kết quả tốt với hình ảnh là áp dụng chính những kỹ thuật prompt engineering mà bạn dùng cho văn bản. Các prompt đơn giản thường cho kết quả kém. Ví dụ, chỉ hỏi "Có bao nhiêu viên bi trong ảnh này?" có thể trả về số lượng sai.

> **EN:**
> You can dramatically improve Claude's accuracy by:

**VI:** Bạn có thể cải thiện đáng kể độ chính xác của Claude bằng cách:

> **EN:**
> - Providing detailed guidelines and analysis steps

**VI:** - Cung cấp hướng dẫn và các bước phân tích chi tiết

> **EN:**
> - Using one-shot or multi-shot examples

**VI:** - Sử dụng ví dụ one-shot hoặc multi-shot

> **EN:**
> - Breaking down complex tasks into smaller steps

**VI:** - Chia nhỏ các tác vụ phức tạp thành từng bước nhỏ hơn

### Step-by-Step Analysis
### Phân tích từng bước

> **EN:**
> Instead of a simple question, provide Claude with a methodology:

**VI:** Thay vì đặt một câu hỏi đơn giản, hãy cung cấp cho Claude một phương pháp thực hiện:

```
Analyze this image of marbles and determine the exact count using this methodology:
1. Begin by identifying each unique marble one at a time. Assign each a number as you identify it.
2. Verify your result by counting with a different method. Start from the bottom-left corner and work row by row, from left to right.

What is the exact, verified number of marbles in this image?
```

### One-Shot Examples
### Ví dụ One-Shot

> **EN:**
> You can also improve accuracy by providing examples within your message. Include an image with a known count, state the correct answer, then ask about your target image. This gives Claude a reference point for the type of analysis you want.

**VI:** Bạn cũng có thể cải thiện độ chính xác bằng cách đưa vào các ví dụ ngay trong tin nhắn. Hãy đính kèm một hình ảnh đã biết trước số lượng, nêu rõ đáp án đúng, sau đó mới hỏi về hình ảnh mục tiêu của bạn. Cách này tạo cho Claude một điểm tham chiếu về kiểu phân tích bạn mong muốn.

## Real-World Example: Fire Risk Assessment
## Ví dụ thực tế: Đánh giá rủi ro cháy nổ

> **EN:**
> Here's a practical application: automating fire risk assessments for home insurance. Instead of sending inspectors to every property, insurance companies can use satellite imagery and Claude's analysis.

**VI:** Dưới đây là một ứng dụng thực tế: tự động hóa việc đánh giá rủi ro hỏa hoạn cho bảo hiểm nhà ở. Thay vì cử nhân viên thẩm định đến từng căn nhà, các công ty bảo hiểm có thể sử dụng ảnh vệ tinh kết hợp với khả năng phân tích của Claude.

> **EN:**
> The system analyzes satellite images to identify:

**VI:** Hệ thống phân tích ảnh vệ tinh để nhận diện:

> **EN:**
> - Dense, close-packed trees near the residence

**VI:** - Cây cối rậm rạp, mọc sát nhau gần khu vực nhà ở

> **EN:**
> - Difficult access routes for emergency services

**VI:** - Lối tiếp cận khó khăn cho lực lượng cứu hộ

> **EN:**
> - Branches overhanging the residence

**VI:** - Cành cây vươn ra phía trên mái nhà

> **EN:**
> Rather than a simple prompt like "provide a fire risk score," a well-structured prompt breaks down the analysis into specific steps:

**VI:** Thay vì một prompt đơn giản như "hãy đưa ra điểm rủi ro hỏa hoạn", một prompt có cấu trúc tốt sẽ chia nhỏ quá trình phân tích thành các bước cụ thể:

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

> **EN:**
> This detailed prompt guides Claude through a systematic analysis, resulting in much more accurate and useful assessments than a simple request would provide.

**VI:** Prompt chi tiết này dẫn dắt Claude thực hiện phân tích một cách có hệ thống, mang lại kết quả đánh giá chính xác và hữu ích hơn nhiều so với một yêu cầu đơn giản.

> **EN:**
> Remember: the same prompting techniques that work for text apply to images. Invest time in crafting detailed, structured prompts rather than relying on simple questions if you want reliable results.

**VI:** Hãy nhớ: những kỹ thuật prompting hiệu quả với văn bản cũng áp dụng tương tự cho hình ảnh. Hãy đầu tư thời gian xây dựng các prompt chi tiết, có cấu trúc rõ ràng thay vì dựa vào những câu hỏi đơn giản nếu bạn muốn có kết quả đáng tin cậy.

#### Downloads
#### Tải xuống

> **EN:**
> - [images.zip](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287778) *(tải từ trang bài học)*

**VI:** - [images.zip](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287778) *(tải từ trang bài học)*

> **EN:**
> - [002_images.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287778) *(tải từ trang bài học)*

**VI:** - [002_images.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287778) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next advanced capability of Claude that we are going to investigate is Claude's vision capabilities. Whenever we send a user message off to Claude, we can optionally include images inside of the message. We can then ask Claude to do just about anything you can possibly imagine with these images. So we could ask Claude to tell us what is contained inside them. We could ask Claude to compare different images. We can ask Claude to count different objects. Really, there's a lot of different possibilities here. The first thing I want you to understand around image handling is some of the different restrictions or requirements. We can send up to 100 images across all the messages inside of a single request. There are some limitations around the size of each image and the height and width as well. And finally, you need to understand that whenever you send an image off to Claude, that is going to count for some number of tokens that you are going to be charged for. There is an equation you can use to roughly calculate how many tokens you'll be charged for based upon the height and the width of the image in pixels.

**VI [00:00]:** Khả năng nâng cao tiếp theo của Claude mà chúng ta sẽ tìm hiểu là năng lực thị giác (vision). Mỗi khi gửi một user message tới Claude, bạn có thể tùy chọn đính kèm hình ảnh ngay trong tin nhắn đó. Sau đó, bạn có thể yêu cầu Claude làm hầu như mọi thứ bạn có thể nghĩ ra với các hình ảnh này — chẳng hạn mô tả xem bên trong ảnh có gì, so sánh nhiều ảnh khác nhau, hay đếm các đối tượng. Thực sự có rất nhiều khả năng ứng dụng ở đây. Điều đầu tiên tôi muốn bạn nắm rõ về cách xử lý hình ảnh là một số giới hạn và yêu cầu kỹ thuật. Chúng ta có thể gửi tối đa 100 hình ảnh trên toàn bộ các tin nhắn trong một request duy nhất. Ngoài ra còn có các giới hạn về dung lượng của từng ảnh cũng như chiều cao và chiều rộng. Và cuối cùng, bạn cần biết rằng mỗi khi gửi một hình ảnh cho Claude, nó sẽ được quy đổi thành một lượng token nhất định và bạn sẽ bị tính phí cho số token đó. Có một công thức giúp bạn ước tính gần đúng số token sẽ bị tính dựa trên chiều cao và chiều rộng của hình ảnh theo đơn vị pixel.

> **EN [00:51]:** To send an image off to Claude, we are going to include yet another type of block inside of a user message. This is an image block. We can attach multiple different image blocks inside of one single user message. Each image block is going to hold a reference to a single image. Inside this image block, we can attach either the raw image data, which is what I showed in this diagram over here on the right-hand side, or alternatively, we can provide a URL to an image that is hosted somewhere online. So now that we understand some of the technical limitations here and how we send the image off, there's something really important that I want to address right away. Whenever an engineer starts making use of images with Claude, well, I notice very often they start using prompts that are very simple, even kind of like the prompt I've gotten this example right here. The number one way to get good results out of Claude when you are making use of images is to continue to have a strong focus on prompting techniques. So if you just throw an image off to Claude and then put in a very simple prompt, very often you are not going to get back a good result. For example, consider the conversation on the right-hand side. I

**VI [00:51]:** Để gửi một hình ảnh cho Claude, chúng ta sẽ thêm một loại block nữa vào bên trong user message, gọi là image block. Chúng ta có thể đính kèm nhiều image block khác nhau trong cùng một user message, mỗi image block giữ tham chiếu tới một hình ảnh duy nhất. Bên trong image block này, ta có thể đính kèm dữ liệu ảnh thô — như minh họa trong sơ đồ ở phía bên phải — hoặc cung cấp URL trỏ đến một hình ảnh đang được lưu trữ trực tuyến ở đâu đó. Giờ khi đã hiểu các giới hạn kỹ thuật cũng như cách gửi ảnh đi, có một điều rất quan trọng tôi muốn đề cập ngay. Khi các kỹ sư mới bắt đầu sử dụng hình ảnh với Claude, tôi nhận thấy họ rất hay dùng những prompt quá đơn giản, gần giống như ví dụ tôi đang hiển thị ở đây. Cách hàng đầu để nhận được kết quả tốt từ Claude khi làm việc với hình ảnh là tiếp tục chú trọng vào các kỹ thuật prompting. Nếu bạn chỉ ném một tấm ảnh cho Claude kèm theo một prompt sơ sài, rất thường xuyên bạn sẽ không nhận được kết quả tốt. Ví dụ, hãy xem đoạn hội thoại ở phía bên phải. Tôi

> **EN [01:54]:** put in an image with 12 marbles. I actually tested this by the way and I asked it very simply how many marbles are in this image. And sure enough, I got back an incorrect count of 13. We can dramatically increase Claude's accuracy when working with images by using the same kind of prompting techniques that we've already learned earlier on inside this course. So techniques like providing guidelines, providing analysis steps, or by using one shot or even multi-shot examples. So let me show you two ways in which we could very easily enhance this prompt and actually get back the correct result. And again, I actually tested this out and made sure that these examples, at least for me, worked as expected. So the first thing we might do is provide a series of steps for Claude to go through in analyzing the image. Now, of course, this is only really going to work if we kind of already understand the content of the image that we're feeding into Claude.

**VI [01:54]:** đã đưa vào một hình ảnh có 12 viên bi. Nhân tiện, tôi thực sự đã thử nghiệm việc này và hỏi rất đơn giản rằng có bao nhiêu viên bi trong ảnh. Và quả nhiên, tôi nhận lại kết quả đếm sai là 13. Chúng ta có thể tăng đáng kể độ chính xác của Claude khi làm việc với hình ảnh bằng cách áp dụng chính những kỹ thuật prompting đã học ở phần trước của khóa học — như cung cấp hướng dẫn chi tiết, đưa ra các bước phân tích, hoặc dùng ví dụ one-shot hay thậm chí multi-shot. Vậy để tôi chỉ cho bạn hai cách rất đơn giản để cải thiện prompt này và thực sự nhận về kết quả đúng. Và một lần nữa, tôi đã tự kiểm chứng thực tế để đảm bảo ít nhất trong các thử nghiệm của tôi, những ví dụ này hoạt động đúng như kỳ vọng. Cách đầu tiên chúng ta có thể làm là đưa ra một chuỗi các bước để Claude lần lượt thực hiện khi phân tích ảnh. Tất nhiên, cách này chỉ thực sự hiệu quả khi bạn đã phần nào nắm được nội dung bên trong hình ảnh mà mình đưa cho Claude.

> **EN [02:45]:** So in this scenario, I might ask Claude to first take a look and try to identify each individual marble and just count each of them one by one. and then ask it to recount a second time to verify the initial count and provide it a different mechanism or different strategy for counting the number of marbles. And then finally at the bottom, I ask, okay, now let's kind of compare those two different counts and figure out what the correct answer is. So by providing a more sophisticated prompt, I was able to get results with a correct count of 12 marbles. Another technique we might use here is one shot or multi-shot prompting. So here's how that would work. Inside of my user message, I can alternate the presence of an image part and a text part.

**VI [02:45]:** Vì vậy trong tình huống này, tôi có thể yêu cầu Claude trước hết hãy quan sát, nhận diện từng viên bi riêng lẻ và đếm lần lượt từng viên một; sau đó yêu cầu nó đếm lại lần thứ hai để kiểm chứng kết quả ban đầu bằng một cơ chế hoặc chiến lược đếm khác. Cuối cùng ở phần dưới, tôi yêu cầu: được rồi, giờ hãy đối chiếu hai lần đếm đó để xác định đáp án chính xác. Nhờ cung cấp một prompt bài bản hơn như vậy, tôi đã thu được kết quả đếm đúng là 12 viên bi. Một kỹ thuật khác chúng ta có thể áp dụng ở đây là one-shot hoặc multi-shot prompting. Cách hoạt động của nó như sau: bên trong user message của mình, bạn có thể đặt xen kẽ một phần hình ảnh và một phần văn bản.

> **EN [03:28]:** So in this scenario, I have an image part up here, a text part underneath it, and then another image, and then a text part. In the initial pair, I provide an image with 11 marbles, and then say very plainly, the image above has 11 marbles inside of it. Providing an example like this can easily improve Claude's accuracy when it goes to tackle your image later on. As usual, I would like to test out this feature in Claude inside of a Jupyter notebook. But this time around, we're going to have a little bit more complicated example. And I want you to understand the scenario that we're going to walk through here inside of our notebook ahead of time by showing you a quick diagram. All right, so here is a sample use case of how we might use Claude's image support capability. So in case you're not aware, in many parts of the United States, we have really bad wildfire problems, where wildfire will begin sweep through an area and burn down a ton of houses. And because this is a very common risk, a lot of people want fire insurance to ensure their home in case it gets burned down. But these insurers are very much aware that a house can absolutely be burned down tomorrow or next year

**VI [03:28]:** Trong kịch bản này, tôi có một phần hình ảnh ở trên, một phần văn bản ngay bên dưới, rồi tiếp tục một hình ảnh khác và một phần văn bản nữa. Ở cặp đầu tiên, tôi cung cấp một bức ảnh có 11 viên bi và nêu rất rõ ràng: bức ảnh phía trên có 11 viên bi. Việc cung cấp một ví dụ mẫu như vậy có thể dễ dàng nâng cao độ chính xác của Claude khi xử lý hình ảnh của bạn ngay sau đó. Như thường lệ, tôi muốn thử nghiệm tính năng này của Claude trong một Jupyter notebook. Tuy nhiên lần này, chúng ta sẽ làm một ví dụ phức tạp hơn một chút. Và tôi muốn bạn hiểu trước kịch bản mà chúng ta sẽ đi qua trong notebook bằng cách xem nhanh một sơ đồ. Được rồi, đây là một trường hợp sử dụng mẫu minh họa cách tận dụng khả năng hỗ trợ hình ảnh của Claude. Nếu bạn chưa biết, ở nhiều khu vực tại Hoa Kỳ có vấn nạn cháy rừng rất nghiêm trọng, nơi các đám cháy có thể quét qua cả một khu vực và thiêu rụi hàng loạt ngôi nhà. Vì đây là rủi ro rất phổ biến, nhiều người muốn mua bảo hiểm cháy nổ cho ngôi nhà của mình phòng trường hợp bị thiêu rụi. Nhưng các công ty bảo hiểm hiểu rất rõ rằng một ngôi nhà hoàn toàn có thể gặp hỏa hoạn vào ngày mai hoặc năm sau

> **EN [04:33]:** or very shortly. So these insurers will very often require a homeowner who wants to ensure their home to trim trees or even cut trees down entirely around their house. Now the insurer needs to actually verify and make sure that the homeowner is taking care of the trees appropriately. But to verify that, they might have to send out a person to inspect each property and probably do that inspection maybe once every year or once every two years. That would become expensive really, really quickly. So one way that we can automate this process is by getting high resolution up to date satellite imagery and then feed it into Claude and ask Claude for a fire risk assessment. We might ask Claude in particular to try to detect the main residence on the property. So in other words, inside of a satellite image of a property, find the main home that is presumably insured. And then take a look for maybe tree branches that are overhanging the residence, which is a very common risk of fire.

**VI [04:33]:** hoặc rất sớm. Vì vậy, các công ty bảo hiểm này thường yêu cầu chủ nhà muốn mua bảo hiểm cho ngôi nhà của mình phải tỉa cành hoặc thậm chí chặt bỏ hoàn toàn cây cối xung quanh nhà. Lúc này, công ty bảo hiểm cần xác minh thực tế để đảm bảo chủ nhà đang xử lý cây cối đúng quy định. Nhưng để kiểm tra việc đó, họ có thể phải cử nhân viên đến tận nơi khảo sát từng bất động sản, có thể là một năm một lần hoặc hai năm một lần. Chi phí cho việc này sẽ tăng lên cực kỳ nhanh chóng. Vì thế, một cách để chúng ta tự động hóa quy trình này là thu thập ảnh vệ tinh độ phân giải cao mới nhất, đưa vào Claude và yêu cầu Claude đánh giá rủi ro hỏa hoạn. Cụ thể, chúng ta có thể yêu cầu Claude thử xác định ngôi nhà chính trên thửa đất. Nói cách khác, trong ảnh vệ tinh của một bất động sản, hãy tìm ngôi nhà chính nhiều khả năng được mua bảo hiểm. Sau đó, kiểm tra xem có cành cây nào vươn ra phía trên mái nhà hay không, vì đó là một nguy cơ gây cháy rất phổ biến.

> **EN [05:25]:** Maybe try to gauge how difficult it is for fire services to actually access the residence. So make sure in other words, there's kind of a clear path to get to the home and also take a look at the trees around the home and make sure that they are not too closely or tightly packed, which in its own right could be a fire risk as well. All right, so let's go over to notebook and see how we could implement this. I'm inside of a new notebook called 002 images. Inside of here, I have already put together a starter prompt for us. Now notice that this prompt is highly detailed and walks Claude through different points or different ideas that I want analyzed inside the image. I could have written out a very simple prompt of something like provide a fire score based upon the satellite image of this property and just left it there. I can almost guarantee you I would not get a good result. So instead, I applied some of the different prompt engineering techniques we've learned about previously, and I provided a series of different analysis steps for Claude to go through. Step 1. First, find the actual primary residence inside of the satellite photo. Step 2. Take

**VI [05:25]:** Có thể thử ước lượng mức độ khó khăn để lực lượng cứu hỏa tiếp cận ngôi nhà. Nói cách khác, hãy đảm bảo có lối đi thông thoáng dẫn vào nhà, đồng thời kiểm tra cây cối xung quanh để chắc chắn chúng không mọc quá dày đặc hay sát nhau, vì bản thân điều đó cũng là một nguy cơ hỏa hoạn. Được rồi, giờ chúng ta hãy chuyển sang notebook để xem cách triển khai bài toán này. Tôi đang ở trong một notebook mới tên là 002 images. Ở đây, tôi đã soạn sẵn một prompt khởi đầu cho chúng ta. Hãy để ý rằng prompt này rất chi tiết và dẫn dắt Claude đi qua từng điểm, từng khía cạnh mà tôi muốn phân tích trong bức ảnh. Tôi hoàn toàn có thể viết một prompt rất đơn giản kiểu như hãy chấm điểm nguy cơ cháy dựa trên ảnh vệ tinh của bất động sản này rồi dừng lại ở đó. Nhưng tôi gần như chắc chắn với bạn là kết quả thu được sẽ không tốt. Thay vào đó, tôi đã áp dụng một số kỹ thuật prompt engineering mà chúng ta đã học trước đây, và cung cấp một chuỗi các bước phân tích để Claude thực hiện lần lượt. Bước 1: Trước tiên, xác định ngôi nhà chính thực tế trong ảnh vệ tinh. Bước 2: Xem xét

> **EN [06:28]:** a look at the tree density. Then take a look at the ability for fire services to actually access the property. Take a look at how many trees or specifically branches are overhanging the roof, which is a very common fire risk, and then finally assign a fire risk rating based upon all these different qualities. And I provide some criteria on helping it decide whether it should be a 1, 2, 3, or 4. And then finally at the very bottom, write a one-cent summary for each with a final score. So that's our prompt. I'm going to make sure I run that cell. And then let's go down here to the bottom. And we're going to write out some code to read in a sample image and feed it into Claude with that prompt and see what kind of result we get. One other quick item. Attach to this lecture, you will find a zip archive called images.zip.

**VI [06:28]:** mật độ cây cối. Tiếp theo, xem xét khả năng tiếp cận bất động sản của lực lượng cứu hỏa. Kiểm tra xem có bao nhiêu cây, hoặc cụ thể là cành cây, đang vươn qua mái nhà — một rủi ro cháy rất phổ biến — và cuối cùng gán mức đánh giá rủi ro hỏa hoạn dựa trên tất cả những yếu tố này. Tôi cũng đưa ra các tiêu chí để giúp Claude quyết định xem mức điểm nên là 1, 2, 3 hay 4. Cuối cùng ở phần dưới cùng, viết một câu tóm tắt cho từng yếu tố kèm theo điểm số cuối cùng. Đó là toàn bộ prompt của chúng ta. Tôi sẽ chạy cell này trước. Sau đó, hãy kéo xuống phía dưới để viết một đoạn code đọc một ảnh mẫu, đưa vào Claude cùng với prompt đó và xem kết quả trả về như thế nào. Một lưu ý nhanh nữa: đính kèm với bài giảng này, bạn sẽ thấy một tệp nén zip tên là images.zip.

> **EN [07:14]:** Make sure you extract that archive and place the images directory into the same folder as your notebook. This folder contains some different satellite imagery of different houses with some number of trees around it. So for example, Image 1 has a house with definitely a good amount of tree overhang. Image 2 has definitely a lot less trees, but there's still a little bit close tree right here to the property. And you can go through the rest and just verify that, yeah, we've definitely got some satellite imagery here. So our goal is going to be to send these different images into Claude and get a fire score rating for each. Back inside my notebook, I'm going to first begin by opening up an image file and converting its contents into base 64. So I'll do a width open. In the images directory, I'm going to look for image seven specifically. And I'm using that image in particular because it is absolutely surrounded by trees. So here's prop seven dot PNG. As you can see, definitely a lot of issues with fire here. I'm going to get the image files as base 64, standard underscore B64 and code. I'm going to pass an F dot

**VI [07:14]:** Hãy nhớ giải nén tệp đó và đặt thư mục images vào cùng thư mục với notebook của bạn. Thư mục này chứa nhiều ảnh vệ tinh khác nhau của các ngôi nhà với lượng cây cối xung quanh khác nhau. Chẳng hạn, Ảnh 1 có một ngôi nhà với khá nhiều cành cây vươn trùm lên trên. Ảnh 2 có ít cây hơn hẳn, nhưng vẫn có một cây mọc hơi sát vào khu đất ngay đây. Bạn có thể xem qua các ảnh còn lại để kiểm tra và thấy đúng là chúng ta có bộ ảnh vệ tinh ở đây. Mục tiêu của chúng ta là gửi các bức ảnh này vào Claude và nhận về điểm đánh giá nguy cơ cháy cho từng ảnh. Quay lại notebook của tôi, trước tiên tôi sẽ mở một tệp ảnh và chuyển nội dung của nó sang base64. Tôi sẽ dùng with open. Trong thư mục images, tôi sẽ tìm cụ thể ảnh số 7. Tôi chọn ảnh này vì nó bị cây cối bao phủ hoàn toàn xung quanh. Đây là tệp prop7.png. Như bạn thấy, rõ ràng có rất nhiều vấn đề về nguy cơ cháy ở đây. Tôi sẽ lấy dữ liệu ảnh dưới dạng base64 bằng standard_b64encode, truyền vào f.

> **EN [08:19]:** read and I'll decode into utf-8. I'm then going to add in an empty list of messages. I'll add a user message into it. And this message that I am adding in is going to have two separate blocks. It is first going to have an image block, exactly with the structure that you see right here, and it will have a text block. And a text block is going to contain the actual directions that I want to feed into Claude. So I'll add in first a dictionary to represent the image block. So a type of image with a nested dictionary assigned to source that has a type of base 64, a media underscore type of image slash PNG. and data that's going to be the image bytes encoded as base 64.

**VI [08:19]:** read rồi giải mã sang utf-8. Tiếp theo, tôi sẽ khởi tạo một danh sách messages rỗng và thêm một user message vào đó. Message tôi thêm vào sẽ gồm hai block riêng biệt. Đầu tiên là một image block với cấu trúc chính xác như bạn thấy ở đây, và thứ hai là một text block. Text block sẽ chứa phần hướng dẫn thực tế mà tôi muốn gửi cho Claude. Vì vậy, trước hết tôi sẽ thêm một dictionary để biểu diễn image block: với type là image, kèm một dictionary lồng bên trong gán cho source có type là base64, media_type là image/png, và data là chuỗi byte của ảnh đã được mã hóa base64.

> **EN [09:06]:** Then after that dictionary, I'll add in my actual prompt. So I'll give this a type of text. And then the prompt that I want to send in, I assign to the prompt variable right there. So I'll do a text of prompt. All right, finally, I'll call chat and pass in my list of messages. I'm going to run this and let's see what we get. Looking at the response, I'm going to scroll down to the very bottom and I should see a fire risk rating. In this case, I got a fire risk of high or a score in particular of three. So I think Claude did a pretty reasonable job of evaluating all the trees around the main property and deciding that, yeah, there's probably going to be an issue here. Before we move on, there is one last thing I want to remind you around images.

**VI [09:06]:** Sau dictionary đó, tôi sẽ thêm phần prompt thực tế của mình. Tôi đặt cho block này type là text, rồi gán nội dung prompt cần gửi vào biến prompt ngay ở đó, tức là text nhận giá trị prompt. Cuối cùng, tôi sẽ gọi hàm chat và truyền vào danh sách messages. Giờ tôi sẽ chạy đoạn code này để xem kết quả ra sao. Nhìn vào phản hồi trả về, tôi kéo xuống tận cuối và sẽ thấy mức đánh giá rủi ro hỏa hoạn. Trong trường hợp này, tôi nhận được mức rủi ro hỏa hoạn là high (cao), cụ thể là điểm 3. Như vậy, tôi nghĩ Claude đã làm khá tốt việc đánh giá toàn bộ cây cối xung quanh ngôi nhà chính và nhận định rằng ở đây nhiều khả năng có vấn đề. Trước khi chuyển sang phần tiếp theo, có một điều cuối cùng tôi muốn nhắc bạn về việc làm việc với hình ảnh.

> **EN [09:50]:** Getting good results out of Claude when feeding images in all comes down to your prompting technique. Just as we examined a lot different ways of improving your prompt when using plain text, those same techniques apply to the world of images as well. So I would really encourage you to always make sure that you put together a very well-developed and well-evaluated prompt. Because if you rely upon simple prompts like what I'm putting in right here, it's probably not going to work quite as well as you might expect.

**VI [09:50]:** Để có được kết quả tốt từ Claude khi đưa hình ảnh vào, mọi thứ đều phụ thuộc vào kỹ thuật viết prompt của bạn. Giống như chúng ta đã tìm hiểu nhiều cách cải thiện prompt khi làm việc với văn bản thuần túy, những kỹ thuật tương tự cũng áp dụng hoàn toàn cho hình ảnh. Vì thế, tôi thực sự khuyến khích bạn luôn đảm bảo mình xây dựng một prompt được đầu tư kỹ lưỡng và đánh giá cẩn thận. Bởi nếu bạn chỉ dựa vào những prompt đơn giản như ví dụ tôi gõ ở đây, kết quả có thể sẽ không tốt như bạn kỳ vọng.

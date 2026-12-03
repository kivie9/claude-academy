# 8.2 — Image support
**Tiêu đề (VI):** Hỗ trợ hình ảnh
- **Khóa học:** Claude on Google Cloud · **Chương 8:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289203
- **Bản tiếng Anh nguyên gốc:** [`02-image-support.en.md`](./02-image-support.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude's vision capabilities let you include images in your messages and ask Claude to analyze them in sophisticated ways. You can ask Claude to describe image contents, compare multiple images, count objects, or perform complex visual analysis tasks.

**VI:** Khả năng xử lý hình ảnh (vision) của Claude cho phép bạn đính kèm ảnh vào tin nhắn và yêu cầu Claude phân tích chúng một cách chuyên sâu. Bạn có thể yêu cầu Claude mô tả nội dung ảnh, so sánh nhiều ảnh, đếm đối tượng hoặc thực hiện các tác vụ phân tích trực quan phức tạp.

## Image Handling Basics
## Kiến thức cơ bản về xử lý hình ảnh

> **EN:**
> When working with images in Claude, you need to understand several key limitations:

**VI:** Khi làm việc với hình ảnh trong Claude, bạn cần nắm rõ một số giới hạn quan trọng sau:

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
> - Each image counts as tokens based on dimensions: `tokens = (width px × height px) / 750`

**VI:** - Mỗi ảnh được tính thành token dựa trên kích thước: `tokens = (width px × height px) / 750`

> **EN:**
> To include an image, you add an image block to your user message alongside text blocks. Here's the structure:

**VI:** Để đính kèm ảnh, bạn thêm một image block vào user message bên cạnh các text block. Dưới đây là cấu trúc:

```
with open("image.png", "rb") as f:
    image_bytes = base64.standard_b64encode(
        f.read()
    ).decode("utf-8")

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
> The conversation works just like text-only interactions. Your server sends a user message containing both image and text blocks to Claude, and Claude responds with a text message analyzing the image.

**VI:** Cuộc hội thoại diễn ra tương tự như khi chỉ tương tác bằng văn bản. Máy chủ của bạn gửi một user message chứa cả image block và text block tới Claude, và Claude sẽ phản hồi bằng một tin nhắn văn bản phân tích hình ảnh đó.

## Prompting Techniques
## Kỹ thuật Prompting

> **EN:**
> The most important thing to understand about Claude's vision capabilities is that good prompting techniques are absolutely critical. Simple prompts often produce poor results, even with clear images.

**VI:** Điều quan trọng nhất cần hiểu về khả năng xử lý hình ảnh của Claude là kỹ thuật viết prompt tốt đóng vai trò then chốt. Các prompt đơn giản thường cho kết quả kém, ngay cả với những hình ảnh rõ nét.

> **EN:**
> For example, asking "How many marbles are in this image?" with an image containing 12 marbles might return an incorrect count of 13. You can dramatically improve accuracy by applying the same prompting engineering techniques you'd use for text:

**VI:** Ví dụ, nếu bạn hỏi "Có bao nhiêu viên bi trong ảnh này?" với một bức ảnh chứa 12 viên bi, Claude có thể trả về kết quả sai là 13. Bạn có thể cải thiện đáng kể độ chính xác bằng cách áp dụng chính các kỹ thuật prompt engineering mà bạn thường dùng cho văn bản:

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

> **EN:**
> This structured approach helps Claude get the correct count of 12 marbles.

**VI:** Cách tiếp cận có cấu trúc này giúp Claude đếm chính xác 12 viên bi.

### One-Shot Examples
### Ví dụ One-Shot

> **EN:**
> You can also use one-shot prompting by including multiple image-text pairs in a single message:

**VI:** Bạn cũng có thể áp dụng one-shot prompting bằng cách đưa nhiều cặp ảnh-văn bản vào cùng một tin nhắn:

```
[Image of 11 marbles]
The image above has 11 marbles in it.

[Image of 12 marbles]
How many marbles are in this image?
```

> **EN:**
> Providing an example significantly improves Claude's accuracy on the target image.

**VI:** Việc cung cấp một ví dụ mẫu giúp cải thiện đáng kể độ chính xác của Claude trên bức ảnh mục tiêu.

## Real-World Example: Fire Risk Assessment
## Ví dụ thực tế: Đánh giá rủi ro cháy nổ

> **EN:**
> Here's a practical application: automating fire risk assessments for home insurance. Insurance companies often require homeowners to trim trees around their property to reduce wildfire risk. Instead of sending inspectors to each property, you can use satellite imagery with Claude.

**VI:** Dưới đây là một ứng dụng thực tế: tự động hóa việc đánh giá rủi ro cháy nổ cho bảo hiểm nhà ở. Các công ty bảo hiểm thường yêu cầu chủ nhà tỉa bớt cây cối xung quanh nhà để giảm nguy cơ cháy rừng. Thay vì cử nhân viên kiểm định đến từng căn nhà, bạn có thể sử dụng ảnh vệ tinh kết hợp với Claude.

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
> Rather than a simple prompt like "provide a fire risk score," you create a detailed analysis framework:

**VI:** Thay vì một prompt đơn giản như "cung cấp điểm rủi ro cháy nổ", bạn hãy xây dựng một khung phân tích chi tiết:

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
   - Rating 1 (Low Risk): No tree branches overhanging the roof, good defensible space around
   - Rating 2 (Moderate Risk): Minimal overhang (<25% of roof), some separation between tree canopies
   - Rating 3 (High Risk): Significant overhang (25-50% of roof), connected tree canopies, multiple points of vulnerability
   - Rating 4 (Severe Risk): Extensive overhang (>50% of roof), dense vegetation against structure

For each item above (1-5), write one sentence summarizing your findings, with your final response being the numerical rating.
```

> **EN:**
> This comprehensive prompt guides Claude through a systematic analysis, resulting in accurate and actionable fire risk assessments. When tested with a heavily tree-covered property, Claude correctly identified it as a "3 (High Risk)" due to significant tree overhang and connected canopies around the structure.

**VI:** Prompt toàn diện này dẫn dắt Claude phân tích một cách có hệ thống, mang lại kết quả đánh giá rủi ro cháy nổ chính xác và có tính ứng dụng cao. Khi thử nghiệm với một ngôi nhà bị cây cối che phủ dày đặc, Claude đã xác định chính xác mức "3 (High Risk)" (Rủi ro cao) do có nhiều tán cây vươn sát mái nhà và nối liền nhau xung quanh công trình.

> **EN:**
> The key takeaway is that Claude's vision capabilities are powerful, but they require the same careful prompt engineering you'd use for any complex task. Invest time in creating detailed, structured prompts rather than relying on simple questions.

**VI:** Điểm cốt lõi cần ghi nhớ là khả năng xử lý hình ảnh của Claude rất mạnh mẽ, nhưng vẫn đòi hỏi kỹ thuật prompt engineering cẩn thận tương tự như bất kỳ tác vụ phức tạp nào khác. Hãy đầu tư thời gian xây dựng các prompt chi tiết, có cấu trúc thay vì chỉ dựa vào những câu hỏi đơn giản.

#### Downloads
#### Tải xuống

> **EN:**
> - [002_images.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289203) *(tải từ trang bài học)*

**VI:** - [002_images.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289203) *(tải từ trang bài học)*

> **EN:**
> - [images.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289203) *(tải từ trang bài học)*

**VI:** - [images.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289203) *(tải từ trang bài học)*

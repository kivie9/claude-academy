# 8.2 — Hỗ trợ hình ảnh

- **Khóa học:** Claude trên Google Cloud · **Chương 8:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289203
- **Bản tiếng Anh gốc:** [`02-image-support.en.md`](./02-image-support.en.md)

---

Khả năng xử lý hình ảnh (vision) của Claude cho phép bạn đính kèm ảnh vào tin nhắn và yêu cầu Claude phân tích chúng một cách chuyên sâu. Bạn có thể yêu cầu Claude mô tả nội dung ảnh, so sánh nhiều ảnh, đếm đối tượng hoặc thực hiện các tác vụ phân tích trực quan phức tạp.

## Kiến thức cơ bản về xử lý hình ảnh

Khi làm việc với hình ảnh trong Claude, bạn cần nắm rõ một số giới hạn quan trọng sau:

- Tối đa 100 hình ảnh trên toàn bộ các tin nhắn trong một request

- Dung lượng tối đa 5MB cho mỗi hình ảnh

- Khi gửi một ảnh: chiều cao/chiều rộng tối đa 8000px

- Khi gửi nhiều ảnh: chiều cao/chiều rộng tối đa 2000px

- Hình ảnh có thể được đính kèm dưới dạng mã hóa base64 hoặc URL trỏ đến ảnh

- Mỗi ảnh được tính thành token dựa trên kích thước: `tokens = (width px × height px) / 750`

Để đính kèm ảnh, bạn thêm một image block vào user message bên cạnh các text block. Dưới đây là cấu trúc:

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

## Luồng tin nhắn

Cuộc hội thoại diễn ra tương tự như khi chỉ tương tác bằng văn bản. Máy chủ của bạn gửi một user message chứa cả image block và text block tới Claude, và Claude sẽ phản hồi bằng một tin nhắn văn bản phân tích hình ảnh đó.

## Kỹ thuật Prompting

Điều quan trọng nhất cần hiểu về khả năng xử lý hình ảnh của Claude là kỹ thuật viết prompt tốt đóng vai trò then chốt. Các prompt đơn giản thường cho kết quả kém, ngay cả với những hình ảnh rõ nét.

Ví dụ, nếu bạn hỏi "Có bao nhiêu viên bi trong ảnh này?" với một bức ảnh chứa 12 viên bi, Claude có thể trả về kết quả sai là 13. Bạn có thể cải thiện đáng kể độ chính xác bằng cách áp dụng chính các kỹ thuật prompt engineering mà bạn thường dùng cho văn bản:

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

Cách tiếp cận có cấu trúc này giúp Claude đếm chính xác 12 viên bi.

### Ví dụ One-Shot

Bạn cũng có thể áp dụng one-shot prompting bằng cách đưa nhiều cặp ảnh-văn bản vào cùng một tin nhắn:

```
[Image of 11 marbles]
The image above has 11 marbles in it.

[Image of 12 marbles]
How many marbles are in this image?
```

Việc cung cấp một ví dụ mẫu giúp cải thiện đáng kể độ chính xác của Claude trên bức ảnh mục tiêu.

## Ví dụ thực tế: Đánh giá rủi ro cháy nổ

Dưới đây là một ứng dụng thực tế: tự động hóa việc đánh giá rủi ro cháy nổ cho bảo hiểm nhà ở. Các công ty bảo hiểm thường yêu cầu chủ nhà tỉa bớt cây cối xung quanh nhà để giảm nguy cơ cháy rừng. Thay vì cử nhân viên kiểm định đến từng căn nhà, bạn có thể sử dụng ảnh vệ tinh kết hợp với Claude.

Hệ thống phân tích ảnh vệ tinh để nhận diện:

- Cây cối rậm rạp, mọc sát nhau gần khu vực nhà ở

- Lối tiếp cận khó khăn cho lực lượng cứu hộ

- Cành cây vươn ra phía trên mái nhà

Thay vì một prompt đơn giản như "cung cấp điểm rủi ro cháy nổ", bạn hãy xây dựng một khung phân tích chi tiết:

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

Prompt toàn diện này dẫn dắt Claude phân tích một cách có hệ thống, mang lại kết quả đánh giá rủi ro cháy nổ chính xác và có tính ứng dụng cao. Khi thử nghiệm với một ngôi nhà bị cây cối che phủ dày đặc, Claude đã xác định chính xác mức "3 (High Risk)" (Rủi ro cao) do có nhiều tán cây vươn sát mái nhà và nối liền nhau xung quanh công trình.

Điểm cốt lõi cần ghi nhớ là khả năng xử lý hình ảnh của Claude rất mạnh mẽ, nhưng vẫn đòi hỏi kỹ thuật prompt engineering cẩn thận tương tự như bất kỳ tác vụ phức tạp nào khác. Hãy đầu tư thời gian xây dựng các prompt chi tiết, có cấu trúc thay vì chỉ dựa vào những câu hỏi đơn giản.

#### Tải xuống

- [002_images.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289203) *(tải từ trang bài học)*

- [images.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289203) *(tải từ trang bài học)*

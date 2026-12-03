# 8.2 — Image support
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 8:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289203
- **Bản tiếng Anh nguyên gốc:** [`02-image-support.en.md`](./02-image-support.en.md)
- **Tệp đính kèm trên trang bài học:** [002_images.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289203), [images.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289203)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude's vision capabilities let you include images in your messages and ask Claude to analyze them in sophisticated ways. You can ask Claude to describe image contents, compare multiple images, count objects, or perform complex visual analysis tasks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Image Handling Basics
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When working with images in Claude, you need to understand several key limitations:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Up to 100 images across all messages in a single request

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Max size of 5MB per image

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - When sending one image: max height/width of 8000px

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - When sending multiple images: max height/width of 2000px

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Images can be included as base64 encoding or a URL to the image

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Each image counts as tokens based on dimensions: `tokens = (width px × height px) / 750`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> To include an image, you add an image block to your user message alongside text blocks. Here's the structure:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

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
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The conversation works just like text-only interactions. Your server sends a user message containing both image and text blocks to Claude, and Claude responds with a text message analyzing the image.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Prompting Techniques
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The most important thing to understand about Claude's vision capabilities is that good prompting techniques are absolutely critical. Simple prompts often produce poor results, even with clear images.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For example, asking "How many marbles are in this image?" with an image containing 12 marbles might return an incorrect count of 13. You can dramatically improve accuracy by applying the same prompting engineering techniques you'd use for text:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Providing detailed guidelines and analysis steps

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Using one-shot or multi-shot examples

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Breaking down complex tasks into smaller steps

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Step-by-Step Analysis
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Instead of a simple question, provide Claude with a methodology:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
Analyze this image of marbles and determine the exact count using this methodology:
1. Begin by identifying each unique marble one at a time. Assign each a number as you identify it.
2. Verify your result by counting with a different method. Start from the bottom-left corner and work row by row, from left to right.

What is the exact, verified number of marbles in this image?
```

> **EN:**
> This structured approach helps Claude get the correct count of 12 marbles.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### One-Shot Examples
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You can also use one-shot prompting by including multiple image-text pairs in a single message:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
[Image of 11 marbles]
The image above has 11 marbles in it.

[Image of 12 marbles]
How many marbles are in this image?
```

> **EN:**
> Providing an example significantly improves Claude's accuracy on the target image.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Real-World Example: Fire Risk Assessment
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's a practical application: automating fire risk assessments for home insurance. Insurance companies often require homeowners to trim trees around their property to reduce wildfire risk. Instead of sending inspectors to each property, you can use satellite imagery with Claude.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The system analyzes satellite images to identify:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Dense, close-packed trees near the residence

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Difficult access routes for emergency services

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Branches overhanging the residence

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Rather than a simple prompt like "provide a fire risk score," you create a detailed analysis framework:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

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

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The key takeaway is that Claude's vision capabilities are powerful, but they require the same careful prompt engineering you'd use for any complex task. Invest time in creating detailed, structured prompts rather than relying on simple questions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [002_images.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289203) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [images.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289203) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**

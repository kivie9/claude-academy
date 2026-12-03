# 7.4 — Citations
**Tiêu đề (VI):** Trích dẫn nguồn (Citations)
- **Khóa học:** Claude with Amazon Bedrock · **Chương 7:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/308840
- **Bản tiếng Anh nguyên gốc:** [`04-citations.en.md`](./04-citations.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When working with PDFs in Claude, one of the biggest challenges is trust. Users often have to take it on faith that the AI is correctly interpreting the document contents. Claude's citations feature directly addresses this problem by showing exactly where information comes from in your source documents.

**VI:** Khi làm việc với tệp PDF trong Claude, một trong những thách thức lớn nhất là sự tin cậy. Người dùng thường phải mặc nhiên tin rằng AI đang diễn giải chính xác nội dung tài liệu. Tính năng trích dẫn (**citations**) của Claude giải quyết trực tiếp vấn đề này bằng cách chỉ ra chính xác thông tin được lấy từ đâu trong các tài liệu nguồn của bạn.

## Enabling Citations
## Kích hoạt Citations

> **EN:**
> To enable citations in your PDF processing, you need to add a single parameter to your document configuration:

**VI:** Để bật tính năng citations khi xử lý PDF, bạn chỉ cần thêm một tham số vào cấu hình tài liệu:

```
with open("./earth.pdf", "rb") as f:
    file_bytes = f.read()

messages = []

add_user_message(
    messages,
    [
        {
            "document": {
                "format": "pdf",
                "name": "earth",
                "source": {"bytes": file_bytes},
                "citations": {"enabled": True}
            }
        },
        {"text": "How were Earth's atmosphere and oceans formed?"},
    ]
)

response = chat(messages)
```

> **EN:**
> The key addition is `"citations": {"enabled": True}` in the document dictionary. This tells Claude to track where it finds information and include citation data in its response.

**VI:** Điểm bổ sung quan trọng là `"citations": {"enabled": True}` trong dictionary cấu hình tài liệu. Tham số này yêu cầu Claude theo dõi vị trí tìm thấy thông tin và đính kèm dữ liệu trích dẫn vào phản hồi.

## Understanding Citation Responses
## Tìm hiểu phản hồi chứa trích dẫn

> **EN:**
> When citations are enabled, Claude's response structure changes significantly. Instead of just returning text, you get multiple parts:

**VI:** Khi bật citations, cấu trúc phản hồi của Claude sẽ thay đổi đáng kể. Thay vì chỉ trả về văn bản thuần túy, bạn sẽ nhận được nhiều phần khác nhau:

> **EN:**
> - Text parts - The regular response content you're familiar with

**VI:** - Các phần văn bản (Text parts) - Nội dung phản hồi thông thường mà bạn đã quen thuộc

> **EN:**
> - Citations content parts - New structured data that maps statements back to source locations

**VI:** - Các phần nội dung trích dẫn (Citations content parts) - Dữ liệu có cấu trúc mới giúp ánh xạ các nhận định ngược về vị trí trong tài liệu nguồn

> **EN:**
> The citations content includes detailed information about where Claude found supporting evidence for each statement, including the specific document, page numbers, and even the exact text that influenced its response.

**VI:** Nội dung trích dẫn bao gồm thông tin chi tiết về nơi Claude tìm thấy bằng chứng hỗ trợ cho từng nhận định, chẳng hạn như tài liệu cụ thể, số trang và thậm chí cả đoạn văn bản chính xác đã làm cơ sở cho câu trả lời.

## Why Citations Matter
## Vì sao Citations lại quan trọng

> **EN:**
> Citations provide several key benefits for PDF-based applications:

**VI:** Tính năng citations mang lại nhiều lợi ích quan trọng cho các ứng dụng xử lý PDF:

> **EN:**
> - Verification - Users can check Claude's work by going back to the source

**VI:** - Khả năng kiểm chứng - Người dùng có thể kiểm tra lại kết quả của Claude bằng cách đối chiếu trực tiếp với tài liệu nguồn

> **EN:**
> - Confidence - Knowing where information comes from builds trust in AI responses

**VI:** - Sự tin tưởng - Biết rõ nguồn gốc thông tin giúp tăng độ tin cậy đối với các câu trả lời của AI

> **EN:**
> - Transparency - The AI's reasoning process becomes visible and auditable

**VI:** - Tính minh bạch - Quá trình suy luận của AI trở nên rõ ràng và có thể kiểm tra được

> **EN:**
> - Accuracy - Citations encourage more careful information extraction

**VI:** - Độ chính xác - Việc trích dẫn thúc đẩy quá trình trích xuất thông tin cẩn trọng hơn

> **EN:**
> This feature is particularly valuable in professional, academic, or research contexts where accuracy and source attribution are critical. Instead of treating Claude as a black box, citations turn it into a transparent research assistant that shows its work.

**VI:** Tính năng này đặc biệt hữu ích trong các bối cảnh chuyên môn, học thuật hoặc nghiên cứu — nơi độ chính xác và việc dẫn nguồn đóng vai trò then chốt. Thay vì coi Claude như một hộp đen, citations biến Claude thành một trợ lý nghiên cứu minh bạch, luôn chỉ rõ cơ sở cho từng câu trả lời.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we've got a simple example of Claude's PDF reading ability, let me show you one additional feature that's going to give you a better understanding of why giving Claude PDF is really useful. You see a common problem around consuming information from a PDF is that users often have to take it on faith that the model is correctly interpreting the contents of the document. Now, Claude has a feature known as citations that directly addresses this issue. So let me show you how it works. We're going to first go through just a little bit of setup. So the first thing I want to do is open up our earth.pdf document again. I'm going to go down to the very bottom page. And the last page here, you'll notice is all about the formation of the earth. So the formation of the earth itself and its atmosphere.

**VI [00:00]:** Sau khi đã xem qua một ví dụ đơn giản về khả năng đọc PDF của Claude, tôi sẽ giới thiệu cho bạn thêm một tính năng nữa giúp bạn hiểu rõ hơn lý do vì sao việc đưa tệp PDF cho Claude lại thực sự hữu ích. Bạn thấy đấy, một vấn đề phổ biến khi tiếp nhận thông tin từ PDF là người dùng thường phải mặc nhiên tin rằng mô hình đang diễn giải chính xác nội dung của tài liệu. Claude có một tính năng gọi là citations (trích dẫn) giải quyết trực tiếp vấn đề này. Hãy để tôi minh họa cách nó hoạt động. Trước hết, chúng ta sẽ thực hiện một vài bước thiết lập nhỏ. Việc đầu tiên tôi muốn làm là mở lại tài liệu earth.pdf của chúng ta. Tôi sẽ kéo xuống tận trang cuối cùng. Và bạn sẽ thấy trang cuối này đều nói về sự hình thành của Trái Đất, tức là sự hình thành của bản thân Trái Đất và bầu khí quyển của nó.

> **EN [00:44]:** Next, I'm going to go back over to my editor. I'm going to update the text on sending off to Claude. I'm going to change my query to how earth's atmosphere and oceans formed. Then on the document dictionary, I'm going to add in an additional field of citations enabled true. And finally, down at the very bottom, rather than just printing out the response text, I'm going to print out the entire response. I'm going to run this, and let's see what we get back. The response we get back is going to have many different parts inside of it. The first part that we see is one that we've seen many times before. It is a text part that contains plain text. But after that, we get a part that we haven't seen previously called citations content. Let me help you understand what this new part is all about. The best way to understand this is to look at a quick demonstration.

**VI [00:44]:** Tiếp theo, tôi sẽ quay lại trình soạn thảo mã nguồn của mình. Tôi sẽ cập nhật đoạn nội dung gửi cho Claude, đổi câu truy vấn thành cách bầu khí quyển và các đại dương của Trái Đất được hình thành. Sau đó, trong dictionary của tài liệu, tôi sẽ thêm một trường nữa là citations với enabled bằng true. Và cuối cùng, ở phía dưới cùng, thay vì chỉ in ra văn bản phản hồi, tôi sẽ in ra toàn bộ đối tượng phản hồi. Tôi sẽ chạy đoạn mã này và cùng xem kết quả trả về là gì. Phản hồi nhận được sẽ có rất nhiều phần khác nhau bên trong. Phần đầu tiên chúng ta thấy là phần đã gặp nhiều lần trước đây: một phần văn bản (text part) chứa văn bản thuần túy. Nhưng ngay sau đó, chúng ta có thêm một phần chưa từng thấy trước đây gọi là citations content. Hãy để tôi giúp bạn hiểu rõ phần mới này là gì. Cách tốt nhất để hiểu nó là xem qua một ví dụ minh họa nhanh.

> **EN [01:29]:** So I took that response you saw inside of my editor just a moment ago, and I reformatted it using Claude into this nicely formatted document. All the plain text you see in here is all coming from the different text parts inside the response I just got back. But in addition, you'll also have little numbers scattered throughout. These are serving as citations, and they are represented inside the response by those citation parts we just saw. If I mouse over one, I'll get some information about why Claude decided to make this statement. So specifically, why it decided to say that statement right there. In short, Claude is citing a source and telling us exactly where from the source PDF, it is pulling the information that is supporting that statement. So in this case, Claude is saying that it looked into the earth.pdf file. and on page four in particular, it found some text to support this statement.

**VI [01:29]:** Tôi đã lấy phản hồi mà bạn vừa thấy trong trình soạn thảo lúc nãy và nhờ Claude định dạng lại thành một tài liệu trình bày đẹp mắt như thế này. Toàn bộ phần văn bản thuần túy bạn thấy ở đây đều đến từ các phần văn bản khác nhau trong phản hồi vừa nhận được. Tuy nhiên, bên cạnh đó, bạn cũng sẽ thấy những con số nhỏ nằm rải rác xuyên suốt văn bản. Chúng đóng vai trò là các chú thích trích dẫn và được biểu diễn trong phản hồi bởi chính những phần citation mà chúng ta vừa xem. Nếu tôi di chuột qua một con số, tôi sẽ nhận được thông tin giải thích lý do Claude đưa ra nhận định đó — cụ thể là tại sao nó lại viết câu đó ngay tại vị trí này. Nói ngắn gọn, Claude đang trích dẫn nguồn và cho chúng ta biết chính xác nó đã lấy thông tin hỗ trợ cho nhận định đó từ đâu trong tệp PDF nguồn. Trong trường hợp này, Claude cho biết nó đã tra cứu trong tệp earth.pdf, và đặc biệt là ở trang bốn, nó đã tìm thấy đoạn văn bản chứng minh cho nhận định này.

> **EN [02:18]:** We have many different citations inside of this example, so in my case I got seven in total. The reason that this citations feature is so useful is that it gives your users confidence in the answers that Claude is generating. If a user wants to, they can go back to the source PDF and verify the information that led Claude to making particular statements.

**VI [02:18]:** Chúng ta có nhiều trích dẫn khác nhau trong ví dụ này; cụ thể trong trường hợp của tôi là có tổng cộng bảy trích dẫn. Lý do tính năng citations này hữu ích đến vậy là vì nó mang lại cho người dùng sự tin tưởng vào những câu trả lời mà Claude tạo ra. Nếu muốn, người dùng có thể quay lại tệp PDF nguồn và tự mình kiểm chứng thông tin đã dẫn đến các nhận định cụ thể của Claude.

# 7.4 — Trích dẫn nguồn (Citations)

- **Khóa học:** Claude với Amazon Bedrock · **Chương 7:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/308840
- **Bản tiếng Anh gốc:** [`04-citations.en.md`](./04-citations.en.md)

---

Khi làm việc với tệp PDF trong Claude, một trong những thách thức lớn nhất là sự tin cậy. Người dùng thường phải mặc nhiên tin rằng AI đang diễn giải chính xác nội dung tài liệu. Tính năng trích dẫn (**citations**) của Claude giải quyết trực tiếp vấn đề này bằng cách chỉ ra chính xác thông tin được lấy từ đâu trong các tài liệu nguồn của bạn.

## Kích hoạt Citations

Để bật tính năng citations khi xử lý PDF, bạn chỉ cần thêm một tham số vào cấu hình tài liệu:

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

Điểm bổ sung quan trọng là `"citations": {"enabled": True}` trong dictionary cấu hình tài liệu. Tham số này yêu cầu Claude theo dõi vị trí tìm thấy thông tin và đính kèm dữ liệu trích dẫn vào phản hồi.

## Tìm hiểu phản hồi chứa trích dẫn

Khi bật citations, cấu trúc phản hồi của Claude sẽ thay đổi đáng kể. Thay vì chỉ trả về văn bản thuần túy, bạn sẽ nhận được nhiều phần khác nhau:

- Các phần văn bản (Text parts) - Nội dung phản hồi thông thường mà bạn đã quen thuộc

- Các phần nội dung trích dẫn (Citations content parts) - Dữ liệu có cấu trúc mới giúp ánh xạ các nhận định ngược về vị trí trong tài liệu nguồn

Nội dung trích dẫn bao gồm thông tin chi tiết về nơi Claude tìm thấy bằng chứng hỗ trợ cho từng nhận định, chẳng hạn như tài liệu cụ thể, số trang và thậm chí cả đoạn văn bản chính xác đã làm cơ sở cho câu trả lời.

## Vì sao Citations lại quan trọng

Tính năng citations mang lại nhiều lợi ích quan trọng cho các ứng dụng xử lý PDF:

- Khả năng kiểm chứng - Người dùng có thể kiểm tra lại kết quả của Claude bằng cách đối chiếu trực tiếp với tài liệu nguồn

- Sự tin tưởng - Biết rõ nguồn gốc thông tin giúp tăng độ tin cậy đối với các câu trả lời của AI

- Tính minh bạch - Quá trình suy luận của AI trở nên rõ ràng và có thể kiểm tra được

- Độ chính xác - Việc trích dẫn thúc đẩy quá trình trích xuất thông tin cẩn trọng hơn

Tính năng này đặc biệt hữu ích trong các bối cảnh chuyên môn, học thuật hoặc nghiên cứu — nơi độ chính xác và việc dẫn nguồn đóng vai trò then chốt. Thay vì coi Claude như một hộp đen, citations biến Claude thành một trợ lý nghiên cứu minh bạch, luôn chỉ rõ cơ sở cho từng câu trả lời.

---

## Phụ đề / Lời giảng Video

**[00:00]** Sau khi đã xem qua một ví dụ đơn giản về khả năng đọc PDF của Claude, tôi sẽ giới thiệu cho bạn thêm một tính năng nữa giúp bạn hiểu rõ hơn lý do vì sao việc đưa tệp PDF cho Claude lại thực sự hữu ích. Bạn thấy đấy, một vấn đề phổ biến khi tiếp nhận thông tin từ PDF là người dùng thường phải mặc nhiên tin rằng mô hình đang diễn giải chính xác nội dung của tài liệu. Claude có một tính năng gọi là citations (trích dẫn) giải quyết trực tiếp vấn đề này. Hãy để tôi minh họa cách nó hoạt động. Trước hết, chúng ta sẽ thực hiện một vài bước thiết lập nhỏ. Việc đầu tiên tôi muốn làm là mở lại tài liệu earth.pdf của chúng ta. Tôi sẽ kéo xuống tận trang cuối cùng. Và bạn sẽ thấy trang cuối này đều nói về sự hình thành của Trái Đất, tức là sự hình thành của bản thân Trái Đất và bầu khí quyển của nó.

**[00:44]** Tiếp theo, tôi sẽ quay lại trình soạn thảo mã nguồn của mình. Tôi sẽ cập nhật đoạn nội dung gửi cho Claude, đổi câu truy vấn thành cách bầu khí quyển và các đại dương của Trái Đất được hình thành. Sau đó, trong dictionary của tài liệu, tôi sẽ thêm một trường nữa là citations với enabled bằng true. Và cuối cùng, ở phía dưới cùng, thay vì chỉ in ra văn bản phản hồi, tôi sẽ in ra toàn bộ đối tượng phản hồi. Tôi sẽ chạy đoạn mã này và cùng xem kết quả trả về là gì. Phản hồi nhận được sẽ có rất nhiều phần khác nhau bên trong. Phần đầu tiên chúng ta thấy là phần đã gặp nhiều lần trước đây: một phần văn bản (text part) chứa văn bản thuần túy. Nhưng ngay sau đó, chúng ta có thêm một phần chưa từng thấy trước đây gọi là citations content. Hãy để tôi giúp bạn hiểu rõ phần mới này là gì. Cách tốt nhất để hiểu nó là xem qua một ví dụ minh họa nhanh.

**[01:29]** Tôi đã lấy phản hồi mà bạn vừa thấy trong trình soạn thảo lúc nãy và nhờ Claude định dạng lại thành một tài liệu trình bày đẹp mắt như thế này. Toàn bộ phần văn bản thuần túy bạn thấy ở đây đều đến từ các phần văn bản khác nhau trong phản hồi vừa nhận được. Tuy nhiên, bên cạnh đó, bạn cũng sẽ thấy những con số nhỏ nằm rải rác xuyên suốt văn bản. Chúng đóng vai trò là các chú thích trích dẫn và được biểu diễn trong phản hồi bởi chính những phần citation mà chúng ta vừa xem. Nếu tôi di chuột qua một con số, tôi sẽ nhận được thông tin giải thích lý do Claude đưa ra nhận định đó — cụ thể là tại sao nó lại viết câu đó ngay tại vị trí này. Nói ngắn gọn, Claude đang trích dẫn nguồn và cho chúng ta biết chính xác nó đã lấy thông tin hỗ trợ cho nhận định đó từ đâu trong tệp PDF nguồn. Trong trường hợp này, Claude cho biết nó đã tra cứu trong tệp earth.pdf, và đặc biệt là ở trang bốn, nó đã tìm thấy đoạn văn bản chứng minh cho nhận định này.

**[02:18]** Chúng ta có nhiều trích dẫn khác nhau trong ví dụ này; cụ thể trong trường hợp của tôi là có tổng cộng bảy trích dẫn. Lý do tính năng citations này hữu ích đến vậy là vì nó mang lại cho người dùng sự tin tưởng vào những câu trả lời mà Claude tạo ra. Nếu muốn, người dùng có thể quay lại tệp PDF nguồn và tự mình kiểm chứng thông tin đã dẫn đến các nhận định cụ thể của Claude.

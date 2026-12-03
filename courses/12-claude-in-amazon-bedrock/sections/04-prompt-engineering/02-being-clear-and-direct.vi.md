# 4.2 — Rõ ràng và trực tiếp

- **Khóa học:** Claude với Amazon Bedrock · **Chương 4:** Kỹ thuật thiết kế prompt (Prompt engineering)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276743
- **Bản tiếng Anh gốc:** [`02-being-clear-and-direct.en.md`](./02-being-clear-and-direct.en.md)

---

Dòng đầu tiên của prompt là phần quan trọng nhất trong toàn bộ yêu cầu của bạn. Đây là nơi bạn đặt nền móng cho mọi thứ theo sau, và việc viết đúng ngay từ dòng này có thể cải thiện đáng kể kết quả nhận được.

## Rõ ràng và trực tiếp

Khi soạn dòng đầu tiên mang tính quyết định này, bạn cần tập trung vào hai nguyên tắc cốt lõi: rõ ràng và trực tiếp. Điều này có nghĩa là sử dụng ngôn từ đơn giản, không để lại bất kỳ sự mơ hồ nào về điều bạn muốn Claude thực hiện.

## Diễn đạt rõ ràng

"Rõ ràng" nghĩa là:

- Sử dụng ngôn từ đơn giản mà ai cũng có thể hiểu

- Nêu chính xác điều bạn muốn, không vòng vo

- Mở đầu bằng một câu lệnh thẳng thắn nêu rõ nhiệm vụ của Claude

Thay vì viết một câu mơ hồ như "Tôi cần biết về mấy thứ người ta đặt trên mái nhà dùng năng lượng mặt trời - mấy tấm pin mặt trời đó, tôi nghĩ gọi là vậy", hãy đi thẳng vào vấn đề: "Viết ba đoạn văn về cách hoạt động của tấm pin mặt trời."

## Chỉ dẫn trực tiếp

"Trực tiếp" tập trung vào cách bạn cấu trúc yêu cầu của mình:

- Dùng câu chỉ dẫn, không dùng câu hỏi

- Bắt đầu bằng các động từ hành động trực tiếp như "Viết", "Tạo" hoặc "Sinh"

Thay vì hỏi "Tôi đang đọc về năng lượng tái tạo và năng lượng địa nhiệt nghe có vẻ hay đấy. Những quốc gia nào sử dụng nó?", hãy thử: "Xác định ba quốc gia sử dụng năng lượng địa nhiệt. Bao gồm số liệu sản lượng điện cho từng quốc gia."

## Áp dụng vào thực tế

Hãy xem kỹ thuật này hoạt động ra sao. Bắt đầu từ một prompt yếu chỉ hỏi đơn giản "Người này nên ăn gì?", chúng ta có thể áp dụng cách tiếp cận rõ ràng và trực tiếp.

Phiên bản cải tiến trở thành: `Tạo thực đơn một ngày cho một vận động viên đáp ứng các hạn chế ăn uống của họ.`

Bản chỉnh sửa này cho Claude biết ngay lập tức:

- Hành động cần thực hiện (tạo)

- Nội dung cần tạo (một thực đơn)

- Các ràng buộc chính (một ngày, dành cho vận động viên, có xét đến các hạn chế)

## Kết quả rất quan trọng

Thay đổi đơn giản này có thể tạo ra sự khác biệt đáng kể về chất lượng đầu ra. Trong ví dụ của chúng ta, điểm đánh giá đã tăng vọt từ 2.32 lên 3.92 — một cải thiện rõ rệt chỉ nhờ cấu trúc lại dòng mở đầu đó.

Điểm mấu chốt là Claude phản hồi tốt nhất khi bạn coi nó như một trợ lý có năng lực cần được chỉ dẫn rõ ràng, thay vì ai đó phải tự đoán xem bạn muốn gì. Hãy mở đầu mạnh mẽ bằng một động từ hành động trực tiếp, nêu cụ thể nhiệm vụ, và bạn sẽ thấy kết quả tốt hơn ngay lập tức.

---

## Phụ đề / Lời giảng Video

**[00:00]** Với mức điểm khởi đầu là 2.32, chắc chắn chúng ta chỉ có thể cải thiện đi lên. Vậy nên, hãy cùng tìm hiểu kỹ thuật prompt engineering đầu tiên mà chúng ta sẽ dùng để cải thiện prompt của mình. Chúng ta sẽ thảo luận về nguyên tắc rõ ràng và trực tiếp. Hai quy tắc này thực chất nhắm vào ngay dòng đầu tiên trong prompt của bạn. Dòng đầu tiên của prompt thường là phần quan trọng nhất. Ở dòng đầu tiên đó, bạn nên dùng ngôn ngữ đơn giản, trực tiếp và nói cho Claude biết chính xác nhiệm vụ của nó bằng một động từ hành động. Ví dụ, chúng ta có thể viết dòng đầu tiên của prompt như: viết ba đoạn văn về cách tấm pin mặt trời hoạt động. Cách viết này báo cho Claude biết nó có một công việc cần làm và phải viết, tạo sinh hoặc tạo ra nội dung gì đó. Nó cũng làm rõ thêm một chút thông tin về đầu ra mong muốn và chính xác những gì đầu ra đó cần có.

**[00:46]** Như vậy, ngay ở dòng đầu tiên, chúng ta đang xác định một hành động và giao một nhiệm vụ cụ thể. Một ví dụ hay khác là: xác định ba quốc gia sử dụng năng lượng địa nhiệt và kèm theo số liệu sản lượng cho từng quốc gia. Một lần nữa, chúng ta đang yêu cầu Claude thực hiện một việc gì đó, tức là giao ngay cho nó một nhiệm vụ cùng một chút thông tin về đầu ra mong muốn. Hãy áp dụng nguyên tắc rõ ràng và trực tiếp ở ngay dòng đầu tiên của prompt xem liệu chúng ta có thể cải thiện kết quả cho prompt hiện tại hay không. Áp dụng quy tắc vừa học, tôi có thể cập nhật dòng này thành: tạo thực đơn một ngày cho vận động viên đáp ứng các hạn chế ăn uống của họ. Vậy là một lần nữa, tôi đi thẳng vào vấn đề bằng cách đặt một động từ hành động ngay ở đầu câu, rồi dùng ngôn ngữ rất đơn giản để giao một nhiệm vụ trực tiếp cho Claude thực hiện. Bây giờ, hãy chạy lại cell để lấy prompt đã cập nhật, sau đó chạy lại chính phần eval để xem cách này có giúp cải thiện điểm số hay không. Và chắc bạn cũng đoán được rồi đấy, vâng, chúng ta

**[01:47]** có lẽ sẽ đạt kết quả khá hơn trước một chút. Trước đó tôi đạt 2.32. Giờ thì đã tăng lên 3.92 — chắc chắn là có cải thiện, nhưng vẫn chưa thật sự xuất sắc. Vậy hãy chuyển sang video tiếp theo và tìm hiểu chủ đề prompt engineering kế tiếp để cải thiện prompt của chúng ta thêm chút nữa

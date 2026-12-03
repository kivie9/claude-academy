# 5.2 — Rõ ràng và trực tiếp

- **Khóa học:** Claude trên Google Cloud · **Chương 5:** Kỹ thuật thiết kế prompt (Prompt engineering)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289170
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

- Các ràng buộc chính (một ngày, cho một vận động viên, đáp ứng các hạn chế ăn uống)

## Kết quả rất quan trọng

Thay đổi đơn giản này có thể tạo ra sự khác biệt đáng kể về chất lượng đầu ra. Trong ví dụ của chúng ta, điểm đánh giá đã tăng vọt từ 2.32 lên 3.92 — một cải thiện rõ rệt chỉ nhờ cấu trúc lại dòng mở đầu đó.

Điểm cốt lõi cần nhớ: hãy mở đầu thật mạnh mẽ bằng một câu lệnh rõ ràng, trực diện, sử dụng động từ hành động và xác định cụ thể nhiệm vụ cần làm. Điều này giúp Claude có nền tảng tốt để hoàn thành yêu cầu và mang lại cho bạn kết quả tốt hơn hẳn ngay từ đầu.

---

## Phụ đề / Lời giảng Video

**[00:00]** Với điểm khởi đầu là 2.32, chắc chắn chúng ta chỉ có thể cải thiện đi lên thôi. Vì vậy, hãy cùng xem qua kỹ thuật prompt engineering đầu tiên mà chúng ta sẽ dùng để cải thiện prompt của mình. Được rồi, chúng ta sẽ cùng bàn về nguyên tắc rõ ràng và trực diện. Hai quy tắc này thực chất tập trung vào ngay dòng đầu tiên trong prompt của bạn. Dòng đầu tiên của prompt thường là dòng quan trọng nhất. Trong dòng đầu tiên đó, bạn nên dùng ngôn ngữ đơn giản, trực diện, sử dụng động từ hành động để chỉ rõ cho Claude biết chính xác nhiệm vụ của nó là gì. Ví dụ, bạn có thể viết dòng đầu tiên của prompt là: hãy viết ba đoạn văn về cách hoạt động của tấm pin mặt trời. Cách viết này cho Claude biết nó có một nhiệm vụ cụ thể phải làm, chẳng hạn như viết, sinh nội dung hay tạo ra một thứ gì đó. Nó cũng làm rõ thêm thông tin về đầu ra mong đợi và chính xác những gì đầu ra đó cần bao gồm. Nhờ vậy, bạn thực sự đã thiết lập một hành động và giao nhiệm vụ ngay từ dòng đầu tiên. Một ví dụ hay khác là: hãy xác định ba quốc gia sử dụng năng lượng địa nhiệt và kèm theo số liệu thống kê sản lượng cho từng nước.

**[00:59]** Một lần nữa, chúng ta đang yêu cầu Claude làm một việc cụ thể hoặc giao cho nó một nhiệm vụ ngay lập tức kèm theo một chút thông tin về đầu ra kỳ vọng. Hãy lấy ý tưởng rõ ràng và trực tiếp ngay ở dòng đầu tiên của prompt này và thử xem liệu chúng ta có thể dùng nó để cải thiện kết quả cho prompt hiện tại đang làm hay không. Áp dụng quy tắc vừa học, tôi có thể cập nhật dòng này thành một câu như: tạo thực đơn một ngày cho một vận động viên đáp ứng các hạn chế ăn uống của họ. Một lần nữa, tôi đang đi thẳng vào vấn đề bằng cách sử dụng một động từ hành động ngay ở đầu câu, và sau đó bằng ngôn ngữ rất đơn giản, tôi giao một nhiệm vụ trực tiếp để Claude thực hiện.

**[01:38]** Bây giờ hãy chạy lại cell để lấy prompt đã cập nhật, rồi chạy lại chính bước eval đó. Và xem thử điều này có giúp cải thiện điểm số của chúng ta không nhé. Và tôi cá là bạn cũng đoán được rồi đấy, đúng vậy, có lẽ chúng ta sẽ làm tốt hơn trước một chút. Tôi nhớ trước đó tôi đạt 2.32, giờ tôi đã lên tới 3.92. Rõ ràng là có cải thiện, nhưng vẫn chưa thực sự xuất sắc. Vậy nên hãy chuyển sang video tiếp theo và xem chủ đề prompt engineering kế tiếp nhằm cải thiện prompt của chúng ta thêm chút nữa.

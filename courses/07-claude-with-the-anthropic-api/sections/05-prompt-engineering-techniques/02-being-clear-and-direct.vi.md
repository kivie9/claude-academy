# 5.2 — Rõ ràng và trực tiếp

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 5:** Các kỹ thuật prompt engineering
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287744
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

Thay đổi đơn giản này có thể tạo ra tác động lớn đến hiệu năng. Trong ví dụ của chúng ta, điểm đánh giá đã tăng vọt từ 2.32 lên 3.92 — một bước cải thiện đáng kể chỉ nhờ cấu trúc lại dòng mở đầu đó.

Điểm mấu chốt là Claude phản hồi tốt nhất khi bạn coi nó như một trợ lý có năng lực cần được chỉ dẫn rõ ràng, thay vì ai đó phải tự đoán xem bạn muốn gì. Hãy mở đầu mạnh mẽ bằng một động từ hành động trực tiếp, nêu cụ thể nhiệm vụ, và bạn sẽ thấy kết quả tốt hơn ngay lập tức.

---

## Phụ đề / Lời giảng Video

**[00:00]** Với điểm số khởi đầu là 2.32, chắc chắn chúng ta chỉ có thể đi lên mà thôi. Vì vậy, hãy cùng xem kỹ thuật prompt engineering đầu tiên mà chúng ta sẽ dùng để cải thiện prompt của mình. Được rồi, chúng ta sẽ bàn về nguyên tắc rõ ràng và trực tiếp. Hai quy tắc này thực chất đang nói đến chính dòng đầu tiên trong prompt của bạn. Dòng đầu tiên của prompt thường là phần quan trọng nhất. Ở dòng đầu tiên đó, bạn muốn dùng ngôn ngữ đơn giản và trực tiếp, để nói cho Claude biết — bằng một dạng động từ hành động — chính xác nhiệm vụ của nó là gì. Chẳng hạn, chúng ta có thể đặt dòng đầu tiên của prompt là một câu như: viết ba đoạn văn về cách hoạt động của tấm pin mặt trời. Câu đó cho Claude biết nó sẽ đảm nhận một công việc và cần viết, tạo hoặc sinh ra một thứ gì đó. Nó cũng làm rõ đôi chút thông tin về đầu ra mong muốn và chính xác những gì đầu ra đó cần chứa. Như vậy, chúng ta thực sự đang thiết lập một hành động và giao một nhiệm vụ ngay ở dòng đầu tiên đó. Một ví dụ hay khác là: xác định ba quốc gia sử dụng năng lượng địa nhiệt và với mỗi quốc gia hãy bao gồm số liệu sản lượng điện.

**[00:59]** Một lần nữa, chúng ta đang yêu cầu Claude làm một việc cụ thể hoặc giao cho nó một nhiệm vụ ngay lập tức kèm theo một chút thông tin về đầu ra kỳ vọng. Hãy lấy ý tưởng rõ ràng và trực tiếp ngay ở dòng đầu tiên của prompt này và thử xem liệu chúng ta có thể dùng nó để cải thiện kết quả cho prompt hiện tại đang làm hay không. Áp dụng quy tắc vừa học, tôi có thể cập nhật dòng này thành một câu như: tạo thực đơn một ngày cho một vận động viên đáp ứng các hạn chế ăn uống của họ. Một lần nữa, tôi đang đi thẳng vào vấn đề bằng cách sử dụng một động từ hành động ngay ở đầu câu, và sau đó bằng ngôn ngữ rất đơn giản, tôi giao một nhiệm vụ trực tiếp để Claude thực hiện.

**[01:38]** Bây giờ hãy chạy lại cell để lấy prompt đã cập nhật, rồi chạy lại chính bước eval đó. Và xem thử điều này có giúp cải thiện điểm số của chúng ta không nhé. Và tôi cá là bạn cũng đoán được rồi đấy, đúng vậy, có lẽ chúng ta sẽ làm tốt hơn trước một chút. Tôi nhớ trước đó tôi đạt 2.32, giờ tôi đã lên tới 3.92. Rõ ràng là có cải thiện, nhưng vẫn chưa thực sự xuất sắc. Vậy nên hãy chuyển sang video tiếp theo và xem chủ đề prompt engineering kế tiếp nhằm cải thiện prompt của chúng ta thêm chút nữa.

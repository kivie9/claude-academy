# 5.4 — Tạo cấu trúc bằng thẻ XML

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 5:** Các kỹ thuật prompt engineering
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287741
- **Bản tiếng Anh gốc:** [`04-structure-with-xml-tags.en.md`](./04-structure-with-xml-tags.en.md)

---

Khi xây dựng các prompt chứa nhiều nội dung, đôi lúc Claude sẽ gặp khó khăn trong việc xác định những đoạn văn bản nào thuộc cùng một nhóm hoặc từng phần đại diện cho điều gì. Thẻ XML cung cấp một cách đơn giản để bổ sung cấu trúc và sự rõ ràng cho prompt của bạn, đặc biệt là khi bạn chèn lượng lớn dữ liệu vào prompt.

## Tại sao cấu trúc lại quan trọng

Hãy xét một prompt trong đó bạn cần phân tích 20 trang hồ sơ bán hàng. Nếu không có ranh giới rõ ràng, Claude có thể gặp khó khăn khi phân biệt giữa chỉ dẫn của bạn và dữ liệu thực tế cần phân tích.

Ví dụ trên cho thấy ranh giới không rõ ràng có thể khiến Claude khó nắm bắt ý định của bạn như thế nào. Bằng cách bọc các hồ sơ bán hàng trong thẻ XML như `<sales_records>` và `</sales_records>`, bạn tạo ra các dấu phân cách rõ ràng giúp Claude hiểu được cấu trúc của prompt.

## Ví dụ thực tế: Mã nguồn và Tài liệu

Dưới đây là một ví dụ rõ rệt hơn cho thấy lý do thẻ XML lại quan trọng. Nếu bạn yêu cầu Claude gỡ lỗi (debug) mã nguồn dựa trên tài liệu được cung cấp, việc trộn lẫn mọi thứ với nhau sẽ gây nhầm lẫn:

Phiên bản "Chưa tốt" gần như khiến không thể phân biệt đâu là mã nguồn và đâu là tài liệu. Phiên bản "Tốt hơn" sử dụng thẻ `<my_code>` và `<docs>` để tạo ra ranh giới rõ ràng.

## Tên thẻ tùy chỉnh

Bạn không cần dùng các thẻ XML chính thức. Hãy tạo những cái tên mang tính mô tả và phù hợp với nội dung của bạn:

- `<sales_records>` tốt hơn `<data>`

- `<athlete_information>` xác định rõ thông tin chi tiết của người dùng

- `<my_code>` và `<docs>` tách biệt các loại nội dung khác nhau

Tên thẻ càng cụ thể và giàu tính mô tả, Claude càng hiểu rõ mục đích của từng phần.

## Khi nào nên dùng thẻ XML

Thẻ XML hữu ích nhất khi:

- Đưa vào lượng lớn ngữ cảnh hoặc dữ liệu

- Kết hợp nhiều loại nội dung khác nhau (mã nguồn, tài liệu, dữ liệu)

- Bạn muốn phân định thật rõ ràng ranh giới giữa các phần nội dung

- Làm việc với các prompt phức tạp có chèn nhiều biến

Ngay cả với nội dung ngắn hơn, thẻ XML vẫn có thể đóng vai trò như dấu phân cách giúp cấu trúc prompt trở nên trực quan hơn đối với Claude.

## Ứng dụng thực tế

Trong thực tế, bạn có thể cấu trúc một prompt như sau:

```
<athlete_information>
- Height: 6'2"
- Weight: 180 lbs
- Goal: Build muscle
- Dietary restrictions: Vegetarian
</athlete_information>

Generate a meal plan based on the athlete information above.
```

Cách này thể hiện rõ ràng rằng chiều cao, cân nặng, mục tiêu và các chế độ hạn chế đều là dữ liệu liên quan đến vận động viên cần được xem xét cùng nhau khi tạo thực đơn.

Dù bạn có thể không thấy sự cải thiện vượt bậc với các prompt đơn giản, thẻ XML sẽ ngày càng phát huy giá trị khi prompt của bạn trở nên phức tạp hơn và chứa nhiều loại nội dung đa dạng với khối lượng lớn hơn.

---

## Phụ đề / Lời giảng Video

**[00:00]** Chủ đề tiếp theo chúng ta sẽ tìm hiểu là việc tạo cấu trúc trong prompt bằng cách sử dụng thẻ XML. Trước tiên, hãy để tôi chia sẻ một chút bối cảnh về vấn đề này. Rất thường xuyên, mỗi khi viết một prompt, chúng ta sẽ chèn thêm một lượng nội dung nhất định vào đó. Và thực tế là chúng ta đã làm điều đó rồi. Trong ví dụ của mình, chúng ta đã chèn các thông số như chiều cao, cân nặng, mục tiêu và các chế độ hạn chế. Hiện tại từng giá trị này khá ngắn, nhưng hoàn toàn có khả năng sau này chúng ta sẽ viết một prompt cần đưa vào rất nhiều nội dung. Chẳng hạn, hãy xem prompt ở phía bên phải. Chúng ta có thể dán vào 20 trang hồ sơ bán hàng và yêu cầu Claude phân tích chúng theo một cách nào đó. Mỗi khi chúng ta đổ một lượng lớn nội dung vào prompt, Claude có thể gặp đôi chút khó khăn trong việc xác định chính xác đoạn văn bản nào mang ý nghĩa gì hoặc các đoạn văn bản được nhóm lại với nhau ra sao. Một cách giúp cấu trúc prompt trở nên rõ ràng hơn là bọc từng phần nội dung bằng các thẻ XML. Ví dụ, tôi có thể bổ sung thêm cấu trúc cho prompt bên phải bằng cách bọc các hồ sơ bán hàng ngay tại đây bằng thẻ XML có tên sales records. Như

**[01:06]** thế này. Thực ra không có thẻ XML chính thức nào tên là sales records cả. Đây là tên thẻ do tôi tự đặt nhằm giúp Claude phần nào hiểu được bản chất của nội dung nằm bên trong cặp thẻ này. Tôi hoàn toàn có thể đặt tên là records, hoặc thậm chí là data. Nhưng tất nhiên, cụ thể hơn một chút ở đây chắc chắn sẽ tốt hơn. Vì vậy, việc dùng một thẻ như sales records có lẽ sẽ mang lại kết quả đầu ra tốt nhất. Bây giờ, tôi muốn làm thật rõ lý do tại sao những thẻ XML như vậy lại cần thiết. Hãy để tôi cho bạn xem một ví dụ hơi phóng đại một chút. Trong prompt ở phía bên trái, tôi có dòng mở đầu yêu cầu gỡ lỗi đoạn code bên dưới bằng tài liệu được cung cấp. Điều này ngụ ý hai thứ: bên dưới câu dẫn này là một đoạn code do tôi viết đang bị lỗi, cùng với một phần tài liệu đi kèm. Và nếu chỉ nhìn vào phần nội dung được liệt kê ở đây, hoàn toàn không rõ đâu là code và đâu là tài liệu thực sự. Một cách mà

**[02:08]** chúng ta có thể làm rõ điều này cho Claude là bọc từng đoạn bằng các thẻ XML phù hợp. Ví dụ, ở phía bên phải, tôi có thể bọc đoạn code của mình bằng thẻ XML ghi là my code — rất trực diện và dễ hiểu — rồi bọc phần nội dung đại diện cho tài liệu trong thẻ docs, một lần nữa rất rõ ràng và hiển nhiên. Giờ đây, Claude sẽ dễ dàng hiểu hơn nhiều đâu là đoạn code cần gỡ lỗi và đâu là phần đóng vai trò tài liệu tham khảo. Hãy áp dụng ý tưởng tạo cấu trúc qua thẻ XML này để thử cải thiện prompt mà chúng ta đang làm việc trong notebook. Tuy nhiên, trong tình huống cụ thể này, chúng ta lại không có một khối nội dung lớn nào thực sự cần phải phân tách rạch ròi.

**[02:51]** Tất cả nội dung được chèn vào như chiều cao, cân nặng, mục tiêu và các chế độ hạn chế đều đủ ngắn để Claude khó có thể bị nhầm lẫn theo bất kỳ cách nào. Dù vậy, chúng ta vẫn có thể dùng thẻ XML để thể hiện thật rõ đây là dữ liệu đầu vào bên ngoài hoặc là thông tin về vận động viên cần được xem xét khi tạo thực đơn. Vì thế, chúng ta có thể bọc toàn bộ khối này bằng các thẻ XML nhằm làm rõ rằng đây là thông tin về vận động viên. Tôi có thể đặt thẻ mở là athlete information, rồi đặt thẻ đóng ở phía còn lại. Bây giờ hãy thử đo lường xem điều này có tác động gì đến chất lượng đầu ra hay không. Tôi sẽ chạy lại cell này, xuống phần eval cell và chạy nó. Bạn có thể nhớ rằng trước khi thêm các thẻ XML đó, tôi đạt điểm số là 7.3.

**[03:40]** Hãy cùng xem điểm số tăng lên hay giảm xuống nhé. Và kết quả là điểm đã tăng lên khá nhiều. Tất nhiên, bạn có thể sẽ không thấy mức cải thiện lớn đến vậy. Xin nhắc lại là tôi đang dùng một model đơn giản và cơ bản hơn một chút để tạo ra mức chênh lệch rõ rệt hơn khi cải tiến prompt. Vì vậy, nếu bạn không thấy chất lượng nhảy vọt lớn như thế thì cũng hoàn toàn bình thường.

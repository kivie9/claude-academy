# 5.4 — Tạo cấu trúc bằng thẻ XML

- **Khóa học:** Claude trên Google Cloud · **Chương 5:** Kỹ thuật thiết kế prompt (Prompt engineering)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289171
- **Bản tiếng Anh gốc:** [`04-structure-with-xml-tags.en.md`](./04-structure-with-xml-tags.en.md)

---

Khi xây dựng các prompt chứa nhiều nội dung, đôi lúc Claude sẽ gặp khó khăn trong việc xác định những đoạn văn bản nào thuộc cùng một nhóm hoặc từng phần đại diện cho điều gì. Thẻ XML cung cấp một cách đơn giản để bổ sung cấu trúc và sự rõ ràng cho prompt của bạn, đặc biệt là khi bạn chèn lượng lớn dữ liệu vào prompt.

## Tại sao cấu trúc lại quan trọng

Hãy xét một prompt trong đó bạn cần phân tích 20 trang hồ sơ bán hàng. Nếu không có ranh giới rõ ràng, Claude có thể gặp khó khăn khi phân biệt giữa chỉ dẫn của bạn và dữ liệu thực tế cần phân tích.

Ví dụ trên cho thấy ranh giới không rõ ràng có thể khiến Claude gặp khó khăn khi phân tích ý định của bạn. Bằng cách bọc các phần nội dung khác nhau trong thẻ XML, bạn tạo ra các dấu phân tách rõ ràng giúp Claude hiểu được cấu trúc prompt của bạn.

## Sử dụng thẻ XML để tăng tính rõ ràng

Thẻ XML đóng vai trò như các vùng chứa giúp tách biệt từng phần riêng rẽ trong prompt của bạn. Bạn có thể tạo tên thẻ tùy chỉnh mô tả đúng nội dung bên trong:

Trong trường hợp này, việc bọc dữ liệu bán hàng trong thẻ `<sales_records>` giúp làm rõ ngay lập tức nội dung đó đại diện cho gì. Bản thân tên thẻ cũng cung cấp ngữ cảnh về loại dữ liệu.

## Một ví dụ thực tế

Dưới đây là một ví dụ rõ nét hơn cho thấy vì sao cấu trúc lại quan trọng. Ở bên trái, bạn có một yêu cầu gỡ lỗi bị trộn lẫn giữa code và tài liệu:

Nếu không có ranh giới rõ ràng, Claude phải tự đoán đâu là đoạn code bị lỗi và đâu là tài liệu. Phiên bản cải tiến ở bên phải sử dụng thẻ XML để tách biệt các thành phần này:

```
<my_code>
from datavortex import Pipeline, DataSource

def process_data(input_file, output_file):
    pipeline = Pipeline()
    source = DataSource.from_csv(input_file)
</my_code>

<docs>
# Creating a data source from data vortex
csv_source = DataSource.from_csv("data.csv")
</docs>
```

Giờ đây, Claude có thể dễ dàng nhận biết phần nào cần gỡ lỗi và phần nào đóng vai trò là tài liệu tham khảo.

## Áp dụng cấu trúc vào prompt của bạn

Ngay cả khi phần nội dung được chèn vào không quá lớn, thẻ XML vẫn giúp tăng độ rõ ràng. Chẳng hạn, khi tạo thực đơn dinh dưỡng, bạn có thể gom thông tin vận động viên lại với nhau:

```
<athlete_information>
- Height: {prompt_inputs["height"]}
- Weight: {prompt_inputs["weight"]}
- Goal: {prompt_inputs["goal"]}
- Dietary restrictions: {prompt_inputs["restrictions"]}
</athlete_information>
```

Điều này thể hiện rõ rằng các giá trị này là dữ liệu đầu vào bên ngoài về vận động viên, chứ không phải một phần trong chỉ dẫn của bạn.

## Những lợi ích chính

- Hữu ích nhất khi đưa vào lượng lớn ngữ cảnh hoặc dữ liệu

- Đóng vai trò là dấu phân tách rõ ràng để Claude phân tích các loại nội dung khác nhau

- Cải thiện khả năng hiểu mối liên hệ giữa các phần khác nhau trong prompt của Claude

- Giúp prompt dễ bảo trì và dễ gỡ lỗi hơn

Thẻ XML đặc biệt hữu ích khi bạn làm việc với các prompt phức tạp kết hợp nhiều chỉ dẫn, dữ liệu, ví dụ và các loại nội dung khác. Cấu trúc càng rõ ràng, Claude càng hiểu và đáp ứng tốt hơn các nhu cầu cụ thể của bạn.

---

## Phụ đề / Lời giảng Video

**[00:00]** Chủ đề tiếp theo chúng ta sẽ tìm hiểu là việc tạo cấu trúc trong prompt bằng cách sử dụng thẻ XML. Trước tiên, hãy để tôi chia sẻ một chút bối cảnh về vấn đề này. Rất thường xuyên, mỗi khi viết một prompt, chúng ta sẽ chèn thêm một lượng nội dung nhất định vào đó. Và thực tế là chúng ta đã làm điều đó rồi. Trong ví dụ của mình, chúng ta đã chèn các thông số như chiều cao, cân nặng, mục tiêu và các chế độ hạn chế. Hiện tại từng giá trị này khá ngắn, nhưng hoàn toàn có khả năng sau này chúng ta sẽ viết một prompt cần đưa vào rất nhiều nội dung. Chẳng hạn, hãy xem prompt ở phía bên phải. Chúng ta có thể dán vào 20 trang hồ sơ bán hàng và yêu cầu Claude phân tích chúng theo một cách nào đó. Mỗi khi chúng ta đổ một lượng lớn nội dung vào prompt, Claude có thể gặp đôi chút khó khăn trong việc xác định chính xác đoạn văn bản nào mang ý nghĩa gì hoặc các đoạn văn bản được nhóm lại với nhau ra sao. Một cách giúp cấu trúc prompt trở nên rõ ràng hơn là bọc từng phần nội dung bằng các thẻ XML. Ví dụ, tôi có thể bổ sung thêm cấu trúc cho prompt bên phải bằng cách bọc các hồ sơ bán hàng ngay tại đây bằng thẻ XML có tên sales records. Như

**[01:06]** thế này. Thực ra không có thẻ XML chính thức nào tên là sales records cả. Đây là tên thẻ do tôi tự đặt nhằm giúp Claude phần nào hiểu được bản chất của nội dung nằm bên trong cặp thẻ này. Tôi hoàn toàn có thể đặt tên là records, hoặc thậm chí là data. Nhưng tất nhiên, cụ thể hơn một chút ở đây chắc chắn sẽ tốt hơn. Vì vậy, việc dùng một thẻ như sales records có lẽ sẽ mang lại kết quả đầu ra tốt nhất. Bây giờ, tôi muốn làm thật rõ lý do tại sao những thẻ XML như vậy lại cần thiết. Hãy để tôi cho bạn xem một ví dụ hơi phóng đại một chút. Trong prompt ở phía bên trái, tôi có dòng mở đầu yêu cầu gỡ lỗi đoạn code bên dưới bằng tài liệu được cung cấp. Điều này ngụ ý hai thứ: bên dưới câu dẫn này là một đoạn code do tôi viết đang bị lỗi, cùng với một phần tài liệu đi kèm. Và nếu chỉ nhìn vào phần nội dung được liệt kê ở đây, hoàn toàn không rõ đâu là code và đâu là tài liệu thực sự. Một cách mà

**[02:08]** chúng ta có thể làm rõ điều này cho Claude là bọc từng đoạn bằng các thẻ XML phù hợp. Ví dụ, ở phía bên phải, tôi có thể bọc đoạn code của mình bằng thẻ XML ghi là my code — rất trực diện và dễ hiểu — rồi bọc phần nội dung đại diện cho tài liệu trong thẻ docs, một lần nữa rất rõ ràng và hiển nhiên. Giờ đây, Claude sẽ dễ dàng hiểu hơn nhiều đâu là đoạn code cần gỡ lỗi và đâu là phần đóng vai trò tài liệu tham khảo. Hãy áp dụng ý tưởng tạo cấu trúc qua thẻ XML này để thử cải thiện prompt mà chúng ta đang làm việc trong notebook. Tuy nhiên, trong tình huống cụ thể này, chúng ta lại không có một khối nội dung lớn nào thực sự cần phải phân tách rạch ròi.

**[02:51]** Tất cả nội dung được chèn vào như chiều cao, cân nặng, mục tiêu và các chế độ hạn chế đều đủ ngắn để Claude khó có thể bị nhầm lẫn theo bất kỳ cách nào. Dù vậy, chúng ta vẫn có thể dùng thẻ XML để thể hiện thật rõ đây là dữ liệu đầu vào bên ngoài hoặc là thông tin về vận động viên cần được xem xét khi tạo thực đơn. Vì thế, chúng ta có thể bọc toàn bộ khối này bằng các thẻ XML nhằm làm rõ rằng đây là thông tin về vận động viên. Tôi có thể đặt thẻ mở là athlete information, rồi đặt thẻ đóng ở phía còn lại. Bây giờ hãy thử đo lường xem điều này có tác động gì đến chất lượng đầu ra hay không. Tôi sẽ chạy lại cell này, xuống phần eval cell và chạy nó. Bạn có thể nhớ rằng trước khi thêm các thẻ XML đó, tôi đạt điểm số là 7.3.

**[03:40]** Hãy cùng xem điểm số tăng lên hay giảm xuống nhé. Và kết quả là điểm đã tăng lên khá nhiều. Tất nhiên, bạn có thể sẽ không thấy mức cải thiện lớn đến vậy. Xin nhắc lại là tôi đang dùng một model đơn giản và cơ bản hơn một chút để tạo ra mức chênh lệch rõ rệt hơn khi cải tiến prompt. Vì vậy, nếu bạn không thấy chất lượng nhảy vọt lớn như thế thì cũng hoàn toàn bình thường.

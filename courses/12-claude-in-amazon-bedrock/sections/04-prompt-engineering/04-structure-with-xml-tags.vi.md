# 4.4 — Tạo cấu trúc bằng thẻ XML

- **Khóa học:** Claude với Amazon Bedrock · **Chương 4:** Kỹ thuật thiết kế prompt (Prompt engineering)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276744
- **Bản tiếng Anh gốc:** [`04-structure-with-xml-tags.en.md`](./04-structure-with-xml-tags.en.md)

---

Khi xây dựng các prompt chứa nhiều nội dung, đôi lúc Claude sẽ gặp khó khăn trong việc xác định những đoạn văn bản nào thuộc cùng một nhóm hoặc từng phần đại diện cho điều gì. Thẻ XML cung cấp một cách đơn giản để bổ sung cấu trúc và sự rõ ràng cho prompt của bạn, đặc biệt là khi bạn chèn lượng lớn dữ liệu vào prompt.

## Tại sao cấu trúc lại quan trọng

Hãy xét một prompt trong đó bạn cần phân tích 20 trang hồ sơ bán hàng. Nếu không có ranh giới rõ ràng, Claude có thể gặp khó khăn khi phân biệt giữa chỉ dẫn của bạn và dữ liệu thực tế cần phân tích.

Ví dụ trên cho thấy ranh giới không rõ ràng có thể khiến Claude gặp khó khăn khi phân tích ý định của bạn. Bằng cách bọc dữ liệu bán hàng trong các thẻ XML, bạn tạo ra sự tách biệt rõ ràng giữa các phần khác nhau trong prompt.

## Sử dụng thẻ XML để tăng tính rõ ràng

Thẻ XML đóng vai trò như các dấu phân cách (delimiter) giúp Claude hiểu cấu trúc prompt của bạn. Bạn có thể tạo các tên thẻ tùy chỉnh để mô tả nội dung bên trong chúng:

```
<sales_records>
{sales_records}
</sales_records>
```

Tên thẻ không cần tuân theo bất kỳ đặc tả XML chính thức nào — bạn có thể tự do đặt các tên mang tính mô tả như `sales_records`, `data` hoặc `records`. Các tên cụ thể hơn thường mang lại hiệu quả tốt hơn so với tên chung chung.

## Một ví dụ thực tế

Dưới đây là một ví dụ rõ ràng cho thấy vì sao thẻ XML tạo nên sự khác biệt. Ở phiên bản "Chưa tốt" (Not Great), không rõ phần nội dung nào là đoạn code bị lỗi và phần nào là tài liệu hướng dẫn:

Phiên bản cải thiện sử dụng thẻ XML để phân tách rõ ràng các loại nội dung khác nhau:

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

Giờ đây Claude có thể dễ dàng phân biệt giữa đoạn code cần debug và tài liệu dùng để định hướng cho quá trình debug.

## Áp dụng cấu trúc vào prompt của bạn

Ngay cả khi nội dung được nội suy (interpolate) vào prompt không quá lớn, thẻ XML vẫn có thể cải thiện độ rõ ràng. Ví dụ, khi tạo thực đơn dinh dưỡng, bạn có thể gom thông tin của vận động viên lại với nhau:

```
<athlete_information>
- Height: {prompt_inputs["height"]}
- Weight: {prompt_inputs["weight"]}
- Goal: {prompt_inputs["goal"]}
- Dietary restrictions: {prompt_inputs["restrictions"]}
</athlete_information>
```

Điều này giúp Claude thấy rõ ràng rằng khối nội dung này chứa dữ liệu đầu vào bên ngoài về vận động viên, dùng làm cơ sở để tạo thực đơn dinh dưỡng.

## Khi nào nên dùng thẻ XML

Thẻ XML hữu ích nhất khi:

- Bạn đang đưa vào một lượng lớn ngữ cảnh hoặc dữ liệu

- Prompt của bạn chứa nhiều loại nội dung tách biệt nhau

- Bạn muốn làm nổi bật ranh giới giữa các phần khác nhau

- Bạn đang chèn nội dung có thể bị nhầm lẫn với các chỉ dẫn (instruction) của mình

Mặc dù bạn có thể không thấy sự cải thiện đột biến với các prompt đơn giản, thẻ XML đóng vai trò là dấu phân cách giúp Claude hiểu rõ ý định của bạn hơn, từ đó đưa ra các phản hồi nhất quán và chính xác hơn.

---

## Phụ đề / Lời giảng Video

**[00:00]** Chủ đề tiếp theo chúng ta sẽ tìm hiểu là ý tưởng tạo cấu trúc cho prompt bằng cách sử dụng thẻ XML. Trước tiên, tôi sẽ giải thích một chút về bối cảnh của việc này. Rất thường xuyên, mỗi khi viết một prompt, chúng ta sẽ chèn một lượng nội dung nào đó vào trong đó, và chúng ta đã làm việc này rồi. Trong ví dụ của mình, chúng ta đã chèn một số thông tin như chiều cao, cân nặng, mục tiêu và các hạn chế. Tuy từng giá trị này khá nhỏ, nhưng hoàn toàn có khả năng đến lúc nào đó ta cần viết một prompt phải đưa vào rất nhiều nội dung. Chẳng hạn, hãy xem xét prompt ở phía bên phải. Chúng ta có thể muốn dán vào 20 trang dữ liệu bán hàng và yêu cầu Claude phân tích chúng theo một cách nào đó.

**[00:37]** Mỗi khi chúng ta đổ quá nhiều nội dung vào một prompt, Claude có thể gặp chút khó khăn trong việc xác định chính xác đoạn văn bản nào mang ý nghĩa gì hoặc các đoạn văn bản được nhóm lại với nhau ra sao. Một cách giúp cấu trúc prompt trở nên rõ ràng hơn là bọc từng phần nội dung khác nhau trong các thẻ XML. Ví dụ, tôi có thể tạo cấu trúc rõ hơn cho prompt ở bên phải bằng cách bọc dữ liệu bán hàng ngay tại đây bằng một thẻ XML là sales records, như thế này. Thực tế thì không có thẻ XML chính thức nào tên là sales records cả. Đây chỉ là một tên thẻ tôi tự đặt ra, nhưng nó có thể giúp Claude hiểu phần nào bản chất của nội dung nằm bên trong cặp thẻ này.

**[01:21]** Tôi hoàn toàn có thể gọi thẻ này là records hay thậm chí là data. Nhưng tất nhiên, đặt tên cụ thể hơn một chút chắc chắn sẽ tốt hơn. Vì vậy, dùng một thẻ kiểu như sales records có lẽ sẽ cho ra kết quả tốt nhất. Tôi muốn làm thật rõ lý do tại sao những thẻ XML như vậy lại cần thiết. Nên hãy để tôi cho bạn xem một ví dụ hơi cường điệu một chút. Trong prompt ở phía bên trái, tôi có dòng mở đầu là debug đoạn code bên dưới bằng tài liệu được cung cấp. Cách viết này ngụ ý hai điều: ngay bên dưới câu tiêu đề này, tôi có một đoạn code do tôi viết đang bị lỗi và một phần tài liệu hướng dẫn nữa.

**[02:00]** Và nếu bạn chỉ nhìn vào phần code được liệt kê ở đây, hoàn toàn không rõ đâu là phần code và đâu là phần tài liệu thực sự. Một cách để làm rõ điều này cho Claude là bọc từng khối nội dung bằng các thẻ XML phù hợp. Ví dụ, ở phía bên phải, tôi có thể bọc đoạn code của mình bằng các thẻ XML ghi đơn giản là my code — rất trực diện và rõ ràng — rồi bọc phần tài liệu hướng dẫn trong thẻ docs, một lần nữa rất rõ ràng và dễ hiểu. Giờ đây Claude dễ dàng nhận biết hơn nhiều xem đoạn code nào cần debug và phần nào cung cấp nguồn tài liệu hướng dẫn. Hãy áp dụng ý tưởng tạo cấu trúc bằng thẻ XML này để thử cải thiện prompt mà chúng ta đang làm trong notebook nhé.

**[02:44]** Không may là trong kịch bản cụ thể này, chúng ta không thực sự có một khối nội dung khổng lồ nào cần phải phân tách rạch ròi. Toàn bộ nội dung được chèn vào như chiều cao, cân nặng, mục tiêu và các hạn chế đều đủ ngắn để Claude khó có thể bị nhầm lẫn theo bất kỳ cách nào. Dù vậy, chúng ta vẫn có thể dùng thẻ XML để thể hiện thật rõ rằng đây là dữ liệu đầu vào bên ngoài, hoặc thông tin về vận động viên cần được cân nhắc khi tạo thực đơn dinh dưỡng. Vì thế, chúng ta có thể bọc toàn bộ khối này bằng các thẻ XML để làm rõ đây là thông tin về vận động viên. Chẳng hạn, tôi có thể đặt thẻ mở là athlete information và thẻ đóng tương ứng ở phía bên kia.

**[03:24]** Giờ hãy thử đo lường xem việc này có tác động gì đến chất lượng đầu ra hay không. Tôi sẽ chạy lại cell này, rồi kéo xuống cell eval và chạy nó. Có thể bạn còn nhớ trước khi thêm các thẻ XML đó, tôi đạt điểm 7.3. Hãy xem điểm số tăng hay giảm nhé. Và kết quả là điểm số tăng lên khá nhiều. Có lẽ bạn sẽ không thấy mức cải thiện lớn đến như vậy đâu. Nhắc lại một chút là tôi đang dùng một model đơn giản và cơ bản hơn nhằm khuếch đại mức chênh lệch khi cải thiện prompt. Nên nếu bạn không thấy chất lượng nhảy vọt lớn như vậy thì cũng hoàn toàn bình thường.

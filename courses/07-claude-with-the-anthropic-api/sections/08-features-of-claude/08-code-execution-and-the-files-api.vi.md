# 8.8 — Thực thi mã và Files API

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 8:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287777
- **Bản tiếng Anh gốc:** [`08-code-execution-and-the-files-api.en.md`](./08-code-execution-and-the-files-api.en.md)

---

00:01

11:07

Anthropic API cung cấp hai tính năng mạnh mẽ phối hợp cực kỳ ăn ý với nhau: Files API và Code Execution (Thực thi mã). Dù ban đầu có vẻ tách biệt, việc kết hợp chúng mở ra nhiều khả năng rất thú vị khi giao phó các tác vụ phức tạp cho Claude.

## Files API

Files API mang đến một cách tiếp cận khác để xử lý việc tải tệp lên. Thay vì phải mã hóa trực tiếp hình ảnh hoặc tệp PDF thành dữ liệu base64 trong tin nhắn, bạn có thể tải tệp lên trước và tham chiếu lại sau.

Cách hoạt động như sau:

- Tải tệp của bạn (hình ảnh, PDF, văn bản, v.v.) lên Claude thông qua một lời gọi API riêng

- Nhận về một đối tượng file metadata chứa file ID duy nhất

- Tham chiếu file ID đó trong các tin nhắn sau thay vì đính kèm dữ liệu tệp thô

Cách tiếp cận này đặc biệt hữu ích khi bạn cần tham chiếu cùng một tệp nhiều lần hoặc khi làm việc với các tệp có dung lượng lớn, vốn rất bất tiện nếu phải gửi kèm trong mọi request.

## Công cụ Code Execution

Code execution là một tool chạy phía server (server-based tool) mà bạn không cần phải tự viết phần triển khai. Bạn chỉ cần đưa một tool schema định nghĩa sẵn vào request, và Claude có thể tùy chọn thực thi mã Python bên trong một Docker container tách biệt.

Các đặc điểm chính của môi trường thực thi mã:

- Chạy trong một Docker container tách biệt

- Không có quyền truy cập mạng (không thể gọi API bên ngoài)

- Claude có thể thực thi mã nhiều lần trong cùng một cuộc hội thoại

- Kết quả được ghi nhận lại và được Claude phân tích để đưa ra câu trả lời cuối cùng

## Kết hợp Files API và Code Execution

Sức mạnh thực sự nằm ở việc sử dụng kết hợp cả hai tính năng này. Vì các Docker container không có kết nối mạng, Files API trở thành cầu nối chính để đưa dữ liệu vào và lấy kết quả ra khỏi môi trường thực thi.

Dưới đây là một quy trình làm việc điển hình:

- Tải tệp dữ liệu của bạn (như tệp CSV) lên bằng Files API

- Thêm một block tải lên container (container upload block) kèm theo file ID vào tin nhắn của bạn

- Yêu cầu Claude phân tích dữ liệu

- Claude tự viết và thực thi mã để xử lý tệp của bạn

- Claude có thể tạo ra các tệp kết quả (như biểu đồ) để bạn tải xuống

## Ví dụ thực tế

Hãy cùng xem một ví dụ thực tế sử dụng dữ liệu của một dịch vụ phát trực tuyến (streaming). Tệp CSV này chứa thông tin người dùng bao gồm các gói đăng ký, thói quen xem và việc họ đã rời bỏ dịch vụ (hủy gói đăng ký) hay chưa.

Đầu tiên, tải tệp lên bằng một hàm hỗ trợ (helper function):

```
file_metadata = upload('streaming.csv')
```

Sau đó, tạo một tin nhắn bao gồm cả tệp vừa tải lên lẫn yêu cầu phân tích:

```
messages = []
add_user_message(
    messages,
    [
        {
            "type": "text",
            "text": """Run a detailed analysis to determine major drivers of churn.
            Your final output should include at least one detailed plot summarizing your findings."""
        },
        {"type": "container_upload", "file_id": file_metadata.id},
    ],
)

chat(
    messages,
    tools=[{"type": "code_execution_20250522", "name": "code_execution"}]
)
```

## Đọc hiểu kết quả trả về

Khi Claude sử dụng tính năng thực thi mã, phản hồi trả về sẽ chứa nhiều loại block khác nhau:

- Text blocks - Phần phân tích và giải thích của Claude

- Server tool use blocks - Đoạn mã thực tế mà Claude quyết định chạy

- Code execution tool result blocks - Kết quả đầu ra sau khi chạy mã

Claude có thể thực thi mã nhiều lần trong cùng một phản hồi để từng bước hoàn thiện phần phân tích của mình. Mỗi chu kỳ thực thi đều bao gồm đoạn mã đã chạy và kết quả tương ứng.

## Tải xuống các tệp được tạo ra

Một trong những tính năng mạnh mẽ nhất là khả năng Claude tự tạo ra các tệp (như biểu đồ hoặc báo cáo) và cho phép bạn tải về. Khi Claude tạo ra một biểu đồ trực quan, tệp đó sẽ được lưu trong container và bạn có thể tải xuống thông qua Files API.

Hãy tìm các block có `type: "code_execution_output"` trong phản hồi — chúng chứa file ID của các nội dung đã được tạo ra:

```
download_file("file_id_from_response")
```

Kết quả thu được là một bản phân tích toàn diện đi kèm các biểu đồ trực quan chuyên nghiệp, những thứ vốn đòi hỏi rất nhiều công sức viết mã thủ công.

## Không chỉ dừng lại ở phân tích dữ liệu

Dù phân tích dữ liệu là ứng dụng rất tự nhiên, sự kết hợp giữa Files API và code execution còn mở ra nhiều khả năng khác:

- Xử lý và chỉnh sửa hình ảnh

- Trích xuất và chuyển đổi định dạng tài liệu

- Tính toán và mô hình hóa toán học

- Tạo báo cáo với định dạng tùy chỉnh

Điểm mấu chốt là bạn có thể giao phó các tác vụ tính toán phức tạp cho Claude mà vẫn kiểm soát chặt chẽ dữ liệu đầu vào và đầu ra thông qua Files API. Điều này tạo nên một quy trình làm việc mạnh mẽ, nơi Claude trở thành trợ lý lập trình có khả năng trực tiếp thực thi và cải tiến giải pháp qua từng bước.

#### Tải xuống

- [streaming.csv](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287777) *(tải từ trang bài học)*

- [005_code_execution.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287777) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:01]** Trong video này, chúng ta sẽ cùng tìm hiểu hai tính năng được cung cấp qua Anthropic API. Thoạt nhìn, hai tính năng này có vẻ hơi khác nhau và tách biệt, nhưng hóa ra chúng có thể kết hợp với nhau theo những cách rất thú vị. Nào, chúng ta cùng bắt đầu nhé. Trước tiên, hãy tìm hiểu xem Files API là gì. Ở phần trước của khóa học, chúng ta đã thảo luận về cách truyền hình ảnh vào Claude và yêu cầu Claude diễn giải hình ảnh đó. Tôi cũng đã chỉ cho bạn cách thêm một image block chứa dữ liệu ảnh thô được mã hóa dưới dạng base64. Chúng ta cũng thấy một quy trình tương tự được áp dụng khi tải lên tài liệu PDF. Files API mang đến một cách tiếp cận mới mẻ hơn cho toàn bộ quy trình này.

**[00:40]** Với Files API, chúng ta có thể gửi trước một request riêng để tải lên một tài liệu cụ thể, dù đó là PDF, hình ảnh, tệp văn bản hay bất kỳ loại nào khác. Nghĩa là ta có thể gửi một request ban đầu tới Claude để tải tệp đó lên. Sau đó, ta sẽ nhận lại một đối tượng gọi là file metadata object. Đối tượng này chứa một số thông tin khác nhau, nhưng thuộc tính quan trọng và đáng chú ý nhất đối với chúng ta là file ID. ID này cho phép chúng ta tham chiếu lại tệp đã tải lên vào một thời điểm sau đó. Vì vậy, về sau, người dùng có thể gửi một tin nhắn như "bạn thấy gì trong bức ảnh này". Và bên trong image block ngay tại đây, thay vì phải đưa toàn bộ dữ liệu thô của bức ảnh, chúng ta chỉ cần truyền vào file ID. Ta có thể đặt thẳng file ID vào vị trí đó.

**[01:26]** Khi đó, Claude sẽ tìm lại bức ảnh mà chúng ta đã tải lên trước đó và cố gắng diễn giải nó một cách chính xác nhất có thể. Như vậy, Files API cho phép chúng ta tải tệp lên trước, rồi sau này gửi request kèm thông tin tham chiếu đến tệp gốc cho Claude. Bạn có thể hiểu đơn giản đây là một cách khác để cung cấp hình ảnh hoặc tệp PDF cho Claude. Giờ khi đã nắm được nguyên lý cơ bản của Files API — tức là ý tưởng cho phép tải tệp lên và tham chiếu lại sau — chúng ta sẽ chuyển sang trọng tâm còn lại của video này, đó là code execution. Code execution là một tool chạy phía server, nên chúng ta không cần phải tự viết phần triển khai cho tool này. Tất cả những gì ta cần làm là cung cấp một tool schema định nghĩa sẵn. Trong request ban đầu gửi tới Claude, chúng ta sẽ đính kèm tool schema được định nghĩa riêng này cùng với tin nhắn của người dùng. Sau đó ở phía hậu trường, Claude có thể tùy chọn quyết định thực thi một đoạn mã Python bên trong một Docker container tách biệt. Claude có thể chạy mã bên trong container này nhiều lần.

**[02:31]** Bất kỳ kết quả nào được in ra từ các lần thực thi mã này sẽ được gửi lại cho Claude để Claude phân tích và viết câu trả lời cuối cùng cho chúng ta. Các Docker container này không có quyền truy cập mạng. Điều đó có nghĩa là Claude không thể viết mã để thực hiện network request hay tìm cách truy cập bất kỳ API bên ngoài nào. Thay vào đó, để đưa dữ liệu vào Docker container và lấy kết quả ra ngoài, chúng ta kết hợp Files API vừa thảo luận với tool code execution này. Hãy để tôi minh họa toàn bộ cách hoạt động của nó. Giả sử chúng ta có một tệp CSV tên là maybemydata.csv chứa rất nhiều dữ liệu dạng bảng mà ta muốn Claude phân tích. Thay vì phải thiết lập quy trình phức tạp — yêu cầu Claude viết mã rồi chúng ta tự chạy thủ công — ta có thể kết hợp Files API và tool code execution để Claude tự động phân tích tệp và trả về kết quả. Để làm điều đó, trước tiên chúng ta sẽ dùng Files API để tải tệp CSV của mình lên. Vậy bước đầu tiên ở trên này, ta sẽ tải lên

**[03:34]** file CSV chứa một lượng dữ liệu nhất định. Thao tác này sẽ trả về cho chúng ta một file ID. Sau đó, chúng ta sẽ đính kèm file ID đó vào một request tiếp theo gửi cho Claude bằng cách thêm một thành phần gọi là container upload block. Hiểu đơn giản, container upload block cho biết chúng ta muốn lấy một file đã tải lên Claude trước đó và đưa nó vào bên trong container. Vì vậy, ta sẽ thêm một block được cấu trúc đặc biệt với type là container upload và thuộc tính file ID chính là ID nhận được khi tải file ban đầu lên. Tiếp theo, trong một text block riêng biệt, chúng ta sẽ yêu cầu Claude thực hiện phân tích — có thể đơn giản như 'hãy phân tích dữ liệu bên trong file này'. Đằng sau hậu trường, Claude sẽ sử dụng công cụ code execution.

**[04:16]** Claude sẽ có quyền truy cập vào file đã tải lên đó bên trong Docker container. Nhờ vậy, Claude có thể viết code để phân tích file, xử lý kết quả rồi trả về cho chúng ta một báo cáo đầy đủ về toàn bộ dữ liệu trong file. Bây giờ, hãy cùng xem một ví dụ minh họa toàn bộ quy trình này. Tôi đã chuẩn bị sẵn một notebook có tên `005 code execution`, đồng thời tạo riêng một file CSV tên là `streaming.csv`. Bên trong file này chứa dữ liệu giả lập từ một dịch vụ phát video trực tuyến (video streaming). File bao gồm thông tin về từng người dùng, gói đăng ký mà họ đang sử dụng — tức mức độ quyền truy cập của họ — cùng rất nhiều số liệu thống kê về người dùng đó như tổng số giờ đã xem, thể loại yêu thích nhất, v.v. Ở phần cuối cùng, cột ngoài cùng bên phải có tên là `churned`. Cột này cho biết người dùng đã hủy gói đăng ký hay chưa: giá trị 0 nghĩa là họ chưa hủy, còn 1 nghĩa là họ đã hủy gói đăng ký. Thông thường, tôi sẽ phải tự viết khá nhiều code để phân tích dữ liệu trong file này và tìm xem liệu có mối tương quan nào

**[05:20]** giữa các đặc trưng (feature) khác nhau này với việc người dùng có hủy gói đăng ký hay không. Nhưng thay vì tự làm hết mọi thứ, tôi có thể giao toàn bộ công việc này cho Claude. Trước tiên, tôi tải file `streaming.csv` này lên, rồi yêu cầu Claude sử dụng công cụ code execution để phân tích toàn bộ dữ liệu bên trong. Hãy để tôi chỉ cho bạn cách thực hiện. Đầu tiên, quay lại notebook, bạn hãy xem qua cell chứa các hàm hỗ trợ (helper function). Nếu cuộn xuống một chút, bạn sẽ thấy tôi đã thêm một vài hàm khác nhau: hàm `upload` để tự động tải lên một file dựa trên đường dẫn file, hàm `list files` để liệt kê toàn bộ các file chúng ta đã tải lên Claude, cùng các hàm để xóa file, tải file xuống và lấy thông tin của một file cụ thể. Chúng ta sẽ sớm dùng đến các hàm này. Giờ tôi sẽ thu gọn cell đó lại và tất nhiên là nhớ chạy cell này trước nhé.

**[06:12]** Tiếp theo, ở cell bên dưới, tôi sẽ thử tải file `streaming.csv` lên. Tôi sẽ chạy ngay cell đó và chúng ta sẽ nhận lại một đối tượng metadata của file. Bên trong đối tượng này có trường ID — đây là định danh duy nhất giúp Claude nhận diện file này. Sau này, bất cứ khi nào muốn đưa file vào một cuộc hội thoại, chúng ta chỉ cần tham chiếu đến ID đó. Ở cell kế tiếp, tôi đã viết một prompt ngắn yêu cầu Claude chạy phân tích chi tiết để tìm ra nguyên nhân khách hàng hủy gói đăng ký, đồng thời yêu cầu Claude xuất ra một biểu đồ tóm tắt toàn bộ các phát hiện của mình. Ngay sau đó là Container Upload block để thực sự đính kèm file vừa tải lên vào request của chúng ta.

**[06:52]** Bây giờ tôi sẽ chạy cell này. Lưu ý rằng mỗi khi sử dụng code execution, đôi lúc quá trình xử lý sẽ mất một chút thời gian để hoàn tất. Phản hồi (response) nhận về sẽ chứa một lượng văn bản rất lớn. Trong message này sẽ có toàn bộ phần code mà Claude quyết định viết, kèm theo mọi câu lệnh in và output thu được, cùng với phần phân tích cuối cùng. Claude có thể tự quyết định chạy code nhiều lần bên trong container, vì vậy chúng ta có thể sẽ thấy nhiều code block và nhiều kết quả thực thi khác nhau trong cùng một message. Để giúp bạn dễ hình dung những gì đang diễn ra bên trong message đó, tôi đã lấy toàn bộ nội dung và định dạng lại gọn gàng hơn một chút. Đây chính là message đó: tôi có một danh sách `content` chứa nhiều loại block khác nhau. Block đầu tiên là một text block, chứa đoạn văn bản nơi Claude định hình bài toán ban đầu.

**[07:40]** Tiếp theo, Claude sẽ trả về một server tool use block chứa đoạn code mà Claude muốn chạy bên trong container. Ngay sau đó là code execution tool result, bao gồm thông tin về quá trình thực thi thực tế của đoạn code đó: dữ liệu từ standard out, standard error, return code phòng trường hợp cần xử lý lỗi, v.v. Có vẻ như trong trường hợp này, Claude đã quyết định chạy thêm code ngay sau đó — nó tiếp tục phân tích sâu hơn ở đây, nhận thêm kết quả mới, rồi lại phân tích tiếp. Như vậy, Claude đã chạy code nhiều lần liên tiếp để thực hiện một bản phân tích kỹ lưỡng. Việc bạn có muốn hiển thị toàn bộ nội dung này cho người dùng hay không hoàn toàn tùy thuộc vào bạn và ứng dụng cụ thể mà bạn đang xây dựng. Nếu muốn, bạn có thể dựng thành một báo cáo trình bày thật đẹp mắt, chẳng hạn như thế này: tôi đã lấy toàn bộ thông tin vừa xem và dùng chính Claude để định dạng lại cho gọn đẹp. Giờ đây, tôi có thể thấy ngay phản hồi ban đầu ở đây — chính xác là nội dung từ text block đầu tiên mà chúng ta nhận được.

**[08:41]** Tiếp đến là phần công cụ code execution, gồm đoạn code mà Claude đã chọn chạy kèm theo output từ quá trình thực thi. Chúng ta có thể thấy chu trình này lặp lại vài lần liên tiếp: thêm một đoạn văn bản ở đây, rồi một lần code execution nữa, cứ thế tiếp tục. Cuối cùng, tôi muốn chỉ cho bạn một trong những khía cạnh thú vị nhất của code execution. Bạn hẳn còn nhớ trong prompt tôi gửi đi ban đầu, tôi đã yêu cầu Claude đính kèm một biểu đồ chi tiết tóm tắt các phát hiện của mình. Đằng sau hậu trường, Claude thực sự đã tạo ra một biểu đồ dưới dạng file ảnh và lưu ngay bên trong Docker container của chúng ta. Chúng ta có thể sử dụng Files API để tải xuống biểu đồ đã được tạo ra đó từ bên trong Docker container.

**[09:21]** Để tôi chỉ cho bạn cách làm. Đầu tiên, tôi sẽ xem kỹ lại message mà mình đã định dạng ở đây. Nếu cuộn qua, cuối cùng bạn sẽ thấy một text block có thêm một thuộc tính `content` lồng bên trong, và trong đó có một phần tử mang type `code execution output`. Đây chính là phần của tôi. Nếu bạn không thấy ngay trong response của mình, hãy thử tìm kiếm cụm `code execution output`. Ngay bên dưới đó sẽ có một file ID. Tôi có thể dùng file ID này để tải file xuống. Tôi sẽ sao chép nó, quay lại notebook, cuộn xuống dưới cùng và thêm một cell mới. Đây rồi. Tôi sẽ gọi hàm `download file` — một trong những hàm được định nghĩa sẵn mà chúng ta đã xem ở đầu video — rồi dán file ID vừa tìm thấy trong response vào. Tôi chạy cell này và nó thực thi thành công. Bây giờ, nếu kiểm tra lại chính thư mục chứa notebook, tôi sẽ thấy một file ảnh PNG hoặc JPEG nằm ở đó. Tên file sẽ có vẻ ngẫu nhiên — thực chất không hẳn là ngẫu nhiên hoàn toàn, mà là tên do Claude tự chọn đặt. Nếu sau đó tôi mở file đó lên,

**[10:25]** tôi sẽ thấy rất nhiều thông tin mà Claude đã trích xuất từ file CSV đó. Đây thực sự là một biểu đồ trực quan tuyệt vời, cho tôi biết mọi thứ mình cần nắm: tỷ lệ hủy gói (churn rate) theo số giờ xem, theo các mức chi phí hàng tháng, v.v. Claude đã thực hiện một phân tích vô cùng kỹ lưỡng để giúp tôi hiểu rõ nội dung của file này. Như bạn có thể thấy qua bản demo này, việc kết hợp Files API cùng công cụ code execution cho phép chúng ta giao phó những tác vụ khá phức tạp cho Claude. Tất nhiên, bạn không bị giới hạn ở mỗi việc phân tích dữ liệu; bạn có thể kết hợp code execution với Files API để xử lý rất nhiều loại tác vụ khác nhau. Cách tích hợp bộ công cụ này vào ứng dụng như thế nào hoàn toàn tùy thuộc vào quyết định của bạn.

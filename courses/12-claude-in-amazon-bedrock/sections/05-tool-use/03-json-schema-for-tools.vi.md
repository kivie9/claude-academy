# 5.3 — JSON Schema cho tool

- **Khóa học:** Claude với Amazon Bedrock · **Chương 5:** Sử dụng tool (Tool use)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276758
- **Bản tiếng Anh gốc:** [`03-json-schema-for-tools.en.md`](./03-json-schema-for-tools.en.md)

---

Sau khi tạo hàm tool, bước tiếp theo là viết một JSON schema để mô tả nó. Schema này cho Claude biết hàm của bạn cần những tham số nào và cách sử dụng nó cho đúng. Dù phần cấu hình thoạt nhìn có vẻ hơi phức tạp, thực tế lại khá đơn giản một khi bạn đã hiểu rõ quy trình.

## Tìm hiểu về JSON Schema

JSON Schema không phải là thứ mới được phát minh chỉ dành riêng cho các AI tool — nó đã tồn tại nhiều năm như một chuẩn phổ biến để kiểm tra tính hợp lệ của dữ liệu. Schema gồm hai phần chính: tên và phần mô tả ở trên cùng (giúp Claude hiểu khi nào nên dùng tool), và phần schema thực sự mô tả các tham số của hàm.

Phần trên chứa tên và mô tả của tool, giúp Claude hiểu khi nào cần sử dụng nó. Phần dưới là schema thực sự mô tả chi tiết các tham số trong hàm của bạn.

## Tạo JSON Schema: Từng bước một

Dưới đây là cách đơn giản nhất để tạo JSON schema cho bất kỳ hàm nào:

### Bước 1: Viết một dictionary với dữ liệu mẫu

Lấy hàm của bạn và tạo một dictionary chứa toàn bộ các keyword argument kèm dữ liệu mẫu. Ví dụ, nếu bạn có một hàm như sau:

```
def process_data(ids, profile, primary_id, value):
pass
```

Tạo một dictionary với các giá trị mẫu:

### Bước 2: Chuyển đổi sang JSON

Chuyển đổi Python dictionary của bạn sang định dạng JSON chuẩn. Điểm khác biệt chính là đổi `True` trong Python thành `true` trong JSON.

### Bước 3: Sử dụng công cụ chuyển đổi trực tuyến

Tìm kiếm "JSON to JSON Schema converter" và sử dụng một trong nhiều công cụ trực tuyến miễn phí. Dán dữ liệu JSON của bạn vào và để công cụ tự động tạo ra schema.

Công cụ sẽ phân tích dữ liệu mẫu của bạn và tạo ra cấu trúc schema phù hợp. Hãy xóa mọi khai báo `$schema` khỏi kết quả đầu ra — bạn không cần dùng đến chúng.

### Bước 4: Thêm mô tả

Bước quan trọng nhất là thêm phần mô tả chi tiết cho từng thuộc tính (property). Những mô tả này giúp Claude hiểu chính xác chức năng và cách sử dụng của từng tham số.

## Viết mô tả chất lượng

Khi viết mô tả cho tool và các thuộc tính, hãy tuân theo những nguyên tắc thực hành tốt nhất sau:

- Giải thích tool làm gì, khi nào nên sử dụng và dữ liệu trả về là gì

- Nên viết khoảng 3-4 câu cho phần mô tả tool

- Cung cấp mô tả thật chi tiết cho từng thuộc tính

- Nếu gặp bí ý tưởng, bạn có thể dán hàm của mình vào Claude và nhờ Claude viết phần mô tả giúp

Dưới đây là ví dụ về một tool schema được mô tả rõ ràng:

Hãy chú ý cách phần mô tả giải thích rõ ràng chức năng của weather tool, khi nào cần sử dụng, dữ liệu trả về là gì, đồng thời đưa ra các ví dụ cụ thể về định dạng vị trí hợp lệ.

## Tổng kết lại

JSON schema hoàn chỉnh của bạn sẽ có cấu trúc tương tự như thế này, với `toolSpec` chứa tên, mô tả và `inputSchema` chứa đặc tả chi tiết của các tham số:

Schema đóng vai trò như một bản giao ước giữa mã nguồn của bạn và Claude, đảm bảo rằng khi Claude quyết định dùng tool của bạn, nó biết chính xác cần cung cấp thông tin gì và theo định dạng nào. Sự giao tiếp rõ ràng này chính là yếu tố giúp tool use hoạt động đáng tin cậy và hiệu quả.

---

## Phụ đề / Lời giảng Video

**[00:00]** Sau khi đã tạo xong hàm tool, chúng ta sẽ chuyển sang bước tiếp theo, đó là viết một JSON schema. JSON schema này sẽ được dùng để mô tả hàm tool của chúng ta, hay cụ thể hơn là các tham số mà hàm đó cần nhận vào. Cuối cùng, JSON schema này sẽ được gửi kèm trong request tới Claude, giúp Claude hiểu cách sử dụng hàm mà bạn vừa viết. Tôi biết khi bạn nhìn vào toàn bộ phần cấu hình ở bên phải, trông nó thực sự rất rối mắt. Và nói chung đây có lẽ là một trong những phần khó nhằn nhất của tool use, vì trông nó như một khối cấu hình khổng lồ mà bạn phải tự viết ra. Vậy nên để tôi chia sẻ vài lưu ý giúp bạn hiểu rõ thực chất cấu hình này đang làm gì cho chúng ta. Điều đầu tiên cần nắm là JSON schema không chỉ dành riêng cho tool use hay các mô hình LLM. Nói cách khác, đây không phải thứ mới được nghĩ ra ngày hôm qua chỉ để phục vụ cho tool use. JSON schema đã tồn tại từ rất lâu rồi. Nó là một kỹ thuật đa dụng để kiểm tra tính hợp lệ của dữ liệu. Trong object cấu hình lớn này, có hai vùng chính mà tôi muốn bạn chú ý. Ở trên cùng là tên và phần mô tả.

**[01:04]** Chúng ta sẽ quay lại hai phần đó chỉ trong giây lát. Ngay lúc này, tôi nghĩ phần dễ gây bối rối hơn chính là JSON object ngay tại đây. Vì vậy, tôi muốn tập trung vào phần này một chút để đảm bảo bạn hiểu thật rõ cách xây dựng nó. Cách dễ nhất để nắm được là đi qua một ví dụ với một hàm khá phức tạp. Hãy hình dung chúng ta cần tạo một đặc tả JSON schema cho một hàm như thế này: process data. Hàm process data nhận vào bốn tham số khác nhau: IDs, profile, primary ID và value. Và dựa trên lời gọi hàm mẫu, mỗi tham số sẽ nhận một kiểu dữ liệu khác nhau. Vậy để biến hàm này thành một JSON schema có thể đưa lại vào bên trong cấu trúc lớn hơn kia — tức là bất cứ thứ gì chúng ta muốn đặt vào ngay vị trí này — đây chính xác là những gì chúng ta sẽ làm. Tôi sẽ chỉ cho bạn cách đơn giản nhất để thực hiện.

**[01:48]** Bước một, chúng ta lấy hàm của mình, cụ thể là các tham số của nó, rồi viết ra một dictionary gồm tất cả các keyword argument kèm dữ liệu mẫu cho từng tham số. Trong trường hợp này, process data nhận vào IDs, profile, primary ID và value. Vì vậy, tôi sẽ tạo một dictionary với chính xác các key đó, và cung cấp dữ liệu mẫu dự kiến cho từng tham số khác nhau. Chẳng hạn IDs có thể là một danh sách các số; ở đây tôi có một dictionary, một chuỗi ký tự và một số. Ở bước hai, chúng ta lấy dictionary đó và chuyển đổi sang JSON. Tôi biết nhìn nó đã giống JSON sẵn rồi, nhưng có một điểm khác biệt rất quan trọng: đây là chữ True viết hoa chữ T vốn được dùng trong Python, còn trong JSON thì phải viết thường chữ t. Đó thực sự là bước chuyển đổi duy nhất bạn cần làm, nhưng nó rất quan trọng cho bước tiếp theo. Sang bước ba, bạn hãy lên Google — tôi không đùa đâu — lên Google và tìm kiếm "JSON to JSON schema converter". Có rất nhiều công cụ như thế trên mạng.

**[02:48]** Những công cụ khác nhau này cho phép bạn dán một đoạn dữ liệu JSON vào. Và dựa trên các giá trị trong dữ liệu đó, công cụ sẽ tự động tạo ra một schema cho bạn. Vậy nên tôi sẽ dán cái dictionary mà chúng ta vừa tạo và chuyển sang JSON đó vào, rồi bấm chuyển đổi. Và giờ tôi đã có chính xác thứ mình cần để đưa vào tool schema. Đây chính là object tôi muốn dùng ngay tại đây, chỉ có một ngoại lệ là chúng ta không cần dòng khai báo `$schema` kia, nên tôi sẽ xóa nó đi. Cuối cùng, bước bốn, chúng ta lấy kết quả đầu ra đó và thêm phần mô tả cho từng thuộc tính. Bên trong object properties ngay tại đây, tôi có thuộc tính ID, primary ID và hai thuộc tính còn lại mà tôi tạm không liệt kê trên sơ đồ này.

**[03:30]** Với mỗi thuộc tính này, tôi sẽ thêm một phần mô tả để giải thích chính xác thuộc tính hoặc tham số truyền vào hàm này dùng để làm gì. Chẳng hạn, nếu quay lại ví dụ về đặc tả get weather ở bên đây, bạn sẽ thấy phần JSON schema — chính là đoạn ngay đó — cho biết hàm get weather cần nhận vào một tham số location, và kiểu dữ liệu bắt buộc phải là chuỗi ký tự. Sau đó chúng ta cung cấp một mô tả rất rõ ràng và chi tiết về chức năng chính xác của tham số này, cũng như cách nó khớp với quy trình tool use tổng thể. Khi bạn viết các mô tả cho từng thuộc tính riêng lẻ và phần mô tả tổng quan cho chính tool đó, có một vài nguyên tắc thực hành tốt nhất bạn rất nên tuân theo. Đầu tiên, trong phần mô tả tổng quan của tool ở trên cùng, hãy đảm bảo giải thích rõ tool làm gì, khi nào Claude nên sử dụng nó và nó trả về loại dữ liệu nào. Lý tưởng nhất là phần mô tả tool nên dài khoảng ba đến bốn câu. Nếu bạn không nghĩ ra đủ nội dung để viết, hãy nhớ rằng bạn luôn có thể lấy chính hàm của mình. Ví dụ,

**[04:31]** phần này ở đây, sao chép và dán trực tiếp vào Claude, rồi yêu cầu Claude viết mô tả cho từng tham số của hàm giúp bạn. Bây giờ, nếu muốn, bạn hãy thử tự viết JSON schema của riêng mình cho hàm get current date time. Nếu bạn không muốn tự viết phần này thì cũng hoàn toàn không sao. Tôi đã viết sẵn một schema cho bạn ở cell ngay phía trên rồi. Vì vậy, nếu bạn mở rộng cell đó và cuộn xuống một chút, bạn sẽ thấy có một schema get current date time. Bạn có thể xem qua để hình dung rõ hơn cách tôi cấu trúc schema này, phần mô tả tổng thể của tool, cũng như một số tham số khác nhau. Được rồi, vậy đó là bước thứ hai của chúng ta. Chúng ta đã viết xong một JSON schema. Vậy việc tiếp theo chúng ta cần làm là gọi Claude và gửi kèm schema đó, để Claude hiểu rằng tool này có sẵn để sử dụng.

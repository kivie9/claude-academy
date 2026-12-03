# 3.1 — Truy cập API

- **Khóa học:** Claude trên Google Cloud · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289151
- **Bản tiếng Anh gốc:** [`01-accessing-the-api.en.md`](./01-accessing-the-api.en.md)

---

Khi xây dựng ứng dụng với Claude, việc hiểu rõ toàn bộ vòng đời của một request giúp bạn thiết kế hệ thống tốt hơn và gỡ lỗi (debug) hiệu quả hơn. Hãy cùng đi qua những gì xảy ra khi người dùng gửi tin nhắn đến ứng dụng chat tích hợp AI của bạn.

## Luồng xử lý Request hoàn chỉnh

Hành trình từ đầu vào của người dùng đến phản hồi của AI gồm năm bước riêng biệt: Gửi Request đến Server (Request to Server), Gửi Request đến Vertex (Request to Vertex), Xử lý trên Mô hình (Model Processing), Trả Response về Server (Response to Server) và Trả Response về Client (Response to Client). Mỗi bước đều đóng vai trò quan trọng trong việc mang lại phản hồi "kỳ diệu" mà người dùng mong đợi.

## Vì sao bạn cần có một Server

Tuyệt đối không gửi request API trực tiếp từ mã nguồn phía client. Lý do là:

- Các request API yêu cầu thông tin xác thực bí mật cần được bảo vệ an toàn

- Để lộ thông tin xác thực trong mã phía client sẽ khiến bất kỳ ai cũng có thể xem được

- Server của bạn đóng vai trò là lớp trung gian bảo mật giữa ứng dụng và Vertex

Hãy luôn định tuyến các request thông qua server riêng do bạn kiểm soát và bảo mật.

## Gửi Request API

Server của bạn giao tiếp với Vertex bằng SDK của Anthropic hoặc các Vertex SDK chính thức của Google. Anthropic cung cấp SDK chính thức cho Python, TypeScript, Go và Ruby.

Mỗi request phải bao gồm các trường quan trọng sau:

- API Key - Định danh request của bạn với Anthropic

- Model - Tên của mô hình cụ thể cần sử dụng

- Messages - Danh sách chứa nội dung văn bản đầu vào của người dùng

- Max Tokens - Giới hạn số lượng token tối đa mà mô hình có thể sinh ra

Nội dung đầu vào của người dùng được đặt bên trong một message có vai trò "user", sau đó đưa vào danh sách các message gửi tới API.

## Bên trong Claude: Quy trình sinh văn bản

Ngay khi Vertex nhận được request của bạn, Claude xử lý nó qua bốn giai đoạn: Tokenization (tách token), Embedding (nhúng vector), Contextualization (ngữ cảnh hóa) và Generation (sinh văn bản).

### Tokenization

Đầu tiên, Claude chia nhỏ văn bản đầu vào thành các phần nhỏ hơn gọi là token. Chúng có thể là toàn bộ từ, một phần của từ, khoảng trắng hoặc ký hiệu. Để đơn giản, bạn có thể hình dung mỗi từ tương ứng với một token.

### Embedding

Mỗi token được chuyển đổi thành một embedding — một danh sách dài các con số biểu diễn tất cả các nghĩa có thể có của từ đó. Hãy coi embedding như các định nghĩa bằng số.

### Contextualization

Vì một từ có thể mang nhiều nghĩa, Claude sử dụng ngữ cảnh để xác định cách hiểu đúng. Chẳng hạn, từ "quantum" có thể liên quan đến vật lý, điện toán, hoặc chỉ đơn giản mang nghĩa "rất nhỏ" — ngữ cảnh từ các từ xung quanh sẽ làm rõ ý nghĩa thực sự.

Trong quá trình ngữ cảnh hóa, mỗi embedding được điều chỉnh dựa trên các từ lân cận, làm nổi bật ý nghĩa phù hợp nhất với ngữ cảnh hiện tại.

### Generation

Các embedding đã được ngữ cảnh hóa đi qua một lớp đầu ra (output layer) để tính toán xác suất cho từng từ tiếp theo có thể xuất hiện. Claude không phải lúc nào cũng chọn từ có xác suất cao nhất — nó kết hợp giữa xác suất và yếu tố ngẫu nhiên để tạo ra câu trả lời tự nhiên và đa dạng hơn.

Sau khi chọn được một từ, Claude thêm từ đó vào chuỗi hiện tại và lặp lại toàn bộ quy trình cho từ tiếp theo.

## Khi nào quá trình sinh văn bản dừng lại

Sau khi sinh ra mỗi token, Claude kiểm tra một số điều kiện để quyết định có tiếp tục hay không:

- Đạt giới hạn Max tokens - Đã chạm ngưỡng tối đa bạn chỉ định chưa?

- Kết thúc tự nhiên - Mô hình đã sinh ra token kết thúc chuỗi (end-of-sequence token) chưa?

- Chuỗi dừng (Stop sequence) - Mô hình có gặp cụm từ dừng được định nghĩa trước không?

Token kết thúc chuỗi là một tín hiệu đặc biệt (không hiển thị thành văn bản) mà Claude sử dụng để báo hiệu rằng câu trả lời đã đi đến kết thúc tự nhiên.

## Phản hồi (Response)

Khi quá trình sinh văn bản hoàn tất, Vertex gửi phản hồi về server của bạn, bao gồm:

- Message - Văn bản được sinh ra

- Usage - Số lượng token đầu vào và đầu ra

- Stop Reason - Lý do mô hình dừng sinh văn bản

Sau đó, server của bạn chuyển tiếp văn bản vừa sinh ra đến ứng dụng client để hiển thị trên giao diện chat.

## Bức tranh tổng thể

Toàn bộ quy trình này — từ đầu vào của người dùng qua các bước tokenization, embedding, contextualization, generation cho đến khi trả về cho người dùng — diễn ra chỉ trong vài giây. Hiểu rõ luồng hoạt động này giúp bạn xây dựng ứng dụng ổn định hơn và xử lý sự cố hiệu quả khi có vấn đề phát sinh.

Điểm cốt lõi cần nhớ: luôn sử dụng server làm lớp trung gian, hiểu rằng quá trình sinh văn bản diễn ra theo từng bước lặp, và chú ý đến metadata trong phản hồi để theo dõi mức sử dụng cũng như nắm bắt hành vi của mô hình.

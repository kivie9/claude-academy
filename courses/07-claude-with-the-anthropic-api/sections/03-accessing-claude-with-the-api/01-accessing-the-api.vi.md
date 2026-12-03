# 3.1 — Truy cập API

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287726
- **Bản tiếng Anh gốc:** [`01-accessing-the-api.en.md`](./01-accessing-the-api.en.md)

---

00:00 05:18

Khi xây dựng ứng dụng với Claude, việc nắm rõ toàn bộ vòng đời của một request sẽ giúp bạn đưa ra các quyết định kiến trúc tốt hơn và gỡ lỗi hiệu quả hơn. Hãy cùng theo dõi những gì diễn ra từ khoảnh khắc người dùng nhấn nút "gửi" trong giao diện chat cho đến khi phản hồi của Claude hiển thị trên màn hình.

## Quy trình xử lý Request gồm 5 bước

Mọi tương tác với Claude đều tuân theo một quy trình nhất quán gồm năm giai đoạn riêng biệt: gửi request đến server, gửi request đến Anthropic API, xử lý tại model, trả response về server và trả response về client.

## Vì sao bạn cần có một Server

Bạn không bao giờ nên gửi request trực tiếp đến Anthropic API từ mã nguồn phía client (client-side). Dưới đây là lý do:

- Các API request yêu cầu một API key bí mật để xác thực

- Việc để lộ key này trong mã nguồn phía client sẽ tạo ra lỗ hổng bảo mật nghiêm trọng

- Bất kỳ ai cũng có thể trích xuất key đó và thực hiện các request trái phép

Thay vào đó, ứng dụng web hoặc di động của bạn sẽ gửi request đến server riêng của bạn, sau đó server này mới giao tiếp với Anthropic API bằng key được lưu trữ an toàn.

## Thực hiện API Request

Khi server của bạn gọi đến Anthropic API, bạn có thể sử dụng một SDK chính thức hoặc gửi HTTP request thuần. Anthropic cung cấp các SDK cho Python, TypeScript, JavaScript, Go và Ruby.

Mọi request đều phải bao gồm các trường thiết yếu sau:

- **API Key** - Định danh request của bạn với Anthropic

- **Model** - Tên model cần sử dụng (chẳng hạn như "claude-3-sonnet")

- **Messages** - Danh sách chứa văn bản đầu vào của người dùng

- **Max Tokens** - Giới hạn số lượng token tối đa mà Claude có thể tạo ra

## Bên trong quá trình xử lý của Claude

Sau khi Anthropic nhận được request của bạn, Claude sẽ xử lý qua bốn giai đoạn chính: tokenization (tách token), embedding (biểu diễn vector), contextualization (ngữ cảnh hóa) và generation (sinh văn bản).

### Tokenization

Đầu tiên, Claude chia nhỏ văn bản đầu vào của bạn thành các mảnh nhỏ hơn gọi là token. Chúng có thể là cả một từ, một phần của từ, khoảng trắng hoặc ký hiệu. Để đơn giản, bạn có thể hình dung mỗi từ tương ứng với một token.

### Embedding

Mỗi token được chuyển đổi thành một embedding — một danh sách dài các con số đại diện cho tất cả các nghĩa có thể có của từ đó. Hãy hình dung embedding như những định nghĩa bằng số học giúp nắm bắt các mối quan hệ ngữ nghĩa.

Các từ thường có nhiều nghĩa. Ví dụ, từ "quantum" có thể đề cập đến:

- Một đơn vị rời rạc của đại lượng vật lý (vật lý học)

- Các khái niệm về cơ học lượng tử hoặc vật lý lượng tử

- Một thứ gì đó cực kỳ nhỏ hoặc ở cấp độ hạ nguyên tử

- Các ứng dụng điện toán lượng tử

### Contextualization

Claude tinh chỉnh từng embedding dựa trên các từ xung quanh để xác định nghĩa hợp lý nhất trong ngữ cảnh. Quá trình này điều chỉnh các biểu diễn số học nhằm làm nổi bật định nghĩa phù hợp.

### Generation

Các embedding đã được ngữ cảnh hóa sẽ đi qua một lớp đầu ra (output layer) để tính toán xác suất cho từng từ tiếp theo có thể xuất hiện. Claude không phải lúc nào cũng chọn từ có xác suất cao nhất — nó kết hợp giữa xác suất và yếu tố ngẫu nhiên có kiểm soát để tạo ra các phản hồi tự nhiên và đa dạng.

Sau khi chọn được mỗi từ, Claude thêm từ đó vào chuỗi và lặp lại toàn bộ quy trình cho từ tiếp theo.

## Khi nào Claude dừng sinh văn bản

Sau mỗi token, Claude kiểm tra một số điều kiện để quyết định có tiếp tục hay không:

- **Đạt giới hạn max tokens** - Liệu đã chạm mức giới hạn bạn chỉ định chưa?

- **Kết thúc tự nhiên** - Liệu nó đã sinh ra token kết thúc chuỗi (end-of-sequence token) chưa?

- **Stop sequence** - Liệu nó có bắt gặp một cụm từ dừng được định nghĩa trước không?

## Phản hồi từ API (API Response)

Khi quá trình sinh văn bản hoàn tất, API sẽ trả về một phản hồi có cấu trúc bao gồm:

- **Message** - Đoạn văn bản đã được tạo

- **Usage** - Số lượng token đầu vào và đầu ra

- **Stop Reason** - Lý do quá trình sinh văn bản kết thúc

Server của bạn nhận phản hồi này và chuyển tiếp văn bản đã tạo về ứng dụng client, nơi nội dung đó sẽ hiển thị trên giao diện người dùng.

## Điểm chính cần nhớ

Việc hiểu rõ quy trình này sẽ giúp bạn:

- Thiết kế các kiến trúc bảo mật giúp bảo vệ API key của bạn

- Thiết lập giới hạn token phù hợp cho bài toán của bạn

- Xử lý các stop reason khác nhau trong logic ứng dụng

- Gỡ lỗi sự cố dễ dàng hơn nhờ hiểu rõ chúng có thể phát sinh ở giai đoạn nào trong pipeline

Bạn đừng lo lắng về việc phải ghi nhớ từng chi tiết — mục tiêu là làm quen với các thuật ngữ và quy trình tổng thể mà bạn sẽ gặp khi làm việc với API của Claude.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong mô-đun này, chúng ta sẽ tìm hiểu cách truy cập Claude và sử dụng nó để tạo văn bản. Để giúp bạn hiểu cách thức hoạt động, tôi sẽ hướng dẫn bạn đi qua toàn bộ vòng đời của các request gửi đến Anthropic API. Chúng ta cũng sẽ lướt qua những gì diễn ra đằng sau hậu trường bên trong Claude. Để bắt đầu phần hướng dẫn này, hãy cùng xét một ứng dụng chatbot tiêu chuẩn và đơn giản. Hãy tưởng tượng bạn đang xây dựng một ứng dụng web và muốn hiển thị một cửa sổ chat cho người dùng trên trình duyệt. Khi người dùng nhập tin nhắn và nhấn gửi, kỳ vọng của họ là một phản hồi nào đó sẽ tự động xuất hiện. Như tôi đã nói, tôi muốn phân tích xem chuyện gì đang diễn ra phía sau để tạo ra đoạn văn bản này và hiển thị nó lên màn hình. Chúng ta sẽ chia quy trình này thành năm bước riêng biệt như tôi đã phác thảo ở phần trên của sơ đồ này, và cùng đi qua từng bước một. Khi người dùng nhập văn bản và nhấn gửi, nội dung đó sẽ được gửi đến một server do chính bạn — người lập trình viên — triển khai. Tôi nhắc đến bước này chỉ để làm rõ một điều: bạn không nên cố gắng truy cập Anthropic API trực tiếp từ ứng dụng web hoặc di động. Bất cứ khi nào bạn gửi request đến API, bạn đều bắt buộc phải đính kèm

**[01:03]** một API key bí mật. Và cách tốt nhất để đảm bảo key này luôn được giữ bí mật là không bao giờ đưa nó vào bên trong ứng dụng phía client, mà chỉ gửi request đến API thông qua một server do bạn triển khai. Sang bước hai. Khi server của bạn đã nhận được request từ client, server sẽ gửi request trực tiếp đến Anthropic API. Thông thường, bạn sẽ thực hiện request này thông qua một trong các SDK mà Anthropic đã phát hành. Hiện có các bản triển khai SDK chính thức cho Python, TypeScript, JavaScript, Go và Ruby. Dĩ nhiên bạn không bắt buộc phải dùng SDK nếu không muốn; bạn hoàn toàn có thể gửi một HTTP request thuần nếu thích. Khi thực hiện request này, bạn cần truyền kèm một số thông tin dữ liệu. Cụ thể, bạn phải cung cấp một API key, tên của model bạn muốn chạy, một danh sách các message bao gồm nội dung văn bản mà người dùng đã gửi, và một giá trị max tokens để giới hạn độ dài văn bản mà Claude sẽ tạo ra. Tiếp theo là bước xử lý tại Anthropic API, nơi văn bản của chúng ta thực sự được tạo ra. Đây là lúc chúng ta sẽ đi sâu hơn một chút vào quy trình sinh văn bản bên trong mô hình ngôn ngữ (language model). Quá trình này

**[02:08]** khá phức tạp, nên tôi sẽ trình bày cho bạn một cái nhìn tổng quan đơn giản hóa ở mức khái niệm. Chúng ta sẽ chia quy trình sinh văn bản thành bốn giai đoạn riêng biệt. Ở giai đoạn đầu tiên, dữ liệu đầu vào của người dùng sẽ được chia thành các chuỗi nhỏ hơn. Mỗi mảnh văn bản như vậy được gọi là một token. Các token này có thể là cả một từ, một phần của từ, hoặc thậm chí là khoảng trắng hay ký hiệu. Để dễ hình dung, chúng ta tạm giả định rằng mỗi từ tạo thành một token duy nhất. Sau đó, mỗi token được chuyển đổi thành một embedding. Embedding là một danh sách dài các con số, và bạn có thể xem những danh sách này giống như định nghĩa dưới dạng số của một từ nhất định. Một điểm thú vị của ngôn ngữ viết là một từ đơn lẻ có thể mang nhiều nghĩa khác nhau, và chính vị trí của từ trong câu cùng sự hiện diện của các từ xung quanh mới giúp thu hẹp định nghĩa đó về một nghĩa cụ thể. Ví dụ, "quantum" là một từ có rất nhiều định nghĩa khác nhau, và khi nhìn thấy từ này, chúng ta thực sự chưa biết nó mang nghĩa gì cho đến khi xem xét các từ xung quanh nó. Tương tự, mỗi embedding có thể được hiểu là đang chứa đựng tất cả các nghĩa có thể có của từng từ. Để tinh chỉnh mỗi embedding về một định nghĩa chính xác duy nhất, người ta sử dụng một quá trình gọi là

**[03:13]** contextualization (ngữ cảnh hóa). Trong quá trình contextualization, mỗi embedding được điều chỉnh dựa trên các embedding khác xung quanh nó. Quá trình này giúp làm nổi bật ý nghĩa hợp lý nhất của từng embedding khi đặt cạnh các từ lân cận. Bước cuối cùng là generation (sinh văn bản), đây là nơi văn bản thực sự được viết ra. Đến thời điểm này, mỗi embedding đã hấp thụ một lượng thông tin khổng lồ từ các từ lân cận. Các embedding sau khi xử lý hoàn chỉnh sẽ được đưa qua một lớp đầu ra (output layer), nơi tính toán xác suất cho từng từ tiếp theo có thể xuất hiện. Lưu ý là model không tự động chọn từ có xác suất cao nhất. Thay vào đó, nó kết hợp giữa xác suất và tính ngẫu nhiên để lựa chọn từ ngữ, giúp tạo ra các phản hồi tự nhiên và đa dạng hơn.

**[03:52]** Từ được chọn sau đó sẽ được thêm vào cuối danh sách các embedding của chúng ta, và toàn bộ quá trình này lại lặp lại từ đầu. Sau khi tạo ra mỗi output token, model sẽ tạm dừng và tự đặt ra một vài câu hỏi để quyết định xem nó đã tạo xong văn bản hay chưa. Đầu tiên, nó sẽ đếm số lượng token đã tạo và kiểm tra xem con số đó có lớn hơn tham số max tokens được cung cấp cùng với yêu cầu đầu vào hay không. Tham số max tokens này sẽ giới hạn tổng số token mà model sẽ tạo ra. Ngoài ra còn có một end of sequence token (token kết thúc chuỗi) đặc biệt mà model có thể tạo ra. Đây không phải là một từ thông thường. Đó là một tín hiệu đặc biệt mà model sử dụng để báo hiệu rằng nó đã đạt đến điểm mà nó coi là kết thúc tự nhiên cho quá trình tạo văn bản và cần phải dừng lại. Khi quá trình tạo hoàn tất, API sẽ gửi phản hồi trở lại server của bạn. Phản hồi này sẽ chứa một message có văn bản được tạo bên trong, cùng với usage (mức sử dụng) và stop reason (lý do dừng).

**[04:42]** Thông tin usage là số lượng token bạn đã đưa vào model và số lượng token đã được tạo ra. Còn stop reason sẽ cho bạn biết chính xác lý do tại sao model quyết định ngừng tạo văn bản: liệu có phải do nó gặp một end of sequence token tự nhiên, hay có thể là do đã vượt quá số lượng token được phân bổ. Khi server của bạn nhận được phản hồi này, nó sẽ gửi văn bản được tạo về lại ứng dụng web hoặc di động của bạn để hiển thị lên màn hình. Vậy đó là toàn bộ luồng hoạt động. Trong video này, chúng ta đã đi qua rất nhiều chủ đề. Tôi chưa kỳ vọng bạn phải ghi nhớ bất kỳ điều nào trong số này ngay lúc này. Mục tiêu duy nhất chỉ là giúp bạn bước đầu làm quen với một số thuật ngữ phổ biến xoay quanh việc truy cập Claude thông qua API.

# 2.7 — Tham số Temperature

- **Khóa học:** Claude với Amazon Bedrock · **Chương 2:** Làm việc với API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-amazon-bedrock/temperature
- **Bản tiếng Anh gốc:** [`07-temperature.en.md`](./07-temperature.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Đoạn mã cài đặt/model đã được cập nhật trên Claude Academy:
> ```python
> def chat(messages, system=None, temperature=1.0):
>     params = {
>         "modelId": model_id,
>         "messages": messages,
>         "inferenceConfig": {"temperature": temperature}
>     }
>
>     if system:
>         params["system"] = [{"text": system}]
>
>     response = client.converse(**params)
>     return response["output"]["message"]["content"][0]["text"]
> ```

Temperature là một tham số mạnh mẽ giúp kiểm soát mức độ sáng tạo hay tính tất định (deterministic) trong các phản hồi của Claude. Hiểu cách sử dụng tham số này hiệu quả có thể cải thiện đáng kể các ứng dụng AI của bạn.

## Cách Claude tạo văn bản

Trước khi đi sâu vào temperature, bạn nên hiểu sơ qua quy trình tạo văn bản của Claude. Khi bạn gửi cho Claude một prompt như "What do you think?", mô hình sẽ trải qua ba giai đoạn:

- Tokenization (Tách token): Chia nhỏ dữ liệu đầu vào của bạn thành các phần nhỏ hơn

- Prediction (Dự đoán): Tính toán xác suất cho các token tiếp theo có thể xuất hiện

- Sampling (Lấy mẫu): Chọn một token dựa trên các xác suất đó

Trong sơ đồ trên, bạn có thể thấy cách Claude gán các mức xác suất khác nhau cho những token tiếp theo tiềm năng. Từ "about" có xác suất 30%, "would" có 20%, v.v. Quá trình này lặp lại cho từng token cho đến khi hoàn thành phản hồi.

## Tác dụng của Temperature

Temperature là một giá trị thập phân từ 0 đến 1, tác động trực tiếp đến xác suất lựa chọn các token này. Bạn có thể hình dung nó như một núm điều chỉnh độ sáng tạo:

- Temperature thấp (gần 0): Làm cho token có xác suất cao nhất nhiều khả năng được chọn hơn hẳn

- Temperature cao (gần 1): Phân bổ xác suất đồng đều hơn trên tất cả các token khả dĩ

Ở mức temperature bằng 0, Claude trở nên tất định (deterministic) — nó sẽ luôn chọn token có xác suất cao nhất. Ở mức temperature bằng 1, các token có xác suất thấp hơn có cơ hội được chọn cao hơn nhiều, dẫn đến đầu ra sáng tạo và đa dạng hơn.

## Các khoảng Temperature và trường hợp sử dụng

Các tác vụ khác nhau đòi hỏi các mức thiết lập temperature khác nhau:

### Temperature thấp (0.0 - 0.3)

- Trả lời dựa trên sự thật

- Hỗ trợ lập trình

- Trích xuất dữ liệu

- Kiểm duyệt nội dung

### Temperature trung bình (0.4 - 0.7)

- Tóm tắt nội dung

- Nội dung giáo dục

- Giải quyết vấn đề

- Viết sáng tạo có ràng buộc

### Temperature cao (0.8 - 1.0)

- Brainstorming (động não tìm ý tưởng)

- Viết sáng tạo

- Nội dung marketing

- Tạo câu chuyện cười

## Thiết lập Temperature trong code

Mặc định, temperature của Claude được đặt là 1.0, tương ứng với mức sáng tạo tối đa. Bạn có thể ghi đè giá trị này bằng cách thêm temperature vào cấu hình suy luận (inference configuration) của mình:

```
def chat(messages, system=None, temperature=1.0):
    params = {
        "modelId": model_id,
        "messages": messages,
        "inferenceConfig": {"temperature": temperature}
    }

    if system:
        params["system"] = [{"text": system}]

    response = client.converse(**params)
    return response["output"]["message"]["content"][0]["text"]
```

## Temperature trong thực tế

Dưới đây là một ví dụ thực tế về việc tạo ý tưởng kịch bản phim. Khi đặt temperature ở mức mặc định (1.0), bạn có thể nhận được những phản hồi đầy sáng tạo như:

"Một nghệ nhân origami sống ẩn dật phát hiện ra những tác phẩm giấy tinh xảo của mình bỗng có sự sống vào ban đêm, dẫn cô bước vào hành trình kỳ diệu để giải cứu thế giới thu nhỏ của chúng khỏi một sinh vật bóng tối bí ẩn đang đe dọa xóa sổ sự tồn tại của họ."

Nhưng khi bạn đặt temperature thành 0.0 cho cùng prompt đó, bạn sẽ luôn nhận được những phản hồi dễ đoán hơn:

"Một nhà khảo cổ học du hành thời gian phải ngăn chặn các cổ vật bị đánh cắp bởi một tỷ phú công nghệ đang dùng chúng để chế tạo cỗ máy tận thế khai thác sức mạnh bị lãng quên của chúng."

Nếu chạy phiên bản temperature thấp này nhiều lần, kết quả trả về sẽ rất giống nhau, thường lặp lại các mô-típ như "nhà sử học du hành thời gian" hay "nhà khảo cổ học du hành thời gian".

## Điểm chính cần nhớ

Temperature cho bạn quyền kiểm soát trực tiếp mức độ sáng tạo của Claude. Hãy dùng temperature thấp hơn khi bạn cần phản hồi nhất quán, bám sát thực tế, và dùng temperature cao hơn khi muốn đầu ra sáng tạo, đa dạng. Giá trị mặc định 1.0 tối ưu cho sự sáng tạo tối đa, vì vậy hãy cân nhắc giảm xuống đối với các tác vụ đòi hỏi độ chính xác và tính nhất quán.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trước đó trong khóa học này, chúng ta đã nói sơ qua về cách Claude thực sự tạo ra văn bản. Hãy nhớ rằng, khi chúng ta đưa một đoạn văn bản vào Claude, ví dụ như câu "What do you think?", Claude sẽ tiến hành tokenize đoạn văn bản này, tức là chia nhỏ nó thành các phần nhỏ hơn. Sau đó, Claude đi qua giai đoạn dự đoán, nơi nó quyết định những từ nào có thể xuất hiện tiếp theo và gán xác suất cho từng lựa chọn đó. Cuối cùng, ở giai đoạn lấy mẫu (sampling), một token thực sự được chọn dựa trên các xác suất này. Trong sơ đồ tôi hiển thị trên màn hình, với đầu vào là "What do you think?", các token tiếp theo có thể là "about", "would", "of", v.v. — tất cả những gì bạn thấy ở phía bên phải đây.

**[00:40]** Mỗi token này đều được gán một xác suất, và trong trường hợp này, Claude có thể chốt chọn "about" là token tiếp theo phù hợp nhất. Khi đó chúng ta sẽ có cụm từ "What do you think about?". Toàn bộ quá trình này sau đó được lặp lại để hoàn thành câu hoặc toàn bộ thông điệp. Để làm rõ hơn nữa, các con số tôi đang hiển thị ở đây chính là xác suất — tức tỷ lệ phần trăm cơ hội mỗi token được chọn. Để dễ hình dung hơn về các xác suất này, tôi sẽ hiển thị chúng dưới dạng biểu đồ trong phần còn lại của video. Vẫn là các xác suất đó thôi, nhưng ở định dạng giúp chúng ta dễ hiểu hơn.

**[01:17]** Bạn cũng sẽ thấy tôi đã sắp xếp chúng từ trái sang phải. Thực tế bên trong không có bước sắp xếp nào diễn ra cả; tôi chỉ sắp xếp theo thứ tự từ xác suất cao nhất đến thấp nhất để biểu đồ này dễ theo dõi hơn một chút. Vậy là chúng ta đã ôn lại cách Claude tạo văn bản, giờ tôi muốn chỉ cho bạn một cách để tác động trực tiếp đến các xác suất này và kiểm soát xem Claude thực sự có thể chọn token nào. Chúng ta có thể điều chỉnh các xác suất này bằng một tham số gọi là "temperature". Temperature là một giá trị thập phân từ 0 đến 1 mà ta truyền vào khi gọi model, tức là mỗi khi ta gọi hàm "converse" đó. Temperature sẽ chi phối sự phân bổ chính xác của các xác suất.

**[01:59]** Khái niệm này hơi khó hình dung một chút, nên bạn có thể nhìn vào đồ thị hay các biểu đồ tôi có ngay đây, hoặc tôi cũng đã chuẩn bị sẵn một bản demo nhỏ với chính Claude để bạn dễ nắm bắt điều gì đang xảy ra hơn. Để tôi cho bạn xem bản demo đó. Được rồi, đây chính là biểu đồ chúng ta vừa xem trong sơ đồ lúc nãy. Bất cứ khi nào ta đưa giá trị temperature giảm xuống về 0 — bạn thấy thanh temperature của tôi ở ngay đây — xác suất cao nhất sẽ càng có khả năng xảy ra hơn. Token có xác suất cao nhất của chúng ta là "about", và nó sẽ tăng vọt lên tới 100%. Vì vậy ở mức temperature bằng 0, chúng ta bắt đầu thu được thứ gọi là đầu ra tất định (deterministic), nơi mô hình luôn chọn token có xác suất ban đầu cao nhất.

**[02:38]** Sau đó, khi chúng ta bắt đầu tăng temperature lên, cơ hội chọn một token có xác suất ban đầu thấp hơn sẽ tăng theo. Chẳng hạn, xác suất chọn "we" làm token tiếp theo có thể tăng từ 0% lên đến khoảng 9%. Đó là lý thuyết đằng sau temperature, nhưng trong thực tế điều này có ý nghĩa gì? Chúng ta sẽ sử dụng các giá trị temperature khác nhau tùy thuộc vào tác vụ cụ thể đang muốn hoàn thành. Đây là một số khoảng giá trị ví dụ và các tác vụ phù hợp với từng khoảng đó. Với một tác vụ như trích xuất dữ liệu chẳng hạn, chúng ta thực sự không muốn có nhiều sự ngẫu nhiên hay sáng tạo. Nếu đưa cho Claude một đoạn văn bản dài và yêu cầu trích xuất những mẩu thông tin rất cụ thể, thì ở đó hoàn toàn không cần sự sáng tạo nào cả.

**[03:20]** Chúng ta chỉ muốn Claude xem xét chính xác văn bản đã cung cấp và rút trích ra những thông tin liên quan nhất. Ngược lại, ở phía temperature cao hơn, đây là lúc mô hình bắt đầu sáng tạo hơn và chúng ta thấy các token ít phổ biến hơn được sử dụng. Có lẽ bạn sẽ muốn dùng temperature cao bất cứ khi nào thực hiện các tác vụ thiên về sáng tạo, chẳng hạn như brainstorming, viết lách, làm nội dung marketing sáng tạo, hoặc thứ gì đó như kể chuyện cười — nơi nhiều câu đùa phụ thuộc rất nhiều vào việc dùng từ theo những cách không mấy khi ngờ tới. Giờ bạn đã hiểu temperature là gì rồi, hãy cùng xem cách chúng ta có thể thử nghiệm nó với Bedrock API. Đầu tiên, tôi muốn cho bạn xem tài liệu của Bedrock, cụ thể là hướng dẫn sử dụng Bedrock. Ở đây, ở thanh bên trái, tôi đã điều hướng xuống mục các mô hình Anthropic Claude và đang xem tài liệu về Claude Sonnet.

**[04:11]** Nếu tôi tìm kiếm từ khóa temperature trên trang này rồi cuộn xuống một chút, cuối cùng tôi sẽ thấy mục temperature ngay đây — phần mô tả cho tham số này, và bạn sẽ thấy mặc định temperature được đặt là 1. Điều đó có nghĩa là theo mặc định, bất cứ khi nào chúng ta truy cập Claude thông qua Bedrock, ta thường sẽ nhận lại những phản hồi rất sáng tạo, điều này có thể tốt hoặc không tùy trường hợp. Vì vậy, chúng ta có thể muốn kiểm soát giá trị temperature này để đôi khi đảm bảo nhận được đầu ra mang tính tất định hơn cho các tác vụ như trích xuất dữ liệu, và rồi điều chỉnh temperature tùy theo việc ta có muốn làm một tác vụ sáng tạo hơn không, chẳng hạn như viết kịch bản phim chẳng hạn. Giờ hãy quay lại Jupyter, tôi đang mở sẵn cùng notebook mà chúng ta đã làm việc ở video trước.

**[04:54]** Ở đây tôi đã thêm một cell mới, trong đó tạo một danh sách message mới. Tôi thêm một user message yêu cầu Claude nghĩ ra một ý tưởng phim chỉ trong một câu. Sau đó tôi gọi hàm chat, nhận về đoạn văn bản và in ra. Trước khi chạy cell này, chúng ta hãy cập nhật hàm chat để nó nhận thêm một tham số temperature tùy chọn, rồi truyền giá trị đó vào lệnh gọi converse nhằm điều chỉnh đôi chút mức độ sáng tạo của mô hình. Tôi sẽ quay lại phần định nghĩa hàm chat ngay phía trên đây, thêm một tham số temperature và đặt giá trị mặc định khớp với mặc định của chính mô hình là 1.0. Tiếp theo, tôi sẽ truyền giá trị này thông qua dictionary params bằng cách thêm một key mới là inference config. Lưu ý đây là từ inference.

**[05:43]** Không phải interface đâu nhé, nên bạn hãy đảm bảo viết đúng chính tả từ này. Sau đó tôi gán cho temperature giá trị temperature đã được truyền vào. Thế là xong. Bây giờ, tôi chạy lại cell đó để định nghĩa lại hàm chat, rồi quay xuống cell vừa thêm ở dưới để tạo ý tưởng phim. Hãy nhớ rằng lúc này giá trị temperature mặc định đang là 1, và tạm thời tôi sẽ giữ nguyên như vậy. Khi chạy thử một lần, tôi sẽ nhận được một ý tưởng phim ít nhiều mang tính sáng tạo. Đọc qua kết quả này xem: một bậc thầy origami sống ẩn dật — bạn có thể thấy ngay đây là một ý tưởng phim rất sáng tạo. Tôi sẽ chạy lại lần nữa, và chắc chắn chúng ta cũng kỳ vọng nhận được một ý tưởng phim khác thật sự sáng tạo. Được rồi, kết quả này cũng khá ổn. Thử thêm một lần nữa nhé. Ừm, khá sáng tạo đấy.

**[06:37]** Bây giờ tôi sẽ truyền tham số temperature vào và đặt bằng 0 tuyệt đối. Về lý thuyết, chúng ta sẽ nhận lại những ý tưởng phim có phần ít sáng tạo hơn. Khi chạy thử, kết quả trả về là một nhà khảo cổ học du hành thời gian. Tất nhiên, chỉ chạy prompt này vài lần thì hơi khó để bạn và tôi đánh giá ngay liệu nó có sáng tạo hay không. Nhưng hãy thử chạy thêm một hoặc hai lần nữa, tôi nghĩ bạn sẽ nhanh chóng nhận ra một mô típ lặp lại. Hãy để ý kết quả vừa rồi là một nhà khảo cổ học du hành thời gian. Nếu tôi tự chạy lại lần nữa, có lẽ kết quả tiếp theo sẽ lại là... đúng như dự đoán, một nhân vật du hành thời gian liên quan đến lịch sử. Tôi chạy lại thêm lần nữa xem sao, và nhiều khả năng lại ra một sử gia du hành thời gian. Vậy là bạn có thể thấy ngay rằng câu trả lời bắt đầu bớt sáng tạo đi và có xu hướng khá giống nhau giữa các lần chạy khi chúng ta đưa vào cùng một prompt ban đầu là yêu cầu tạo một ý tưởng phim trong một câu. Được rồi, đó là cách hoạt động của temperature. Hãy nhớ rằng có một nguyên tắc chung

**[07:38]** ở đây: bất cứ khi nào chúng ta thực hiện các tác vụ đòi hỏi ít tính sáng tạo hơn hoặc cần đầu ra mang tính tất định (deterministic) cao, chúng ta sẽ sử dụng mức temperature thấp. Ngược lại, khi gặp tác vụ cần nhiều sự sáng tạo hơn, đó là lúc bạn nên cân nhắc tăng mức độ sáng tạo lên một chút.

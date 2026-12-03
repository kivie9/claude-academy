# 3.8 — Tham số Temperature

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://academy.claude.com/courses/building-with-the-claude-api/temperature
- **Bản tiếng Anh gốc:** [`08-temperature.en.md`](./08-temperature.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Bài học này hoạt động với Claude Haiku 4.5 và package anthropic phiên bản dưới 1, cả hai đều được thiết lập trong bài "Making a request". Claude 4.7 và các model mới hơn sẽ trả về lỗi nếu đặt bất kỳ giá trị temperature nào khác mặc định là 1.0, và các phiên bản mới hơn của package cũng không có tham số temperature. Trên các model đó, hãy định hướng đầu ra bằng prompt của bạn. Tham số effort là một tùy chỉnh khác, dùng để kiểm soát mức độ công sức mà Claude bỏ ra cho một câu trả lời.

Temperature (độ ngẫu nhiên) là một tham số mạnh mẽ giúp kiểm soát mức độ dễ đoán hay sáng tạo trong các câu trả lời của Claude. Hiểu cách sử dụng tham số này hiệu quả có thể cải thiện đáng kể các ứng dụng AI của bạn.

## Cách Claude tạo văn bản

Trước khi đi sâu vào temperature, việc nắm rõ quy trình tạo văn bản của Claude sẽ rất hữu ích. Khi bạn gửi cho Claude một prompt như "What do you think?", mô hình sẽ trải qua ba bước chính:

- **Tokenization** (tách token) - Chia nhỏ dữ liệu đầu vào của bạn thành các phần nhỏ hơn

- **Prediction** (dự đoán) - Tính toán xác suất cho các từ tiếp theo có thể xuất hiện

- **Sampling** (lấy mẫu) - Chọn một token dựa trên các xác suất đó

Trong ví dụ này, Claude có thể gán xác suất 30% cho "about", 20% cho "would", 10% cho "of", v.v. Sau đó, model sẽ chọn một token và lặp lại toàn bộ quy trình này để tạo thành các câu hoàn chỉnh.

## Tác dụng của Temperature

Temperature là một giá trị thập phân từ 0 đến 1, tác động trực tiếp đến các xác suất lựa chọn này. Nó giống như việc điều chỉnh "núm vặn độ sáng tạo" cho các câu trả lời của Claude.

Ở mức temperature thấp (gần 0), Claude trở nên rất nhất quán (deterministic) — hầu như luôn chọn token có xác suất cao nhất. Ở mức temperature cao (gần 1), Claude phân bổ xác suất đồng đều hơn giữa các lựa chọn, dẫn đến đầu ra đa dạng và sáng tạo hơn.

## Demo tương tác về Temperature

Bạn có thể quan sát cách temperature hoạt động qua bản demo tương tác của Claude. Hãy xem phân phối xác suất thay đổi như thế nào khi bạn kéo thanh trượt temperature:

Ở mức temperature 0.0, "about" đạt xác suất 100% — hoàn toàn tất định. Ở mức temperature 1.0, xác suất được phân bổ đều hơn trên tất cả các token khả dĩ, tạo ra tính ngẫu nhiên và sự sáng tạo.

## Chọn mức Temperature phù hợp

Các tác vụ khác nhau sẽ phù hợp với các khoảng temperature khác nhau:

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

## Triển khai Temperature trong code

Việc bổ sung hỗ trợ temperature vào hàm chat của bạn rất đơn giản. Dưới đây là cách chỉnh sửa hàm hiện có:

```
def chat(messages, system=None, temperature=1.0):
 params = {
 "model": model,
 "max_tokens": 1000,
 "messages": messages,
 "temperature": temperature
 }

 if system:
 params["system"] = system

 message = client.messages.create(**params)
 return message.content[0].text
```

Những thay đổi chính là thêm `temperature=1.0` làm tham số và đưa `"temperature": temperature` vào dictionary params.

## Kiểm thử ảnh hưởng của Temperature

Để thấy temperature hoạt động trong thực tế, hãy thử tạo ý tưởng phim với các thiết lập khác nhau:

```
# Low temperature - more predictable
answer = chat(messages, temperature=0.0)

# High temperature - more creative
answer = chat(messages, temperature=1.0)
```

Ở mức temperature 0.0, bạn có thể nhận được các câu trả lời lặp lại khá nhất quán như "Một nhà khảo cổ học du hành thời gian phải ngăn chặn việc đánh cắp các cổ vật." Ở mức temperature 1.0, bạn sẽ thấy sự đa dạng hơn hẳn về chủ đề, nhân vật và các yếu tố cốt truyện.

## Điểm chính cần nhớ

Hãy nhớ rằng temperature không đảm bảo sẽ luôn tạo ra các đầu ra khác nhau — nó chỉ thay đổi xác suất xuất hiện của chúng. Ngay cả ở mức temperature cao, Claude đôi khi vẫn có thể tạo ra các câu trả lời tương tự nhau. Điều quan trọng là chọn mức temperature phù hợp với trường hợp sử dụng cụ thể của bạn:

- Cần câu trả lời nhất quán, chính xác theo sự thật? Hãy dùng temperature thấp

- Muốn brainstorming sáng tạo? Hãy tăng temperature lên

- Cần sự cân bằng ở giữa? Mức temperature trung bình hoạt động tốt cho hầu hết các tác vụ thông thường

Temperature là một trong những tham số thiết thực nhất mà bạn có thể điều chỉnh để tinh chỉnh hành vi của Claude cho đúng với nhu cầu cụ thể của mình.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trước đó trong khóa học này, chúng ta đã nói rất ngắn gọn về cách Claude thực sự tạo ra văn bản. Hãy nhớ rằng, chúng ta đưa một lượng văn bản vào Claude, chẳng hạn như cụm từ "what do you think". Sau đó, Claude sẽ thực hiện tokenize văn bản này, tức là chia nhỏ nó thành các phần nhỏ hơn. Tiếp theo, Claude đi qua giai đoạn dự đoán, nơi nó xác định những từ nào có thể xuất hiện tiếp theo và gán xác suất cho từng lựa chọn đó. Cuối cùng, ở giai đoạn lấy mẫu (sampling), một token thực sự được chọn dựa trên các xác suất này. Vì vậy, trong sơ đồ tôi đang hiển thị trên màn hình, với đầu vào là "what do you think", các token tiếp theo khả dĩ có thể là "about", "would", v.v. — tất cả những gì bạn thấy ở phía bên phải đây. Mỗi token này đều được gán một xác suất. Và trong trường hợp này, có lẽ Claude chọn "about" là token tiếp theo phù hợp nhất. Nhờ đó, chúng ta sẽ có cụm từ "what do you think about?".

**[00:52]** Toàn bộ quy trình này sau đó được lặp lại để hoàn thành câu hoặc hoàn thành toàn bộ thông điệp. Để mọi thứ thật rõ ràng, các con số tôi đang hiển thị ở đây là xác suất — tức là tỷ lệ phần trăm cơ hội mỗi token được chọn. Và để làm rõ hơn nữa các xác suất này, tôi sẽ hiển thị chúng dưới dạng biểu đồ trong phần còn lại của video. Vẫn là những xác suất đó thôi, chỉ là ở định dạng giúp chúng ta dễ hiểu hơn. Bạn cũng sẽ nhận thấy tôi đã sắp xếp chúng từ trái sang phải. Thực tế bên trong không có quá trình sắp xếp nào diễn ra cả; tôi chỉ sắp xếp từ xác suất lớn nhất đến nhỏ nhất để biểu đồ này dễ theo dõi hơn một chút. Vậy là sau khi ôn lại cách Claude tạo văn bản, tôi muốn chỉ cho bạn một cách để chúng ta tác động trực tiếp đến các xác suất này và kiểm soát token nào Claude có thể quyết định chọn.

**[01:41]** Chúng ta có thể kiểm soát các xác suất này bằng một tham số gọi là temperature. Temperature là một giá trị thập phân từ 0 đến 1 mà chúng ta truyền vào khi gọi model. Vì vậy, bất cứ khi nào chúng ta gọi hàm converse đó, temperature sẽ tác động đến sự phân bổ chính xác của các xác suất. Điều này hơi khó hình dung một chút, nên bạn có thể nhìn vào đồ thị hoặc các biểu đồ tôi có ngay tại đây. Hoặc cách khác, tôi đã dựng nhanh một bản demo nhỏ ngay với chính biểu đồ đó để giúp bạn hình dung rõ hơn chuyện gì đang diễn ra. Hãy để tôi cho bạn xem bản demo đó. Được rồi, đây chính là biểu đồ chúng ta vừa xem trong sơ đồ lúc nãy. Bất cứ khi nào chúng ta đưa vào một giá trị temperature giảm dần về 0 — như bạn thấy, tôi có thanh temperature ngay đây — thì xác suất cao nhất càng có khả năng xảy ra cao hơn. Xác suất cao nhất của chúng ta là từ "about", và nó sẽ tăng dần lên đến 100%. Vì vậy, ở mức temperature bằng 0, chúng ta bắt đầu thu được thứ gọi là đầu ra tất định (deterministic), nơi chúng ta luôn chọn token có xác suất ban đầu cao nhất. Sau đó, khi chúng ta bắt đầu tăng temperature lên, cơ hội chọn phải một token có xác suất ban đầu thấp hơn cũng tăng theo.

**[02:45]** Nhờ đó, từ chỗ có thể có 0% cơ hội chọn "we" làm token tiếp theo, tỷ lệ này tăng lên chẳng hạn 9%. Đó là lý thuyết đằng sau temperature, nhưng điều này thực sự có ý nghĩa gì trong thực tế? Chúng ta sẽ sử dụng các giá trị temperature khác nhau tùy thuộc vào tác vụ cụ thể mà mình đang muốn hoàn thành. Đây là một vài khoảng giá trị ví dụ và các tác vụ phù hợp với từng khoảng đó. Đối với những việc như trích xuất dữ liệu chẳng hạn, chúng ta thực sự không muốn có nhiều sự ngẫu nhiên hay sáng tạo. Nếu chúng ta đưa cho Claude một đoạn văn bản dài và yêu cầu trích xuất những mẩu thông tin rất cụ thể, thì ở đây hoàn toàn không cần đến sự sáng tạo nào cả. Chúng ta chỉ muốn Claude xem xét chính xác văn bản đã cung cấp và rút ra những thông tin phù hợp nhất.

**[03:25]** Và ở phía temperature cao hơn, đây là lúc mọi thứ bắt đầu trở nên sáng tạo hơn, và chúng ta bắt đầu thấy những token ít phổ biến hơn được sử dụng. Có lẽ bạn sẽ muốn dùng temperature cao hơn bất cứ khi nào thực hiện các tác vụ đòi hỏi tính sáng tạo cao, chẳng hạn như brainstorming, viết lách, làm marketing thật sáng tạo, hay viết một câu chuyện cười — vì rất nhiều câu chuyện cười dựa vào việc dùng từ ngữ theo những cách không phải lúc nào cũng đoán trước được. Bây giờ khi đã hiểu rõ temperature là gì, hãy quay lại notebook của chúng ta để xem cách điều chỉnh temperature trực tiếp. Tôi muốn cập nhật hàm chat để nó nhận thêm đối số temperature rồi truyền đối số này vào lời gọi hàm create. Vì vậy, trong danh sách tham số, tôi sẽ thêm temperature và đặt giá trị mặc định là 1.0, vì tôi muốn thiên về hướng sáng tạo hơn. Sau đó, tôi sẽ lấy đối số đó và thêm vào đối tượng Params dưới dạng temperature. Vậy là xong, đó là tất cả những gì chúng ta cần làm để hỗ trợ điều chỉnh temperature trong ứng dụng của mình. Bây giờ, để thử nghiệm điều này, tôi sẽ chạy lại cell này, rồi chuyển xuống cell tiếp theo và hỏi

**[04:28]** Claude tạo một ý tưởng phim chỉ trong một câu. Ban đầu, tôi sẽ thiết lập giá trị temperature là 0.0. Vậy theo lý thuyết, tôi sẽ nhận về những ý tưởng phim có xu hướng khá giống nhau về mặt bản chất. Giờ tôi sẽ chạy thử. Lần đầu tiên, tôi nhận được ý tưởng về một nhà khảo cổ học du hành thời gian. Bạn sẽ thấy đây là một mô-típ rất phổ biến, ít nhất là đối với tôi. Khi đặt temperature bằng 0, tôi rất thường xuyên nhận được các ý tưởng phim về một nhân vật du hành thời gian nào đó. Vì vậy nếu chạy lại lần nữa, nhiều khả năng tôi sẽ lại thấy một câu chuyện du hành thời gian khác. Đúng thật, y hệt như vậy. Thử thêm một lần nữa xem sao. Và đúng thế, vẫn kiểu ý tưởng đó: một nhà sử học du hành thời gian đã chán chường với cuộc đời. Bây giờ, hãy thử điều chỉnh temperature một chút với hy vọng khuyến khích Claude đưa ra những ý tưởng mới mẻ hoặc sáng tạo hơn. Tôi sẽ thử tăng temperature lên 1.0. Lúc này nếu chạy lại, hy vọng tôi sẽ không nhận được ý tưởng về một người du hành thời gian chán đời hay đại loại thế nữa. Nhưng gần như ngay lập tức, bạn có thể thấy tôi vẫn nhận được kết quả tương tự. Vì vậy, đây là điều bạn cần lưu ý: việc tăng temperature lên không có nghĩa là lúc nào bạn cũng sẽ nhận được những ý tưởng khác biệt hoàn toàn.

**[05:32]** Nó chỉ làm tăng khả năng nhận được một ý tưởng khác đi mà thôi. Vì thế nếu tôi chạy lại lần nữa, có thể tôi sẽ thấy một ý tưởng sáng tạo hơn. Được rồi, ý tưởng này chắc chắn sáng tạo hơn hẳn. Lần này không hề liên quan đến du hành thời gian, và hãy thử thêm một lần nữa ở đây. Và đó, một lần nữa không còn là câu chuyện về người du hành thời gian hay đại loại thế nữa. Rồi, vậy đó chính là temperature. Giờ hãy nhớ rằng chúng ta có một nguyên tắc chung ở đây: bất cứ khi nào thực hiện các tác vụ đòi hỏi ít sự sáng tạo hơn, hoặc khi muốn có đầu ra mang tính tất định (deterministic) cao, chúng ta nên dùng giá trị temperature thấp hơn. Còn bất cứ khi nào có một tác vụ đòi hỏi thêm một chút sáng tạo, đó là lúc chúng ta bắt đầu cân nhắc tăng temperature lên một chút.

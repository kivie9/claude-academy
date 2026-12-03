# 4.3 — Cụ thể hóa yêu cầu

- **Khóa học:** Claude với Amazon Bedrock · **Chương 4:** Kỹ thuật thiết kế prompt (Prompt engineering)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276745
- **Bản tiếng Anh gốc:** [`03-being-specific.en.md`](./03-being-specific.en.md)

---

Khi làm việc với Claude, một trong những cách hiệu quả nhất để cải thiện kết quả là nêu cụ thể những gì bạn muốn. Thay vì để model tự suy đoán mọi thứ, bạn có thể cung cấp các hướng dẫn hoặc các bước rõ ràng để định hướng Claude tạo ra kiểu đầu ra mà bạn đang tìm kiếm.

Hãy hình dung thế này: nếu bạn yêu cầu Claude "viết một truyện ngắn về một nhân vật khám phá ra tài năng ẩn giấu", mô hình có thể đi theo vô số hướng khác nhau. Nó có thể viết 200 từ hoặc 2.000 từ. Nó có thể tập trung vào một nhân vật hoặc giới thiệu tới năm nhân vật. Cấu trúc câu chuyện cũng có thể biến hóa rất khác nhau.

Nhưng nếu thêm các hướng dẫn cụ thể, bạn có thể định hướng đầu ra sát với nhu cầu của mình hơn nhiều.

## Hai loại hướng dẫn

Có hai cách tiếp cận chính để viết prompt cụ thể, và bạn sẽ thường thấy cả hai được kết hợp cùng nhau trong các ứng dụng chuyên nghiệp.

### Hướng dẫn về chất lượng

Loại thứ nhất tập trung vào việc liệt kê các đặc tính mà đầu ra cần có. Những hướng dẫn này kiểm soát các thuộc tính như:

- Giới hạn độ dài (giữ dưới 1.000 từ)

- Yêu cầu về cấu trúc (bao gồm một hành động rõ ràng giúp bộc lộ tài năng của nhân vật)

- Yêu cầu về nội dung (có ít nhất một nhân vật phụ)

### Các bước thực hiện quy trình

Loại thứ hai cung cấp các bước cụ thể để mô hình thực hiện theo. Cách tiếp cận này giúp Claude suy nghĩ thấu đáo và có hệ thống qua từng vấn đề:

- Động não tìm ra 3 tài năng có thể tạo ra kịch tính

- Chọn ra tài năng thú vị nhất

- Lập dàn ý cho một phân cảnh then chốt giúp bộc lộ tài năng đó

- Động não tìm ra 3 kiểu nhân vật phụ có thể làm tăng tác động cho khám phá này

Hướng dẫn về chất lượng kiểm soát hình thức và đặc điểm của đầu ra, trong khi các bước quy trình kiểm soát cách Claude đi đến đầu ra đó.

## Thử nghiệm thực tế

Hãy cùng xem cách này hoạt động ra sao trong thực tế. Dưới đây là một prompt tạo thực đơn ăn uống có tích hợp các hướng dẫn cụ thể:

```
Generate a one-day meal plan for an athlete that meets their dietary restrictions.

- Height: {prompt_inputs["height"]}
- Weight: {prompt_inputs["weight"]}
- Goal: {prompt_inputs["goal"]}
- Dietary restrictions: {prompt_inputs["restrictions"]}

Guidelines:
1. Include accurate daily calorie amount
2. Show protein, fat, and carb amounts
3. Specify when to eat each meal
4. Use only foods that fit restrictions
5. List all portion sizes in grams
6. Keep budget-friendly if mentioned
```

Khi kiểm thử đối chiếu với một prompt cơ sở (baseline) không có hướng dẫn, cách tiếp cận này đã nâng điểm đánh giá từ 3.92 lên 7.86 — tức cải thiện chất lượng lên hơn gấp đôi.

Thử nghiệm cách tiếp cận theo các bước quy trình (yêu cầu Claude tính lượng calo trước, sau đó xác định các chất đa lượng (macros), rồi lên lịch thời gian ăn uống, v.v.) cũng cho thấy sự cải thiện rõ rệt, đạt điểm 7.3.

## Khi nào nên cung cấp các bước thực hiện

Mặc dù hướng dẫn về chất lượng phát huy hiệu quả tốt với hầu hết các prompt, bạn nên cân nhắc bổ sung các bước quy trình khi xử lý những tình huống sau:

- Gỡ lỗi và xử lý các vấn đề phức tạp

- Ra quyết định

- Tư duy phản biện

- Bất cứ khi nào bạn muốn buộc Claude phải xem xét một góc nhìn "rộng" hơn

Ví dụ, nếu bạn yêu cầu Claude phân tích nguyên nhân doanh số của một đội kinh doanh giảm 30% trong quý trước, bạn nên cung cấp các bước để đảm bảo mô hình xem xét từ nhiều góc độ — điều kiện thị trường, hiệu suất cá nhân, những thay đổi trong tổ chức và phản hồi của khách hàng — thay vì vội vàng kết luận theo lời giải thích hiển nhiên đầu tiên.

Điểm mấu chốt là sự cụ thể sẽ giúp bạn nhận được kết quả ổn định và chất lượng cao thay vì phó mặc mọi thứ cho may rủi. Dù bạn dùng hướng dẫn về chất lượng, các bước quy trình, hay kết hợp cả hai, bạn đều đang tạo ra cho Claude một khung làm việc rõ ràng.

---

## Phụ đề / Lời giảng Video

**[00:00]** Chủ đề tiếp theo mà chúng ta sẽ bàn trong lĩnh vực prompt engineering (kỹ thuật thiết kế prompt) là tính cụ thể. Để cụ thể hóa, chúng ta muốn prompt của mình liệt kê ra các hướng dẫn hoặc các bước nhất định nhằm định hướng mô hình đi theo một lộ trình cụ thể. Chẳng hạn, hãy xem prompt tôi đặt ở phía bên trái màn hình. Trong prompt này, tôi yêu cầu Claude viết một truyện ngắn về một nhân vật khám phá ra tài năng ẩn giấu. Nếu tôi chỉ đưa nguyên prompt đó cho Claude, Claude có thể rẽ theo vô số hướng khác nhau. Nó có thể tự ý thay đổi độ dài câu chuyện rất nhiều, thêm vào hoặc lược bỏ các yếu tố trong truyện. Câu chuyện có thể chỉ có một nhân vật, hoặc cũng có thể xuất hiện tới năm nhân vật khác nhau.

**[00:37]** Nếu muốn đảm bảo mình sẽ nhận được một kiểu đầu ra nhất định, tôi có thể thêm một danh sách các hướng dẫn như bạn thấy ở phía bên phải. Những hướng dẫn này đóng vai trò định hướng tổng quát hoặc dẫn dắt Claude theo một cách cụ thể khi nó bắt đầu tạo câu trả lời. Ví dụ, tôi có thể thêm các hướng dẫn như giữ câu chuyện dưới một nghìn từ, bổ sung các tình tiết cao trào dần, và có ít nhất một nhân vật phụ. Như vậy là tôi đã cung cấp một chút định hướng để dẫn dắt Claude viết đúng kiểu truyện ngắn mong muốn. Trong các prompt, bạn sẽ rất thường gặp hai loại hướng dẫn. Loại A ở phía bên trái giống như những gì tôi vừa minh họa cho bạn trong sơ đồ trước.

**[01:17]** Bạn có thể đưa vào một danh sách các hướng dẫn để liệt kê những đặc tính mà bạn muốn đầu ra sở hữu. Qua đó, bạn có thể kiểm soát độ dài đầu ra, cấu trúc đầu ra, hoặc liệt kê các thuộc tính khác nhau mà đầu ra cần đáp ứng. Ở phía bên phải, loại hướng dẫn thứ hai mà chúng ta có thể cung cấp là đưa ra các bước thực tế để mô hình làm theo, với mục đích khiến mô hình suy nghĩ về những khía cạnh cụ thể hoặc lựa chọn giữa các hướng đi khác nhau nhằm nâng cao chất lượng đầu ra. Chẳng hạn, chúng ta có thể chỉ dẫn Claude trước tiên hãy động não tìm ra ba tài năng đặc biệt thật thú vị, rồi chọn ra tài năng hấp dẫn nhất.

**[01:55]** Sau đó, chúng ta có thể yêu cầu Claude thử phác thảo hoặc nghĩ ra một phân cảnh thú vị giúp bộc lộ tài năng đó, rồi nghĩ thêm các kiểu nhân vật phụ khác nhau có thể làm câu chuyện hấp dẫn hơn. Như vậy, ở phía bên trái, chúng ta chủ yếu định hướng các thuộc tính của đầu ra. Còn ở phía bên phải, chúng ta đi sâu hơn vào cách Claude tạo ra sản phẩm cuối cùng. Bạn hoàn toàn có thể — và bạn sẽ rất thường thấy điều này trong các prompt chuyên nghiệp — kết hợp cả hai kỹ thuật này với nhau. Tức là bạn vừa có một danh sách hướng dẫn để kiểm soát các thuộc tính của đầu ra, vừa có một danh sách các bước để mô hình thực hiện theo.

**[02:32]** Cả hai đều là ví dụ cho việc viết prompt một cách cụ thể. Bây giờ chúng ta đã nắm được khái niệm thế nào là cụ thể. Hãy quay lại prompt đang thực hiện và xem liệu chúng ta có thể áp dụng ý tưởng này vào đó hay không. Rồi, quay lại đây, tôi đang xem hàm chạy prompt của mình. Để tiết kiệm một chút thời gian, trước tiên tôi sẽ dán vào một danh sách các hướng dẫn. Đây chính là dạng cụ thể hóa thứ nhất, nơi tôi liệt kê các thuộc tính mà mình thực sự muốn thấy trong đầu ra. Tôi sẽ chạy cell này, rồi kéo xuống chạy lại phần eval. Hãy xem kết quả nhận được là gì. Sau một lát chờ đợi, tôi thu được điểm số cuối cùng là 7.86.

**[03:20]** Đó là một bước nhảy vọt ấn tượng so với mức 3.92 trước đó, chỉ bằng cách thêm một chút định hướng và nói chính xác cho Claude biết những gì chúng ta muốn thấy trong đầu ra. Bây giờ tôi sẽ thử một biến thể nhỏ bằng cách áp dụng kiểu cụ thể hóa thứ hai. Tôi sẽ cung cấp một số bước mà Claude cần tuân theo khi quyết định cách xây dựng thực đơn ăn uống này. Trong kịch bản này, tôi yêu cầu Claude trước tiên thực hiện phép tính, sau đó cân nhắc yếu tố tiếp theo, rồi mới lên kế hoạch chi tiết. Bạn hình dung ra rồi đấy: tôi đang đưa ra các bước tuần tự để Claude đi qua. Tôi sẽ chạy lại cell này rồi chạy phần eval bên dưới, và tôi vẫn ghi nhớ điểm số 7.86 ban nãy — con số đó thực sự rất cao, có thể hơi mang tính đột biến thống kê một chút.

**[04:07]** Và bây giờ chúng ta đạt 7.3. Vẫn là một sự cải thiện vượt bậc, dù chưa cao bằng việc liệt kê các thuộc tính mong muốn trong đầu ra. Vì vậy, tôi sẽ quay lại sử dụng danh sách các hướng dẫn. Vậy khi nào bạn nên dùng kỹ thuật này thay cho kỹ thuật kia? Nhìn chung, tôi khuyên bạn hầu như luôn nên liệt kê các đặc tính mà đầu ra cần có — như tôi minh họa ở phía bên trái — cho gần như mọi prompt mà bạn làm việc. Còn với việc cung cấp các bước để mô hình làm theo — như ở phía bên phải — bạn thường sẽ muốn áp dụng bất cứ khi nào yêu cầu Claude xử lý một bài toán phức tạp hơn, nơi bạn cần buộc Claude phải xem xét một góc nhìn rộng hơn hoặc các khía cạnh bổ sung ngoài những gì mô hình có thể tự động nghĩ tới.

**[04:46]** Ví dụ, hãy xem prompt ở phía bên phải màn hình, nơi tôi yêu cầu Claude tìm hiểu nguyên nhân doanh số của một đội kinh doanh bị sụt giảm trong quý vừa qua. Trong tình huống này, chúng ta có thể muốn buộc Claude xem xét thêm những góc nhìn hoặc dữ liệu bổ sung mà bình thường nó chưa chắc đã nghĩ đến ngay lập tức. Rồi, giờ chúng ta đã hiểu rõ hơn về ý nghĩa thực sự của tính cụ thể cũng như cách bổ sung hướng dẫn hoặc các bước tùy theo tình huống, hãy tạm nghỉ một chút tại đây trước khi chuyển sang chủ đề prompt engineering tiếp theo ngay sau đây nhé.

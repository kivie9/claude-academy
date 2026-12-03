# 5.1 — Kỹ thuật Prompt Engineering

- **Khóa học:** Claude trên Google Cloud · **Chương 5:** Kỹ thuật thiết kế prompt (Prompt engineering)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289169
- **Bản tiếng Anh gốc:** [`01-prompt-engineering.en.md`](./01-prompt-engineering.en.md)

---

Prompt engineering xoay quanh việc lấy một prompt bạn đã viết và cải thiện nó để thu được kết quả đầu ra ổn định và chất lượng cao hơn. Quá trình này diễn ra theo chu trình tinh chỉnh lặp đi lặp lại — bắt đầu từ một prompt cơ bản, đánh giá hiệu quả của nó, sau đó áp dụng có hệ thống các kỹ thuật prompt engineering để cải thiện.

## Quy trình cải thiện lặp đi lặp lại

Phương pháp này tuân theo một chu trình rõ ràng mà bạn có thể lặp lại cho đến khi đạt được kết quả mong muốn:

- Đặt mục tiêu - Xác định điều bạn muốn prompt thực hiện

- Viết prompt ban đầu - Tạo phiên bản thử nghiệm cơ bản đầu tiên

- Đánh giá prompt - Kiểm thử prompt dựa trên các tiêu chí của bạn

- Áp dụng các kỹ thuật prompt engineering - Sử dụng các phương pháp cụ thể để cải thiện hiệu suất

- Đánh giá lại - Xác minh rằng các thay đổi của bạn thực sự đã cải thiện kết quả

Bạn lặp lại hai bước cuối cho đến khi hài lòng với hiệu quả đạt được. Mỗi vòng lặp cần cho thấy sự cải thiện đo lường được trong điểm đánh giá của bạn.

## Ví dụ: Lập thực đơn cho vận động viên

Hãy cùng đi qua một ví dụ thực tế. Mục tiêu là tạo ra một prompt giúp lập thực đơn một ngày cho vận động viên dựa trên các đặc điểm thể chất và yêu cầu của họ.

Prompt sẽ nhận các dữ liệu đầu vào này và cần tạo ra một thực đơn đầy đủ gồm tổng lượng calo, phân bổ các nhóm chất dinh dưỡng đa lượng (macronutrient), cùng chi tiết từng bữa ăn kèm khẩu phần và thời điểm cụ thể.

## Thiết lập khung đánh giá

Để đo lường mức độ cải thiện một cách có hệ thống, bạn cần một quy trình đánh giá (eval) vững chắc. Khung đánh giá này bao gồm:

- Tạo tập dữ liệu - Xây dựng các test case mô phỏng các tình huống thực tế

- Chấm điểm tự động - Sử dụng các tiêu chí nhất quán để đánh giá kết quả đầu ra

- Theo dõi hiệu suất - Giám sát mức độ cải thiện qua từng lần lặp

Khi thiết lập bộ đánh giá, hãy lưu ý đến giới hạn tần suất gọi API (rate limit). Hãy bắt đầu với mức concurrency (xử lý đồng thời) thấp (1-3 request đồng thời) và chỉ tăng lên nếu bạn không gặp lỗi giới hạn tần suất.

## Tạo prompt ban đầu

Hãy bắt đầu với một prompt đơn giản, ngay cả khi bạn biết nó chưa tốt. Dưới đây là ví dụ về phiên bản thử nghiệm cơ bản đầu tiên:

```
What should this person eat?

- Height: {prompt_inputs["height"]}
- Weight: {prompt_inputs["weight"]}
- Goal: {prompt_inputs["goal"]}
- Dietary restrictions: {prompt_inputs["restrictions"]}
```

Prompt này được viết đơn giản một cách có chủ đích và nhiều khả năng sẽ cho kết quả kém. Đó chính xác là điều bạn cần — một mức cơ sở (baseline) rõ ràng để cải thiện dần.

## Xác lập tiêu chí đánh giá

Hãy xác định các tiêu chí cụ thể mà prompt của bạn cần đáp ứng. Với ví dụ lập thực đơn, một kết quả đầu ra tốt cần có:

- Tổng lượng calo hằng ngày

- Phân bổ chất dinh dưỡng đa lượng

- Các bữa ăn kèm món ăn, khẩu phần và thời điểm chính xác

Những tiêu chí này giúp model đánh giá chấm điểm đầu ra một cách nhất quán và cung cấp cho bạn các mục tiêu rõ ràng để cải thiện.

## Đo lường hiệu suất cơ sở

Hãy chạy prompt ban đầu của bạn qua khung đánh giá. Đừng nản lòng trước điểm số thấp — mức điểm 2.3 trên 10 thực chất lại rất lý tưởng cho điểm xuất phát, vì nó cho bạn nhiều dư địa để chứng minh sự cải thiện.

## Phân tích kết quả

Hầu hết các khung đánh giá đều tạo ra báo cáo chi tiết cho thấy hiệu quả của từng test case. Các báo cáo này thường bao gồm:

- Kết quả từng test case - Xem chính xác những gì model đã tạo ra

- Chi tiết điểm số - Hiểu rõ lý do một số kết quả bị chấm điểm thấp

- Lập luận đánh giá - Nhận phản hồi về những phần còn thiếu hoặc chưa chính xác

Hãy sử dụng các phản hồi chi tiết này để xác định những điểm cụ thể cần cải thiện trong prompt của bạn. Tìm kiếm các quy luật lặp lại trên nhiều test case để nắm bắt các vấn đề mang tính hệ thống thay vì những lỗi đơn lẻ.

## Các bước tiếp theo

Khi đã có mức cơ sở và khung đánh giá sẵn sàng, bạn có thể bắt đầu áp dụng các kỹ thuật prompt engineering cụ thể. Mỗi kỹ thuật được áp dụng đều nên mang lại sự cải thiện đo lường được trong điểm số đánh giá, đưa bạn tiến gần hơn đến chất lượng đầu ra lý tưởng.

Chìa khóa ở đây là mỗi lần chỉ thực hiện một thay đổi, đánh giá tác động của nó, rồi quyết định giữ lại thay đổi đó hay thử một hướng tiếp cận khác. Quy trình có hệ thống này đảm bảo bạn hiểu rõ kỹ thuật nào hiệu quả nhất cho bài toán cụ thể của mình.

#### Tải xuống

- [001_prompting.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289169) *(tải từ trang bài học)*

- [002_prompting_completed.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289169) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Bây giờ khi đã nắm vững cách đánh giá prompt, chúng ta sẽ bước sang thế giới của prompt engineering. Hãy nhớ rằng, prompt engineering xoay quanh việc lấy một prompt chúng ta đã viết và cải thiện nó theo một cách nào đó để nhận được kết quả đầu ra ổn định và chất lượng cao hơn. Để hiểu về prompt engineering, chúng ta sẽ đi qua một loạt video trong học phần này, và tôi muốn giới thiệu nhanh để bạn hiểu cách học phần được thiết kế. Trong video này và video tiếp theo, chúng ta sẽ viết ra một prompt ban đầu. Sau đó trong các video kế tiếp, chúng ta sẽ tìm cách cải thiện nó từng bước bằng cách áp dụng các kỹ thuật prompt engineering mới lên chính prompt gốc đó. Nói ngắn gọn, trong video này, chúng ta sẽ đặt ra một mục tiêu — tức là điều chúng ta muốn prompt thực hiện — rồi viết phiên bản đầu tiên cho prompt đó, một bản thử nghiệm đầu tiên còn rất sơ khai.

**[00:42]** Sau đó, chúng ta sẽ chạy eval cho prompt và sẽ thấy ngay rằng kết quả nhận được một điểm đánh giá rất thấp. Tiếp theo, như tôi đã đề cập, trong các video tới chúng ta sẽ tìm hiểu và áp dụng một số kỹ thuật prompt engineering khác nhau. Khi áp dụng từng kỹ thuật đó, chúng ta sẽ chạy lại đánh giá và thấy hiệu quả được cải thiện sau mỗi lần tinh chỉnh. Để chạy các bài eval này, chúng ta sẽ dùng lại cùng kiểu pipeline eval đã xây dựng ở học phần trước. Chỉ có một điểm thay đổi nhỏ mà bạn cần lưu ý nếu muốn làm theo và viết code cùng tôi: tôi đã lấy pipeline eval ban đầu ở học phần trước và cải tiến thêm một vài chỗ để đảm bảo nó có thể hoạt động với hầu hết mọi prompt, thay vì chỉ phục vụ duy nhất prompt cụ thể mà chúng ta làm trước đây. Vì vậy, để tải notebook cập nhật có pipeline đánh giá linh hoạt hơn này, bạn nhớ tải xuống notebook đi kèm có tên 001_prompting. Tuy nhiên, trước khi mở notebook đó lên, tôi muốn nói nhanh với bạn về mục tiêu của prompt lần này.

**[01:42]** Đây là prompt ban đầu mà chúng ta sẽ viết và chính xác mục đích của nó. Được rồi, chúng ta sẽ tạo một prompt nhằm tạo ra thực đơn một ngày cho vận động viên dựa trên chiều cao, cân nặng, mục tiêu thể chất nào đó của họ và bất kỳ chế độ ăn kiêng hạn chế nào họ có thể có. Bạn có thể hình dung chúng ta sẽ nhận vào một dữ liệu đầu vào mẫu mô tả một vận động viên, chẳng hạn gồm chiều cao, cân nặng, mục tiêu và các hạn chế về ăn uống. Sau đó, chúng ta sẽ chèn (interpolate) tất cả các đầu vào đó vào prompt của mình rồi gửi tới model. Hy vọng chúng ta sẽ nhận lại được kết quả giống như những gì bạn thấy ở phía bên phải. Đây chính là mục tiêu chúng ta hướng tới — kết quả đầu ra lý tưởng. Ở phiên bản đầu tiên của prompt, kết quả nhận được sẽ chẳng giống gì với phần bên phải này, nhưng thông qua nhiều kỹ thuật prompt engineering khác nhau, chúng ta sẽ dần tinh chỉnh prompt và hy vọng cuối cùng sẽ thu được kết quả gần như y hệt như vậy. Được rồi, giờ chúng ta đã hiểu rõ mục tiêu, hãy mở notebook mới đó lên. Nhớ nhé, tệp 001 prompting. Tôi sẽ giới thiệu nhanh qua nó vì có một vài

**[02:44]** điểm đã thay đổi so với học phần trước, và để đảm bảo mọi thứ bên trong đều hoàn toàn rõ ràng. Sau đó chúng ta sẽ dùng notebook này để tạo bộ dữ liệu ban đầu. Rồi, tôi đã mở notebook đó lên. Ngay lập tức, bạn sẽ thấy có một vài cell đang được thu gọn ở phía trên cùng. Đây là phần code thiết lập ban đầu. Bạn chỉ cần nhớ chạy các cell đó ít nhất một lần. Tôi sẽ chạy ngay bây giờ. Tiếp theo, bạn sẽ thấy tôi tạo một đối tượng từ một lớp gọi là PromptEvaluator. PromptEvaluator là lớp tôi tạo ra để gói gọn toàn bộ việc tạo bộ dữ liệu, chấm điểm bằng model — gần như mọi thứ đều nằm gọn trong lớp này. Lớp này nhận một tham số là max_concurrent_tasks, tức là nó có hỗ trợ xử lý đồng thời.

**[03:26]** Chúng ta có thể thực hiện nhiều lời gọi API cùng một lúc. Lợi ích của việc này là nó sẽ tăng tốc đáng kể cả quá trình eval lẫn quá trình tạo tập dữ liệu. Tuy nhiên, tôi cần lưu ý với bạn rằng tùy thuộc vào hạn mức dịch vụ (service quota) của bạn, bạn có thể nhanh chóng gặp phải một số lỗi rate limit. Vì vậy, nếu bạn thấy bất kỳ lỗi rate limit nào khi thực hành học phần này, tôi thực sự khuyên bạn nên giảm giá trị ngay tại đây xuống mức mặc định là 1, tức là hoàn toàn không chạy đồng thời (concurrency). Cá nhân tôi có mức rate limit rất cao nên tôi sẽ tăng mức concurrency này lên tận 50. Khả năng cao là bạn sẽ không dùng được mức 50 đâu, nên đừng thử 50 nhé. Tôi thực sự khuyên bạn nên bắt đầu ở mức 3.

**[04:08]** Sau đó, nếu thấy bất kỳ lỗi rate limit nào, hãy hạ xuống 2 hoặc 1. Nhắc lại là tôi dùng 50 chỉ để bạn có thể thấy phản hồi ngay lập tức trên màn hình khi tôi chạy các bước khác nhau. Tôi sẽ chạy cell đó trước, rồi chúng ta bắt đầu tạo tập dữ liệu thực tế nhé. Để tạo tập dữ liệu, tôi đã thêm phương thức tạo tập dữ liệu mới này cho chúng ta. Khi sử dụng phương thức này, chúng ta sẽ mô tả mục đích tổng thể của prompt — tức là những gì prompt của chúng ta cần thực hiện. Với bài này, chúng ta đang xây dựng một prompt để viết thực đơn ăn uống trong một ngày thật gọn gàng, súc tích cho một vận động viên. Tiếp theo, bên trong phần đặc tả đầu vào của prompt (prompt input spec), chúng ta sẽ có một dictionary liệt kê tất cả các đầu vào khác nhau mà prompt yêu cầu. Như đã thấy ban nãy, prompt của chúng ta sẽ cần chiều cao, cân nặng, mục tiêu và các hạn chế về chế độ ăn uống. Đây là những thuộc tính bổ sung sẽ được tạo ra như một phần của tập dữ liệu. Cuối cùng, chúng ta sẽ lấy từng test case một và nội suy (interpolate) các giá trị đó vào prompt.

**[05:12]** Vậy tôi sẽ điền đầy đủ cả bốn thuộc tính khác nhau này. Chiều cao sẽ tính bằng cm, và để rõ ràng tôi sẽ ghi là chiều cao của vận động viên. Tôi sẽ nhân bản phần đó vì nó gần như tương tự; chúng ta sẽ dùng cân nặng tính bằng kilôgam. Mục tiêu sẽ là mục tiêu của vận động viên, và phần hạn chế sẽ là các hạn chế về chế độ ăn của vận động viên. Tham số đầu vào cuối cùng bạn cần lưu ý là số lượng test case cần tạo. Tôi thực sự khuyên bạn chỉ nên giữ mức này là 3 vì như vậy bạn sẽ hoàn thành học phần này nhanh hơn nhiều do các bài eval chạy nhanh hơn hẳn. Chỉ cần nhớ rằng, như tôi đã đề cập nhiều lần, mỗi khi thực hiện eval trong thực tế, chúng ta muốn có một số lượng test case thật sự lớn và vững chắc. Vì vậy cá nhân tôi sẽ tăng mức của mình lên rất cao. Tôi không khuyến khích bạn làm theo đâu nhé; tôi khuyên bạn nên để khoảng 2 hoặc 3 thôi, chỉ

**[06:15]** để đảm bảo tất cả các bài eval của bạn chạy thật nhanh. Nhưng nhắc lại, tôi sẽ tăng mức của mình lên tận 50. Khi đã thiết lập xong toàn bộ, tôi sẽ chạy cell này để tạo tập dữ liệu. Sau khi đã tạo xong tập dữ liệu, tôi có thể mở tệp data set.json được tạo ra trong cùng thư mục. Và chúng ta sẽ thấy toàn bộ các mục dữ liệu riêng lẻ này đã được sinh ra. Chúng có cấu trúc khá tương đồng với những gì chúng ta đã làm ở học phần trước khi nói về đánh giá prompt (prompt eval). Tôi sẽ quay lại notebook của mình và cuộn xuống một chút tới hàm run prompt. Đây là nơi chúng ta sẽ viết prompt và sau đó cải thiện nó dần theo thời gian. Hàm này được gọi một lần cho mỗi test case mà bạn đã tạo. Mỗi khi hàm được gọi, nó sẽ nhận prompt inputs của test case làm đối số duy nhất. Nói cách khác, prompt inputs ngay tại đây chính là dictionary đó. Sau đó hàm lại được gọi tiếp và nhận dictionary tiếp theo, rồi lại gọi nữa với dictionary tiếp theo, cứ thế tiếp tục. Vì vậy chúng ta sẽ lấy dictionary này và chèn các giá trị đầu vào đó vào prompt mà chúng ta sắp viết ngay

**[07:18]** tại đây. Hãy viết ngay phiên bản đầu tiên cho prompt của chúng ta. Nó sẽ rất đơn giản, rất sơ khai. Chúng ta sẽ nhận được một điểm eval rất tệ, nhưng ít nhất nó giúp chúng ta bắt đầu. Vậy nên tôi sẽ viết prompt khởi đầu ngay tại đây và cố tình dùng một prompt rất tệ. Tôi sẽ ghi là: "What should this person eat?" (Người này nên ăn gì?). Sau đó tôi sẽ liệt kê chiều cao, cân nặng, mục tiêu và các hạn chế ăn uống của họ. Rồi với từng mục này, tôi sẽ chèn giá trị tương ứng từ prompt inputs vào. Đầu tiên sẽ là chiều cao. Tôi sẽ sao chép và dán để tiết kiệm một chút thời gian rồi cập nhật lại các key cho từng dòng. Hãy đảm bảo bạn có chiều cao trước, tiếp theo là cân nặng, rồi mục tiêu và cuối cùng là các hạn chế. Được rồi, khi đã có prompt khởi đầu ở đây, tôi sẽ chạy cell này. Và sau đó hãy thực hiện đánh giá. Chúng ta có thể chạy eval ở ngay phía dưới cùng này. Bây giờ, trước khi chạy eval,

**[08:22]** Mình muốn lưu ý với bạn rằng hàm dùng để khởi chạy quá trình đánh giá này nhận thêm một keyword argument nữa mà mình chưa hiển thị ở đây. Tham số này có tên là extra criteria, có kiểu chuỗi (string), và sẽ được sử dụng trong quá trình model chấm điểm (model grading). Tham số extra criteria này cho phép các lập trình viên như bạn và mình bổ sung thêm một số tiêu chí để model cân nhắc mỗi khi chấm điểm. Cụ thể ở đây, mình sẽ yêu cầu đảm bảo kết quả đầu ra phải bao gồm tổng lượng calo hằng ngày, bảng phân tích các chất dinh dưỡng đa lượng (macronutrient), cũng như các bữa ăn với thực phẩm, khẩu phần và thời gian ăn chính xác.

**[09:06]** Nhắc lại là phần này chỉ giúp bổ sung thêm một lớp kiểm tra hoặc một vài tiêu chí chấm điểm phụ thôi. Được rồi, giờ hãy chạy đánh giá cho phiên bản prompt đầu tiên và xem kết quả thế nào nhé. Ôi, điểm số tệ thật sự luôn. Mình chỉ được 2.32 điểm. À, lưu ý trước là khả năng cao bạn sẽ đạt điểm cao hơn mình nhiều đấy. Lý do điểm của mình ở đây rất thấp là vì mình đang dùng một model đời cũ, không quá thông minh. Vì thế, nó có xu hướng cho ra kết quả khá tệ trừ khi mình viết prompt thật sự chi tiết và cụ thể. Mình cố tình dùng model kém hơn này để bạn có thể thấy rõ điểm số tăng dần theo thời gian khi chúng ta đi qua từng phần của học phần này và áp dụng các kỹ thuật prompt engineering khác nhau. Vậy nên, nhiều khả năng bạn sẽ nhận được điểm cao hơn, điều đó hoàn toàn bình thường nhé. Trước khi chuyển sang phần tiếp theo, còn một điểm cuối cùng mình muốn nhắc nhanh với bạn. Mỗi khi bạn chạy đánh giá, một file tên là output.html sẽ được tạo ra trong cùng thư mục với notebook của bạn. Nếu bạn

**[10:09]** kéo thả để mở file đó ngay trong trình duyệt, bạn sẽ thấy một báo cáo được trình bày rất gọn đẹp, hiển thị kết quả của từng test case đã chạy kèm theo điểm số, phần giải thích lý do, các tiêu chí lời giải (solution criteria), v.v. Bạn cũng có thể xem được kết quả đầu ra thực tế nữa. Mình sẽ dùng bảng điều khiển nhỏ này khá thường xuyên để xem xét đầu ra của quá trình eval và hiểu xem mình cần cải thiện prompt như thế nào. Được rồi, xin lỗi bạn vì video này hơi dài, nhưng hy vọng đến đây bạn đã hình dung được phần thiết lập mà chúng ta đang sử dụng trong học phần này. Giờ thì, như bạn thấy đấy, điểm số hiện tại của chúng ta đang rất thấp. Việc còn lại chỉ là bắt đầu cải thiện prompt thôi. Hãy cùng tìm hiểu kỹ thuật prompt engineering đầu tiên trong video tiếp theo nhé.

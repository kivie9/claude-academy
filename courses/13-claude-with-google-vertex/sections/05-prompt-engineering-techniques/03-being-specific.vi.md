# 5.3 — Cụ thể hóa yêu cầu

- **Khóa học:** Claude trên Google Cloud · **Chương 5:** Kỹ thuật thiết kế prompt (Prompt engineering)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289165
- **Bản tiếng Anh gốc:** [`03-being-specific.en.md`](./03-being-specific.en.md)

---

Khi làm việc với Claude, một trong những cách hiệu quả nhất để cải thiện kết quả là nêu cụ thể những gì bạn muốn. Thay vì để model tự suy đoán mọi thứ, bạn có thể cung cấp các hướng dẫn hoặc các bước rõ ràng để định hướng Claude tạo ra kiểu đầu ra mà bạn đang tìm kiếm.

Hãy hình dung thế này: nếu bạn yêu cầu Claude "viết một truyện ngắn về một nhân vật phát hiện ra tài năng ẩn giấu", Claude có thể triển khai theo vô số hướng. Câu chuyện có thể dài 200 từ hoặc 2.000 từ. Nó có thể chỉ có một nhân vật hoặc tới năm nhân vật. Nó có thể thiên về hài hước hoặc chính kịch. Nếu không có định hướng, kết quả bạn nhận được sẽ hoàn toàn mang tính may rủi.

## Hai loại hướng dẫn

Có hai cách tiếp cận chính để viết prompt cụ thể, và bạn sẽ thường thấy cả hai được kết hợp cùng nhau trong các ứng dụng chuyên nghiệp.

### Hướng dẫn về chất lượng

Loại thứ nhất tập trung vào việc liệt kê các đặc tính mà đầu ra cần có. Những hướng dẫn này kiểm soát các thuộc tính như:

- Giới hạn độ dài (giữ dưới 1.000 từ)

- Yêu cầu về cấu trúc (bao gồm một hành động rõ ràng giúp bộc lộ tài năng của nhân vật)

- Yêu cầu về nội dung (có ít nhất một nhân vật phụ)

### Các bước thực hiện quy trình

Loại thứ hai cung cấp các bước cụ thể để mô hình làm theo. Cách tiếp cận này buộc Claude phải cân nhắc các phương án và yếu tố khác nhau trước khi tạo ra câu trả lời cuối cùng. Ví dụ:

- Động não tìm ra 3 tài năng có thể tạo ra kịch tính

- Chọn ra tài năng thú vị nhất

- Lập dàn ý cho một phân cảnh then chốt giúp bộc lộ tài năng đó

- Động não tìm ra 3 kiểu nhân vật phụ có thể làm tăng tác động cho khám phá này

## Kết quả thực tế

Tác động của việc diễn đạt cụ thể có thể rất ấn tượng. Khi thử nghiệm một prompt lập thực đơn, việc bổ sung các hướng dẫn đã giúp điểm đánh giá tăng từ 3.92 lên 7.86 — tức là chất lượng đầu ra tăng hơn gấp đôi. Dưới đây là kết quả thực tế:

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

## Khi nào nên dùng từng hướng tiếp cận

Các hướng dẫn về chất lượng phát huy hiệu quả với hầu hết mọi prompt bạn viết. Chúng là nền tảng cơ bản để đảm bảo đầu ra nhất quán và hữu ích.

Các bước quy trình đặc biệt hữu ích khi bạn xử lý:

- Khắc phục sự cố (troubleshooting) cho các vấn đề phức tạp

- Các kịch bản ra quyết định

- Các tác vụ đòi hỏi tư duy phản biện

- Những tình huống bạn muốn Claude xem xét nhiều góc nhìn khác nhau

Ví dụ, nếu bạn yêu cầu Claude phân tích nguyên nhân hiệu suất của một đội ngũ bán hàng giảm 30% trong quý vừa qua, bạn có thể yêu cầu mô hình xem xét điều kiện thị trường, hiệu suất cá nhân, thay đổi về tổ chức và phản hồi của khách hàng — những khía cạnh mà Claude có thể sẽ không tự chủ động khai thác nếu thiếu chỉ dẫn cụ thể.

Điểm mấu chốt là nhận ra rằng Claude, cũng như bất kỳ công cụ nào khác, hoạt động hiệu quả hơn khi bạn đưa ra hướng dẫn rõ ràng về cả kết quả bạn mong muốn lẫn cách đạt được điều đó. Cụ thể hóa yêu cầu không phải là quản lý vi mô AI — mà là thiết lập những điều kiện cần thiết để đạt được kết quả tốt nhất.

---

## Phụ đề / Lời giảng Video

**[00:00]** Chủ đề tiếp theo chúng ta sẽ thảo luận trong lĩnh vực prompt engineering là nguyên tắc diễn đạt cụ thể. Để cụ thể hóa yêu cầu, chúng ta muốn các prompt của mình liệt kê ra một số hướng dẫn hoặc các bước nhằm điều hướng mô hình đi theo một hướng nhất định. Ví dụ, hãy xem prompt ở phía bên trái màn hình. Trong prompt này, tôi yêu cầu Claude viết một truyện ngắn về một nhân vật phát hiện ra tài năng ẩn giấu. Nếu tôi chỉ đưa nguyên prompt đó cho Claude, Claude có thể đi theo bất kỳ hướng nào trong vô số hướng khác nhau. Mô hình có thể thay đổi độ dài câu chuyện rất nhiều. Nó có thể thêm hoặc bớt các tình tiết trong truyện. Câu chuyện có thể chỉ có một nhân vật, hoặc xuất hiện tới năm nhân vật khác nhau. Nếu tôi muốn đảm bảo mình sẽ nhận được một kiểu đầu ra cụ thể, tôi có thể bổ sung một danh sách các hướng dẫn như bạn thấy ở phía bên phải. Những hướng dẫn này sẽ đóng vai trò định hướng tổng quan hoặc dẫn dắt Claude theo một cách nhất định khi bắt đầu tạo phản hồi. Chẳng hạn, tôi có thể thêm các hướng dẫn như giữ câu chuyện dưới một nghìn từ, bổ sung một số tình tiết cao trào và đưa vào ít nhất một nhân vật phụ. Như vậy là tôi đã cung cấp một phần định hướng

**[01:04]** để dẫn dắt Claude viết ra một thể loại truyện ngắn cụ thể. Hiện có hai loại hướng dẫn mà bạn sẽ bắt gặp rất thường xuyên trong các prompt. Loại A ở phía bên trái giống như những gì tôi vừa cho bạn xem ở sơ đồ trước. Bạn có thể đưa vào một danh sách các hướng dẫn liệt kê ra một số đặc tính mà bạn muốn đầu ra của mình phải có. Nhờ đó, bạn có thể kiểm soát độ dài của đầu ra, cấu trúc của đầu ra, hoặc liệt kê một số thuộc tính khác nhau mà đầu ra cần đáp ứng. Ở phía bên phải, loại hướng dẫn thứ hai mà chúng ta có thể cung cấp là đưa ra các bước thực tế để model làm theo, với mục đích giúp model suy nghĩ về những khía cạnh cụ thể hoặc lựa chọn giữa các hướng đi khác nhau, từ đó hy vọng nâng cao chất lượng đầu ra. Ví dụ, chúng ta có thể chỉ dẫn Claude trước tiên hãy brainstorm ba tài năng đặc biệt thật sự thú vị rồi chọn ra cái thú vị nhất.

**[01:55]** Sau đó, chúng ta có thể yêu cầu Claude thử lập dàn ý hoặc nghĩ về một phân cảnh thú vị nào đó giúp bộc lộ tài năng ấy, rồi tiếp tục nghĩ về các kiểu nhân vật phụ khác nhau có thể làm câu chuyện trở nên hấp dẫn hơn. Như vậy, ở phía bên trái, chúng ta thực sự đang định hướng các thuộc tính trong đầu ra. Còn ở phía bên phải, chúng ta đang cố gắng cụ thể hóa hơn về cách Claude đi đến sản phẩm cuối cùng. Bạn hoàn toàn có thể — và bạn sẽ thấy điều này rất thường xuyên trong các prompt chuyên nghiệp — kết hợp cả hai kỹ thuật này lại với nhau. Tức là bạn có thể vừa có một danh sách hướng dẫn nhằm kiểm soát một số thuộc tính của đầu ra, vừa có một danh sách các bước để model làm theo. Cả hai đều là ví dụ về việc cụ thể hóa khi viết prompt.

**[02:37]** Vậy là chúng ta đã có cái nhìn sơ bộ về ý nghĩa của việc cụ thể hóa. Bây giờ, hãy quay lại với prompt đang thực hiện và xem liệu chúng ta có thể áp dụng ý tưởng cụ thể hóa này vào đó hay không. Rồi, quay lại đây, tôi đang xem hàm run prompt của mình. Để tiết kiệm một chút thời gian, trước tiên tôi sẽ dán vào một danh sách các hướng dẫn. Đây giống như kiểu cụ thể hóa đầu tiên, nơi tôi đưa vào danh sách các thuộc tính mà tôi thực sự muốn thấy xuất hiện trong đầu ra. Tôi sẽ chạy cell đó, rồi kéo xuống dưới và chạy lại eval. Hãy xem chúng ta thu được kết quả gì nhé. Sau một chút chờ đợi, tôi nhận được điểm số cuối cùng là 7.86.

**[03:19]** Đó là một sự cải thiện đáng kinh ngạc so với mức 3.92 trước đó, chỉ bằng cách thêm một chút định hướng và nói rõ cho Claude biết chính xác những gì chúng ta muốn thấy trong đầu ra. Bây giờ tôi sẽ thử tạo một biến thể nhỏ bằng cách áp dụng kiểu cụ thể hóa thứ hai. Tôi sẽ cung cấp một số bước để Claude làm theo khi quyết định chính xác cách xây dựng kế hoạch bữa ăn này. Trong kịch bản này, tôi bảo Claude trước tiên hãy thực hiện một phép tính, sau đó suy nghĩ về yếu tố này, rồi lập kế hoạch một chút. Bạn nắm được ý rồi đấy. Tôi đang cung cấp một số bước để Claude đi qua lần lượt. Tôi sẽ chạy lại cell này. Rồi chạy xuống dưới đây, và hãy nhớ rằng mức điểm 7.86 kia là rất, rất cao, có thể hơi mang tính đột biến thống kê một chút. Và bây giờ chúng ta thu được 7.3. Vẫn là một sự cải thiện vượt trội, nhưng chưa tốt bằng việc liệt kê ra các thuộc tính mà chúng ta muốn thấy trong đầu ra. Vì vậy với riêng tôi, tôi sẽ quay lại sử dụng cách liệt kê các hướng dẫn. Vậy thì khi nào bạn nên sử dụng

**[04:22]** kỹ thuật này so với kỹ thuật kia? Nhìn chung, với gần như mọi prompt bạn viết, tôi khuyên bạn hầu như luôn nên liệt kê các đặc điểm mà đầu ra cần có, như tôi đang minh họa ở phía bên trái. Và bạn thường sẽ muốn cung cấp các bước để mô hình làm theo, như ở phía bên phải, bất cứ khi nào bạn yêu cầu Claude xử lý một bài toán phức tạp hơn—khi bạn muốn buộc Claude phải xem xét một góc nhìn rộng hơn hoặc thêm một số khía cạnh ngoài những gì mô hình có thể tự nhiên nghĩ tới. Ví dụ, hãy xem prompt ở phía bên phải màn hình, nơi tôi yêu cầu Claude tìm hiểu lý do doanh số của một đội ngũ kinh doanh sụt giảm trong quý vừa qua. Trong tình huống này, chúng ta có thể muốn buộc Claude xem xét thêm một số góc nhìn hoặc dữ liệu bổ sung mà nếu không có hướng dẫn, mô hình có thể sẽ không cân nhắc ngay lập tức. Được rồi, giờ chúng ta đã hiểu rõ hơn thế nào là cụ thể hóa yêu cầu, cũng như ý tưởng bổ sung hướng dẫn hay các bước thực hiện tùy theo tình huống. Hãy tạm nghỉ một chút tại đây và chúng ta sẽ chuyển sang chủ đề prompt engineering tiếp theo ngay sau ít phút nữa.

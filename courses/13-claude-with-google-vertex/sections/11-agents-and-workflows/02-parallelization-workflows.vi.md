# 11.2 — Quy trình xử lý song song

- **Khóa học:** Claude trên Google Cloud · **Chương 11:** Agent và workflow
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289236
- **Bản tiếng Anh gốc:** [`02-parallelization-workflows.en.md`](./02-parallelization-workflows.en.md)

---

Khi xây dựng ứng dụng AI, bạn sẽ thường xuyên gặp những tác vụ thoạt nhìn có vẻ đơn giản nhưng lại trở nên phức tạp khi bạn cố xử lý mọi thứ trong một request duy nhất. Hãy cùng tìm hiểu một mẫu workflow (workflow pattern) giúp bạn chia nhỏ các tác vụ phức tạp và thu được kết quả tốt hơn từ Claude.

## Vấn đề với các request đơn lẻ phức tạp

Hãy tưởng tượng bạn đang xây dựng một ứng dụng thiết kế vật liệu, nơi người dùng tải lên hình ảnh các bộ phận và nhận gợi ý về loại vật liệu phù hợp nhất. Phản xạ đầu tiên của bạn có thể là gửi hình ảnh đó cho Claude kèm một prompt đơn giản yêu cầu chọn giữa kim loại, polymer, gốm, composite, elastomer hoặc gỗ.

Cách tiếp cận cơ bản này có thể hoạt động, nhưng bạn đang yêu cầu Claude thực hiện rất nhiều phân tích mà không cung cấp hướng dẫn đầy đủ. Một cải tiến tự nhiên là mở rộng prompt bằng các tiêu chí chi tiết cho từng loại vật liệu.

Tuy nhiên, điều này lại tạo ra một vấn đề mới: bạn sẽ có một prompt khổng lồ dễ khiến Claude bối rối vì phải xử lý nhiều phân tích phức tạp cùng lúc. Model có thể bị phân tán khi phải cân nhắc đồng thời tất cả các ưu và nhược điểm khác nhau của từng loại vật liệu.

## Một cách tiếp cận tốt hơn: Xử lý song song (Parallelization)

Thay vì nhồi nhét mọi thứ vào một request duy nhất, bạn có thể tách tác vụ thành nhiều request chuyên biệt chạy song song. Cách thức hoạt động như sau:

Gửi cùng một hình ảnh đến Claude nhiều lần, nhưng với các prompt chuyên biệt khác nhau. Mỗi request chỉ tập trung đánh giá bộ phận đó cho duy nhất một loại vật liệu:

- Một request phân tích mức độ phù hợp với kim loại

- Một request khác đánh giá các lựa chọn polymer

- Request thứ ba xem xét vật liệu gốm

- Và cứ tiếp tục như vậy cho từng loại vật liệu

Mỗi prompt có thể được thiết kế chuyên sâu cho loại vật liệu riêng của nó, bao gồm các tiêu chí liên quan như yêu cầu về độ bền, khả năng chịu nhiệt hay các ràng buộc trong sản xuất.

## Tổng hợp kết quả

Sau khi nhận được toàn bộ kết quả phân tích riêng lẻ, bạn gửi một request cuối cùng cho Claude đóng vai trò là bộ tổng hợp (aggregator). Request này nhận tất cả các bản phân tích chuyên biệt và yêu cầu Claude so sánh chúng để đưa ra khuyến nghị cuối cùng.

Lúc này Claude không cần phải bận tâm so sánh các vật liệu lại từ đầu. Thay vào đó, nó có thể tập trung đánh giá các kết quả phân tích và xác định phương án khả thi nhất dựa trên những đánh giá chi tiết bạn đã thu thập.

## Mẫu song song hóa (Parallelization Pattern)

Cách tiếp cận này tuân theo một mẫu tổng quát gọi là parallelization workflow (quy trình song song hóa):

- Chia một tác vụ phức tạp thành nhiều tác vụ con chuyên biệt

- Chạy các tác vụ con song song (đồng thời)

- Tổng hợp các kết quả lại với nhau ở bước cuối cùng

Điểm mấu chốt là các tác vụ con được chạy song song không nhất thiết phải giống hệt nhau. Mỗi tác vụ có thể có prompt chuyên biệt, các công cụ (tool) khác nhau, hoặc cách tiếp cận riêng được điều chỉnh phù hợp với mục đích cụ thể của nó.

## Lợi ích của song song hóa

Mẫu workflow này mang lại nhiều lợi ích:

- Tập trung cao độ: Claude có thể dồn sự chú ý vào từng phân tích cụ thể tại một thời điểm thay vì phải xoay xở với nhiều yếu tố phức tạp cùng lúc

- Tối ưu hóa dễ dàng hơn: Bạn có thể cải thiện và kiểm thử prompt cho từng tác vụ con một cách độc lập

- Khả năng mở rộng tốt hơn: Việc bổ sung loại vật liệu hoặc tiêu chí mới không làm phức tạp thêm các tác vụ con hiện có

- Thực thi nhanh hơn: Vì các tác vụ con chạy song song, tổng thời gian xử lý thường ngắn hơn so với cách tiếp cận tuần tự

## Khi nào nên sử dụng mẫu này

Song song hóa phát huy hiệu quả khi bạn có một tác vụ phức tạp có thể chia nhỏ thành các bài toán con độc lập. Hãy tìm những tình huống bạn cần yêu cầu Claude xem xét nhiều phương án, thực hiện nhiều dạng phân tích, hoặc xử lý đồng thời các khía cạnh khác nhau của cùng một vấn đề.

Mẫu này đặc biệt hữu ích khi mỗi tác vụ con được hưởng lợi từ việc thiết kế prompt chuyên biệt hoặc khi bạn muốn đảm bảo bao quát kỹ lưỡng các khả năng khác nhau mà không làm model bị quá tải bởi quá nhiều độ phức tạp cùng một lúc.

---

## Phụ đề / Lời giảng Video

**[00:00]** Cảm ơn bạn. Hãy cùng xem xét một workflow khác. Lần này chúng ta sẽ thay đổi ứng dụng của mình một chút. Chúng ta vẫn yêu cầu người dùng kéo và thả hình ảnh của một bộ phận lên màn hình. Nhưng lần này, chúng ta sẽ trả về cho người dùng một bản phân tích, một báo cáo cho biết loại vật liệu tốt nhất để chế tạo bộ phận đó, dựa trên nhiều tiêu chí khác nhau. Để triển khai tính năng này, chúng ta có thể lấy hình ảnh do người dùng cung cấp và gửi cho Claude cùng một prompt ngắn. Trong prompt đó, chúng ta có thể yêu cầu Claude quyết định xem nên làm bộ phận này bằng kim loại, polymer, gốm hay vật liệu nào khác. Cách này có thể sẽ hoạt động, nhưng thực tế chúng ta đang đòi hỏi rất nhiều từ Claude chỉ với một prompt quá đơn giản như vậy. Chẳng hạn, chúng ta chưa hề cung cấp cho Claude bất kỳ yếu tố cân nhắc thực tế nào cần lưu ý khi chọn vật liệu. Vì thế, dù cách này có chạy được, kết quả thu về có thể sẽ không phải là tốt nhất.

**[00:46]** Vì vậy, một hướng cải tiến tự nhiên ở đây có lẽ là quay lại chỉnh sửa prompt này và bổ sung thêm thật nhiều chi tiết. Chẳng hạn như chỉ ra cho Claude các kịch bản khác nhau để đề xuất kim loại hoặc polymer, v.v. Kết quả là chúng ta sẽ có một prompt cực kỳ dài như thế này. Chúng ta đưa ra một số tiêu chí để quyết định khi nào dùng kim loại, rồi tiêu chí khi nào dùng polymer, rồi tiếp tục lặp lại với gốm, composite, chất đàn hồi, gỗ, v.v. Cuối cùng, chúng ta tạo ra một prompt khổng lồ dễ khiến Claude bị rối, vì nó phải thực hiện quá nhiều phân tích và xử lý cùng lúc trong một bước duy nhất. Do đó, cách này cũng có thể không mang lại kết quả tốt nhất. Hãy để tôi chỉ cho bạn một cách tiếp cận tốt hơn để triển khai tính năng này. Chúng ta có thể gửi một loạt request song song tới Claude ngay khi người dùng tải ảnh lên. Mỗi request riêng lẻ sẽ chứa một prompt chuyên biệt, hỏi Claude liệu chế tạo bộ phận này bằng kim loại, polymer, gốm hay composite có phải là lựa chọn tốt không. Nghĩa là ở mỗi request tách biệt, chúng ta chỉ hỏi Claude về mức độ phù hợp khi làm bộ phận đó bằng một loại vật liệu duy nhất. Với cách tiếp cận này, chúng ta

**[01:50]** có thể chuyên biệt hóa từng prompt cho từng loại vật liệu tương ứng. Và lúc này, Claude không cần phải bận tâm đến tất cả các loại vật liệu khác nhau đó nữa. Nó thực sự chỉ cần tập trung vào một loại vật liệu tại một thời điểm. Bây giờ, khi nhận lại các phản hồi từ Claude — tôi sẽ thay đổi cấu trúc sơ đồ này một chút để hiển thị gọn mọi thứ trên cùng một màn hình — chúng ta sẽ thu được những kết quả phân tích riêng lẻ này từ Claude. Mỗi kết quả sẽ cho biết mức độ phù hợp khi chế tạo bộ phận đang xét bằng kim loại, polymer, gốm, composite, v.v. Sau đó, chúng ta có thể lấy từng kết quả phân tích này đưa ngược lại vào Claude trong một request tiếp theo, và yêu cầu Claude xem xét từng kết quả để quyết định loại vật liệu cuối cùng nên sử dụng. Giờ đây, Claude không cần phải lo lắng về việc so sánh tất cả các loại vật liệu ngay từ đầu. Thay vào đó, nó chỉ cần xem xét những kết quả phân tích có vẻ triển vọng nhất.

**[02:37]** Đây là một ví dụ về parallelization workflow (quy trình xử lý song song). Ý tưởng đằng sau parallelization workflow là chúng ta lấy một tác vụ và chia nhỏ nó thành nhiều tác vụ con khác nhau. Mỗi tác vụ con này có thể chạy song song, tức là diễn ra cùng một lúc. Sau đó, chúng ta thu thập kết quả từ tất cả các tác vụ con đó và ghép chúng lại với nhau ở một bước tổng hợp (aggregator) cuối cùng. Trong trường hợp của chúng ta, bước tổng hợp chính là bước cuối cùng với Claude ngay tại đây. Chúng ta đã đưa kết quả của từng tác vụ song song vào bộ tổng hợp và Claude trả về cho ta đề xuất cuối cùng này. Workflow này mang lại nhiều lợi ích. Thứ nhất, nó cho phép Claude tập trung vào từng tác vụ một. Hãy nhớ lại cách tôi vừa đề cập lúc nãy, khi chúng ta đưa hình ảnh bộ phận ban đầu cho Claude kèm một prompt thật dài liệt kê tiêu chí của nhiều loại vật liệu khác nhau. Trong kịch bản đó, Claude rất dễ bị rối hoặc phân tâm khi phải cố gắng cân nhắc đồng thời tất cả ưu và nhược điểm của từng loại vật liệu.

**[03:28]** Lợi ích thứ hai là chúng ta có thể cải thiện và đánh giá (eval) các prompt được dùng bên trong từng tác vụ con một cách rất dễ dàng. Cuối cùng, luồng xử lý này nhìn chung có khả năng mở rộng rất tốt. Chúng ta có thể thêm vào các tác vụ con bổ sung bất cứ lúc nào nếu muốn mà không làm ảnh hưởng đến những tác vụ con khác đang được thực thi.

# 11.2 — Quy trình xử lý song song

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 11:** Agents và workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287804
- **Bản tiếng Anh gốc:** [`02-parallelization-workflows.en.md`](./02-parallelization-workflows.en.md)

---

Khi xây dựng các ứng dụng AI, bạn sẽ thường xuyên gặp những tác vụ thoạt nhìn có vẻ đơn giản nhưng lại trở nên phức tạp khi triển khai sao cho hiệu quả. Hãy cùng tìm hiểu một mô hình mạnh mẽ gọi là parallelization workflow (quy trình xử lý song song), giúp bạn chia nhỏ các tác vụ phức tạp thành những phần tập trung và dễ quản lý hơn.

## Vấn đề của các prompt đơn phức tạp

Hãy tưởng tượng bạn đang xây dựng một ứng dụng thiết kế vật liệu, nơi người dùng tải lên hình ảnh các bộ phận và nhận gợi ý về loại vật liệu phù hợp nhất để sử dụng. Phản xạ đầu tiên của bạn có thể là gửi hình ảnh đó cho Claude kèm theo một prompt đơn giản, yêu cầu Claude lựa chọn giữa kim loại, polymer, gốm (ceramic), composite, chất đàn hồi (elastomer) hoặc gỗ.

Dù cách tiếp cận này có thể hoạt động, bạn đang yêu cầu Claude xử lý một khối lượng công việc rất lớn chỉ trong một request duy nhất. Nếu không có các tiêu chí cụ thể cho từng loại vật liệu, kết quả trả về sẽ không đạt được độ tin cậy tối ưu.

Bạn có thể nghĩ đến việc cải thiện bằng cách đưa toàn bộ tiêu chí chi tiết của từng loại vật liệu vào chung một prompt khổng lồ. Tuy nhiên, điều này lại tạo ra một vấn đề mới: Claude phải cân nhắc tất cả các yếu tố khác nhau này cùng một lúc, dễ dẫn đến nhầm lẫn và cho ra kết quả kém tối ưu.

## Một cách tiếp cận tốt hơn: Xử lý song song (Parallelization)

Thay vì nhồi nhét mọi thứ vào một request duy nhất, bạn có thể tách tác vụ thành nhiều request chạy song song. Mỗi request tập trung đánh giá bộ phận đó cho một loại vật liệu riêng biệt với các tiêu chí chuyên sâu.

Cách hoạt động như sau:

- Gửi cùng một hình ảnh đến Claude nhiều lần đồng thời

- Mỗi request bao gồm các tiêu chí chuyên biệt cho một loại vật liệu (tiêu chí cho kim loại, tiêu chí cho polymer, tiêu chí cho gốm, v.v.)

- Claude đánh giá mức độ phù hợp của bộ phận với từng loại vật liệu một cách độc lập

- Thu thập toàn bộ kết quả phân tích và đưa vào bước tổng hợp cuối cùng

Ở bước cuối cùng, toàn bộ các kết quả phân tích riêng lẻ sẽ được gửi lại cho Claude cùng yêu cầu so sánh chúng và đưa ra đề xuất vật liệu cuối cùng.

## Cách thức hoạt động của quy trình xử lý song song

Mô hình xử lý song song tuân theo một cấu trúc đơn giản:

- Chia một tác vụ thành nhiều tác vụ con - Phân rã quyết định phức tạp thành các đánh giá chuyên biệt, có trọng tâm

- Chạy song song các tác vụ con - Thực thi đồng thời mọi đánh giá để xử lý nhanh hơn

- Tổng hợp các kết quả lại với nhau - Kết hợp các phân tích chuyên biệt thành một quyết định cuối cùng

- Các tác vụ con chạy song song không nhất thiết phải giống hệt nhau - Mỗi tác vụ có thể có prompt, bộ công cụ (tools) hoặc tiêu chí đánh giá chuyên biệt riêng

## Lợi ích của cách tiếp cận này

Quy trình xử lý song song mang lại nhiều ưu điểm quan trọng:

Tập trung sự chú ý: Claude có thể dồn sự tập trung vào một khía cạnh cụ thể tại một thời điểm thay vì phải cân bằng nhiều yếu tố cạnh tranh nhau cùng lúc. Điều này giúp phân tích sâu sát và chính xác hơn cho từng loại vật liệu.

Dễ dàng tối ưu hóa hơn: Bạn có thể cải thiện và kiểm thử prompt cho từng phần đánh giá vật liệu một cách độc lập. Nếu phần phân tích kim loại chưa đạt hiệu quả, bạn chỉ cần tinh chỉnh riêng prompt đó mà không làm ảnh hưởng đến các phần còn lại.

Khả năng mở rộng tốt hơn: Việc bổ sung thêm loại vật liệu mới để đánh giá rất đơn giản — bạn chỉ cần thêm một request song song mới. Bạn không phải viết lại các prompt hiện có hay lo ngại tiêu chí mới sẽ gây nhiễu các tiêu chí cũ.

Nâng cao độ tin cậy: Bằng cách chia nhỏ tác vụ phức tạp, bạn giảm tải nhận thức cho mô hình AI và nhận được các kết quả nhất quán, đáng tin cậy hơn.

## Khi nào nên sử dụng xử lý song song

Mô hình này phát huy hiệu quả khi bạn có một quyết định phức tạp có thể chia nhỏ thành các đánh giá độc lập. Hãy cân nhắc áp dụng trong những tình huống bạn yêu cầu AI xem xét nhiều tiêu chí, so sánh nhiều phương án, hoặc đưa ra quyết định liên quan đến nhiều lĩnh vực chuyên môn khác nhau.

Điểm mấu chốt là xác định được những tác vụ có thể tách rời một cách hợp lý — mỗi tác vụ con chạy song song cần có khả năng hoạt động độc lập và đóng góp một mảnh ghép phân tích riêng biệt vào quyết định cuối cùng.

---

## Phụ đề / Lời giảng Video

**[00:00]** Cảm ơn bạn. Hãy cùng xem xét một workflow khác. Lần này chúng ta sẽ thay đổi ứng dụng của mình một chút. Chúng ta vẫn yêu cầu người dùng kéo và thả hình ảnh của một bộ phận lên màn hình. Nhưng lần này, chúng ta sẽ trả về cho người dùng một bản phân tích, một báo cáo cho biết loại vật liệu tốt nhất để chế tạo bộ phận đó, dựa trên nhiều tiêu chí khác nhau. Để triển khai tính năng này, chúng ta có thể lấy hình ảnh do người dùng cung cấp và gửi cho Claude cùng một prompt ngắn. Trong prompt đó, chúng ta có thể yêu cầu Claude quyết định xem nên làm bộ phận này bằng kim loại, polymer, gốm hay vật liệu nào khác. Cách này có thể sẽ hoạt động, nhưng thực tế chúng ta đang đòi hỏi rất nhiều từ Claude chỉ với một prompt quá đơn giản như vậy. Chẳng hạn, chúng ta chưa hề cung cấp cho Claude bất kỳ yếu tố cân nhắc thực tế nào cần lưu ý khi chọn vật liệu. Vì thế, dù cách này có chạy được, kết quả thu về có thể sẽ không phải là tốt nhất.

**[00:46]** Vì vậy, một hướng cải tiến tự nhiên ở đây có lẽ là quay lại chỉnh sửa prompt này và bổ sung thêm thật nhiều chi tiết. Chẳng hạn như chỉ ra cho Claude các kịch bản khác nhau để đề xuất kim loại hoặc polymer, v.v. Kết quả là chúng ta sẽ có một prompt cực kỳ dài như thế này. Chúng ta đưa ra một số tiêu chí để quyết định khi nào dùng kim loại, rồi tiêu chí khi nào dùng polymer, rồi tiếp tục lặp lại với gốm, composite, chất đàn hồi, gỗ, v.v. Cuối cùng, chúng ta tạo ra một prompt khổng lồ dễ khiến Claude bị rối, vì nó phải thực hiện quá nhiều phân tích và xử lý cùng lúc trong một bước duy nhất. Do đó, cách này cũng có thể không mang lại kết quả tốt nhất. Hãy để tôi chỉ cho bạn một cách tiếp cận tốt hơn để triển khai tính năng này. Chúng ta có thể gửi một loạt request song song tới Claude ngay khi người dùng tải ảnh lên. Mỗi request riêng lẻ sẽ chứa một prompt chuyên biệt, hỏi Claude liệu chế tạo bộ phận này bằng kim loại, polymer, gốm hay composite có phải là lựa chọn tốt không. Nghĩa là ở mỗi request tách biệt, chúng ta chỉ hỏi Claude về mức độ phù hợp khi làm bộ phận đó bằng một loại vật liệu duy nhất. Với cách tiếp cận này, chúng ta

**[01:50]** có thể chuyên biệt hóa từng prompt cho từng loại vật liệu tương ứng. Và lúc này, Claude không cần phải bận tâm đến tất cả các loại vật liệu khác nhau đó nữa. Nó thực sự chỉ cần tập trung vào một loại vật liệu tại một thời điểm. Bây giờ, khi nhận lại các phản hồi từ Claude — tôi sẽ thay đổi cấu trúc sơ đồ này một chút để hiển thị gọn mọi thứ trên cùng một màn hình — chúng ta sẽ thu được những kết quả phân tích riêng lẻ này từ Claude. Mỗi kết quả sẽ cho biết mức độ phù hợp khi chế tạo bộ phận đang xét bằng kim loại, polymer, gốm, composite, v.v. Sau đó, chúng ta có thể lấy từng kết quả phân tích này đưa ngược lại vào Claude trong một request tiếp theo, và yêu cầu Claude xem xét từng kết quả để quyết định loại vật liệu cuối cùng nên sử dụng. Giờ đây, Claude không cần phải lo lắng về việc so sánh tất cả các loại vật liệu ngay từ đầu. Thay vào đó, nó chỉ cần xem xét những kết quả phân tích có vẻ triển vọng nhất.

**[02:37]** Đây là một ví dụ về parallelization workflow (quy trình xử lý song song). Ý tưởng đằng sau parallelization workflow là chúng ta lấy một tác vụ và chia nhỏ nó thành nhiều tác vụ con khác nhau. Mỗi tác vụ con này có thể chạy song song, tức là diễn ra cùng một lúc. Sau đó, chúng ta thu thập kết quả từ tất cả các tác vụ con đó và ghép chúng lại với nhau ở một bước tổng hợp (aggregator) cuối cùng. Trong trường hợp của chúng ta, bước tổng hợp chính là bước cuối cùng với Claude ngay tại đây. Chúng ta đã đưa kết quả của từng tác vụ song song vào bộ tổng hợp và Claude trả về cho ta đề xuất cuối cùng này. Workflow này mang lại nhiều lợi ích. Thứ nhất, nó cho phép Claude tập trung vào từng tác vụ một. Hãy nhớ lại cách tôi vừa đề cập lúc nãy, khi chúng ta đưa hình ảnh bộ phận ban đầu cho Claude kèm một prompt thật dài liệt kê tiêu chí của nhiều loại vật liệu khác nhau. Trong kịch bản đó, Claude rất dễ bị rối hoặc phân tâm khi phải cố gắng cân nhắc đồng thời tất cả ưu và nhược điểm của từng loại vật liệu.

**[03:28]** Lợi ích thứ hai là chúng ta có thể cải thiện và đánh giá (eval) các prompt được dùng bên trong từng tác vụ con một cách rất dễ dàng. Cuối cùng, luồng xử lý này nhìn chung có khả năng mở rộng rất tốt. Chúng ta có thể thêm vào các tác vụ con bổ sung bất cứ lúc nào nếu muốn mà không làm ảnh hưởng đến những tác vụ con khác đang được thực thi.

# 10.3 — Claude Code trong thực tế

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 10:** Ứng dụng của Anthropic - Claude Code và computer use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287805
- **Bản tiếng Anh gốc:** [`03-claude-code-in-action.en.md`](./03-claude-code-in-action.en.md)

---

Claude Code không chỉ là một công cụ viết code — nó được thiết kế để đồng hành cùng bạn trong suốt mọi giai đoạn của một dự án phần mềm. Hãy xem nó như một kỹ sư khác trong đội ngũ của bạn, có thể đảm nhận mọi việc từ thiết lập ban đầu đến triển khai và hỗ trợ.

## Lệnh /init

Khi bạn bắt đầu làm việc với Claude Code trên một dự án, việc đầu tiên bạn nên làm là chạy lệnh `/init`. Lệnh này yêu cầu Claude quét toàn bộ codebase để nắm được cấu trúc dự án, các gói phụ thuộc (dependencies), phong cách viết code và kiến trúc hệ thống.

Claude tổng hợp mọi thứ nó học được vào một tệp đặc biệt tên là `CLAUDE.md`. Tệp này sẽ tự động được đưa vào làm ngữ cảnh (context) trong mọi cuộc hội thoại sau đó, giúp Claude ghi nhớ những chi tiết quan trọng về dự án của bạn.

Bạn có thể có nhiều tệp CLAUDE.md cho các phạm vi khác nhau:

- Project - Được chia sẻ giữa tất cả các kỹ sư cùng làm việc trên dự án

- Local - Các ghi chú cá nhân của bạn, không được đưa vào git

- User - Được sử dụng xuyên suốt tất cả các dự án của bạn

Khi chạy `/init`, bạn có thể thêm các chỉ dẫn riêng cho những phần mà bạn muốn Claude tập trung vào. Tệp được tạo ra sẽ bao gồm các lệnh build, quy chuẩn viết code và các mẫu thiết kế đặc thù của dự án mà Claude cần tuân theo.

Bạn cũng có thể thêm nhanh ghi chú vào tệp CLAUDE.md bằng lệnh `#`. Ví dụ, nhập `# Always use descriptive variable names` sẽ mở lời nhắc để bạn thêm quy chuẩn này vào bộ nhớ project, local hoặc user.

## Các quy trình làm việc phổ biến

Claude hoạt động hiệu quả nhất khi bạn xem nó như một công cụ nhân rộng năng suất. Bạn cung cấp càng nhiều ngữ cảnh và cấu trúc rõ ràng, kết quả nhận được sẽ càng tốt. Dưới đây là quy trình hiệu quả nhất:

### Bước 1: Cung cấp ngữ cảnh cho Claude

Trước khi yêu cầu Claude xây dựng một tính năng mới, hãy xác định các tệp trong codebase có liên quan đến tính năng đó. Yêu cầu Claude đọc và phân tích các tệp này trước. Điều này cung cấp cho Claude ví dụ về phong cách viết code và các chức năng sẵn có mà nó có thể kế thừa để phát triển tiếp.

### Bước 2: Yêu cầu Claude lập kế hoạch giải pháp

Thay vì nhảy thẳng vào phần triển khai, hãy yêu cầu Claude suy nghĩ thấu đáo về bài toán và lập một kế hoạch. Chỉ dẫn cụ thể cho Claude là chưa viết bất kỳ dòng code nào vội — chỉ tập trung vào hướng tiếp cận và các bước cần thực hiện.

### Bước 3: Yêu cầu Claude triển khai giải pháp

Khi đã có một kế hoạch vững chắc, hãy yêu cầu Claude triển khai nó. Claude sẽ viết code dựa trên ngữ cảnh và phần lập kế hoạch mà bạn và nó đã thống nhất trước đó.

## Quy trình phát triển hướng kiểm thử (Test-Driven Development)

Để đạt kết quả tốt hơn nữa, bạn có thể áp dụng hướng tiếp cận phát triển hướng kiểm thử (test-driven):

- Cung cấp ngữ cảnh cho Claude - Tương tự như trước, cho Claude xem các tệp liên quan

- Yêu cầu Claude nghĩ ra các test case - Để Claude đề xuất các bài kiểm thử nhằm xác thực tính năng mới của bạn

- Yêu cầu Claude triển khai các bài kiểm thử đó - Chọn ra những bài kiểm thử phù hợp nhất và để Claude viết chúng

- Yêu cầu Claude viết code vượt qua các bài kiểm thử - Claude sẽ lặp đi lặp lại quá trình triển khai cho đến khi toàn bộ test đều pass

Cách tiếp cận này thường tạo ra mã nguồn chắc chắn hơn vì Claude có tiêu chí thành công rõ ràng để hướng tới.

## Ví dụ thực tế

Dưới đây là hình dung về cách các quy trình này vận hành trong thực tế. Giả sử bạn muốn thêm một công cụ chuyển đổi tài liệu vào một dự án sẵn có:

```
// First, ask Claude to read relevant files
> Read the math.py and document.py files

// Then ask for planning (not implementation)
> Plan to implement document_path_to_markdown tool:
1. Create a function that:
   - Takes a file path parameter
   - Validates the file exists
   - Determines file type from extension
   - Reads binary data from file
   - Leverages existing binary_document_to_markdown function
   - Returns markdown string
2. Add appropriate documentation
3. Register the tool with MCP server
4. Add tests

// Finally, ask for implementation
> Implement the plan
```

Sau đó, Claude sẽ tạo hàm, cập nhật các tệp cần thiết, viết bài kiểm thử và thậm chí chạy bộ kiểm thử (test suite) để xác minh mọi thứ hoạt động chính xác.

## Các lệnh bổ sung

Claude Code tích hợp một số lệnh hữu ích:

- `/clear` - Xóa lịch sử hội thoại và đặt lại ngữ cảnh

- `/init` - Quét codebase và tạo tài liệu CLAUDE.md

- `#` - Thêm ghi chú vào tệp CLAUDE.md của bạn

Claude cũng có thể xử lý các tác vụ phát triển thường nhật như stage và commit thay đổi lên git, chạy test và quản lý các gói phụ thuộc. Thay vì phải chuyển qua lại giữa trình soạn thảo code và terminal, bạn có thể yêu cầu Claude xử lý các tác vụ này trong khi bạn tập trung vào bức tranh tổng thể.

Chìa khóa thành công với Claude Code là ghi nhớ rằng nó được thiết kế để trở thành một cộng sự phối hợp cùng bạn, chứ không chỉ là một công cụ sinh code. Bạn cung cấp càng nhiều ngữ cảnh và cấu trúc, Claude càng hỗ trợ bạn xây dựng và bảo trì dự án hiệu quả hơn.

#### Tải xuống

- [app_starter.zip](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287805) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Để giúp bạn có trải nghiệm thực hành trực tiếp với Claude Code, tôi đã tạo một dự án nhỏ để chúng ta cùng làm việc. Bạn có thể tìm thấy mã nguồn của dự án này trong tệp zip đính kèm theo bài giảng. Tôi khuyến khích bạn tải tệp zip này về, giải nén nội dung, rồi mở trình soạn thảo code của bạn ngay bên trong thư mục dự án mới này. Tôi đã mở sẵn dự án trong trình soạn thảo của mình rồi. Sau khi mở dự án, có thể bạn sẽ muốn xem qua nội dung bên trong và thực hiện một vài bước thiết lập được mô tả trong tệp ReadMe. Nhưng trước khi làm vậy, có một điều quan trọng tôi muốn bạn hiểu về Claude Code. Claude Code không phải là một công cụ chỉ dùng để viết code cho bạn. Tất nhiên nó hoàn toàn có thể làm điều đó, nhưng đó không phải là giá trị duy nhất của Claude Code. Thay vào đó, bạn nên xem Claude Code như một kỹ sư khác đang cùng làm việc trên dự án này với mình. Mọi tác vụ mà bạn thường làm trong một dự án thông thường đều có thể giao phó hoàn toàn cho Claude. Điều này bao gồm mọi thứ từ thiết lập dự án ban đầu, thiết kế tính năng mới, cho đến triển khai và hỗ trợ vận hành.

**[00:58]** Trong suốt quá trình thực hiện dự án này, chúng ta sẽ tận dụng Claude rất nhiều để hỗ trợ qua từng bước. Chúng ta sẽ dùng Claude để thiết lập dự án, lập kế hoạch cho một tính năng mới, viết test và viết code; sau đó, trên một dự án hơi khác một chút, tôi sẽ chỉ cho bạn cách dùng Claude Code để tự động phát hiện và sửa lỗi trong môi trường production. Vậy hãy bắt đầu thôi. Quay lại trình soạn thảo code, tôi sẽ mở terminal và khởi chạy Claude Code ngay trong đó bằng lệnh Claude. Khi giao diện đã mở, tôi sẽ đưa ra chỉ thị đầu tiên cho Claude. Tôi sẽ yêu cầu nó đọc nội dung của tệp ReadMe và làm theo các hướng dẫn thiết lập được liệt kê bên trong đó — tức là đọc tệp ReadMe và thực thi các bước cài đặt có trong tệp. Sau đó, Claude sẽ sử dụng nhiều công cụ khác nhau để đọc tệp và chạy một loạt các lệnh. Nó sẽ tạo một môi trường ảo (virtual environment) mới, kích hoạt môi trường đó và cài đặt một số gói phụ thuộc. Khi hoàn tất, chúng ta sẽ chạy một lệnh giúp Claude hiểu rõ hơn về dự án của mình. Chúng ta sẽ làm điều đó bằng cách chạy lệnh init. Đây là một lệnh mà chúng ta sẽ thực thi ngay bên trong

**[02:02]** chính Claude Code. Khi bạn chạy lệnh này, Claude sẽ tự động quét codebase để nắm được kiến trúc tổng thể của dự án, phong cách viết code, v.v. Sau khi hoàn tất, Claude sẽ ghi toàn bộ những gì nó tìm hiểu được vào một tệp đặc biệt tên là Claude.MD. Bất cứ khi nào chúng ta chạy lại Claude trong tương lai, tệp này sẽ tự động được đưa vào làm ngữ cảnh. Và để bạn nắm thêm, có ba loại tệp Claude khác nhau: Project, Local và User. Chúng ta sẽ thấy nhắc đến các loại này trong ít phút nữa, và khi đó ta sẽ bàn kỹ hơn về vai trò của từng loại. Bất cứ khi nào bạn chạy lệnh init này, bạn cũng có thể truyền thêm các chỉ dẫn riêng về những phần bạn muốn Claude tập trung vào. Hãy thử ngay bây giờ xem nó tạo ra gì cho dự án của chúng ta nhé. Tôi sẽ chạy lệnh init, và đồng thời truyền vào một số hướng dẫn cụ thể. Tôi sẽ yêu cầu Claude bổ sung các ghi chú chi tiết về việc định nghĩa các MCP tool. Khi mọi thứ xong xuôi, tôi sẽ xem qua tệp Claude.MD vừa được tạo. Đây chính là bản tóm tắt những gì Claude hiểu về codebase của chúng ta. Ở phần đầu, nó sẽ liệt kê một số lệnh quan trọng mà nó có thể cần chạy sau này. Chúng ta cũng sẽ thấy danh sách tổng hợp về phong cách viết code đã dùng bên trong

**[03:07]** dự án. Và đúng như tôi đã yêu cầu riêng, nó cũng bao gồm một số thông tin về việc định nghĩa các MCP tool. Như tôi đã đề cập cách đây ít phút, file này sẽ được đưa vào làm ngữ cảnh cho Claude trong mọi yêu cầu tiếp theo mà chúng ta thực hiện sau này. Tất nhiên, dự án sẽ thay đổi theo thời gian. Chúng ta có thể thay đổi coding style hoặc bổ sung thêm một số câu lệnh mới. Nếu điều đó xảy ra, bạn có thể chỉnh sửa file này thủ công một cách rất dễ dàng, hoặc chọn chạy lại lệnh init. Khi chạy lại lệnh này, Claude sẽ cập nhật nội dung của file Claude MD. Cuối cùng, như một lối tắt nhỏ rất tiện lợi, bạn có thể gõ dấu thăng (`#`) rồi nhập một ghi chú cụ thể nào đó mà bạn muốn nối thêm vào nội dung của file này. Nhờ vậy, bạn có thể dùng cách này để đưa ra những chỉ dẫn nhỏ rất cụ thể cho Claude, và chúng sẽ được đính kèm trong mọi yêu cầu về sau. Chẳng hạn với tôi, tôi có thể thêm một chỉ dẫn đại loại như: luôn áp dụng đúng kiểu dữ liệu (type) cho các tham số hàm.

**[04:01]** Và khi chạy lệnh đó, hệ thống sẽ hỏi tôi muốn thêm ghi chú nhỏ này vào đâu. Đây là lúc bạn thấy các tùy chọn Project Local và User memory xuất hiện. Trong trường hợp của tôi, đây là ghi chú mà tôi muốn chia sẻ với tất cả mọi người cùng làm việc trên dự án này, nên tôi sẽ thêm nó vào Project memory. Sau khi thêm xong, tôi có thể kiểm tra lại nội dung file Claude.md của mình; ở đâu đó trong mục Code Style hoặc có lẽ ở ngay cuối file, tôi sẽ thấy ghi chú mình vừa thêm. Đến lúc này, chúng ta đã thêm một file mới vào dự án, và dự án này đang được quản lý bằng Git. Thông thường, bạn sẽ mở terminal, stage file mới vừa tạo vào Git rồi commit các thay đổi đó. Chúng ta hoàn toàn có thể tự làm thủ công, nhưng sẽ nhanh hơn nhiều nếu nhờ Claude làm giúp. Vì vậy, tôi sẽ yêu cầu Claude stage và commit toàn bộ các thay đổi.

**[04:46]** Claude sau đó sẽ xem xét toàn bộ các thay đổi chúng ta đã thực hiện trên codebase, viết một commit message mô tả rõ ràng rồi commit các file đó. Tiếp theo, tôi muốn giới thiệu cho bạn một số kỹ thuật giúp tăng hiệu quả của Claude khi viết code. Chúng ta sẽ thêm một tính năng mới vào dự án này. Nhắc lại một chút, đây là một MCP server rất nhỏ và rất đơn giản. Chúng ta sẽ yêu cầu Claude bổ sung một tool mới vào server để đọc tài liệu Word hoặc file PDF rồi chuyển đổi nội dung sang Markdown. Tất nhiên, bạn hoàn toàn có thể chỉ cần gõ thẳng yêu cầu cho Claude, đại loại như: tạo một tool chuyển đổi tài liệu Word và file PDF sang Markdown. Nhưng trước khi làm vậy, tôi muốn bạn biết rằng chúng ta có thể nâng cao hiệu quả của Claude lên đáng kể chỉ bằng cách đầu tư thêm một chút công sức. Hãy để tôi chỉ cho bạn cách làm.

**[05:31]** Hãy xem Claude Code như một công cụ khuếch đại nỗ lực (effort multiplier). Nếu bạn đầu tư thêm một chút công sức vào cách điều hướng Claude, kết quả nhận lại sẽ tốt hơn rõ rệt. Tôi sẽ giới thiệu cho bạn hai quy trình làm việc (workflow) khác nhau — tức hai cách khác nhau để hướng dẫn Claude tiếp cận một tác vụ. Cả hai quy trình này đều đòi hỏi bạn bỏ ra một chút công sức ban đầu, nhưng đổi lại chúng giúp Claude xử lý được những bài toán phức tạp hơn rất nhiều. Trong quy trình đầu tiên, chúng ta sẽ đi qua ba bước tách biệt. Đầu tiên, bạn xác định một số phần trong codebase mà bạn biết là có liên quan đến tính năng mình đang muốn xây dựng, sau đó yêu cầu Claude đọc và phân tích cụ thể các file đó. Thứ hai, bạn mô tả cho Claude về tính năng muốn xây dựng và yêu cầu Claude lên kế hoạch giải pháp — tức các bước cụ thể để triển khai tính năng hoặc giải quyết vấn đề bạn đặt ra. Và cuối cùng, sau khi Claude đã hoàn tất bước lập kế hoạch, bạn mới yêu cầu Claude thực sự triển khai các giải pháp đó. Hãy để tôi minh họa cách làm này cho đúng tính năng thêm mới tool chuyển đổi tài liệu của chúng ta. Trước tiên, tôi sẽ rà soát codebase của mình để xác định các file liên quan. Bạn sẽ thấy có một thư mục Tools,

**[06:35]** và bên trong đó có file Math.py. Đây là một ví dụ về một tool đã được xây dựng hoàn chỉnh. Vì vậy, file này rất hữu ích cho tính năng chúng ta đang muốn làm, đơn giản vì nó giúp Claude hình dung rõ hơn cách viết một tool chuẩn. Thứ hai, chúng ta có thể yêu cầu Claude xem qua file document.py, nơi có sẵn một hàm rất hữu ích là binary document to markdown. Hàm này nhận vào dữ liệu nhị phân (binary data) và chuyển đổi nó sang Markdown. Như vậy, khi bảo Claude đọc các file này, Claude sẽ nắm được trước hết là cách tạo một tool, và sau đó là cách thực hiện việc chuyển đổi. Vậy nên tôi sẽ nhập chỉ dẫn cho Claude và yêu cầu nó chỉ đọc nội dung của những file đó.

**[07:16]** Tiếp theo, tôi sẽ yêu cầu Claude lập kế hoạch triển khai một tool mới tên là Document Path to Markdown — tool này sẽ nhận vào đường dẫn tới một file PDF hoặc tài liệu Word, đọc file, chuyển đổi nội dung sang Markdown và trả về kết quả. Tôi cũng sẽ dặn rõ Claude rằng lúc này chỉ cần lên kế hoạch cho tính năng chứ chưa viết bất kỳ dòng code nào. Phản hồi lại, Claude sẽ đưa ra một bản kế hoạch khá chi tiết, đi qua từng bước cần thiết để triển khai toàn bộ tính năng này. Cuối cùng, tôi sẽ yêu cầu Claude thực thi kế hoạch đó. Trước tiên, Claude cập nhật file document.py — điều này hoàn toàn chính xác. Sau đó, nó cập nhật file main.py — cũng rất chuẩn. Và cuối cùng, nó sẽ viết một bài kiểm thử (test) cho tool mới này.

**[07:55]** Tiếp theo, Claude sẽ chạy bộ kiểm thử (test suite) để đảm bảo bài test thực sự pass. Bạn sẽ nhận thấy trong thông báo tóm tắt, Claude cũng cho tôi biết rằng nó đã bổ sung thêm phần xử lý lỗi cho các trường hợp file không tồn tại hoặc định dạng file không được hỗ trợ — một bổ sung rất hợp lý, dù tôi không hề yêu cầu rõ điều đó trong phần mô tả tính năng. Bây giờ, tôi muốn giới thiệu cho bạn một cách khác để yêu cầu Claude triển khai tính năng này. Trước khi trình bày phương án thay thế đó, tôi sẽ bảo Claude loại bỏ toàn bộ đoạn code vừa viết bằng cách stash các thay đổi này lại. Giờ thì tôi đã quay về trạng thái sạch ban đầu, không còn bất cứ thứ gì liên quan đến tính năng mới vừa triển khai. Kỹ thuật thứ hai mà chúng ta sẽ khám phá là quy trình phát triển hướng kiểm thử (test-driven development workflow).

**[08:35]** Một lần nữa, cách này đòi hỏi bạn bỏ thêm chút công sức ngay từ đầu, nhưng nó làm tăng hiệu quả của Claude lên vượt bậc. Với quy trình này, trước hết chúng ta vẫn yêu cầu Claude xem qua các ngữ cảnh liên quan. Sau đó, trước khi viết bất kỳ đoạn code nào, chúng ta yêu cầu Claude nghĩ ra một số kịch bản test khác nhau có thể viết cho tính năng của mình. Kế tiếp, bạn chọn ra những bài test sát sườn nhất và yêu cầu Claude triển khai chúng. Cuối cùng, khi đã có sẵn các bài test hoàn chỉnh, chúng ta mới yêu cầu Claude viết giải pháp và chỉnh sửa code cho đến khi toàn bộ test đều pass. Hãy để tôi cho bạn thấy cách tiếp cận này diễn ra thế nào trên chính tính năng đó — xây dựng một tool đọc tài liệu từ ổ cứng và chuyển đổi nội dung sang Markdown. Đầu tiên, tôi sẽ chạy lệnh `/clear`. Lệnh này sẽ xóa lịch sử hội thoại của tôi với Claude, về cơ bản là đặt lại (reset) ngữ cảnh của nó. Trong trường hợp này, tôi làm vậy chỉ để Claude không "nhìn bài" từ giải pháp trước đó. Sau đó, tôi sẽ yêu cầu Claude đọc lại hai file liên quan kia một lần nữa.

**[09:32]** Tiếp theo, tôi sẽ đưa ra các chỉ dẫn thật rõ ràng để Claude nghĩ ra những bài test giúp đánh giá tính năng mới mà chúng ta muốn xây dựng. Một lần nữa, tôi dặn cụ thể là chưa viết bất kỳ dòng code nào vội. Những gợi ý nhận lại thực sự rất chất lượng. Lúc này, tôi chưa muốn bận tâm đến các bài test 6, 7 và 8 vì chúng hơi chuyên sâu quá mức so với những gì chúng ta đang làm hiện tại. Vì vậy, tôi sẽ yêu cầu Claude chỉ triển khai các bài test từ một đến năm. Bây giờ, chúng ta chuyển sang bước cuối cùng: yêu cầu Claude viết code sao cho các bài test này pass. Tuyệt vời, tất cả các bài test đều đã pass. Trước khi chuyển sang phần tiếp theo, tôi chỉ muốn nhắc lại với bạn một lần nữa rằng Claude Code thực sự là một công cụ khuếch đại nỗ lực. Bạn có thể đưa ra những chỉ dẫn rất đơn giản và Claude vẫn sẽ làm hết sức mình; nhưng bạn có thể nâng cao hiệu quả của Claude lên đáng kể nếu chủ động đầu tư thêm một chút công sức từ phía mình.

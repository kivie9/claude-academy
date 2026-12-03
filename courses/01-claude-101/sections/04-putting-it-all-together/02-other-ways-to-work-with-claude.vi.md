# 4.2 — Các cách khác để làm việc với Claude

- **Khóa học:** Claude 101 · **Chương 4:** Tổng hợp và vận dụng
- **Link bài học gốc:** https://academy.claude.com/courses/claude-101/other-ways-to-work-with-claude
- **Bản tiếng Anh gốc:** [`02-other-ways-to-work-with-claude.en.md`](./02-other-ways-to-work-with-claude.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Khả dụng
> Claude Design trong các cuộc hội thoại hiện có mặt trên mọi gói, bao gồm cả gói Free. Ở gói Team, quản trị viên có thể tắt tính năng này; ở gói Enterprise, quản trị viên quản lý tính năng này tại Organization settings > Artifacts. Không gian độc lập claude.ai/design có phần cài đặt riêng. Bài học "Tạo nội dung với Artifacts" sẽ hướng dẫn cách công cụ này kết hợp cùng Claude Slides và Claude Docs.
> Cài đặt
> Claude for Outlook được cài đặt từ trang danh sách riêng trên Microsoft AppSource. Xem Claude for Outlook để biết các bước thực hiện.
> Lưu ý quan trọng
> Claude in Chrome có mặt trên tất cả các gói trả phí (Pro, Max, Ultra, Team và Enterprise); tính năng này không có trên gói Free. Trên các gói Team và Enterprise, quản trị viên có thể bật hoặc tắt tiện ích cho toàn tổ chức và giới hạn các trang web được phép truy cập. Anthropic khuyến nghị chỉ dùng tiện ích này cho các tác vụ ít rủi ro trên những trang web đáng tin cậy. Tần suất Claude hỏi xin phép trước khi hành động phụ thuộc vào chế độ cấp quyền bạn chọn, và nếu bạn bỏ qua mọi bước phê duyệt thì Claude sẽ không tạm dừng để hỏi. Tiện ích không thể truy cập một số loại trang web có rủi ro cao. Xem bài viết Sử dụng Claude in Chrome an toàn.

## Bạn sẽ học được gì

*Thời gian ước tính: 17 phút*

Sau khi hoàn thành bài học này, bạn sẽ có thể:

- Hiểu rõ khi nào nên sử dụng Claude Code, Claude Tag, Claude Design, Claude for Microsoft 365 và Claude in Chrome

Như đã đề cập ở đầu khóa học, Claude là một trí tuệ nhân tạo. [Claude.ai](https://Claude.ai) chỉ là một trong nhiều cách để bạn làm việc cùng Claude.

Claude còn được tích hợp vào nhiều công cụ chuyên biệt được thiết kế để đồng hành ngay trong môi trường bạn đang làm việc. Bài học này giới thiệu các phương thức làm việc bổ sung với Claude, mỗi công cụ được tối ưu riêng cho từng quy trình và trường hợp sử dụng cụ thể.

## Claude Code

Claude Code là một công cụ lập trình tự chủ (agentic coding) hoạt động ngay tại nơi bạn làm việc — trong terminal, IDE, trình duyệt hoặc thậm chí trong Slack. Công cụ này hiểu rõ codebase của bạn, thực thi các câu lệnh và xử lý toàn bộ quy trình phát triển phần mềm thông qua ngôn ngữ tự nhiên.

**Khi nào nên dùng Claude Code:**

- Bạn muốn xây dựng tính năng bằng cách mô tả yêu cầu bằng ngôn ngữ tự nhiên, để Claude viết mã nguồn, chạy test và tạo commit

- Bạn cần gỡ lỗi (debug) bằng cách dán thông báo lỗi để Claude phân tích codebase, xác định nguyên nhân và sửa lỗi

- Bạn đang tìm hiểu một codebase mới lạ và muốn đặt câu hỏi về cách các thành phần phối hợp với nhau

- Bạn muốn tự động hóa các tác vụ lặp đi lặp lại như sửa lỗi lint, giải quyết merge conflict hoặc viết release notes

- Bạn thích làm việc ngay trong terminal song song với IDE và bộ công cụ phát triển sẵn có, thay vì phải chuyển sang một giao diện tách biệt

## Claude Tag

Claude Tag đưa Claude trực tiếp vào Slack, cho phép bạn nhận hỗ trợ ngay trong các channel và thread hoặc đưa ngữ cảnh từ Slack vào cuộc hội thoại với Claude — chỉ cần gắn thẻ (tag) Claude trong bất kỳ thread nào.

**Khi nào nên dùng [Claude Tag](https://claude.com/product/tag):**

- Bạn muốn soạn thảo câu trả lời tin nhắn, tóm tắt các thread dài hoặc phân tích các cuộc thảo luận phức tạp mà không cần rời khỏi Slack

- Bạn cần chuẩn bị cho cuộc họp bằng cách nhờ Claude tổng hợp các cuộc trao đổi liên quan và tài liệu được chia sẻ trong workspace

- Bạn mới gia nhập một nhóm và muốn nhanh chóng nắm bắt các dự án đang triển khai thông qua lịch sử channel

- Bạn muốn giao trực tiếp các tác vụ lập trình ngay từ một bug report hoặc thảo luận tính năng — chỉ cần tag Claude, công cụ sẽ khởi chạy một phiên Claude Code sử dụng ngữ cảnh xung quanh đó

- Bạn cần tra cứu nhanh thông tin về xu hướng ngành, khái niệm kỹ thuật hoặc dữ liệu nội bộ công ty ngay giữa cuộc trò chuyện

## Claude Design

Claude Design biến ý tưởng thành giao diện hoạt động thực tế. Bạn chỉ cần mô tả yêu cầu bằng ngôn ngữ tự nhiên — hoặc bắt đầu từ bản phác thảo hay ảnh chụp màn hình — và Claude sẽ tạo một prototype tương tác dưới dạng artifact để bạn chỉnh sửa trực tiếp, chia sẻ với nhóm hoặc chuyển giao cho Claude Code triển khai. Công cụ này hoạt động trong mọi cuộc hội thoại với Claude, trong thẻ Artifacts, và đồng thời có một không gian chuyên biệt tại claude.ai/design.

**Khi nào nên dùng Claude Design:**

- Bạn muốn đi từ mô tả văn bản, bản phác thảo hoặc ảnh tham chiếu đến một UI prototype hoạt động được mà không cần viết code

- Bạn đang thăm dò các hướng thiết kế và muốn tạo nhanh nhiều phương án để so sánh

- Bạn cần tinh chỉnh bố cục, nội dung chữ hoặc tương tác mà không cần sửa markup — thao tác trực tiếp trên canvas, qua bình luận hoặc bằng cách yêu cầu Claude (bài học "Tạo nội dung với Artifacts" sẽ giải thích chi tiết cơ chế này)

- Bạn muốn tạo prototype sử dụng đúng design system của nhóm, đảm bảo sản phẩm bàn giao khớp với những gì đội ngũ kỹ sư sẽ xây dựng

Khả dụng

Claude Design trong các cuộc hội thoại đang ở giai đoạn beta và khả dụng trên các gói trả phí (Pro, Max, Team và Enterprise). Trên gói Pro và Max, tính năng này được bật mặc định. Trên gói Team, tính năng được bật mặc định và quản trị viên có thể tắt. Trên gói Enterprise, quản trị viên bật tính năng tại Organization settings > Artifacts. Không gian độc lập claude.ai/design có phần cài đặt riêng. Bài học "Tạo nội dung với Artifacts" sẽ trình bày cách công cụ này kết hợp cùng Claude Slides và Claude Docs.

## Claude for Excel

Claude for Excel tích hợp Claude trực tiếp vào Microsoft Excel dưới dạng thanh bên (sidebar), giúp bạn phân tích, tìm hiểu và chỉnh sửa bảng tính thông qua hội thoại.

**Khi nào nên dùng Claude for Excel:**

- Bạn đang làm việc với một workbook phức tạp có nhiều tab và muốn hiểu cách các công thức hoặc luồng tính toán cụ thể vận hành xuyên suốt các sheet

- Bạn cần cập nhật các giả định hoặc dữ liệu đầu vào trong mô hình mà vẫn giữ nguyên cấu trúc phụ thuộc và liên kết giữa các công thức

- Bạn đang xử lý các lỗi bảng tính như #REF!, #VALUE! hoặc tham chiếu vòng (circular reference) và muốn Claude truy tìm tận gốc nguyên nhân cũng như đề xuất cách khắc phục

- Bạn muốn tạo bảng tính mới hoặc điền dữ liệu vào các mẫu (template) có sẵn mà vẫn đảm bảo cấu trúc công thức chuẩn xác

- Bạn cần tạo nhanh pivot table hoặc biểu đồ để trực quan hóa dữ liệu

## Claude for PowerPoint

Claude for PowerPoint đưa Claude vào Microsoft PowerPoint dưới dạng thanh bên, giúp bạn soạn thảo, chỉnh sửa và tái cấu trúc bài thuyết trình qua hội thoại mà vẫn giữ nguyên template và phong cách nhận diện thương hiệu sẵn có.

**Khi nào nên dùng Claude for PowerPoint:**

- Bạn muốn chuyển dàn ý, tài liệu hoặc ghi chú thành bộ slide nháp đầu tiên mà không cần tự tay dựng từng slide

- Bạn cần viết lại hoặc cô đọng nội dung trên slide — rút gọn gạch đầu dòng, bổ sung ghi chú cho người trình bày (speaker notes) hoặc điều chỉnh giọng văn phù hợp với từng đối tượng khán giả

- Bạn đang tái cấu trúc một bộ slide có sẵn và cần hỗ trợ sắp xếp lại các phần, tách slide quá dày chữ hoặc gộp các slide trùng lặp nội dung

- Bạn muốn áp dụng định dạng đồng nhất cho toàn bộ bài thuyết trình — từ tiêu đề, kiểu gạch đầu dòng đến bố cục — mà không phải chỉnh sửa thủ công từng slide

- Bạn muốn nhận gợi ý trực quan nhanh cho một slide, chẳng hạn như bố cục hoặc loại biểu đồ nào phù hợp nhất với luận điểm bạn đang trình bày

## Claude for Word

Claude for Word tích hợp Claude vào Microsoft Word dưới dạng thanh bên, cho phép bạn soạn thảo, chỉnh sửa và tái cấu trúc chính tài liệu đang mở — làm việc trực tiếp với các thay đổi được theo dõi (tracked changes) và bình luận (comments), đồng thời lấy ngữ cảnh từ các nguồn đã kết nối để làm cơ sở cho nội dung bạn viết.

**Khi nào nên dùng Claude for Word:**

- Bạn muốn biến dàn ý hoặc ghi chú sơ bộ thành bản nháp đầu tiên có cấu trúc chặt chẽ dựa trên template của nhóm

- Bạn cần biên tập lại một phần nội dung — làm câu văn súc tích hơn, điều chỉnh giọng văn cho một nhóm độc giả cụ thể hoặc sắp xếp lại bố cục — ngay trong tài liệu đang mở

- Bạn đang phản hồi các bình luận của người duyệt và xử lý tracked changes, cần hỗ trợ giải quyết từng điểm ngay tại chỗ

- Bạn muốn bản nháp bám sát các tài liệu nguồn đã kết nối, giúp mọi nhận định trong văn bản đều có thể truy ngược về nguồn gốc ban đầu

## Claude for Outlook

Claude for Outlook đưa Claude vào hộp thư đến dưới dạng thanh bên, giúp bạn phân loại email, soạn thư trả lời dựa trên ngữ cảnh từ các chuỗi thư liên quan và lịch làm việc, cũng như tóm tắt một chuỗi email dài thành bản tổng hợp rõ ràng hoặc danh sách các bước tiếp theo.

Khả dụng

Claude for Outlook hiện đang ở giai đoạn beta và được cài đặt tách biệt với các add-in Microsoft 365 khác. Xem [Claude for Outlook](https://support.claude.com/en/articles/14855664-use-claude-for-outlook) để biết hướng dẫn cài đặt.

## Claude in Chrome

Claude in Chrome là một tiện ích mở rộng (browser extension) bổ sung Claude dưới dạng thanh bên trên Google Chrome. Tiện ích này có thể quan sát những gì bạn đang làm và thực hiện thao tác trực tiếp ngay trong trình duyệt.

**Khi nào nên dùng Claude in Chrome:**

- Bạn muốn tóm tắt bài viết, tài liệu nghiên cứu hoặc trang web ngay trong lúc duyệt web

- Bạn cần hỗ trợ soạn thảo email phản hồi hoặc quản lý hộp thư đến

- Bạn phải điền các biểu mẫu lặp đi lặp lại và muốn tự động hóa quy trình này

- Bạn muốn kiểm thử tính năng trang web hoặc điều hướng qua các quy trình nhiều bước mà không cần tự tay nhấp chuột từng bước một

- Bạn cần một trợ lý duyệt web duy trì được ngữ cảnh khi chuyển qua lại giữa các tab và tác vụ. Điều này đặc biệt hữu ích khi lấy ngữ cảnh từ các công cụ nội bộ đặc thù, hệ thống CRM hoặc dashboard.

Lưu ý quan trọng

Claude in Chrome đã được phát hành rộng rãi. Tiện ích được bật mặc định trên các gói Pro, Max và Team; trên gói Enterprise, tiện ích tắt mặc định cho đến khi quản trị viên tổ chức bật lên. Tiện ích không khả dụng trên gói Free. Anthropic khuyến nghị sử dụng cho các tác vụ ít rủi ro trên những trang web đáng tin cậy. Tiện ích sẽ xin phép trước khi thực hiện các hành động rủi ro cao như mua hàng hoặc chia sẻ dữ liệu cá nhân, và một số nhóm trang web nhất định (dịch vụ tài chính, nội dung người lớn) bị chặn theo mặc định.

## Tóm tắt

Mỗi công cụ trên mở rộng năng lực của Claude vào đúng môi trường làm việc chuyên biệt của bạn:

| Công cụ | Phù hợp nhất cho | Nơi hoạt động |

| Claude.ai | Tác vụ tổng quát, nghiên cứu, viết lách, phân tích, tạo tệp | Ứng dụng web, máy tính và di động |

| Claude Code | Phát triển phần mềm, điều hướng codebase, quy trình git | Terminal/dòng lệnh, IDE hoặc trình duyệt |

| Claude Cowork | Tác vụ phức tạp nhiều bước: tóm tắt nghiên cứu, tạo tài liệu, sắp xếp tệp, phân tích dữ liệu | Máy tính (cùng web và di động ở bản beta trên các gói đủ điều kiện) |

| Claude Tag | Cộng tác nhóm, chuẩn bị cuộc họp, trả lời nhanh theo ngữ cảnh | Không gian làm việc Slack |

| Claude Design | Tạo prototype giao diện (UI), khám phá thiết kế, tạo mockup bám sát design system | Mọi cuộc hội thoại với Claude (gói trả phí), cùng với claude.ai/design |

| Claude for Microsoft 365 | Chỉnh sửa trực tiếp tại chỗ và giữ ngữ cảnh xuyên suốt các tài liệu | Thanh bên (sidebar) của Excel, PowerPoint, Word và Outlook |

| Claude in Chrome | Nghiên cứu web, quản lý email, tự động hóa trình duyệt | Thanh bên trình duyệt Chrome |

## Bước tiếp theo

Tổng kết khóa học với phần tóm tắt ngắn gọn và bài kiểm tra để nhận huy hiệu hoàn thành khóa học mà bạn có thể chia sẻ trên LinkedIn cũng như với đội ngũ của mình.

---

## Phụ đề / Lời giảng Video

Video của bài học này không có lời thuyết minh (chỉ có phần trình diễn màn hình kèm âm thanh nền).

Đây là Claude for Excel. Có thể bạn đã quen thuộc với Claude trong những ngữ cảnh khác. Claude có ứng dụng di động, ứng dụng máy tính, trang web Claude.ai và cả Claude Code. Tuy nhiên, Claude cũng có mặt ngay trong môi trường mà bạn sử dụng nhiều nhất: bên trong các bảng tính Excel của bạn. Hôm nay, tôi muốn cho bạn xem trải nghiệm đó trông như thế nào.

Ở đây tôi có một kế hoạch nhân sự (headcount plan) của bộ phận HR. Giả sử bạn vừa tiếp quản mô hình lập kế hoạch nhân sự này từ một đồng nghiệp. File có rất nhiều tab, các công thức liên kết khắp nơi và bạn cần nhanh chóng nắm bắt nó. Nhưng thay vì bấm qua từng trang tính để tự ghép nối thông tin, hãy cứ hỏi thẳng Claude.

Việc đầu tiên tôi sẽ làm là mở Claude từ góc trên bên phải. Tôi sẽ phóng to cửa sổ lên một chút để chúng ta dễ nhìn hơn, rồi bắt đầu đặt câu hỏi cho nó. Câu hỏi đầu tiên ở đây chỉ đơn thuần là để nắm ngữ cảnh: hãy giải thích tổng quan bảng tính này giúp tôi — mỗi tab chứa nội dung gì và chúng liên kết với nhau như thế nào?

Và bạn sẽ thấy Claude bắt đầu khám phá bảng tính. Nó không chỉ liệt kê các tab mà còn giải thích luồng dữ liệu. Nó đọc toàn bộ nội dung và hiểu cách mọi thứ liên kết với nhau. Như bạn thấy ở đây, nó chỉ ra rằng tab assumptions là nơi nhập các dữ liệu đầu vào trung tâm tác động đến mô hình. Phần này sau đó liên kết sang tab headcount, rồi cấp dữ liệu cho compensation và cuối cùng tổng hợp vào tab summary. Chỉ trong vài giây, bạn đã hiểu cách toàn bộ mô hình vận hành. Đây chính xác là kiểu phân tích mà bạn có thể nhận được từ chính người tạo ra mô hình ban đầu, nhưng ở đây Claude thực hiện điều đó giúp bạn ngay trong ngữ cảnh làm việc của mình.

Bây giờ bạn có thể thấy một điểm thú vị vừa xuất hiện. Nó đã tìm thấy một lỗi: có lỗi tham chiếu (ref error) trong tab headcount. Chúng ta có thể chuyển sang tab headcount ở đây để xem thử. Đúng vậy, có ít nhất một, thậm chí vài lỗi ref tại đây. Lỗi đầu tiên nằm ở ô E15. Claude đang đề nghị kiểm tra và sửa các tham chiếu bị lỗi dây chuyền trong toàn bộ bảng tính này. Hãy làm điều đó ngay.

Chúng ta sẽ nói với Claude rằng có một lỗi tham chiếu (ref error) ở ô E15 trong tab headcount, nhờ nó chẩn đoán và khắc phục. Claude sẽ lần theo dấu vết của lỗi. Từ bước phân tích ban đầu, nó đã nắm được khá nhiều ngữ cảnh cụ thể, nên giờ nó có thể thấy ngay vấn đề đang xảy ra là gì và hiểu rõ nguyên nhân gây hỏng.

Lúc này, nó đưa ra cho bạn các lựa chọn. Nó gợi ý rằng giải pháp nên làm là thay công thức bằng 0, ngoài ra còn có những cách khác: bạn có thể đặt thành 1 nếu dự định tuyển thêm người, hoặc nhập một giá trị khác do bạn chỉ định. Trong trường hợp này, tôi sẽ bảo Claude tự đưa ra phán đoán tốt nhất. Tôi hoàn toàn có thể trả lời cụ thể là 0, 1 hay một giá trị khác, nhưng lần này tôi muốn xem Claude sẽ xử lý ra sao. Claude tiến hành phân tích và quyết định làm theo đúng khuyến nghị của nó là đặt số lượng tuyển dụng dự kiến về 0. Giờ bạn có thể thấy ở phía bên trái, sự cố đã được khắc phục, các lỗi ref đã biến mất, và thực tế các thay đổi dây chuyền cũng đã được cập nhật xuyên suốt các trang tính còn lại để tạo ra dữ liệu chính xác.

Bây giờ hãy cùng thử chạy mô hình kịch bản (scenario model), cũng chính là mục đích thiết kế của bảng tính này — và đây là nơi Claude thực sự tỏa sáng. Giả sử ban lãnh đạo hỏi: điều gì sẽ xảy ra nếu tỷ lệ nghỉ việc (attrition) năm nay cao hơn dự kiến? Thay vì tự tay sửa từng ô rồi cầu mong không làm hỏng công thức nào, bạn chỉ cần nói rõ mong muốn của mình. Tôi sẽ quay lại tab assumptions để xem thử: hiện tỷ lệ nghỉ việc đang là 10%. Giả sử tôi muốn cập nhật kế hoạch với giả định tỷ lệ nghỉ việc là 15% thay vì 10%, rồi yêu cầu Claude cho xem những gì thay đổi.

Bạn sẽ thấy Claude thực hiện chỉnh sửa, sau đó cung cấp bản phân tích xuyên suốt các tab khác về những gì thực sự đã thay đổi. Những thay đổi này cũng được phản ánh trực tiếp trong mô hình để bạn tự kiểm tra, đồng thời Claude sẽ dẫn giải chi tiết giúp bạn hiểu rõ tác động cụ thể. Các dự báo nhân sự, chi phí lương thưởng và mọi hạng mục liên quan đều được tính toán lại chính xác nhờ hệ thống công thức sẵn có chứ không chỉ sửa đơn lẻ từng ô. Một phần trong số đó là cơ chế tính toán thuần túy của Excel, phần khác do Claude tự trích xuất và hỗ trợ tính toán lại dựa trên các mối liên hệ đó.

Giờ hãy thử trực quan hóa dữ liệu này. Giả sử ban lãnh đạo muốn xem biểu đồ phân tích nhân sự theo phòng ban và cấp bậc. Chúng ta sẽ chuyển sang tab summary vì đó là vị trí hợp lý nhất để đặt biểu đồ. Lúc này, một pivot table và một biểu đồ sẽ rất hữu ích, nên hãy giao yêu cầu đó cho Claude và xem nó làm gì. Bạn có thể thấy Claude lên kế hoạch tạo một pivot table từ dữ liệu nhân sự, kèm theo một biểu đồ cột. Và đây chính là pivot table nó vừa tạo xong rất nhanh chóng. Tiếp theo, nó tạo thêm một biểu đồ cột xếp chồng (stacked bar chart) — một dạng biểu đồ cơ bản rất phù hợp. Ở bên dưới, đúng như mong đợi, tôi đã có ngay kết quả cần thiết. Đáng lẽ tôi có thể yêu cầu chi tiết hơn về định dạng hay cách trình bày cụ thể, nhưng kết quả này đã rất vừa ý rồi. Ở bên này, Claude vẫn cho tôi tùy chọn tiếp tục tinh chỉnh định dạng. Không cần lục lọi qua hàng loạt menu, không còn đau đầu với việc căn chỉnh — bạn chỉ cần nói với Claude điều bạn cần và nó sẽ tự dựng lên cho bạn.

Được rồi, còn một điểm cuối cùng nữa. Giả sử bạn muốn thêm một phép tính mới chưa từng có trong bảng. Nếu cuộn sang phải một chút, bạn sẽ thấy mức lương cơ bản (base salary) là cột cuối cùng hiện tại. Điều tôi thực sự muốn thêm là tổng chi phí nhân sự trọn gói (fully loaded cost). Vậy hãy thêm một cột tính tổng chi phí trọn gói trên mỗi nhân viên bằng cách sử dụng các tỷ lệ ở tab assumptions, nhưng đặt trong ngữ cảnh của tab headcount. Claude sẽ thêm cột này và dùng công thức tham chiếu trực tiếp sang tab assumptions — tức là nó không chỉ sao chép con số thô mà thực sự xây dựng công thức, đúng thứ bạn cần để tự duy trì mô hình về sau. Bạn có thể thấy nó đang thiết lập cột chi phí trọn gói, tính toán dựa trên mọi yếu tố liên quan trong trang tính và trả về tổng chi phí trọn gói cho cả đội ngũ của bạn.

Đó chính là Claude for Excel. Dù bạn đang tìm hiểu một mô hình lạ lẫm, gỡ lỗi công thức, chạy các kịch bản giả định hay xây dựng biểu đồ trực quan, Claude luôn đồng hành cùng bạn. Nó hỗ trợ phân tích công việc và thao tác trực tiếp ngay trên cấu trúc sẵn có của bạn, thay vì chỉ đưa ra kết quả rời rạc để bạn tự sao chép và dán lại. Claude làm việc sát cánh bên bạn, ngay trong chính bảng tính của bạn. Cảm ơn đã theo dõi.

Claude for Chrome mang sức mạnh của Sonnet 4.5 — model tiên tiến nhất của chúng tôi cho tác vụ điều khiển máy tính (computer use) — vào thẳng trình duyệt của bạn. Trong ví dụ này, Claude đang hỗ trợ việc cải tạo nhà cửa bằng cách sắp xếp lại ngân sách sửa chữa hiện đang nằm rải rác giữa một tài liệu lập kế hoạch và nhiều chuỗi email trao đổi với nhà thầu.

Ngay khi nhận được prompt, Claude bắt tay vào thu thập đúng ngữ cảnh cần thiết — trong trường hợp này là tìm kiếm toàn bộ email và hóa đơn liên quan mà bạn đã yêu cầu. Claude tận dụng những thông tin vừa thu được để chủ động thao tác trực tiếp trên bảng tính của bạn, truy tìm các con số còn thiếu và cập nhật ngân sách theo thời gian thực. Cuối cùng, Claude giúp bạn dễ dàng chia sẻ kế hoạch với bạn đời bằng cách soạn sẵn một email nháp. Nhưng đừng lo, bạn vẫn hoàn toàn nắm quyền chỉnh sửa lần cuối trước khi nhấn gửi email đó.

Chúng tôi đã thực hiện nhiều bước để xây dựng sản phẩm này với sự an toàn và bảo mật làm cốt lõi. Ví dụ, bạn kiểm soát những hành động mà Claude có thể thực hiện thông qua cơ chế phân quyền chi tiết. Chúng tôi cũng đã triển khai các biện pháp bảo vệ chống lại tấn công prompt injection và bổ sung giới hạn đối với những trang web mà Claude có thể sử dụng. Bên cạnh đó, Claude luôn hỏi trước khi thực hiện các hành động nhạy cảm như mua hàng. Hãy đưa Claude lên trình duyệt của bạn ngay hôm nay.

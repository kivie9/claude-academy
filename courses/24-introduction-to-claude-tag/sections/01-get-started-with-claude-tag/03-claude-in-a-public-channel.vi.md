# 1.3 — Claude trong kênh công khai

- **Khóa học:** Giới thiệu về Claude Tag · **Chương 1:** Bắt đầu với Claude Tag
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-tag/claude-in-a-public-channel
- **Bản tiếng Anh gốc:** [`03-claude-in-a-public-channel.en.md`](./03-claude-in-a-public-channel.en.md)

---

Nếu bạn muốn Claude sử dụng các công cụ của nhóm cho những công việc mà người khác có thể xem, chỉnh sửa và tiếp nối, hãy hỏi Claude trong một kênh công khai. Những gì Claude học được ở đây sẽ giúp ích cho mọi người trong kênh, vì vậy khi có nhiều nơi đều phù hợp, hãy chọn kênh công khai.

## Bạn có thể làm gì trong một kênh công khai

Trong kênh công khai, Claude có quyền truy cập vào các công cụ của nhóm bạn và bất kỳ ai ở đó cũng có thể định hình cách Claude làm việc thông qua các hướng dẫn và chỉnh sửa trong kênh.

Một vài điểm thay đổi quan trọng so với DM:

### Cộng tác: ai đang tham gia vào công việc

- Trong kênh công khai, **đồng nghiệp có thể cùng làm việc với Claude**. Bạn có thể gắn thẻ Claude vào một cuộc thảo luận đang diễn ra để cùng nhau điều hướng, hoặc tiếp nối phần việc mà người khác đang làm dở.

- Trong cùng một kênh, **nhiều người có thể làm việc song song với Claude**. Mỗi thread mới là một luồng công việc riêng, nên nhiều tác vụ có thể chạy cùng lúc.

- Và **Claude không nhất thiết phải đợi được @-mention**. Khi bật [phản hồi không cần tag (untagged replies)](https://claude.com/docs/claude-tag/users/when-claude-responds), Claude có thể được giao việc trong kênh và tự chủ động đóng góp (bài 7).

### Kết nối công cụ: Claude có thể truy cập những gì

- Trong các kênh, **Claude có thể truy cập các công cụ của nhóm bạn**. Bên cạnh lịch sử và các cuộc thảo luận trong kênh, Claude có thể đọc và thao tác trong [các công cụ được kết nối với kênh](https://claude.com/docs/claude-tag/concepts/glossary#connection), nhờ đó một tác vụ có thể được hoàn thành ngay trong thread nơi nó được yêu cầu.

- **Claude cũng có thể dùng các connector cá nhân của bạn cho yêu cầu của riêng bạn**. Khi một yêu cầu bạn đưa ra cần đến connector từ tài khoản Claude cá nhân của bạn, Claude sẽ xin phép trước khi dùng công cụ đó, rồi thực thi dưới tên của bạn và chỉ phục vụ cho yêu cầu của bạn. Bạn cũng có thể thiết lập để Claude cho bạn xem trước từng phản hồi trước khi đăng lên kênh.

### Bộ nhớ: cách Claude học hỏi và cải thiện

- Trong các kênh, **tiêu chuẩn của nhóm bạn trở thành tiêu chuẩn của Claude**. Claude lưu giữ các ghi chú bộ nhớ riêng cho từng kênh, gọi là channel notes (ghi chú kênh). Những quyết định và chỉnh sửa mà Claude lưu lại sẽ nằm ở đó và giúp cải thiện khả năng phán đoán của Claude cho các công việc sau này trong kênh.

- **Những gì mọi kênh đều cần biết sẽ nằm trong workspace notes (ghi chú workspace)**. Từ một kênh công khai, Claude cũng có thể lưu một [workspace note](https://claude.com/docs/claude-tag/users/memory), chẳng hạn như quy tắc đặt tên áp dụng cho toàn tổ chức. Claude có thể sử dụng workspace notes ở mọi kênh trong workspace, vì vậy Claude được thiết kế để chỉ lưu vào đây những thông tin mà bất kỳ kênh nào cũng không ngại khi mọi người trong workspace đều đọc được.

Trong minh họa dưới đây, hãy chọn một nhóm để theo dõi cách một công việc được xử lý trong kênh của họ: từ yêu cầu ban đầu, các công cụ Claude truy cập, những artifact Claude đăng lại, cho đến cách cả nhóm điều hướng quá trình đó.

## Claude có thể sử dụng những gì trong kênh công khai

Bên cạnh những gì Claude có thể làm ở bất cứ đâu ([bài 1](/courses/introduction-to-claude-tag/tag-claude-and-see-what-happens)), Claude có thể xem toàn bộ lịch sử của kênh này, bao gồm cả các tin nhắn từ trước khi Claude được thêm vào, và sử dụng mọi công cụ đã kết nối với kênh. [Người thiết lập Claude Tag](/tutorials/claude-tag-admin-guide) sẽ quyết định từng kênh được kết nối với những công cụ nào, và các công cụ đó hoạt động giống nhau cho bất kỳ ai gửi yêu cầu

thuộc phạm vi của tổ chức.

### Giá trị mà các connection mang lại

Một kênh có thể được kết nối với các công cụ mà nhóm bạn đang sử dụng, như GitHub, Google Drive, CRM hoặc lịch nhóm; [người quản lý Claude Tag cho kênh](/tutorials/claude-tag-admin-guide) sẽ thiết lập phần này. Chúng được gọi là [connections](https://claude.com/docs/claude-tag/concepts/glossary#connection). Nhờ đó, Claude có thể đi thẳng từ thảo luận sang thực thi công việc. Khi kênh được kết nối đúng công cụ, Claude có thể:

- **Sales:** kéo thông tin tài khoản khách hàng từ CRM trước cuộc gọi

- **Data:** chạy truy vấn trên kho dữ liệu (data warehouse) để trả lời câu hỏi trong thread

- **Support:** soạn sẵn phản hồi cho một ticket hỗ trợ

- **Engineering:** mở pull request cho bản sửa lỗi mà nhóm vừa thống nhất

Trong các công cụ này, Claude hành động với tư cách là chính mình, dưới tài khoản riêng của Claude, với quyền truy cập đã được cấp cho kênh. Kết quả sẽ được trả về trong thread theo đúng yêu cầu của bạn hoặc ở bất kỳ định dạng nào phù hợp: Claude có thể xử lý công việc trực tiếp trong công cụ của bạn, hoặc tạo một trang kèm đường link để cả nhóm xem lại và Claude có thể tiếp tục chỉnh sửa. [Thư viện tình huống sử dụng (use-case library)](https://claude.com/docs/claude-tag/users/use-cases) trình bày các quy trình tương tự cho từng vai trò và công cụ.

### Connector cá nhân của bạn, phục vụ cho yêu cầu của bạn

Claude cũng có thể dùng các [connector cá nhân](https://claude.ai/customize/connectors) mà bạn đã thiết lập trong tài khoản Claude của riêng mình — chẳng hạn như lịch, hộp thư đến hoặc hệ thống theo dõi issue — khi một yêu cầu bạn đưa ra trong kênh cần đến chúng, miễn là tổ chức của bạn cho phép tính năng này. Chỉ cần nhắn `@Claude thêm buổi đánh giá ra mắt vào thứ Năm vào lịch của tôi` trong kênh nhóm, và Claude có thể thực hiện giúp bạn.

Trong những công cụ đó, Claude làm việc dưới tên của bạn, giống như trong DM. Trước khi dùng các connector cá nhân của bạn trong một kênh, Claude sẽ hiển thị một hộp nhắc mà chỉ mình bạn nhìn thấy:

- **Allow (Cho phép):** Claude đăng thẳng phản hồi của mình. Trước đó, Claude sẽ kiểm tra từng phản hồi và giữ lại những nội dung có vẻ nhạy cảm để bạn duyệt. Tuy nhiên, bước kiểm tra này vẫn có thể bỏ sót.

- **Allow with review (Cho phép kèm kiểm duyệt):** Claude luôn hiển thị để bạn phê duyệt mọi phản hồi trước khi đăng.

- **Don't allow (Không cho phép):** Claude không sử dụng các connector của bạn cho yêu cầu này.

Với gói Enterprise, Owner (Chủ sở hữu) của tổ chức Claude có thể ẩn một trong hai tùy chọn Allow. Những gì Claude đăng lại sẽ hiển thị với mọi người trong kênh, giống như bất kỳ phản hồi nào khác.

#event-prep — Màn hình của Priya

PML

PPriya@Claude tìm khoảng trống 20 phút vào ngày mai cùng Marcus và Lydia để chuẩn bị cho buổi walkthrough và gửi lời mời nhé.

## Bảo vệ quyền riêng tư và dữ liệu của bạn

### Claude đang sử dụng quyền truy cập của ai

Trong một kênh, Claude hoạt động với một trong hai loại quyền truy cập. Ở các connection của nhóm, Claude có [tài khoản riêng](https://claude.com/docs/claude-tag/concepts/agent-identity) và hành động với tư cách chính mình, nhờ vậy cả nhóm có thể thấy ai đã làm gì. Còn ở các connector của bạn, Claude hành động dưới tên bạn và chỉ dành riêng cho bạn.

- **Với connection của nhóm, Claude chỉ làm được những gì tài khoản riêng của Claude trong công cụ đó cho phép:** quản trị viên của bạn là người thiết lập tài khoản đó, và mọi thao tác Claude thực hiện sẽ hiển thị dưới tài khoản của Claude, không phải tên bạn.

- **Bất kỳ ai trong kênh cũng có thể dùng connection của nhóm ở mức quyền mà tài khoản của Claude được cấp:** ví dụ, nếu tài khoản đó có quyền chỉnh sửa trong hệ thống theo dõi issue của bạn, ai trong kênh cũng có thể nhờ Claude cập nhật ticket; nếu tài khoản chỉ có quyền đọc, Claude chỉ tra cứu được ticket chứ không thể sửa. Xem thêm tại [Cách quyền truy cập kênh hoạt động](https://claude.com/docs/claude-tag/concepts/agent-identity#agent-access).

- **Các connector cá nhân chỉ phục vụ yêu cầu của riêng bạn:** Claude hành động dưới tên bạn trong các công cụ đó, kể cả khi thực hiện thay đổi, và không ai khác trong thread có thể điều hướng công việc đó.

- **Bạn có thể dừng một tác vụ đang dùng connector của mình:** chọn **Stop** bên dưới tin nhắn của Claude thông báo rằng nó sắp sử dụng connector của bạn.

- **Không thể truy cập vào kênh riêng tư hay DM của người khác:** Claude không thể đọc các nội dung đó từ đây.

> Kiểm tra thiết lập của chính bạn — Hỏi trong kênh: @Claude bạn có thể truy cập những gì từ đây? để liệt kê các công cụ đang được kết nối với kênh này.

Mọi người trong kênh đều nhìn thấy công việc đang diễn ra, vì vậy thông tin hạn chế truy cập nên đặt trong một kênh riêng tư ([bài 4](/courses/introduction-to-claude-tag/claude-in-a-private-channel)) và công việc chỉ riêng bạn được xem nên thực hiện trong DM ([bài 2](/courses/introduction-to-claude-tag/claude-in-a-dm)).

## Thực hành

### Yêu cầu Claude lấy một bản ghi thực tế

Trong workspace của bạn, tại kênh nơi bạn làm việc · 10 phút

- Hỏi `@Claude bạn có thể truy cập những gì từ kênh này?`

- Chọn một công cụ hoặc nguồn dữ liệu từ danh sách đó. Nếu thiếu công cụ bạn cần, hãy nhờ người quản lý Claude Tag cho kênh kết nối thêm.

- Yêu cầu Claude lấy một mục dữ liệu thực tế từ công cụ đó. Thay đổi các phần gạch chân cho khớp với kênh của bạn, rồi sao chép vào kênh: Y @Claude sử dụng CRM đã kết nối [CRM đã kết nối / công cụ quản lý ticket đã kết nối / kho dữ liệu đã kết nối / công cụ theo dõi dự án đã kết nối / ổ lưu trữ đã kết nối] , hãy kéo các cơ hội đang mở và các bước tiếp theo cho [các cơ hội đang mở và các bước tiếp theo cho / năm hoạt động gần nhất được ghi nhận trên] . Gắn link từng mục tới nguồn gốc để tôi kiểm tra. Các phần gạch chân là phần bạn cần thay đổi. Sao chép tin nhắn

- Mở mục đó tại nguồn gốc và đối chiếu: phiên bản của Claude có cập nhật không, có thông tin nào bị thiếu so với nguồn bạn thấy không, và Claude có nêu rõ từng số liệu lấy từ đâu không? Nếu có điểm nào chưa khớp, hãy phản hồi ngay trong thread và quan sát Claude tự sửa.

- Nếu có đồng nghiệp ở đó, bạn cũng có thể nhờ họ trả lời trong thread với một chỉnh sửa và xem Claude tiếp nhận nó như thế nào; đó là điều mà DM không làm được.

**Hoàn thành khi:** bạn đã đối chiếu kết quả Claude truy xuất với dữ liệu gốc và phản hồi cho Claude về bất kỳ điểm nào chưa khớp.

> Liên kết Configure bên dưới mỗi phản hồi của Claude cũng mở ra trang liệt kê các kết nối của channel này.

## Trước khi tiếp tục

**Điểm cốt lõi:** trong một channel, công việc là của chung cả nhóm: những người khác có thể cùng điều hướng, các công cụ của nhóm luôn sẵn sàng trong tầm tay, và những gì Claude học được sẽ giúp ích cho tất cả mọi người trong channel.

**Sau khi thực hành:** Bạn sẽ để Claude truy xuất một bản ghi thực tế từ một công cụ đã kết nối rồi đối chiếu lại với nguồn, đồng thời nắm được channel này có thể truy cập những gì.

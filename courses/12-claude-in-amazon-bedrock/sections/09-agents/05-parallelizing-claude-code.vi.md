# 9.5 — Chạy song song Claude Code

- **Khóa học:** Claude với Amazon Bedrock · **Chương 9:** Agent
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276810
- **Bản tiếng Anh gốc:** [`05-parallelizing-claude-code.en.md`](./05-parallelizing-claude-code.en.md)

---

Chạy song song nhiều phiên bản (instance) Claude Code là một trong những cách mang lại hiệu quả tăng năng suất lớn nhất mà bạn có thể đạt được. Vì Claude rất nhẹ, bạn có thể dễ dàng khởi chạy nhiều bản sao, giao cho mỗi bản một nhiệm vụ khác nhau và để chúng làm việc đồng thời. Điều này về cơ bản mang lại cho bạn một đội ngũ kỹ sư phần mềm ảo cùng làm việc trên dự án của bạn.

## Thách thức: Xung đột tệp

Vấn đề chính khi chạy các phiên bản song song là chúng có thể tìm cách chỉnh sửa cùng một tệp tại cùng một thời điểm. Điều này dễ dẫn đến xung đột hoặc tạo ra mã nguồn lỗi, vì mỗi phiên bản không biết những phiên bản khác đang làm gì.

Giải pháp là cấp cho mỗi phiên bản Claude một không gian làm việc (workspace) tách biệt. Mỗi phiên bản sẽ làm việc trên bản sao dự án của riêng mình, thực hiện các thay đổi một cách độc lập, rồi sau đó merge những thay đổi đó trở lại dự án chính của bạn.

## Git Worktree

Git worktree là lựa chọn lý tưởng cho quy trình làm việc này. Nếu dự án của bạn vốn đã được quản lý bằng Git, bạn có thể sử dụng worktree ngay lập tức. Worktree giống như một phần mở rộng của tính năng tạo branch trên Git, cho phép bạn tạo các bản sao hoàn chỉnh của dự án trong những thư mục riêng biệt trên máy của mình.

Mỗi worktree tương ứng với một branch riêng biệt. Bạn có thể có một thư mục cho tính năng A và một thư mục khác cho tính năng B, mỗi thư mục chứa một bản sao hoàn chỉnh của codebase. Sau đó, bạn chạy các phiên bản Claude Code riêng lẻ trong từng worktree, để chúng làm việc hoàn toàn tách biệt.

Khi mỗi phiên bản Claude hoàn thành tính năng của mình, bạn commit phần việc đó và merge trở lại branch chính, tương tự như khi merge bất kỳ Git branch thông thường nào.

## Tự động hóa việc tạo Worktree

Việc quản lý quy trình này nghe có vẻ phức tạp, nhưng bạn hoàn toàn có thể giao phó toàn bộ quy trình đó cho chính Claude Code. Bạn có thể viết một prompt yêu cầu Claude:

- Tạo một git worktree mới trong một thư mục cụ thể

- Tạo symlink cho các thư viện phụ thuộc (dependency) không được Git theo dõi

- Mở một cửa sổ VS Code mới tại thư mục đó

## Custom Command

Thay vì phải sao chép và dán những prompt dài mỗi lần sử dụng, bạn có thể tạo các custom slash command trong Claude Code. Hãy thêm một tệp `.md` vào `.claude/commands` để tạo một custom command.

Custom command có thể tham chiếu tới `$ARGUMENTS`, biến này sẽ được thay thế bằng bất kỳ đối số nào bạn truyền vào lệnh của mình. Ví dụ:

- `/project:create_worktree feature_a` sẽ tạo một worktree có tên "feature_a"

- `/project:create_worktree develop` sẽ tạo một worktree có tên "develop"

## Phát triển song song trong thực tế

Dưới đây là cách toàn bộ quy trình vận hành trong thực tế. Bạn có thể tạo nhiều worktree cho các tính năng khác nhau:

Mỗi phiên bản Claude thực hiện nhiệm vụ được giao:

- Cập nhật các bài kiểm thử tài liệu

- Thêm tính năng ghi log

- Thêm các công cụ ghi chú

- Thêm công cụ phép trừ

## Merge các thay đổi

Khi các tính năng đã hoàn tất, bạn cũng có thể tự động hóa quá trình merge. Hãy tạo một custom command khác yêu cầu Claude:

- Chuyển vào thư mục worktree

- Kiểm tra commit mới nhất

- Quay trở lại thư mục gốc

- Merge branch của worktree

- Tự động xử lý mọi xung đột merge (merge conflict)

Claude thậm chí có thể tự động giải quyết các merge conflict dựa trên sự hiểu biết của nó về những thay đổi đã thực hiện ở mỗi branch.

## Kết quả

Cách tiếp cận này có thể mở rộng theo số lượng phiên bản chạy song song mà bạn có khả năng quản lý. Thay vì làm từng tính năng một cách tuần tự, bạn có thể để nhiều phiên bản Claude phát triển đồng thời các phần khác nhau của dự án. Cảm giác giống như bạn đang có một đội ngũ lập trình viên riêng, mỗi người làm việc trong môi trường tách biệt của mình trước khi ghép nối kết quả lại với nhau.

Lợi ích về năng suất mang lại là rất đáng kể — về cơ bản, bạn đang nhân năng lực phát triển của mình lên theo số lượng phiên bản chạy song song.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này, chúng ta sẽ khám phá một trong những cách giúp tăng năng suất lớn nhất khi dùng Claude Code. Vì Claude là một tiến trình gọn nhẹ, bạn có thể dễ dàng chạy nhiều bản sao của nó. Mỗi phiên bản (instance) sau đó có thể được giao một nhiệm vụ riêng, và các phiên bản độc lập này sẽ làm việc song song với nhau. Kỹ thuật này cho phép một lập trình viên duy nhất điều phối cả một đội ngũ kỹ sư phần mềm ảo của riêng mình. Vì vậy, trong phần còn lại của video, tôi muốn chỉ cho bạn một số chi tiết cụ thể về cách triển khai quy trình làm việc này trên một dự án thực tế. Thách thức lớn đầu tiên cần giải quyết là việc hai phiên bản Claude có thể cùng muốn thao tác trên một tệp vào cùng thời điểm. Chúng có thể viết ra mã nguồn xung đột nhau hoặc thậm chí sai cú pháp, vì mỗi tiến trình không hề biết rằng có tiến trình khác cũng đang chỉnh sửa chính tệp đó.

**[00:40]** Để giải quyết vấn đề này, chúng ta cần đảm bảo mỗi phiên bản có một không gian làm việc (workspace) tách biệt. Mỗi phiên bản khi đó có thể làm việc với bản sao dự án riêng của mình, thực hiện các thay đổi, và cuối cùng merge những thay đổi đó trở lại không gian làm việc chính của dự án. Một cách phổ biến để triển khai điều này là sử dụng Git worktree. Git worktree là một tính năng có sẵn của Git. Do đó, nếu dự án của bạn đã được quản lý bằng Git, bạn có thể sử dụng worktree ngay lập tức. Worktree giống như một phần mở rộng của tính năng tạo branch tích hợp sẵn trong Git. Một worktree cho phép bạn tạo một bản sao hoàn chỉnh của dự án bên trong một thư mục mới trên máy phát triển của mình. Mỗi worktree sẽ tương ứng với một branch riêng biệt.

**[01:19]** Vậy nên nếu chúng ta có tính năng A ở bên trái và branch tính năng B ở bên phải, chúng ta có thể dễ dàng tạo hai thư mục riêng biệt, mỗi thư mục chứa một bản sao hoàn chỉnh của codebase. Sau đó, chúng ta có thể chạy các phiên bản Claude Code riêng lẻ cho từng worktree. Mỗi phiên bản sẽ làm việc trong môi trường riêng của mình và hoàn toàn tách biệt. Một khi mỗi bản sao Claude Code hoàn thành một tính năng nào đó, chúng ta có thể commit phần việc của từng worktree, rồi merge chúng trở lại branch chính, giống hệt như cách chúng ta merge một branch thông thường. Nghe qua thì quy trình làm việc này có vẻ khá phức tạp và rất khó quản lý, nhưng hãy nhớ rằng bạn có thể giao phó một khối lượng công việc đáng kinh ngạc cho Claude Code, bao gồm cả các tác vụ liên quan đến Git, nên chúng ta thực sự có thể để chính Claude Code quản lý toàn bộ quy trình này.

**[02:06]** Để tôi chỉ cho bạn cách làm. Trước tiên, chúng ta có thể viết một prompt yêu cầu Claude tạo worktree cho mình. Chúng ta cũng có thể yêu cầu nó mở trình soạn thảo mã bên trong thư mục worktree vừa tạo, và đó chính là điều tôi yêu cầu trong prompt này. Tôi yêu cầu Claude tạo một worktree mới bên trong thư mục tại `trees/feature A`. Tiếp theo, tôi sẽ yêu cầu nó tạo symlink cho một số thư viện phụ thuộc vì chúng không được Git theo dõi, nên sẽ không tự động được sao chép vào thư mục worktree. Và rồi tôi cũng sẽ yêu cầu Claude mở trình soạn thảo mã của tôi bên trong thư mục con mới đó. Giờ hãy để tôi minh họa cách mọi thứ thực sự vận hành. Tôi sẽ lấy chính xác prompt này ngay tại đây.

**[02:44]** Tôi sẽ chạy nó bên trong Claude Code. Claude sau đó sẽ tạo worktree, tạo symlink cho môi trường ảo, rồi mở một cửa sổ trình soạn thảo mã mới bên trong thư mục dự án con mới này. Trong cửa sổ trình soạn thảo ban đầu của tôi, tôi sẽ thấy xuất hiện một thư mục `trees` mới, và bên trong đó là thư mục `feature A`. Bên trong thư mục tính năng đó là một bản sao hoàn chỉnh của dự án, và bản sao đó đã được mở tự động trong cửa sổ trình soạn thảo mới này. Vì vậy, trong cửa sổ trình soạn thảo mới này, tôi có thể khởi chạy Claude Code và yêu cầu nó thực hiện một nhiệm vụ nào đó. Chẳng hạn như thêm một tính năng mới, viết các tác vụ, hoặc làm bất cứ điều gì khác mà tôi cần.

**[03:21]** Và lúc này phiên bản Claude Code này đang chạy hoàn toàn tách biệt. Tuy nhiên, trước khi yêu cầu Claude Code làm bất cứ việc gì ở đây, tôi muốn lưu ý rằng đây là một prompt rất dài để nhớ, và việc phải sao chép rồi dán đi dán lại mỗi khi muốn tạo một worktree mới thực sự rất nhàm chán. Vì vậy, chúng ta sẽ rẽ sang một chủ đề phụ thật nhanh ở đây — một tính năng nhỏ của Claude Code giúp việc tạo và merge các worktree riêng biệt này trở nên cực kỳ dễ dàng. Chúng ta có thể tự động hóa toàn bộ prompt này bằng cách tận dụng một tính năng khác của Claude Code: hỗ trợ custom command. Bạn có thể thêm các custom slash command vào Claude Code bằng cách tạo một tệp markdown bên trong một thư mục đặc biệt trong dự án của mình.

**[04:02]** Thư mục đặc biệt đó là `.claude/commands`. Bên trong một tệp nằm trong thư mục đó, chúng ta sẽ viết toàn bộ prompt của mình, rồi sau đó có thể dễ dàng chạy custom prompt này bất cứ khi nào muốn. Để tôi chỉ cho bạn cách dùng tính năng này để tạo một worktree mới thật dễ dàng. Trong cửa sổ trình soạn thảo ban đầu của tôi, tôi sẽ tạo một thư mục mới tên là `.claude`. Bên trong đó, tôi tạo thêm một thư mục tên là `commands`. Và bên trong đó nữa, tôi sẽ tạo một tệp tên là `create_worktree.md` chẳng hạn. Rồi bên trong tệp đó, tôi sẽ dán đoạn prompt mà chúng ta vừa thấy lúc nãy. Hiện tại thì prompt này đang gán cứng (hardcode) tên tính năng hoặc branch là `feature_a`.

**[04:46]** Và không phải lúc nào tôi cũng muốn dùng chính xác chuỗi đó. Vì vậy, tôi sẽ thay thế nó bằng một chuỗi đặc biệt gồm dấu đô-la và chữ `ARGUMENTS` viết hoa toàn bộ. Điều này cho phép chúng ta truyền thêm tham số khi thực sự chạy custom command này. Bây giờ, nếu tôi lưu file này và khởi động lại nhanh Claude Code, tôi có thể chạy lệnh gạch chéo `project`, hai chấm, `create work tree`. Tên chính xác là `create work tree` vì đó là tên file tôi đã tạo bên trong thư mục `commands` đó. Sau đó tôi thêm một dấu cách rồi nhập tên của worktree mới này.

**[05:23]** Lần này tôi sẽ đặt tên cho nó là `feature_B`. Như vậy, giá trị `feature_B` này sẽ được lấy và thay thế vào bất kỳ chỗ nào tôi đã đặt chuỗi dấu đô-la `ARGUMENTS` viết hoa. Giờ nếu tôi chạy lệnh này, rất nhanh sau đó tôi sẽ thấy một worktree mới được tạo ra. Và chẳng mấy chốc, tôi đã có một cửa sổ trình soạn thảo mã mới. Cửa sổ này đang mở bên trong worktree `feature_B`, và tôi có thể thấy worktree bổ sung đó đã được tạo bên trong thư mục của cây worktree. Sau khi đã thấy cách tạo nhiều worktree khác nhau, giờ tôi muốn trình bày cho bạn một bản demo hoàn chỉnh. Tôi sẽ tạo bốn worktree riêng biệt, mỗi worktree được thiết kế để hoàn thành một tác vụ khác nhau.

**[06:01]** Như vậy tôi sẽ chạy bốn phiên bản Claude Code cùng lúc. Phiên bản đầu tiên sẽ thêm các bài test liên quan đến tài liệu. Phiên bản thứ hai sẽ thêm phần ghi log. Phiên bản thứ ba sẽ thêm hai tool mới, và phiên bản thứ tư sẽ thêm một tool phép trừ. Tôi sẽ chạy song song tất cả các tác vụ này, rồi sau đó merge các thay đổi từ tất cả chúng trở lại nhánh `main` của mình. Vậy ở bước đầu tiên, tôi sẽ tạo bốn worktree riêng biệt. Hiện tại tôi đã có bốn cửa sổ trình soạn thảo riêng, mỗi cửa sổ ứng với một tính năng mà tôi muốn triển khai. Tôi sẽ khởi chạy Claude Code trong từng cửa sổ và giao cho mỗi phiên bản hướng dẫn về tính năng cần bổ sung. Khi một worktree hoàn thành, tôi sẽ yêu cầu Claude commit đoạn code đó.

**[06:39]** Sau đó, khi tất cả đã hoàn thành, đã đến lúc merge toàn bộ các thay đổi từ những branch khác nhau này trở lại nhánh `main`. Chúng ta không cần phải làm việc này thủ công; thay vào đó, chúng ta có thể yêu cầu Claude làm giúp mình. Vì vậy, tôi đã soạn sẵn một prompt khác ở đây và sẽ gắn nó thành một custom command bổ sung trong dự án. Prompt này yêu cầu Claude đi vào một trong các worktree tính năng khác nhau, xem qua commit gần nhất để nắm được những gì đã được thực hiện, rồi tiến hành merge các thay đổi đó trở lại nhánh `main`. Tôi sẽ thêm prompt này dưới dạng một custom prompt khác trong dự án của mình. Bên trong thư mục `commands` của Claude, tôi sẽ tạo một file mới, đặt tên là `merge work tree`, dán nội dung đó vào, rồi khởi động lại Claude Code.

**[07:18]** Tiếp theo, tôi sẽ chạy lệnh `merge work tree` và trước hết yêu cầu nó merge nhánh kiểm thử tài liệu vừa được tạo. Sau đó tôi có thể lặp lại quy trình này cho tất cả các worktree khác nữa. Khi tôi merge tính năng phép trừ vào, sẽ xảy ra một merge conflict (xung đột khi gộp nhánh), nhưng Claude sẽ tự động xử lý xung đột đó cho tôi. Khi mọi thứ đã được merge xong xuôi, tôi có thể yêu cầu Claude dọn dẹp toàn bộ các worktree đã tạo trước đó. Và thế là xong.

**[07:57]** Vậy là tôi vừa triển khai hoàn toàn song song bốn tính năng riêng biệt thông qua việc sử dụng Git worktree. Rõ ràng đây là một bước cải thiện rất lớn về năng suất.

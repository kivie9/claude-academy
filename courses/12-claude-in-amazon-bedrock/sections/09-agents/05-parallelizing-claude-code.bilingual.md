# 9.5 — Parallelizing Claude Code
**Tiêu đề (VI):** Chạy song song Claude Code
- **Khóa học:** Claude with Amazon Bedrock · **Chương 9:** Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276810
- **Bản tiếng Anh nguyên gốc:** [`05-parallelizing-claude-code.en.md`](./05-parallelizing-claude-code.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Running multiple instances of Claude Code in parallel is one of the biggest productivity gains you can achieve. Since Claude is lightweight, you can easily spin up several copies, assign each a different task, and have them work simultaneously. This effectively gives you a team of virtual software engineers working on your project.

**VI:** Chạy song song nhiều phiên bản (instance) Claude Code là một trong những cách mang lại hiệu quả tăng năng suất lớn nhất mà bạn có thể đạt được. Vì Claude rất nhẹ, bạn có thể dễ dàng khởi chạy nhiều bản sao, giao cho mỗi bản một nhiệm vụ khác nhau và để chúng làm việc đồng thời. Điều này về cơ bản mang lại cho bạn một đội ngũ kỹ sư phần mềm ảo cùng làm việc trên dự án của bạn.

## The Challenge: File Conflicts
## Thách thức: Xung đột tệp

> **EN:**
> The main problem with parallel instances is that they might try to modify the same files at the same time. This can lead to conflicting or invalid code since each instance isn't aware of what the others are doing.

**VI:** Vấn đề chính khi chạy các phiên bản song song là chúng có thể tìm cách chỉnh sửa cùng một tệp tại cùng một thời điểm. Điều này dễ dẫn đến xung đột hoặc tạo ra mã nguồn lỗi, vì mỗi phiên bản không biết những phiên bản khác đang làm gì.

> **EN:**
> The solution is to give each Claude instance its own separate workspace. Each instance works with its own copy of your project, makes changes in isolation, and then merges those changes back into your main project.

**VI:** Giải pháp là cấp cho mỗi phiên bản Claude một không gian làm việc (workspace) tách biệt. Mỗi phiên bản sẽ làm việc trên bản sao dự án của riêng mình, thực hiện các thay đổi một cách độc lập, rồi sau đó merge những thay đổi đó trở lại dự án chính của bạn.

## Git Worktrees
## Git Worktree

> **EN:**
> Git worktrees are perfect for this workflow. If your project is already managed by Git, you can use worktrees immediately. They're like an extension of Git's branching functionality that lets you create complete copies of your project in separate directories on your machine.

**VI:** Git worktree là lựa chọn lý tưởng cho quy trình làm việc này. Nếu dự án của bạn vốn đã được quản lý bằng Git, bạn có thể sử dụng worktree ngay lập tức. Worktree giống như một phần mở rộng của tính năng tạo branch trên Git, cho phép bạn tạo các bản sao hoàn chỉnh của dự án trong những thư mục riêng biệt trên máy của mình.

> **EN:**
> Each worktree corresponds to a separate branch. You can have one folder for feature A and another for feature B, each containing a complete copy of your codebase. Then you run separate Claude Code instances in each worktree, working in total isolation.

**VI:** Mỗi worktree tương ứng với một branch riêng biệt. Bạn có thể có một thư mục cho tính năng A và một thư mục khác cho tính năng B, mỗi thư mục chứa một bản sao hoàn chỉnh của codebase. Sau đó, bạn chạy các phiên bản Claude Code riêng lẻ trong từng worktree, để chúng làm việc hoàn toàn tách biệt.

> **EN:**
> Once each Claude instance finishes its feature, you commit the work and merge it back into your main branch, just like merging any normal Git branch.

**VI:** Khi mỗi phiên bản Claude hoàn thành tính năng của mình, bạn commit phần việc đó và merge trở lại branch chính, tương tự như khi merge bất kỳ Git branch thông thường nào.

## Automating Worktree Creation
## Tự động hóa việc tạo Worktree

> **EN:**
> This might sound complicated to manage, but you can delegate the entire workflow to Claude Code itself. You can write a prompt that asks Claude to:

**VI:** Việc quản lý quy trình này nghe có vẻ phức tạp, nhưng bạn hoàn toàn có thể giao phó toàn bộ quy trình đó cho chính Claude Code. Bạn có thể viết một prompt yêu cầu Claude:

> **EN:**
> - Create a new git worktree in a specific folder

**VI:** - Tạo một git worktree mới trong một thư mục cụ thể

> **EN:**
> - Symlink dependencies that aren't tracked by Git

**VI:** - Tạo symlink cho các thư viện phụ thuộc (dependency) không được Git theo dõi

> **EN:**
> - Launch a new VS Code instance in that directory

**VI:** - Mở một cửa sổ VS Code mới tại thư mục đó

## Custom Commands
## Custom Command

> **EN:**
> Rather than copying and pasting long prompts every time, you can create custom slash commands in Claude Code. Add a `.md` file to `.claude/commands` to create a custom command.

**VI:** Thay vì phải sao chép và dán những prompt dài mỗi lần sử dụng, bạn có thể tạo các custom slash command trong Claude Code. Hãy thêm một tệp `.md` vào `.claude/commands` để tạo một custom command.

> **EN:**
> The custom command can reference `$ARGUMENTS`, which gets replaced with whatever arguments you pass to your command. For example:

**VI:** Custom command có thể tham chiếu tới `$ARGUMENTS`, biến này sẽ được thay thế bằng bất kỳ đối số nào bạn truyền vào lệnh của mình. Ví dụ:

> **EN:**
> - `/project:create_worktree feature_a` creates a worktree named "feature_a"

**VI:** - `/project:create_worktree feature_a` sẽ tạo một worktree có tên "feature_a"

> **EN:**
> - `/project:create_worktree develop` creates a worktree named "develop"

**VI:** - `/project:create_worktree develop` sẽ tạo một worktree có tên "develop"

## Parallel Development in Action
## Phát triển song song trong thực tế

> **EN:**
> Here's how the complete workflow looks in practice. You can create multiple worktrees for different features:

**VI:** Dưới đây là cách toàn bộ quy trình vận hành trong thực tế. Bạn có thể tạo nhiều worktree cho các tính năng khác nhau:

> **EN:**
> Each Claude instance works on its assigned task:

**VI:** Mỗi phiên bản Claude thực hiện nhiệm vụ được giao:

> **EN:**
> - Update document tests

**VI:** - Cập nhật các bài kiểm thử tài liệu

> **EN:**
> - Add logging

**VI:** - Thêm tính năng ghi log

> **EN:**
> - Add note-taking tools

**VI:** - Thêm các công cụ ghi chú

> **EN:**
> - Add a subtract tool

**VI:** - Thêm công cụ phép trừ

## Merging Changes
## Merge các thay đổi

> **EN:**
> When the features are complete, you can automate the merge process too. Create another custom command that tells Claude to:

**VI:** Khi các tính năng đã hoàn tất, bạn cũng có thể tự động hóa quá trình merge. Hãy tạo một custom command khác yêu cầu Claude:

> **EN:**
> - Change into the worktree directory

**VI:** - Chuyển vào thư mục worktree

> **EN:**
> - Examine the latest commit

**VI:** - Kiểm tra commit mới nhất

> **EN:**
> - Change back to the root directory

**VI:** - Quay trở lại thư mục gốc

> **EN:**
> - Merge the worktree branch

**VI:** - Merge branch của worktree

> **EN:**
> - Handle any merge conflicts automatically

**VI:** - Tự động xử lý mọi xung đột merge (merge conflict)

> **EN:**
> Claude can even resolve merge conflicts automatically based on its understanding of the changes made in each branch.

**VI:** Claude thậm chí có thể tự động giải quyết các merge conflict dựa trên sự hiểu biết của nó về những thay đổi đã thực hiện ở mỗi branch.

## Results
## Kết quả

> **EN:**
> This approach scales to as many parallel instances as you can manage. Instead of working on features sequentially, you can have multiple Claude instances developing different parts of your project simultaneously. It's like having your own team of developers, each working in their own isolated environment before bringing their work together.

**VI:** Cách tiếp cận này có thể mở rộng theo số lượng phiên bản chạy song song mà bạn có khả năng quản lý. Thay vì làm từng tính năng một cách tuần tự, bạn có thể để nhiều phiên bản Claude phát triển đồng thời các phần khác nhau của dự án. Cảm giác giống như bạn đang có một đội ngũ lập trình viên riêng, mỗi người làm việc trong môi trường tách biệt của mình trước khi ghép nối kết quả lại với nhau.

> **EN:**
> The productivity gains are substantial - you're essentially multiplying your development capacity by the number of parallel instances you run.

**VI:** Lợi ích về năng suất mang lại là rất đáng kể — về cơ bản, bạn đang nhân năng lực phát triển của mình lên theo số lượng phiên bản chạy song song.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, we are going to explore one of the greatest productivity gains around Claude Code. Because Claude is a lightweight process, you can easily run multiple copies of it. Each instance can then be given a task, and the separate instances will then work in parallel. This technique allows a single developer to command their own team of virtual software engineers. So in the remainder of this video, I'd like to show you some of the specifics of implementing this workflow on a real project. The first big challenge to address is the fact that two instances of Claude might want to work with the same file around the same time. They might end up writing conflicting code or even invalid code, because they're not aware that some other process is modifying that same file.

**VI [00:00]:** Trong video này, chúng ta sẽ khám phá một trong những cách giúp tăng năng suất lớn nhất khi dùng Claude Code. Vì Claude là một tiến trình gọn nhẹ, bạn có thể dễ dàng chạy nhiều bản sao của nó. Mỗi phiên bản (instance) sau đó có thể được giao một nhiệm vụ riêng, và các phiên bản độc lập này sẽ làm việc song song với nhau. Kỹ thuật này cho phép một lập trình viên duy nhất điều phối cả một đội ngũ kỹ sư phần mềm ảo của riêng mình. Vì vậy, trong phần còn lại của video, tôi muốn chỉ cho bạn một số chi tiết cụ thể về cách triển khai quy trình làm việc này trên một dự án thực tế. Thách thức lớn đầu tiên cần giải quyết là việc hai phiên bản Claude có thể cùng muốn thao tác trên một tệp vào cùng thời điểm. Chúng có thể viết ra mã nguồn xung đột nhau hoặc thậm chí sai cú pháp, vì mỗi tiến trình không hề biết rằng có tiến trình khác cũng đang chỉnh sửa chính tệp đó.

> **EN [00:40]:** To solve this, we can make sure that each instance gets its own separate workspace. Each instance can then work with its own copy of your project, make changes, and then eventually merge those changes back into your primary project workspace. A common way of implementing this is by using a Git work tree. Git work trees are a feature of Git. So if your project is already managed by Git, you can use work trees immediately. Work trees are like an extension of Git's built-in branching functionality. A work tree allows you to create a total copy of your project inside of a new directory on your development machine. Each work tree corresponds to a separate branch.

**VI [00:40]:** Để giải quyết vấn đề này, chúng ta cần đảm bảo mỗi phiên bản có một không gian làm việc (workspace) tách biệt. Mỗi phiên bản khi đó có thể làm việc với bản sao dự án riêng của mình, thực hiện các thay đổi, và cuối cùng merge những thay đổi đó trở lại không gian làm việc chính của dự án. Một cách phổ biến để triển khai điều này là sử dụng Git worktree. Git worktree là một tính năng có sẵn của Git. Do đó, nếu dự án của bạn đã được quản lý bằng Git, bạn có thể sử dụng worktree ngay lập tức. Worktree giống như một phần mở rộng của tính năng tạo branch tích hợp sẵn trong Git. Một worktree cho phép bạn tạo một bản sao hoàn chỉnh của dự án bên trong một thư mục mới trên máy phát triển của mình. Mỗi worktree sẽ tương ứng với một branch riêng biệt.

> **EN [01:19]:** So if we have feature A on the left and feature branch B on the right, we can easily create two separate folders, each of which contain a complete copy of our code base. Then we can run separate instances of Claude code for each work tree. They will each work in their own separate environment in total complete isolation. Once each copy of Claude code has then finished some feature, we can then commit the work for each work tree, and then merge them back into our main branch, just like we would merge a normal branch. Now, this might sound like a really complicated workflow that would be very tough to manage, but remember, you can delegate an amazing amount of work to Claude code, including tasks around Git, so we can actually get Claude code itself to manage this entire workflow.

**VI [01:19]:** Vậy nên nếu chúng ta có tính năng A ở bên trái và branch tính năng B ở bên phải, chúng ta có thể dễ dàng tạo hai thư mục riêng biệt, mỗi thư mục chứa một bản sao hoàn chỉnh của codebase. Sau đó, chúng ta có thể chạy các phiên bản Claude Code riêng lẻ cho từng worktree. Mỗi phiên bản sẽ làm việc trong môi trường riêng của mình và hoàn toàn tách biệt. Một khi mỗi bản sao Claude Code hoàn thành một tính năng nào đó, chúng ta có thể commit phần việc của từng worktree, rồi merge chúng trở lại branch chính, giống hệt như cách chúng ta merge một branch thông thường. Nghe qua thì quy trình làm việc này có vẻ khá phức tạp và rất khó quản lý, nhưng hãy nhớ rằng bạn có thể giao phó một khối lượng công việc đáng kinh ngạc cho Claude Code, bao gồm cả các tác vụ liên quan đến Git, nên chúng ta thực sự có thể để chính Claude Code quản lý toàn bộ quy trình này.

> **EN [02:06]:** Let me show you how. First, we could write out a prompt that will ask Claude to create the work tree for us. We might ask it to also open up our code editor inside of the newly created work tree folder, and that's what I'm asking for inside this prompt. I'm asking Claude to make a new work tree inside of a directory at trees slash feature A. I'm then going to ask it to SimLink in some dependencies because those are not tracked by Git, and so they will not be automatically copied into the work tree directory. And then I'll ask Claude to also open up my code editor inside of that new subdirectory. Now, let me show you how this would actually all work. So I'm gonna take this exact prompt right here.

**VI [02:06]:** Để tôi chỉ cho bạn cách làm. Trước tiên, chúng ta có thể viết một prompt yêu cầu Claude tạo worktree cho mình. Chúng ta cũng có thể yêu cầu nó mở trình soạn thảo mã bên trong thư mục worktree vừa tạo, và đó chính là điều tôi yêu cầu trong prompt này. Tôi yêu cầu Claude tạo một worktree mới bên trong thư mục tại `trees/feature A`. Tiếp theo, tôi sẽ yêu cầu nó tạo symlink cho một số thư viện phụ thuộc vì chúng không được Git theo dõi, nên sẽ không tự động được sao chép vào thư mục worktree. Và rồi tôi cũng sẽ yêu cầu Claude mở trình soạn thảo mã của tôi bên trong thư mục con mới đó. Giờ hãy để tôi minh họa cách mọi thứ thực sự vận hành. Tôi sẽ lấy chính xác prompt này ngay tại đây.

> **EN [02:44]:** I'm going to run it inside of Claude code. Claude will then create the work tree, create the SimLink of the virtual environment, and then open up a new code editor instance inside of this new subproject folder. Inside of my original editor window, I'll see that there is a new trees directory, and inside there is a feature A folder. Inside that feature, a folder is a total copy of my project, and that copy has been opened up automatically inside of this new editor window. So inside this new editor window, I can launch Claude code and ask it to fulfill some task. Maybe add in some new feature or write tasks or do whatever else I need.

**VI [02:44]:** Tôi sẽ chạy nó bên trong Claude Code. Claude sau đó sẽ tạo worktree, tạo symlink cho môi trường ảo, rồi mở một cửa sổ trình soạn thảo mã mới bên trong thư mục dự án con mới này. Trong cửa sổ trình soạn thảo ban đầu của tôi, tôi sẽ thấy xuất hiện một thư mục `trees` mới, và bên trong đó là thư mục `feature A`. Bên trong thư mục tính năng đó là một bản sao hoàn chỉnh của dự án, và bản sao đó đã được mở tự động trong cửa sổ trình soạn thảo mới này. Vì vậy, trong cửa sổ trình soạn thảo mới này, tôi có thể khởi chạy Claude Code và yêu cầu nó thực hiện một nhiệm vụ nào đó. Chẳng hạn như thêm một tính năng mới, viết các tác vụ, hoặc làm bất cứ điều gì khác mà tôi cần.

> **EN [03:21]:** And now this instance of Claude code is running in total isolation. Before I ask Claude code to do anything inside of here, however, I want to point out that this is a really long prompt to remember, and it's really tedious to have to copy paste all over the place anytime that we would want to create a new work tree. So we're gonna do a quick side topic here really quickly, a little side feature of Claude code that makes it really easy to create and merge in these separate work trees. So we could automate this entire prompt by making use of another feature of Claude code, support for custom commands. You can add in custom slash commands to Claude code by creating a markdown file inside of a special directory inside of your project.

**VI [03:21]:** Và lúc này phiên bản Claude Code này đang chạy hoàn toàn tách biệt. Tuy nhiên, trước khi yêu cầu Claude Code làm bất cứ việc gì ở đây, tôi muốn lưu ý rằng đây là một prompt rất dài để nhớ, và việc phải sao chép rồi dán đi dán lại mỗi khi muốn tạo một worktree mới thực sự rất nhàm chán. Vì vậy, chúng ta sẽ rẽ sang một chủ đề phụ thật nhanh ở đây — một tính năng nhỏ của Claude Code giúp việc tạo và merge các worktree riêng biệt này trở nên cực kỳ dễ dàng. Chúng ta có thể tự động hóa toàn bộ prompt này bằng cách tận dụng một tính năng khác của Claude Code: hỗ trợ custom command. Bạn có thể thêm các custom slash command vào Claude Code bằng cách tạo một tệp markdown bên trong một thư mục đặc biệt trong dự án của mình.

> **EN [04:02]:** The special directory is dot Claude slash commands. Inside of a file inside that directory, we'll write out our entire prompt, and then we can easily run this custom prompt anytime we want to. Let me show you how we can use this feature to easily create a new work tree. So inside of my original editor window, I'm going to make a new folder called dot Claude. Inside there, I'll make another folder called commands. And then inside that, I'm gonna make a file called how about create work tree dot MD. And then inside of that, I'm gonna paste the prompt that we saw just a moment ago. Now this prompt has a hard coded feature name or a hard code branch of feature underscore A.

**VI [04:02]:** Thư mục đặc biệt đó là `.claude/commands`. Bên trong một tệp nằm trong thư mục đó, chúng ta sẽ viết toàn bộ prompt của mình, rồi sau đó có thể dễ dàng chạy custom prompt này bất cứ khi nào muốn. Để tôi chỉ cho bạn cách dùng tính năng này để tạo một worktree mới thật dễ dàng. Trong cửa sổ trình soạn thảo ban đầu của tôi, tôi sẽ tạo một thư mục mới tên là `.claude`. Bên trong đó, tôi tạo thêm một thư mục tên là `commands`. Và bên trong đó nữa, tôi sẽ tạo một tệp tên là `create_worktree.md` chẳng hạn. Rồi bên trong tệp đó, tôi sẽ dán đoạn prompt mà chúng ta vừa thấy lúc nãy. Hiện tại thì prompt này đang gán cứng (hardcode) tên tính năng hoặc branch là `feature_a`.

> **EN [04:46]:** And I don't always want to have exactly that string. So I'm gonna replace it with a special string of dollar sign arguments, all capitals. This allows us to inject some additional argument when we actually run this custom command. So now if I save this file and restart Claude code very quickly, I can run slash project colon, create work tree. It's called specifically create work tree 'cause that is the name of the file I create inside that commands directory. I'll then put in a space and then the name of this new work tree.

**VI [04:46]:** Và không phải lúc nào tôi cũng muốn dùng chính xác chuỗi đó. Vì vậy, tôi sẽ thay thế nó bằng một chuỗi đặc biệt gồm dấu đô-la và chữ `ARGUMENTS` viết hoa toàn bộ. Điều này cho phép chúng ta truyền thêm tham số khi thực sự chạy custom command này. Bây giờ, nếu tôi lưu file này và khởi động lại nhanh Claude Code, tôi có thể chạy lệnh gạch chéo `project`, hai chấm, `create work tree`. Tên chính xác là `create work tree` vì đó là tên file tôi đã tạo bên trong thư mục `commands` đó. Sau đó tôi thêm một dấu cách rồi nhập tên của worktree mới này.

> **EN [05:23]:** I'm gonna call it feature underscore B this time around. So now feature B is gonna be taken and substituted in for wherever I had placed dollar sign capital arguments. So now if I run this, I should very quickly see a new work tree created. And before long, I've got my new code editor instance. So now this one is open inside of work tree feature underscore B. And I can see that the additional work tree has been created inside that tree's directory. Now that we've seen how we can create multiple different work trees, I want to give you a full demo here. I'm going to create four separate work trees. Each one is going to be designed to complete some different tasks.

**VI [05:23]:** Lần này tôi sẽ đặt tên cho nó là `feature_B`. Như vậy, giá trị `feature_B` này sẽ được lấy và thay thế vào bất kỳ chỗ nào tôi đã đặt chuỗi dấu đô-la `ARGUMENTS` viết hoa. Giờ nếu tôi chạy lệnh này, rất nhanh sau đó tôi sẽ thấy một worktree mới được tạo ra. Và chẳng mấy chốc, tôi đã có một cửa sổ trình soạn thảo mã mới. Cửa sổ này đang mở bên trong worktree `feature_B`, và tôi có thể thấy worktree bổ sung đó đã được tạo bên trong thư mục của cây worktree. Sau khi đã thấy cách tạo nhiều worktree khác nhau, giờ tôi muốn trình bày cho bạn một bản demo hoàn chỉnh. Tôi sẽ tạo bốn worktree riêng biệt, mỗi worktree được thiết kế để hoàn thành một tác vụ khác nhau.

> **EN [06:01]:** So I'm gonna have four instances of Claude code running. The first one is going to add in some tests around documents. The second one is gonna add in some logging. The third one is gonna add in two new tools and then the fourth one is gonna add in a subtract tool. I'm going to run all these tasks in parallel and then I'm going to merge the changes from all them back into my main branch. So for step number one, I'm going to create four separate work trees. I now have four separate editor instances, one for each feature that I want to implement. I will start up Claude code in each and give each of them some directions on some feature to add in. When a work tree is complete, I will ask Claude to commit that code.

**VI [06:01]:** Như vậy tôi sẽ chạy bốn phiên bản Claude Code cùng lúc. Phiên bản đầu tiên sẽ thêm các bài test liên quan đến tài liệu. Phiên bản thứ hai sẽ thêm phần ghi log. Phiên bản thứ ba sẽ thêm hai tool mới, và phiên bản thứ tư sẽ thêm một tool phép trừ. Tôi sẽ chạy song song tất cả các tác vụ này, rồi sau đó merge các thay đổi từ tất cả chúng trở lại nhánh `main` của mình. Vậy ở bước đầu tiên, tôi sẽ tạo bốn worktree riêng biệt. Hiện tại tôi đã có bốn cửa sổ trình soạn thảo riêng, mỗi cửa sổ ứng với một tính năng mà tôi muốn triển khai. Tôi sẽ khởi chạy Claude Code trong từng cửa sổ và giao cho mỗi phiên bản hướng dẫn về tính năng cần bổ sung. Khi một worktree hoàn thành, tôi sẽ yêu cầu Claude commit đoạn code đó.

> **EN [06:39]:** Then when they are all complete, it is time to merge all these changes from these different branches back into my main branch. We do not have to do this by hand. Instead, we can ask Claude to do it for us. So I put together another prompt here, which I'm going to wire up as an additional custom command inside my project. This prompt is asking Claude to go into one of our different feature work trees, take a look at the most recent commit just to understand what was done and then attempt to merge those changes back into the main branch. I'm going to add this prompt in as another custom prompt inside my project. So inside of Claude commands, I'll make a new file. I'll call this one merge work tree, paste that in. I'll then restart Claude code.

**VI [06:39]:** Sau đó, khi tất cả đã hoàn thành, đã đến lúc merge toàn bộ các thay đổi từ những branch khác nhau này trở lại nhánh `main`. Chúng ta không cần phải làm việc này thủ công; thay vào đó, chúng ta có thể yêu cầu Claude làm giúp mình. Vì vậy, tôi đã soạn sẵn một prompt khác ở đây và sẽ gắn nó thành một custom command bổ sung trong dự án. Prompt này yêu cầu Claude đi vào một trong các worktree tính năng khác nhau, xem qua commit gần nhất để nắm được những gì đã được thực hiện, rồi tiến hành merge các thay đổi đó trở lại nhánh `main`. Tôi sẽ thêm prompt này dưới dạng một custom prompt khác trong dự án của mình. Bên trong thư mục `commands` của Claude, tôi sẽ tạo một file mới, đặt tên là `merge work tree`, dán nội dung đó vào, rồi khởi động lại Claude Code.

> **EN [07:18]:** I'll then run the merge work tree command and I'm going to first ask it to merge and how about the document tests branch that was just created. I can then repeat this process for all the other work trees as well. When I merge in the subtract feature, there will be a merge conflict, but Claude is going to automatically resolve the conflict for me. When everything is merged in, I can then ask Claude to clean up all these different work trees that have been created. And that's it.

**VI [07:18]:** Tiếp theo, tôi sẽ chạy lệnh `merge work tree` và trước hết yêu cầu nó merge nhánh kiểm thử tài liệu vừa được tạo. Sau đó tôi có thể lặp lại quy trình này cho tất cả các worktree khác nữa. Khi tôi merge tính năng phép trừ vào, sẽ xảy ra một merge conflict (xung đột khi gộp nhánh), nhưng Claude sẽ tự động xử lý xung đột đó cho tôi. Khi mọi thứ đã được merge xong xuôi, tôi có thể yêu cầu Claude dọn dẹp toàn bộ các worktree đã tạo trước đó. Và thế là xong.

> **EN [07:57]:** So I've now implemented four separate features entirely in parallel through the use of Git work trees. This is clearly a really big productivity increase

**VI [07:57]:** Vậy là tôi vừa triển khai hoàn toàn song song bốn tính năng riêng biệt thông qua việc sử dụng Git worktree. Rõ ràng đây là một bước cải thiện rất lớn về năng suất.

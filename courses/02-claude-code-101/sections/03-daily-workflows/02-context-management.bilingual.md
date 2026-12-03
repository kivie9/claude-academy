# 3.2 — Context management
**Tiêu đề (VI):** Quản lý ngữ cảnh
- **Khóa học:** Claude Code 101 · **Chương 3:** Daily workflows
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/context-management
- **Bản tiếng Anh nguyên gốc:** [`02-context-management.en.md`](./02-context-management.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### Context Management
### Quản lý ngữ cảnh

> **EN:**
> Context is Claude's working memory. Every file it reads, every command it
> runs, every message you send — it all takes up space in the context window.

**VI:** Ngữ cảnh (context) là bộ nhớ làm việc của Claude. Mọi file Claude đọc, mọi lệnh được chạy, mọi tin nhắn bạn gửi — tất cả đều chiếm dung lượng trong context window (cửa sổ ngữ cảnh).

## What is the Context Window?
## Context Window là gì?

> **EN:**
> Think of the context window as the amount of space Claude can hold in its memory. Whenever you enter a prompt, Claude reads a file, runs a tool call, or receives a tool call result, it's all adding to the context window. Since there's a finite amount of space, it becomes important to optimize how you use it.

**VI:** Hãy hình dung context window là phần dung lượng mà Claude có thể lưu giữ trong bộ nhớ của mình. Mỗi khi bạn nhập một prompt, Claude đọc file, thực hiện tool call hay nhận kết quả của tool call, tất cả đều được cộng thêm vào context window. Vì dung lượng này có giới hạn, việc tối ưu hóa cách bạn sử dụng nó trở nên rất quan trọng.

![Diagram showing the context window as a grid of tokens — some taken, most available](https://academy.claude.com/assets/media/0b452da83b5903a000236abfd55cc34f13f28dbfeb7e3acc9f6da07cdd78241e.jpg)

## What Happens When Context Fills Up
## Điều gì xảy ra khi ngữ cảnh bị đầy

> **EN:**
> When you approach the limit, the context window is automatically **compacted**. Compaction summarizes important details and removes unnecessary tool call results to free up space. Note that this process can potentially lose details.

**VI:** Khi bạn tiến gần đến giới hạn, context window sẽ tự động được **nén lại** (compacted). Quá trình nén (compaction) sẽ tóm tắt các chi tiết quan trọng và loại bỏ những kết quả tool call không cần thiết để giải phóng dung lượng. Lưu ý rằng quá trình này có thể làm mất một số chi tiết.

![Claude Code showing ](https://academy.claude.com/assets/media/9511065cfe218d3894f551b9096b6eead92b74f5714126e6ccdd26e2d4a5f4a0.jpg)

![Claude Code displaying a compact summary of the previous conversation including key technical concepts and files](https://academy.claude.com/assets/media/c3ffa828680432059b60f9d16757bd282558ded41e12d4bca1d3ef32bf1d8b57.jpg)

## Commands
## Các lệnh

> **EN:**
> You can run compaction manually with the `/compact` command. This compacts everything up to that point. It's handy when you want to free up context space while keeping a memory of what you previously worked on.

**VI:** Bạn có thể thực hiện nén ngữ cảnh thủ công bằng lệnh `/compact`. Lệnh này sẽ nén toàn bộ nội dung tính đến thời điểm hiện tại. Điều này rất hữu ích khi bạn muốn giải phóng dung lượng ngữ cảnh nhưng vẫn giữ lại ký ức về những gì bạn đã làm trước đó.

![The /compact command in Claude Code](https://academy.claude.com/assets/media/d348719608e1d100f9adaca481d43be6759a9d3e896b67de6054e8cf6591dfe5.jpg)

> **EN:**
> If you want to completely start from scratch with no memory of the previous session, run `/clear`. This removes everything.

**VI:** Nếu bạn muốn bắt đầu lại hoàn toàn từ đầu mà không lưu giữ gì từ phiên làm việc trước, hãy chạy `/clear`. Lệnh này sẽ xóa sạch mọi thứ.

![Running /clear in Claude Code to start a fresh session](https://academy.claude.com/assets/media/d4580543d210eb2c29558798da0662f934a44553fccb2609e8038ee4ad1104c2.jpg)

> **EN:**
> To check the state of your context, run the `/context` command. You'll get a high-level overview of your context size, the categories taking up the most space, and a visual graphic showing the breakdown.

**VI:** Để kiểm tra trạng thái ngữ cảnh, hãy chạy lệnh `/context`. Bạn sẽ nhận được cái nhìn tổng quan về kích thước ngữ cảnh hiện tại, các thành phần đang chiếm nhiều dung lượng nhất và biểu đồ trực quan thể hiện tỷ lệ phân bổ.

![Output of the /context command showing context usage breakdown with a visual bar chart](https://academy.claude.com/assets/media/d0b6a1d0ad4a21aa61a48751f2d382a77edc3fde154f8f5aebd2509ebc325420.jpg)

## When to Use Which
## Khi nào dùng lệnh nào

> **EN:**
> A general rule of thumb:

**VI:** Một nguyên tắc chung dễ nhớ là:

> **EN:**
> - **Use `/compact`** when you're working on a specific feature and running up against the context limit but need to continue. Keeping the context relevant to your current feature is important.

**VI:** - **Dùng `/compact`** khi bạn đang làm một tính năng cụ thể, sắp chạm giới hạn ngữ cảnh nhưng vẫn cần tiếp tục. Việc giữ lại ngữ cảnh liên quan đến tính năng hiện tại rất quan trọng.

> **EN:**
> - **Use `/clear`** when you want to start a new feature. You don't want the previous conversation to introduce bias into something new. For things you want Claude to remember across sessions, put them in your CLAUDE.md file so it doesn't have to rediscover things from scratch.

**VI:** - **Dùng `/clear`** khi bạn muốn bắt đầu một tính năng mới. Bạn sẽ không muốn cuộc hội thoại trước đó gây thiên lệch cho những thứ mới mẻ sắp làm. Với những thông tin muốn Claude ghi nhớ xuyên suốt các phiên làm việc, hãy đưa chúng vào file CLAUDE.md để Claude không phải tự tìm hiểu lại từ đầu.

![A CLAUDE.md file with commands, important notes, and architecture sections](https://academy.claude.com/assets/media/c31ad4239bea62c006ae5d41ab0c60d0c0d2e89676ddeee440e139e1690c1f67.jpg)

## Tips for Saving Context Space
## Mẹo tiết kiệm dung lượng ngữ cảnh

> **EN:**
> **Be specific.** A vague prompt might seem smaller, but it actually costs more context in the long run. Without clear instructions, Claude is forced to explore your codebase more and do its own reasoning — which takes up far more context space than a detailed prompt would.

**VI:** **Hãy viết thật cụ thể.** Một prompt mơ hồ trông có vẻ ngắn hơn, nhưng về lâu dài lại tốn nhiều ngữ cảnh hơn. Khi thiếu chỉ dẫn rõ ràng, Claude buộc phải tự dò tìm thêm trong codebase và tự suy luận — điều này tiêu tốn nhiều dung lượng context window hơn hẳn so với một prompt chi tiết.

> **EN:**
> **Manage your MCP servers.** By default, a connected MCP server loads only its tool names and instructions into context, and Claude loads a tool's full details when it needs that tool. Each server still takes some space, so if you have servers configured for things unrelated to the current project, consider turning them off.

**VI:** **Quản lý các MCP server của bạn.** Mặc định, một MCP server đang kết nối chỉ nạp tên các tool và hướng dẫn của nó vào ngữ cảnh, còn chi tiết đầy đủ của một tool sẽ được Claude nạp khi cần dùng đến. Tuy nhiên, mỗi server vẫn chiếm một phần dung lượng nhất định, vì vậy nếu bạn đang cấu hình những server không liên quan đến dự án hiện tại, hãy cân nhắc tắt chúng đi.

> **EN:**
> **Use subagents.** Subagents run in parallel with your main agent but have a completely separate context window. For tasks where you only need the answer — like "where are the authentication endpoints located?" — a subagent does the work and returns just a summary to your main agent, keeping your primary context clean.

**VI:** **Sử dụng subagent.** Các subagent chạy song song với agent chính nhưng sở hữu một context window hoàn toàn tách biệt. Với những tác vụ mà bạn chỉ cần kết quả cuối cùng — chẳng hạn như "các authentication endpoint nằm ở đâu?" — subagent sẽ xử lý công việc và chỉ trả về bản tóm tắt cho agent chính, giúp ngữ cảnh chính của bạn luôn gọn gàng.

## Recap
## Tổng kết

> **EN:**
> Managing context within Claude Code is crucial. Use `/compact` to summarize long sessions and `/clear` to start fresh. To use your context window effectively: be specific with your prompts, check what's consuming your current context, and use subagents to delegate tasks where you only need the result.

**VI:** Quản lý ngữ cảnh trong Claude Code là yếu tố then chốt. Hãy dùng `/compact` để tóm tắt các phiên làm việc dài và `/clear` để bắt đầu lại từ đầu. Để sử dụng context window hiệu quả: hãy viết prompt thật cụ thể, kiểm tra xem điều gì đang chiếm dụng ngữ cảnh hiện tại, và tận dụng subagent để ủy quyền những tác vụ mà bạn chỉ cần nhận kết quả.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Context is Claude's working memory. Every file it reads, every command it runs, every message you send, it all takes up space in the context window.

**VI:** Ngữ cảnh (context) là bộ nhớ làm việc của Claude. Mọi file Claude đọc, mọi lệnh được chạy, mọi tin nhắn bạn gửi — tất cả đều chiếm dung lượng trong context window.

> **EN:** Think of the context window as the amount of space that Claude can hold in its memory. Whenever you enter a prompt, Claude reads a file, runs a tool call, gets a tool call result. This is adding on to the context window. And since there's only a finite amount you can put in the context window, it becomes extremely important to optimize this as much as possible.

**VI:** Hãy hình dung context window là phần dung lượng mà Claude có thể lưu giữ trong bộ nhớ của mình. Mỗi khi bạn nhập prompt, Claude đọc file, thực hiện tool call hay nhận kết quả từ tool call, tất cả đều được cộng dồn vào context window. Và vì lượng dữ liệu có thể đưa vào context window là hữu hạn, việc tối ưu hóa dung lượng này nhiều nhất có thể trở nên cực kỳ quan trọng.

> **EN:** Now, when you approach this limit, the context window is automatically compacted. Compaction will summarize important details and remove the unnecessary tool call results and free up a lot of space in your context window. Do note, though, that this could potentially lose details in your previous conversation. You can run the compaction manually as well with the /compact command. This will compact everything that you've done up to that point, which could be handy if you want to clear up context space, but also have a memory of what you previously worked on. If you want to completely start from scratch without memory of what was previously worked on, you can also run /clear, and that will remove everything starting from scratch.

**VI:** Khi bạn tiến gần đến giới hạn này, context window sẽ tự động được nén lại. Quá trình nén sẽ tóm tắt các chi tiết quan trọng, loại bỏ những kết quả tool call không cần thiết và giải phóng rất nhiều dung lượng trong context window. Tuy nhiên, hãy lưu ý rằng điều này có khả năng làm mất đi một số chi tiết trong cuộc hội thoại trước đó. Bạn cũng có thể tự chạy quá trình nén thủ công bằng lệnh /compact. Lệnh này sẽ nén toàn bộ những gì bạn đã làm tính đến thời điểm đó — rất tiện lợi nếu bạn muốn giải phóng dung lượng ngữ cảnh nhưng vẫn giữ được ký ức về phần việc đã làm trước đó. Còn nếu muốn bắt đầu lại hoàn toàn từ đầu mà không lưu giữ bất kỳ ký ức nào từ trước, bạn có thể chạy /clear để xóa sạch mọi thứ và làm mới hoàn toàn.

> **EN:** To check the state of your context, run the /context command. Here, you'll get a big picture of how large your context size is, the different categories that are taking up the most context, and a graphic showing you all of this.

**VI:** Để kiểm tra trạng thái ngữ cảnh, hãy chạy lệnh /context. Tại đây, bạn sẽ có được bức tranh tổng thể về kích thước ngữ cảnh hiện tại, các thành phần khác nhau đang chiếm nhiều dung lượng nhất, kèm theo biểu đồ hiển thị toàn bộ thông tin đó.

> **EN:** A general rule of thumb is when you're working on a specific feature and are going over the context window but need to continue, then compact. Keeping the context relevant for this feature is important when continuing development. If you have finished the plan and want to start on a new feature, then clear. You don't want the previous conversation to present bias in anything new that you want to create. For things that you do want Claude to remember in other sessions, put it in the CLAUDE.md file. That way, it doesn't have to rediscover things from scratch all over again.

**VI:** Một nguyên tắc chung dễ áp dụng là: khi bạn đang phát triển một tính năng cụ thể và sắp vượt quá giới hạn context window nhưng vẫn cần làm tiếp, hãy dùng compact. Việc giữ lại ngữ cảnh liên quan đến tính năng đó rất quan trọng để tiếp tục phát triển. Ngược lại, nếu bạn đã hoàn thành kế hoạch và muốn chuyển sang một tính năng mới, hãy dùng clear. Bạn sẽ không muốn cuộc hội thoại trước tạo ra thiên lệch cho những thứ mới mà mình muốn xây dựng. Còn với những điều bạn muốn Claude ghi nhớ ở các phiên làm việc khác, hãy đưa chúng vào file CLAUDE.md. Nhờ vậy, Claude không phải tự tìm hiểu lại mọi thứ từ đầu nữa.

> **EN:** Be specific. The irony behind writing a smaller prompt is that in the long run, it will take up more context. Without being explicit, Claude is forced to look around your codebase more and do its own thinking, which takes up a lot more context window space than if you were just a little bit more clear with a sentence or two.

**VI:** Hãy viết thật cụ thể. Điều nghịch lý khi viết một prompt ngắn gọn quá mức là về lâu dài nó lại tốn nhiều ngữ cảnh hơn. Khi không được hướng dẫn rõ ràng, Claude buộc phải tự tìm kiếm khắp codebase nhiều hơn và tự suy luận, qua đó chiếm dụng nhiều dung lượng context window hơn hẳn so với việc bạn diễn đạt rõ ràng thêm một hai câu.

> **EN:** MCP servers load all of the tools available into context by default. So if you have a lot of MCP servers for things that are unrelated to the project, it might be worth turning them off. You can also try out skills, which works similarly to MCP servers, but doesn't put the entire thing into context, saving you space.

**VI:** Theo mặc định, các MCP server sẽ nạp toàn bộ các tool hiện có vào ngữ cảnh. Vì vậy, nếu bạn có nhiều MCP server phục vụ cho những việc không liên quan đến dự án, bạn nên cân nhắc tắt bớt chúng đi. Bạn cũng có thể thử dùng các skill — chúng hoạt động tương tự như MCP server nhưng không nạp toàn bộ nội dung vào ngữ cảnh, giúp bạn tiết kiệm dung lượng đáng kể.

> **EN:** Subagents run in parallel with your main agent but have a completely separate context window. So for tasks that require an answer without the journey, like where is the authentication endpoint located, you can have the subagent do the work and return just a summary to your main agent.

**VI:** Các subagent chạy song song với agent chính nhưng có một context window hoàn toàn tách biệt. Do đó, đối với những tác vụ bạn chỉ cần câu trả lời mà không cần theo dõi toàn bộ quá trình tìm kiếm — như hỏi xem authentication endpoint nằm ở đâu — bạn có thể giao cho subagent thực hiện rồi chỉ trả về bản tóm tắt cho agent chính.

> **EN:** Managing context within Claude Code is crucial. Use /compact to summarize long sessions and /clear to start fresh. To use your context window effectively, be specific with what you want. Check what's using your current context window and use subagents to delegate tasks you only need the answer for.

**VI:** Quản lý ngữ cảnh trong Claude Code là việc vô cùng quan trọng. Hãy dùng /compact để tóm tắt các phiên làm việc dài và /clear để bắt đầu mới hoàn toàn. Để sử dụng context window hiệu quả, hãy mô tả thật cụ thể điều bạn muốn, kiểm tra xem thành phần nào đang tiêu tốn context window hiện tại và sử dụng subagent để ủy quyền những tác vụ mà bạn chỉ cần kết quả cuối cùng.

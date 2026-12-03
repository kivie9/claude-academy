# 4.2 — Building your first managed agent
**Tiêu đề (VI):** Xây dựng managed agent đầu tiên của bạn
- **Khóa học:** Claude Platform 101 · **Chương 4:** Managed Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486264
- **Bản tiếng Anh nguyên gốc:** [`02-building-your-first-managed-agent.en.md`](./02-building-your-first-managed-agent.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### Building your first managed agent
### Xây dựng managed agent đầu tiên của bạn

> **EN:**
> If you've built an agent loop by hand, you know the drill: while loops, stop
> reason switches, tool executions. That works, and for a lot of features it's
> actually the right shape. But sometimes that loop is going to run for a very
> long time — minutes, maybe even hours — across many tools, with state to
> keep, files to write, and work to resume after a network hiccup. At that
> point, you don't want to run the loop on your server. You want to delegate
> it. That's what **managed agents** are.

**VI:** Nếu bạn từng tự tay xây dựng một agent loop, hẳn bạn đã quen với quy trình: vòng lặp while, rẽ nhánh kiểm tra lý do dừng và thực thi tool. Cách đó hoạt động hiệu quả, và với nhiều tính năng thì đó thực sự là cấu trúc phù hợp. Nhưng đôi khi vòng lặp đó sẽ chạy rất lâu — hàng phút, thậm chí hàng giờ — qua nhiều tool khác nhau, cần duy trì trạng thái, ghi file và tiếp tục công việc sau khi mạng bị gián đoạn. Lúc đó, bạn không muốn tự chạy vòng lặp trên server của mình nữa mà muốn ủy thác nó đi. Đó chính là **managed agents**.

## What is a managed agent?
## Managed agent là gì?

> **EN:**
> A managed agent is an agent loop that runs on Anthropic's infrastructure instead of yours. You describe the agent once, you give it an environment to work in, and you start a session. Anthropic runs the loop, and you just stream the events back out as it works.

**VI:** Managed agent là một agent loop chạy trên hạ tầng của Anthropic thay vì hạ tầng của bạn. Bạn chỉ cần mô tả agent một lần, cấp cho nó một môi trường làm việc và khởi tạo một session. Anthropic sẽ vận hành vòng lặp, còn bạn chỉ việc stream các event trả về trong lúc agent làm việc.

> **EN:**
> Managed agents are enabled by default for every API account — no special access needed.

**VI:** Managed agents được bật mặc định cho mọi tài khoản API — không cần quyền truy cập đặc biệt.

## The four primitives
## Bốn thành phần cốt lõi

> **EN:**
> There are four primitives, and they come in order:

**VI:** Có bốn thành phần cốt lõi, đi theo đúng thứ tự sau:

> **EN:**
> - **Agent** — the persona: model, system prompt, and toolset. This is reusable across many runs.

**VI:** - **Agent** — phần định danh: model, system prompt và toolset. Thành phần này có thể tái sử dụng qua nhiều lần chạy.

> **EN:**
> - **Environment** — where the agent runs: cloud or self-hosted, networking config, and so on.

**VI:** - **Environment** — nơi agent chạy: trên cloud hoặc self-hosted, cấu hình mạng, v.v.

> **EN:**
> - **Session** — a single run of an agent inside a certain environment. The session is the unit of work.

**VI:** - **Session** — một phiên chạy đơn lẻ của agent bên trong một environment cụ thể. Session chính là đơn vị công việc.

> **EN:**
> - **Events** — the messages flowing in and out: the agent's actions, the tool calls, the results, the replies.

**VI:** - **Events** — các thông điệp truyền vào và xuất ra: hành động của agent, các tool call, kết quả và câu trả lời.

> **EN:**
> Here's how the pieces fit together: your app talks to a session, the session drives work inside the environment, and everything that happens flows back out through the event stream:

**VI:** Cách các thành phần này phối hợp với nhau như sau: ứng dụng của bạn giao tiếp với một session, session điều phối công việc bên trong environment, và mọi thứ diễn ra đều được đẩy ngược ra ngoài qua event stream:

![Architecture diagram showing an agent connected to a Session, which drives an Environment, with results flowing back through an Event Stream to your app](https://academy.claude.com/assets/media/0f28503f2b590760b94b151181e62bda17d55eab4f80a23b512817b07ecf46e3.png)

> **EN:**
> Notice the shift here: you're not running a while loop. You're sending events and reading events.

**VI:** Hãy để ý sự thay đổi ở đây: bạn không còn tự chạy vòng lặp while nữa. Bạn chỉ gửi event và đọc event.

## The smallest possible managed agent
## Managed agent tối giản nhất

> **EN:**
> Let's build the smallest managed agent that does something useful: create a file in the temp drive, count its lines, and report back.

**VI:** Hãy cùng xây dựng một managed agent tối giản nhất nhưng làm được việc hữu ích: tạo một file trong ổ đĩa tạm, đếm số dòng của file đó và báo cáo lại.

> **EN:**
> For tools, we'll use the **agent toolset** — Anthropic's bundled file, bash, and web tools. They work fine for this task, so we don't have to define any tools ourselves.

**VI:** Về phần tool, chúng ta sẽ dùng **agent toolset** — bộ tool tích hợp sẵn của Anthropic cho file, bash và web. Chúng đáp ứng tốt tác vụ này nên bạn không cần phải tự định nghĩa thêm tool nào.

## Step 1: Create the agent
## Bước 1: Tạo agent

> **EN:**
> First, we create the agent. Note the agent toolset defined right in the `tools` array — that's the bundled toolset:

**VI:** Đầu tiên, chúng ta tạo agent. Hãy chú ý đến agent toolset được khai báo ngay trong mảng `tools` — đó chính là bộ tool tích hợp sẵn:

```
import anthropic

client = anthropic.Anthropic()

agent = client.beta.agents.create(
    name="Line Counter",
    model="claude-opus-5",
    system="You are a helpful agent that completes small file tasks.",
    tools=[
        {"type": "agent_toolset_20260401", "default_config": {"enabled": True}}
    ],
)
```

> **EN:**
> Remember: the agent is reusable. Create it once and run it across many sessions.

**VI:** Hãy nhớ: agent có thể tái sử dụng. Bạn chỉ cần tạo một lần và dùng nó cho nhiều session khác nhau.

## Step 2: Create the environment
## Bước 2: Tạo environment

> **EN:**
> Next, the environment. It defines the sandbox your agent runs in: cloud, with `limited` networking. With `limited`, the sandbox and the web tools reach only the hosts you list in `allowed_hosts`. This task needs no network, so we list none. Use `unrestricted` only when the agent must reach sites you can't list in advance. Each session gets its own sandbox, and that's where the file gets written:

**VI:** Tiếp theo là environment. Thành phần này định nghĩa sandbox nơi agent của bạn chạy: trên cloud, với chế độ mạng `limited`. Ở chế độ `limited`, sandbox và các web tool chỉ có thể truy cập những host bạn liệt kê trong `allowed_hosts`. Tác vụ này không cần mạng nên ta để danh sách trống. Chỉ sử dụng `unrestricted` khi agent bắt buộc phải truy cập những trang web mà bạn không thể liệt kê trước. Mỗi session sẽ có một sandbox riêng, và file sẽ được ghi vào đó:

```
environment = client.beta.environments.create(
    name="line-counter-env",
    config={
        "type": "cloud",
        "networking": {"type": "limited"},
    },
)
```

## Step 3: Create the session
## Bước 3: Tạo session

> **EN:**
> Then we create a session with our agent and environment, plus an optional title. The session is the unit of work:

**VI:** Sau đó, chúng ta tạo một session từ agent và environment vừa tạo, kèm theo tiêu đề tùy chọn. Session chính là đơn vị công việc:

```
session = client.beta.sessions.create(
    agent=agent.id,
    environment_id=environment.id,
    title="Count lines demo",
)
```

## Step 4: Open the stream, then send the kickoff
## Bước 4: Mở stream, sau đó gửi tin nhắn mở đầu

> **EN:**
> Now we open the event stream — and notice that we do this **first**. The stream only delivers events that occur after it opens, so always open it before sending the kickoff message. Then we send the user message into the live stream:

**VI:** Bây giờ chúng ta mở event stream — và lưu ý rằng phải làm bước này **trước tiên**. Stream chỉ gửi các event phát sinh sau thời điểm nó được mở, vì vậy hãy luôn mở stream trước khi gửi tin nhắn khởi động. Sau đó, chúng ta gửi tin nhắn của người dùng vào stream đang mở:

```
with client.beta.sessions.events.stream(session_id=session.id) as stream:
    # Stream is open — now send the kickoff
    client.beta.sessions.events.send(
        session_id=session.id,
        events=[
            {
                "type": "user.message",
                "content": [
                    {
                        "type": "text",
                        "text": "Create a file in the temp directory, "
                                "count its lines, and report back.",
                    }
                ],
            }
        ],
    )
```

> **EN:**
> Notice it's `events` — plural. Events are how everything flows in this API.

**VI:** Chú ý tên dùng ở dạng số nhiều là `events`. Trong API này, mọi luồng dữ liệu đều vận hành qua các event.

## Step 5: Consume the stream
## Bước 5: Đọc dữ liệu từ stream

> **EN:**
> Finally, we consume the stream. There are three event types that matter for this demo:

**VI:** Cuối cùng, chúng ta đọc và xử lý stream. Có ba loại event quan trọng trong phần demo này:

> **EN:**
> - `agent.message` — Claude's text

**VI:** - `agent.message` — nội dung văn bản của Claude

> **EN:**
> - `agent.tool_use` — what tool Claude picked

**VI:** - `agent.tool_use` — tool mà Claude đã chọn

> **EN:**
> - `session.status_idle` — the agent has stopped and is waiting for input

**VI:** - `session.status_idle` — agent đã dừng và đang chờ dữ liệu đầu vào

> **EN:**
> This demo stops at the first idle event. In your own app, check `event.stop_reason.type` before you treat the work as done: `end_turn` means the agent finished its turn or you interrupted it, and `requires_action` means a tool call needs an answer from you.

**VI:** Bản demo này dừng ngay ở event idle đầu tiên. Trong ứng dụng thực tế của bạn, hãy kiểm tra `event.stop_reason.type` trước khi coi công việc đã hoàn tất: `end_turn` nghĩa là agent đã kết thúc lượt hoặc bạn đã ngắt giữa chừng, còn `requires_action` nghĩa là một tool call đang cần phản hồi từ bạn.

```
    for event in stream:
        if event.type == "agent.message":
            for block in event.content:
                if block.type == "text":
                    print(block.text, end="", flush=True)
        elif event.type == "agent.tool_use":
            print(f"\n[tool] {event.name}")
        elif event.type == "session.status_idle":
            print("\n--- Agent done ---")
            break
```

> **EN:**
> Run it, and the output is the agent reasoning out loud — actual text, the tools it picks, and a final answer. All of it running inside Anthropic's container, not yours:

**VI:** Khi chạy đoạn code này, kết quả đầu ra sẽ là quá trình suy luận trực tiếp của agent — gồm văn bản thực tế, các tool nó chọn và câu trả lời cuối cùng. Toàn bộ quá trình này đều chạy bên trong container của Anthropic, không phải của bạn:

![Terminal output of the managed agent run: agent, environment, and session IDs are created, then the event stream shows the agent writing the file, running its tools, and reporting that the file contains 3 lines](https://academy.claude.com/assets/media/03c04c48b719f7af90281aa7bbc14d5a79606514b28c3d4febbe5d1366f3e16b.png)

## The trade
## Sự đánh đổi

> **EN:**
> Usually with agents, we have our own loop where we have to control everything. With managed agents, you delegate that loop, the sandbox, and the resumability — and just consume the event stream as it comes in. The session's event history is stored on the server. So if your connection drops, open a new stream, list the past events to see what you missed, and skip any live event the list already returned. See [Reconnect without missing events](https://platform.claude.com/docs/en/managed-agents/events-and-streaming#reconnect-without-missing-events) for the code.

**VI:** Thông thường khi làm việc với agent, bạn phải tự viết vòng lặp và kiểm soát mọi thứ. Với managed agents, bạn ủy thác phần vòng lặp, sandbox và khả năng khôi phục tiến trình — rồi chỉ việc đọc event stream trả về. Lịch sử event của session được lưu trữ trên server. Vì vậy nếu kết nối bị rớt, bạn chỉ cần mở một stream mới, liệt kê các event trước đó để xem mình đã bỏ lỡ gì, và bỏ qua các event trực tiếp mà danh sách vừa trả về đã có. Xem code mẫu tại [Kết nối lại mà không bỏ lỡ event](https://platform.claude.com/docs/en/managed-agents/events-and-streaming#reconnect-without-missing-events).

> **EN:**
> In a production app, this is the shape for long-running, file-touching, "go organize this for me" tasks. Picture a file share cleanup: a managed agent reads a target directory structure spec, walks the messy incoming folder, moves files into the right project folders, archives duplicates and zero-byte garbage, and flags anything it can't confidently place — all in a session that can run for minutes against thousands of files. Here's what that looks like in a real app — a fileshare cleanup dashboard streaming the agent's activity live as it sorts, archives, and flags files:

**VI:** Trong ứng dụng production, đây là mô hình lý tưởng cho các tác vụ chạy dài, thao tác nhiều trên file theo kiểu "hãy sắp xếp đống này giúp tôi". Hãy hình dung bài toán dọn dẹp thư mục chia sẻ (file share): một managed agent đọc bản đặc tả cấu trúc thư mục đích, duyệt qua thư mục đầu vào lộn xộn, di chuyển các file vào đúng thư mục dự án, lưu trữ các file trùng lặp và file rác 0 byte, đồng thời gắn cờ những gì nó không chắc chắn vị trí — tất cả diễn ra trong một session có thể chạy hàng phút với hàng nghìn file. Đây là hình ảnh minh họa trong một ứng dụng thực tế — một dashboard dọn dẹp file share đang stream trực tiếp hoạt động của agent khi nó phân loại, lưu trữ và gắn cờ các file:

![A fileshare cleanup web app powered by a managed agent, showing the folder tree being organized alongside a live activity feed of the agent](https://academy.claude.com/assets/media/95406d68d7a048f36b750fa6fee3665efe4c6bed6b909eb1d6549b584794e5dd.png)

## Recap
## Tóm tắt

> **EN:**
> - **Managed agents are the agent loop, run for you** — on Anthropic's infrastructure instead of your server.

**VI:** - **Managed agents là agent loop được vận hành sẵn cho bạn** — chạy trên hạ tầng của Anthropic thay vì server của bạn.

> **EN:**
> - The flow is: **create an agent, create an environment, create a session, send events in, and stream events out**.

**VI:** - Luồng thực hiện gồm: **tạo agent, tạo environment, tạo session, gửi event vào và stream event ra**.

> **EN:**
> - The **agent** (model, system prompt, toolset) is reusable across runs; the **session** is a single run; **events** are how everything flows.

**VI:** - **Agent** (model, system prompt, toolset) có thể tái sử dụng qua nhiều lần chạy; **session** là một lần chạy đơn lẻ; còn **events** là cách mọi dữ liệu luân chuyển.

> **EN:**
> - Open the event stream **before** sending your kickoff message — it only delivers events that occur after it opens.

**VI:** - Hãy mở event stream **trước khi** gửi tin nhắn khởi động — stream chỉ gửi các event phát sinh sau khi nó được mở.

> **EN:**
> - Watch for three events: `agent.message` (text), `agent.tool_use` (tool picks), and `session.status_idle` (stopped and waiting for input, with `stop_reason.type` saying why).

**VI:** - Theo dõi ba loại event chính: `agent.message` (nội dung văn bản), `agent.tool_use` (tool được chọn) và `session.status_idle` (đã dừng và chờ đầu vào, kèm theo `stop_reason.type` cho biết lý do).

> **EN:**
> - Reach for managed agents when the loop would run too long, do too much, or need to survive a hiccup. Reach for a manual loop when you want full control.

**VI:** - Hãy chọn managed agents khi vòng lặp cần chạy lâu, xử lý nhiều việc hoặc cần chống chịu sự cố gián đoạn. Còn nếu muốn kiểm soát toàn bộ mọi thứ, hãy tự xây dựng vòng lặp thủ công.

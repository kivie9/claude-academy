# 4.2 — Xây dựng managed agent đầu tiên của bạn

- **Khóa học:** Claude Platform 101 · **Chương 4:** Managed Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486264
- **Bản tiếng Anh gốc:** [`02-building-your-first-managed-agent.en.md`](./02-building-your-first-managed-agent.en.md)

---

### Xây dựng managed agent đầu tiên của bạn

Nếu bạn từng tự tay xây dựng một agent loop, hẳn bạn đã quen với quy trình: vòng lặp while, rẽ nhánh kiểm tra lý do dừng và thực thi tool. Cách đó hoạt động hiệu quả, và với nhiều tính năng thì đó thực sự là cấu trúc phù hợp. Nhưng đôi khi vòng lặp đó sẽ chạy rất lâu — hàng phút, thậm chí hàng giờ — qua nhiều tool khác nhau, cần duy trì trạng thái, ghi file và tiếp tục công việc sau khi mạng bị gián đoạn. Lúc đó, bạn không muốn tự chạy vòng lặp trên server của mình nữa mà muốn ủy thác nó đi. Đó chính là **managed agents**.

## Managed agent là gì?

Managed agent là một agent loop chạy trên hạ tầng của Anthropic thay vì hạ tầng của bạn. Bạn chỉ cần mô tả agent một lần, cấp cho nó một môi trường làm việc và khởi tạo một session. Anthropic sẽ vận hành vòng lặp, còn bạn chỉ việc stream các event trả về trong lúc agent làm việc.

Managed agents được bật mặc định cho mọi tài khoản API — không cần quyền truy cập đặc biệt.

## Bốn thành phần cốt lõi

Có bốn thành phần cốt lõi, đi theo đúng thứ tự sau:

- **Agent** — phần định danh: model, system prompt và toolset. Thành phần này có thể tái sử dụng qua nhiều lần chạy.

- **Environment** — nơi agent chạy: trên cloud hoặc self-hosted, cấu hình mạng, v.v.

- **Session** — một phiên chạy đơn lẻ của agent bên trong một environment cụ thể. Session chính là đơn vị công việc.

- **Events** — các thông điệp truyền vào và xuất ra: hành động của agent, các tool call, kết quả và câu trả lời.

Cách các thành phần này phối hợp với nhau như sau: ứng dụng của bạn giao tiếp với một session, session điều phối công việc bên trong environment, và mọi thứ diễn ra đều được đẩy ngược ra ngoài qua event stream:

![Architecture diagram showing an agent connected to a Session, which drives an Environment, with results flowing back through an Event Stream to your app](https://academy.claude.com/assets/media/0f28503f2b590760b94b151181e62bda17d55eab4f80a23b512817b07ecf46e3.png)

Hãy để ý sự thay đổi ở đây: bạn không còn tự chạy vòng lặp while nữa. Bạn chỉ gửi event và đọc event.

## Managed agent tối giản nhất

Hãy cùng xây dựng một managed agent tối giản nhất nhưng làm được việc hữu ích: tạo một file trong ổ đĩa tạm, đếm số dòng của file đó và báo cáo lại.

Về phần tool, chúng ta sẽ dùng **agent toolset** — bộ tool tích hợp sẵn của Anthropic cho file, bash và web. Chúng đáp ứng tốt tác vụ này nên bạn không cần phải tự định nghĩa thêm tool nào.

## Bước 1: Tạo agent

Đầu tiên, chúng ta tạo agent. Hãy chú ý đến agent toolset được khai báo ngay trong mảng `tools` — đó chính là bộ tool tích hợp sẵn:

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

Hãy nhớ: agent có thể tái sử dụng. Bạn chỉ cần tạo một lần và dùng nó cho nhiều session khác nhau.

## Bước 2: Tạo environment

Tiếp theo là environment. Thành phần này định nghĩa sandbox nơi agent của bạn chạy: trên cloud, với chế độ mạng `limited`. Ở chế độ `limited`, sandbox và các web tool chỉ có thể truy cập những host bạn liệt kê trong `allowed_hosts`. Tác vụ này không cần mạng nên ta để danh sách trống. Chỉ sử dụng `unrestricted` khi agent bắt buộc phải truy cập những trang web mà bạn không thể liệt kê trước. Mỗi session sẽ có một sandbox riêng, và file sẽ được ghi vào đó:

```
environment = client.beta.environments.create(
    name="line-counter-env",
    config={
        "type": "cloud",
        "networking": {"type": "limited"},
    },
)
```

## Bước 3: Tạo session

Sau đó, chúng ta tạo một session từ agent và environment vừa tạo, kèm theo tiêu đề tùy chọn. Session chính là đơn vị công việc:

```
session = client.beta.sessions.create(
    agent=agent.id,
    environment_id=environment.id,
    title="Count lines demo",
)
```

## Bước 4: Mở stream, sau đó gửi tin nhắn mở đầu

Bây giờ chúng ta mở event stream — và lưu ý rằng phải làm bước này **trước tiên**. Stream chỉ gửi các event phát sinh sau thời điểm nó được mở, vì vậy hãy luôn mở stream trước khi gửi tin nhắn khởi động. Sau đó, chúng ta gửi tin nhắn của người dùng vào stream đang mở:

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

Chú ý tên dùng ở dạng số nhiều là `events`. Trong API này, mọi luồng dữ liệu đều vận hành qua các event.

## Bước 5: Đọc dữ liệu từ stream

Cuối cùng, chúng ta đọc và xử lý stream. Có ba loại event quan trọng trong phần demo này:

- `agent.message` — nội dung văn bản của Claude

- `agent.tool_use` — tool mà Claude đã chọn

- `session.status_idle` — agent đã dừng và đang chờ dữ liệu đầu vào

Bản demo này dừng ngay ở event idle đầu tiên. Trong ứng dụng thực tế của bạn, hãy kiểm tra `event.stop_reason.type` trước khi coi công việc đã hoàn tất: `end_turn` nghĩa là agent đã kết thúc lượt hoặc bạn đã ngắt giữa chừng, còn `requires_action` nghĩa là một tool call đang cần phản hồi từ bạn.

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

Khi chạy đoạn code này, kết quả đầu ra sẽ là quá trình suy luận trực tiếp của agent — gồm văn bản thực tế, các tool nó chọn và câu trả lời cuối cùng. Toàn bộ quá trình này đều chạy bên trong container của Anthropic, không phải của bạn:

![Terminal output of the managed agent run: agent, environment, and session IDs are created, then the event stream shows the agent writing the file, running its tools, and reporting that the file contains 3 lines](https://academy.claude.com/assets/media/03c04c48b719f7af90281aa7bbc14d5a79606514b28c3d4febbe5d1366f3e16b.png)

## Sự đánh đổi

Thông thường khi làm việc với agent, bạn phải tự viết vòng lặp và kiểm soát mọi thứ. Với managed agents, bạn ủy thác phần vòng lặp, sandbox và khả năng khôi phục tiến trình — rồi chỉ việc đọc event stream trả về. Lịch sử event của session được lưu trữ trên server. Vì vậy nếu kết nối bị rớt, bạn chỉ cần mở một stream mới, liệt kê các event trước đó để xem mình đã bỏ lỡ gì, và bỏ qua các event trực tiếp mà danh sách vừa trả về đã có. Xem code mẫu tại [Kết nối lại mà không bỏ lỡ event](https://platform.claude.com/docs/en/managed-agents/events-and-streaming#reconnect-without-missing-events).

Trong ứng dụng production, đây là mô hình lý tưởng cho các tác vụ chạy dài, thao tác nhiều trên file theo kiểu "hãy sắp xếp đống này giúp tôi". Hãy hình dung bài toán dọn dẹp thư mục chia sẻ (file share): một managed agent đọc bản đặc tả cấu trúc thư mục đích, duyệt qua thư mục đầu vào lộn xộn, di chuyển các file vào đúng thư mục dự án, lưu trữ các file trùng lặp và file rác 0 byte, đồng thời gắn cờ những gì nó không chắc chắn vị trí — tất cả diễn ra trong một session có thể chạy hàng phút với hàng nghìn file. Đây là hình ảnh minh họa trong một ứng dụng thực tế — một dashboard dọn dẹp file share đang stream trực tiếp hoạt động của agent khi nó phân loại, lưu trữ và gắn cờ các file:

![A fileshare cleanup web app powered by a managed agent, showing the folder tree being organized alongside a live activity feed of the agent](https://academy.claude.com/assets/media/95406d68d7a048f36b750fa6fee3665efe4c6bed6b909eb1d6549b584794e5dd.png)

## Tóm tắt

- **Managed agents là agent loop được vận hành sẵn cho bạn** — chạy trên hạ tầng của Anthropic thay vì server của bạn.

- Luồng thực hiện gồm: **tạo agent, tạo environment, tạo session, gửi event vào và stream event ra**.

- **Agent** (model, system prompt, toolset) có thể tái sử dụng qua nhiều lần chạy; **session** là một lần chạy đơn lẻ; còn **events** là cách mọi dữ liệu luân chuyển.

- Hãy mở event stream **trước khi** gửi tin nhắn khởi động — stream chỉ gửi các event phát sinh sau khi nó được mở.

- Theo dõi ba loại event chính: `agent.message` (nội dung văn bản), `agent.tool_use` (tool được chọn) và `session.status_idle` (đã dừng và chờ đầu vào, kèm theo `stop_reason.type` cho biết lý do).

- Hãy chọn managed agents khi vòng lặp cần chạy lâu, xử lý nhiều việc hoặc cần chống chịu sự cố gián đoạn. Còn nếu muốn kiểm soát toàn bộ mọi thứ, hãy tự xây dựng vòng lặp thủ công.

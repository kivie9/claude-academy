# 3.2 — Skills
**Tiêu đề (VI):** Skills
- **Khóa học:** Claude Platform 101 · **Chương 3:** Extending your Agent
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486259
- **Bản tiếng Anh nguyên gốc:** [`02-skills.en.md`](./02-skills.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### Skills
### Skills

> **EN:**
> **Skills** are folders of instructions, scripts, and resources that Claude
> loads dynamically to improve performance on specialized tasks. At the core
> of every Skill is a `SKILL.md` file — a packaged set of instructions you
> upload once and then attach to any `messages.create` call. You're teaching
> Claude how *you* do something: your status report format, your review
> checklist, your release notes. Claude reads the Skill, follows the
> procedure, and produces output in your shape.

**VI:** **Skills** là các thư mục chứa hướng dẫn, script và tài nguyên mà Claude tải động nhằm nâng cao hiệu quả xử lý các tác vụ chuyên biệt. Trọng tâm của mỗi Skill là một file `SKILL.md` — bộ hướng dẫn được đóng gói để bạn tải lên một lần rồi đính kèm vào bất kỳ lệnh gọi `messages.create` nào. Bạn đang dạy Claude cách *bạn* thực hiện một công việc: từ định dạng báo cáo tiến độ, danh sách kiểm tra (checklist) khi review cho đến ghi chú phát hành (release notes). Claude sẽ đọc Skill, tuân theo quy trình và tạo ra kết quả đúng theo khuôn mẫu của bạn.

## Skills vs. tools
## Skills so với tools

> **EN:**
> It's worth being clear on the difference, because the two solve different problems:

**VI:** Bạn nên phân biệt rõ hai khái niệm này, vì chúng giải quyết những bài toán khác nhau:

> **EN:**
> - **Tools** connect Claude to data and actions. "Look up this code section," "send this email" — Claude calls the tool, and something else runs.

**VI:** - **Tools** kết nối Claude với dữ liệu và hành động. Chẳng hạn "tra cứu đoạn code này" hay "gửi email này" — Claude gọi tool, và một hệ thống khác sẽ thực thi.

> **EN:**
> - **Skills** teach Claude a procedure. "Generate the daily status report following this template" — it's a playbook Claude reads and follows, which sometimes means running bundled scripts itself.

**VI:** - **Skills** dạy Claude một quy trình. Chẳng hạn "tạo báo cáo tiến độ hằng ngày theo mẫu này" — đây là một cẩm nang hướng dẫn để Claude đọc và làm theo, đôi khi bao gồm việc tự chạy các script đi kèm.

> **EN:**
> A simple way to remember it: tools are about **what** Claude can do, while Skills are about **how** you want it done.

**VI:** Cách đơn giản để ghi nhớ: tools quyết định Claude có thể làm **gì**, còn Skills quyết định bạn muốn việc đó được thực hiện **như thế nào**.

![Side-by-side comparison of tools and Skills: tools connect to data, take actions, and run code — what Claude can do; Skills teach a procedure with just instructions, no code runs — how you want it done](https://academy.claude.com/assets/media/fd2be0ac3b94e987b89d3865962a16834bd580142870e7eda1c0b608800f5a3d.png)

> **EN:**
> One more thing worth knowing: Skills don't load fully into context on startup. Only the name and description load at first. When your agent decides a Skill is relevant, it then loads the full Skill into context. That keeps your context lean even when many Skills are available.

**VI:** Một điểm nữa đáng lưu ý: Skills không tải toàn bộ vào context ngay khi khởi động. Ban đầu chỉ có tên và phần mô tả được nạp vào. Khi agent xác định một Skill là phù hợp, nó mới tải toàn bộ nội dung Skill đó vào context. Cách này giúp context của bạn luôn gọn nhẹ ngay cả khi có sẵn rất nhiều Skills.

## Uploading a Skill
## Tải lên một Skill

> **EN:**
> Skills are uploaded once to your workspace, then referenced by ID. You can upload directly on the Claude Platform, or do it programmatically:

**VI:** Skills được tải lên workspace một lần, sau đó được tham chiếu qua ID. Bạn có thể tải lên trực tiếp trên Claude Platform hoặc thực hiện qua code:

```
skill = client.skills.create(
    display_name="Status Report Generator",
    files=files_from_dir("status-report-skill"),  # folder containing SKILL.md
)

print(skill.id)  # reference this ID in future requests
```

> **EN:**
> For this example, I want a **status report generator**. All the rules for what makes a good status report — sections, tone, how to summarize, how to handle blockers — live in a Skill packaged ahead of time. The activity log itself is just a string passed in at request time.

**VI:** Trong ví dụ này, chúng ta cần một **trình tạo báo cáo tiến độ (status report generator)**. Mọi quy tắc để có một báo cáo tiến độ chuẩn — từ các đề mục, văn phong, cách tóm tắt cho đến cách xử lý các điểm nghẽn (blockers) — đều nằm trong một Skill đã được đóng gói sẵn. Bản thân nhật ký hoạt động (activity log) chỉ là một chuỗi ký tự được truyền vào tại thời điểm gửi request.

## Attaching a Skill to a request
## Đính kèm Skill vào request

> **EN:**
> Skills attach to a request through the container configuration — a `skills` array inside the container, where each entry names a `skill_id` and `version`. Here's the full call for the status report generator:

**VI:** Skills được đính kèm vào request thông qua cấu hình container — cụ thể là mảng `skills` bên trong container, trong đó mỗi phần tử chỉ định `skill_id` và `version`. Dưới đây là toàn bộ lệnh gọi cho trình tạo báo cáo tiến độ:

```
response = client.messages.create(
    model="claude-opus-5",
    max_tokens=4096,
    container={
        "skills": [
            {
                "type": "custom",
                "skill_id": skill.id,
                "version": "latest",
            }
        ]
    },
    tools=[
        {
            "type": "code_execution_20250825",
            "name": "code_execution",
        }
    ],
    messages=[
        {
            "role": "user",
            "content": f"Generate the daily status report from this activity log:\n\n{activity_log}",
        }
    ],
)
```

> **EN:**
> A few things worth pointing out:

**VI:** Có một vài điểm đáng chú ý:

> **EN:**
> - We're calling the standard `client.messages.create`, with no beta header. Skills are generally available on the Claude API, so the `skills-2025-10-02` **beta header** is no longer required; requests that still send it continue to work unchanged.

**VI:** - Chúng ta đang gọi hàm `client.messages.create` tiêu chuẩn mà không cần beta header. Skills hiện đã được phát hành chính thức (generally available) trên Claude API, nên **beta header** `skills-2025-10-02` không còn bắt buộc nữa; tuy nhiên các request vẫn gửi kèm header này vẫn tiếp tục hoạt động bình thường.

> **EN:**
> - `container.skills` is where the Skill attaches. It's a **list**, so you can layer multiple Skills onto one call.

**VI:** - `container.skills` là nơi đính kèm Skill. Đây là một **danh sách (list)**, nên bạn có thể kết hợp nhiều Skills trong cùng một lệnh gọi.

> **EN:**
> - **Code execution** is turned on here too. It's required: on the API, Skills run inside the code execution tool's container, which is what lets Skill procedures do real work — like running scripts in a terminal.

**VI:** - **Code execution** (thực thi mã) cũng được bật ở đây. Điều này là bắt buộc: trên API, Skills chạy bên trong container của tool code execution, cho phép các quy trình trong Skill thực hiện các công việc thực tế — chẳng hạn như chạy script trong terminal.

## Running it
## Chạy thử

> **EN:**
> The output is a status report formatted exactly the way the Skill says to format it. Sections, tone, blocker handling — all of it comes from the `SKILL.md` file you uploaded. The user prompt is one line; the procedure lives in the Skill.

**VI:** Kết quả trả về là một báo cáo tiến độ được định dạng chính xác theo chỉ dẫn trong Skill. Các đề mục, văn phong, cách xử lý điểm nghẽn — tất cả đều xuất phát từ file `SKILL.md` bạn đã tải lên. User prompt chỉ dài một dòng; toàn bộ quy trình đều nằm trong Skill.

![Terminal output of the generated daily status report, with Done and Blockers sections and a summary formatted by the Skill](https://academy.claude.com/assets/media/5c1e886ab00552e07e934c958bbd602d6064d8e85fe68d5e2f889f6475936085.png)

> **EN:**
> In a production app, this is how a team standardizes output across an entire feature. With this daily status report endpoint, every PM gets the same structure, the same tone, the same sections, in the same order — without anyone copy-pasting a template into a prompt.

**VI:** Trong môi trường production, đây là cách một đội ngũ chuẩn hóa đầu ra trên toàn bộ tính năng. Với endpoint tạo báo cáo tiến độ hằng ngày này, mọi PM đều nhận được cùng một cấu trúc, cùng văn phong, cùng các đề mục theo đúng một thứ tự — mà không ai phải sao chép-dán mẫu báo cáo vào prompt.

![A project management app with a Daily reports page, where each project](https://academy.claude.com/assets/media/4478cdfddef8b5db5e3feed935cb6d163dcefd01f337a9425d0fd447b62b31b2.png)

## Recap
## Tổng kết

> **EN:**
> - **Skills package your procedures.** A `SKILL.md` file (plus any scripts and resources) teaches Claude how you want something done.

**VI:** - **Skills đóng gói quy trình của bạn.** Một file `SKILL.md` (cùng các script và tài nguyên đi kèm) dạy Claude cách bạn muốn một công việc được thực hiện.

> **EN:**
> - **Tools vs. Skills:** tools are about what Claude can do; Skills are about how you want it done.

**VI:** - **Tools so với Skills:** tools quyết định Claude có thể làm gì; Skills quyết định bạn muốn việc đó được thực hiện như thế nào.

> **EN:**
> - **Skills load progressively.** Only the name and description load at startup; the full Skill loads into context when the agent decides to use it.

**VI:** - **Skills tải theo nhu cầu (progressively).** Chỉ tên và mô tả được nạp khi khởi động; toàn bộ Skill chỉ được tải vào context khi agent quyết định sử dụng nó.

> **EN:**
> - **Upload once** with `client.skills.create`, then **attach** with `container.skills` on any `messages.create` call — a list, so you can layer multiple Skills.

**VI:** - **Tải lên một lần** bằng `client.skills.create`, sau đó **đính kèm** qua `container.skills` trong bất kỳ lệnh gọi `messages.create` nào — vì là một danh sách nên bạn có thể kết hợp nhiều Skills.

> **EN:**
> - **Pair with code execution** when the Skill's procedure needs to do real work.

**VI:** - **Kết hợp với code execution** khi quy trình trong Skill cần thực hiện các tác vụ thực tế.

> **EN:**
> - Reach for a Skill when the **how** matters as much as the **what**.

**VI:** - Hãy chọn dùng Skill khi cách làm (**như thế nào**) cũng quan trọng ngang với kết quả (**cái gì**).

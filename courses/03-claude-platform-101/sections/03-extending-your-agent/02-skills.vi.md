# 3.2 — Skills

- **Khóa học:** Claude Platform 101 · **Chương 3:** Mở rộng Agent của bạn
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486259
- **Bản tiếng Anh gốc:** [`02-skills.en.md`](./02-skills.en.md)

---

### Skills

**Skills** là các thư mục chứa hướng dẫn, script và tài nguyên mà Claude tải động nhằm nâng cao hiệu quả xử lý các tác vụ chuyên biệt. Trọng tâm của mỗi Skill là một file `SKILL.md` — bộ hướng dẫn được đóng gói để bạn tải lên một lần rồi đính kèm vào bất kỳ lệnh gọi `messages.create` nào. Bạn đang dạy Claude cách *bạn* thực hiện một công việc: từ định dạng báo cáo tiến độ, danh sách kiểm tra (checklist) khi review cho đến ghi chú phát hành (release notes). Claude sẽ đọc Skill, tuân theo quy trình và tạo ra kết quả đúng theo khuôn mẫu của bạn.

## Skills so với tools

Bạn nên phân biệt rõ hai khái niệm này, vì chúng giải quyết những bài toán khác nhau:

- **Tools** kết nối Claude với dữ liệu và hành động. Chẳng hạn "tra cứu đoạn code này" hay "gửi email này" — Claude gọi tool, và một hệ thống khác sẽ thực thi.

- **Skills** dạy Claude một quy trình. Chẳng hạn "tạo báo cáo tiến độ hằng ngày theo mẫu này" — đây là một cẩm nang hướng dẫn để Claude đọc và làm theo, đôi khi bao gồm việc tự chạy các script đi kèm.

Cách đơn giản để ghi nhớ: tools quyết định Claude có thể làm **gì**, còn Skills quyết định bạn muốn việc đó được thực hiện **như thế nào**.

![Side-by-side comparison of tools and Skills: tools connect to data, take actions, and run code — what Claude can do; Skills teach a procedure with just instructions, no code runs — how you want it done](https://academy.claude.com/assets/media/fd2be0ac3b94e987b89d3865962a16834bd580142870e7eda1c0b608800f5a3d.png)

Một điểm nữa đáng lưu ý: Skills không tải toàn bộ vào context ngay khi khởi động. Ban đầu chỉ có tên và phần mô tả được nạp vào. Khi agent xác định một Skill là phù hợp, nó mới tải toàn bộ nội dung Skill đó vào context. Cách này giúp context của bạn luôn gọn nhẹ ngay cả khi có sẵn rất nhiều Skills.

## Tải lên một Skill

Skills được tải lên workspace một lần, sau đó được tham chiếu qua ID. Bạn có thể tải lên trực tiếp trên Claude Platform hoặc thực hiện qua code:

```
skill = client.skills.create(
    display_name="Status Report Generator",
    files=files_from_dir("status-report-skill"),  # folder containing SKILL.md
)

print(skill.id)  # reference this ID in future requests
```

Trong ví dụ này, chúng ta cần một **trình tạo báo cáo tiến độ (status report generator)**. Mọi quy tắc để có một báo cáo tiến độ chuẩn — từ các đề mục, văn phong, cách tóm tắt cho đến cách xử lý các điểm nghẽn (blockers) — đều nằm trong một Skill đã được đóng gói sẵn. Bản thân nhật ký hoạt động (activity log) chỉ là một chuỗi ký tự được truyền vào tại thời điểm gửi request.

## Đính kèm Skill vào request

Skills được đính kèm vào request thông qua cấu hình container — cụ thể là mảng `skills` bên trong container, trong đó mỗi phần tử chỉ định `skill_id` và `version`. Dưới đây là toàn bộ lệnh gọi cho trình tạo báo cáo tiến độ:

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

Có một vài điểm đáng chú ý:

- Chúng ta đang gọi hàm `client.messages.create` tiêu chuẩn mà không cần beta header. Skills hiện đã được phát hành chính thức (generally available) trên Claude API, nên **beta header** `skills-2025-10-02` không còn bắt buộc nữa; tuy nhiên các request vẫn gửi kèm header này vẫn tiếp tục hoạt động bình thường.

- `container.skills` là nơi đính kèm Skill. Đây là một **danh sách (list)**, nên bạn có thể kết hợp nhiều Skills trong cùng một lệnh gọi.

- **Code execution** (thực thi mã) cũng được bật ở đây. Điều này là bắt buộc: trên API, Skills chạy bên trong container của tool code execution, cho phép các quy trình trong Skill thực hiện các công việc thực tế — chẳng hạn như chạy script trong terminal.

## Chạy thử

Kết quả trả về là một báo cáo tiến độ được định dạng chính xác theo chỉ dẫn trong Skill. Các đề mục, văn phong, cách xử lý điểm nghẽn — tất cả đều xuất phát từ file `SKILL.md` bạn đã tải lên. User prompt chỉ dài một dòng; toàn bộ quy trình đều nằm trong Skill.

![Terminal output of the generated daily status report, with Done and Blockers sections and a summary formatted by the Skill](https://academy.claude.com/assets/media/5c1e886ab00552e07e934c958bbd602d6064d8e85fe68d5e2f889f6475936085.png)

Trong môi trường production, đây là cách một đội ngũ chuẩn hóa đầu ra trên toàn bộ tính năng. Với endpoint tạo báo cáo tiến độ hằng ngày này, mọi PM đều nhận được cùng một cấu trúc, cùng văn phong, cùng các đề mục theo đúng một thứ tự — mà không ai phải sao chép-dán mẫu báo cáo vào prompt.

![A project management app with a Daily reports page, where each project](https://academy.claude.com/assets/media/4478cdfddef8b5db5e3feed935cb6d163dcefd01f337a9425d0fd447b62b31b2.png)

## Tổng kết

- **Skills đóng gói quy trình của bạn.** Một file `SKILL.md` (cùng các script và tài nguyên đi kèm) dạy Claude cách bạn muốn một công việc được thực hiện.

- **Tools so với Skills:** tools quyết định Claude có thể làm gì; Skills quyết định bạn muốn việc đó được thực hiện như thế nào.

- **Skills tải theo nhu cầu (progressively).** Chỉ tên và mô tả được nạp khi khởi động; toàn bộ Skill chỉ được tải vào context khi agent quyết định sử dụng nó.

- **Tải lên một lần** bằng `client.skills.create`, sau đó **đính kèm** qua `container.skills` trong bất kỳ lệnh gọi `messages.create` nào — vì là một danh sách nên bạn có thể kết hợp nhiều Skills.

- **Kết hợp với code execution** khi quy trình trong Skill cần thực hiện các tác vụ thực tế.

- Hãy chọn dùng Skill khi cách làm (**như thế nào**) cũng quan trọng ngang với kết quả (**cái gì**).

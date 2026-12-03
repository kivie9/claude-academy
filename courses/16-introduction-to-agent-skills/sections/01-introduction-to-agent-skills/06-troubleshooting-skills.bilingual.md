# 1.6 — Troubleshooting skills
**Tiêu đề (VI):** Khắc phục sự cố skills
- **Khóa học:** Introduction to agent skills · **Chương 1:** Introduction to agent skills
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-agent-skills/troubleshooting-skills
- **Bản tiếng Anh nguyên gốc:** [`06-troubleshooting-skills.en.md`](./06-troubleshooting-skills.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 8 minutes*

**VI:** *Thời lượng ước tính: 8 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Use the skills validator to catch structural issues before debugging

**VI:** - Sử dụng skills validator để phát hiện các lỗi cấu trúc trước khi gỡ lỗi

> **EN:**
> - Diagnose and fix common skill triggering and loading problems

**VI:** - Chẩn đoán và khắc phục các sự cố thường gặp khi kích hoạt và tải skill

> **EN:**
> - Resolve skill priority conflicts between enterprise, personal, and project skills

**VI:** - Giải quyết xung đột thứ tự ưu tiên giữa enterprise, personal và project skills

> **EN:**
> - Debug runtime errors including missing dependencies, permissions, and path issues

**VI:** - Gỡ lỗi khi chạy (runtime errors) bao gồm thiếu thư viện phụ thuộc, quyền thực thi và vấn đề đường dẫn

## Troubleshooting skills
## Khắc phục sự cố skills

> **EN:**
> When skills don't work as expected, the problem usually falls into a few
> predictable categories. This video walks through each one — from skills
> that don't trigger to priority conflicts to runtime failures — and gives
> you a systematic troubleshooting approach. You'll also learn about the
> skills validator tool and how to use `claude --debug` to diagnose loading
> issues.

**VI:** Khi skills không hoạt động như mong đợi, nguyên nhân thường rơi vào một vài nhóm lỗi dễ đoán. Video này sẽ đi qua từng nhóm — từ việc skill không được kích hoạt, xung đột thứ tự ưu tiên cho đến lỗi khi chạy — và cung cấp cho bạn phương pháp khắc phục sự cố một cách có hệ thống. Bạn cũng sẽ tìm hiểu về công cụ skills validator và cách dùng `claude --debug` để chẩn đoán các vấn đề khi tải skill.

## Key takeaways
## Điểm chính cần nhớ

> **EN:**
> - Start with the **skills validator tool** — it catches structural problems before you spend time debugging other things

**VI:** - Bắt đầu với **công cụ skills validator** — công cụ này phát hiện các lỗi cấu trúc trước khi bạn tốn thời gian gỡ lỗi những vấn đề khác

> **EN:**
> - If a skill **doesn't trigger**, the cause is almost always the description — add trigger phrases that match how you actually phrase requests

**VI:** - Nếu một skill **không được kích hoạt**, nguyên nhân hầu như luôn nằm ở phần mô tả — hãy thêm các cụm từ kích hoạt khớp với cách bạn thực sự diễn đạt yêu cầu

> **EN:**
> - If a skill **doesn't load**, check that `SKILL.md` is inside a named directory (not at the skills root) and the file name is exactly `SKILL.md`

**VI:** - Nếu một skill **không được tải**, hãy kiểm tra xem `SKILL.md` có nằm trong một thư mục có tên riêng (không phải ở thư mục gốc của skills) và tên file có chính xác là `SKILL.md` hay không

> **EN:**
> - If the **wrong skill gets used**, your descriptions are too similar — make them more distinct

**VI:** - Nếu **skill bị dùng nhầm**, các mô tả của bạn đang quá giống nhau — hãy làm cho chúng khác biệt rõ ràng hơn

> **EN:**
> - For **runtime errors**, check dependencies, file permissions (`chmod +x`), and path separators (use forward slashes everywhere)

**VI:** - Với **lỗi khi chạy (runtime errors)**, hãy kiểm tra các thư viện phụ thuộc, quyền thực thi file (`chmod +x`) và ký tự phân tách đường dẫn (luôn dùng dấu gạch chéo xuôi ở mọi nơi)

> **EN:**
> When skills don't work, the problem usually falls into one of a few categories: the skill doesn't trigger, doesn't load, has conflicts, or fails at runtime. The good news is that most fixes are pretty straightforward.

**VI:** Khi skills không hoạt động, vấn đề thường rơi vào một trong vài nhóm sau: skill không được kích hoạt, không được tải, bị xung đột hoặc gặp lỗi khi chạy. Tin tốt là hầu hết các cách khắc phục đều khá đơn giản.

## Use the Skills Validator
## Sử dụng Skills Validator

> **EN:**
> The first thing to try is the `claude plugin validate` command. In your shell, run `claude plugin validate ~/.claude/skills` for personal skills or `claude plugin validate .claude/skills` for project skills. It requires Claude Code v2.1.233 or later.

**VI:** Việc đầu tiên bạn nên thử là lệnh `claude plugin validate`. Trong shell, hãy chạy `claude plugin validate ~/.claude/skills` đối với personal skills hoặc `claude plugin validate .claude/skills` đối với project skills. Lệnh này yêu cầu Claude Code v2.1.233 trở lên.

> **EN:**
> The validator finds `SKILL.md` files whose frontmatter doesn't parse, so you catch that problem before you spend time debugging other things. The video above shows a separate verifier that you install with `uv`.

**VI:** Công cụ validator sẽ tìm ra các file `SKILL.md` có phần frontmatter không thể phân tích cú pháp, giúp bạn phát hiện lỗi đó trước khi mất thời gian gỡ lỗi các phần khác. Video trên minh họa một trình kiểm tra riêng biệt mà bạn cài đặt bằng `uv`.

## Skill Doesn't Trigger
## Skill không được kích hoạt

> **EN:**
> Your skill exists and passes validation, but Claude isn't using it when you expect. The cause is almost always the description.

**VI:** Skill của bạn đã tồn tại và vượt qua bước kiểm tra của validator, nhưng Claude lại không sử dụng nó khi bạn mong đợi. Nguyên nhân hầu như luôn nằm ở phần mô tả.

> **EN:**
> Claude uses semantic matching, so your request needs to overlap with the description's meaning. If there's not enough overlap, no match. Here's what to do:

**VI:** Claude sử dụng cơ chế khớp ngữ nghĩa (**semantic matching**), vì vậy yêu cầu của bạn cần có sự giao thoa về mặt ý nghĩa với phần mô tả. Nếu độ trùng khớp chưa đủ, hệ thống sẽ không khớp. Bạn hãy thực hiện các bước sau:

> **EN:**
> - Check your description against how you're actually phrasing requests

**VI:** - Đối chiếu phần mô tả với cách bạn thực sự diễn đạt yêu cầu

> **EN:**
> - Add trigger phrases users would actually say

**VI:** - Thêm các cụm từ kích hoạt mà người dùng thực tế sẽ nói

> **EN:**
> - Test with variations like "help me profile this," "why is this slow?", "make this faster"

**VI:** - Thử nghiệm với nhiều biến thể như "help me profile this", "why is this slow?", "make this faster"

> **EN:**
> - If any variation fails to trigger, add those keywords to your description

**VI:** - Nếu có biến thể nào không kích hoạt được skill, hãy bổ sung các từ khóa đó vào phần mô tả

## Skill Doesn't Load
## Skill không được tải

> **EN:**
> If your skill doesn't appear when you ask Claude "what skills are available," check these structural requirements:

**VI:** Nếu skill của bạn không xuất hiện khi bạn hỏi Claude "what skills are available", hãy kiểm tra các yêu cầu cấu trúc sau:

> **EN:**
> - The `SKILL.md` file must be inside a named directory, not at the skills root

**VI:** - File `SKILL.md` phải nằm bên trong một thư mục có tên riêng, không được đặt ở thư mục gốc của skills

> **EN:**
> - The file name must be exactly `SKILL.md` — all caps on "SKILL", lowercase "md"

**VI:** - Tên file phải chính xác là `SKILL.md` — viết hoa toàn bộ chữ "SKILL", viết thường chữ "md"

> **EN:**
> Run `claude --debug` to see loading errors. Look for messages mentioning your skill name. Sometimes this alone will point you straight to the problem.

**VI:** Chạy `claude --debug` để xem các lỗi khi tải. Tìm những thông báo có nhắc đến tên skill của bạn. Đôi khi chỉ riêng bước này cũng đã chỉ thẳng cho bạn thấy vấn đề.

## Wrong Skill Gets Used
## Chọn nhầm Skill

> **EN:**
> If Claude uses the wrong skill or seems confused between skills, your descriptions are probably too similar. Make them distinct. Being as specific as possible doesn't just help Claude decide when to use your skill — it also prevents conflicts with other similar-sounding skills.

**VI:** Nếu Claude dùng nhầm skill hoặc có vẻ nhầm lẫn giữa các skills, nhiều khả năng các phần mô tả của bạn đang quá giống nhau. Hãy làm cho chúng thật khác biệt. Mô tả càng cụ thể càng tốt không chỉ giúp Claude quyết định đúng lúc cần dùng skill của bạn, mà còn ngăn ngừa xung đột với các skills nghe tương tự khác.

## Skill Priority Conflicts
## Xung đột thứ tự ưu tiên Skill

> **EN:**
> If your personal skill is being ignored, an enterprise or higher-priority skill might have the same name.

**VI:** Nếu personal skill của bạn bị bỏ qua, có thể một enterprise skill hoặc một skill có độ ưu tiên cao hơn đang trùng tên với nó.

![](https://academy.claude.com/assets/media/75bd17ace918ad6549313137a838e24a2767a349914def59ee6edf0be1bf5972.png)

> **EN:**
> For example, if there's an enterprise "code-review" skill and you also have a personal "code-review" skill, the enterprise one wins every time. Your options:

**VI:** Ví dụ: nếu có một enterprise skill "code-review" và bạn cũng có một personal skill "code-review", phiên bản enterprise sẽ luôn được ưu tiên chọn. Các lựa chọn của bạn là:

> **EN:**
> - Rename your skill to something more distinct (this is usually the easier path)

**VI:** - Đổi tên skill của bạn thành một tên khác biệt hơn (đây thường là cách dễ dàng hơn)

> **EN:**
> - Talk to your admin about the enterprise skill

**VI:** - Trao đổi với quản trị viên về enterprise skill đó

## Plugin Skills Not Appearing
## Không thấy Plugin Skills

> **EN:**
> Installed a plugin but can't see its skills? Run `/plugin` and check that the plugin is listed and enabled under **Installed**, then read the **Errors** tab. If you installed it during this session, run `/reload-plugins`.

**VI:** Bạn đã cài đặt plugin nhưng không thấy các skills của nó? Hãy chạy `/plugin` và kiểm tra xem plugin đó có nằm trong danh sách và được bật ở mục **Installed** hay chưa, sau đó đọc tab **Errors**. Nếu bạn mới cài đặt plugin trong phiên làm việc này, hãy chạy `/reload-plugins`.

> **EN:**
> If skills still don't appear after that, the plugin structure might be wrong. Skills load from a `skills/` directory at the plugin root, not from inside `.claude-plugin/`. In your shell, run `claude plugin validate` on the plugin's directory to check its manifest and the frontmatter of each skill.

**VI:** Nếu sau đó các skills vẫn không xuất hiện, cấu trúc của plugin có thể đã bị sai. Skills được tải từ thư mục `skills/` ở thư mục gốc của plugin, chứ không phải bên trong `.claude-plugin/`. Trong shell, hãy chạy `claude plugin validate` trên thư mục của plugin để kiểm tra tệp manifest và phần frontmatter của từng skill.

## Runtime Errors
## Lỗi khi chạy (Runtime Errors)

> **EN:**
> The skill loads but fails during execution. A few common causes:

**VI:** Skill đã được tải nhưng lại gặp lỗi trong quá trình thực thi. Dưới đây là một vài nguyên nhân phổ biến:

> **EN:**
> - **Missing dependencies:** If your skill uses external packages, they must be installed. Add dependency info to your skill description so Claude knows what's needed.

**VI:** - **Thiếu thư viện phụ thuộc:** Nếu skill của bạn sử dụng các gói bên ngoài, chúng phải được cài đặt sẵn. Hãy bổ sung thông tin về các gói phụ thuộc vào phần mô tả skill để Claude biết cần những gì.

> **EN:**
> - **Permission issues:** Scripts need execute permission. Run `chmod +x` on any scripts your skill references.

**VI:** - **Lỗi phân quyền:** Các script cần có quyền thực thi. Hãy chạy `chmod +x` trên mọi script mà skill của bạn tham chiếu tới.

> **EN:**
> - **Path separators:** Use forward slashes everywhere, even on Windows.

**VI:** - **Ký tự phân tách đường dẫn:** Luôn sử dụng dấu gạch chéo xuôi ở mọi nơi, kể cả trên Windows.

## Quick Troubleshooting Checklist
## Danh sách kiểm tra nhanh khi khắc phục sự cố

> **EN:**
> - **Not triggering?** Improve your description and add trigger phrases.

**VI:** - **Không kích hoạt?** Cải thiện phần mô tả và bổ sung các cụm từ kích hoạt.

> **EN:**
> - **Not loading?** Check your path, file name, and YAML syntax.

**VI:** - **Không tải được?** Kiểm tra lại đường dẫn, tên file và cú pháp YAML.

> **EN:**
> - **Wrong skill used?** Make descriptions more distinct from each other.

**VI:** - **Dùng nhầm skill?** Làm cho các mô tả khác biệt rõ ràng với nhau hơn.

> **EN:**
> - **Being shadowed?** Check the priority hierarchy and rename if needed.

**VI:** - **Bị ghi đè (shadowed)?** Kiểm tra thứ tự phân cấp ưu tiên và đổi tên nếu cần.

> **EN:**
> - **Plugin skills missing?** Check `/plugin` for errors, then run `/reload-plugins`.

**VI:** - **Thiếu plugin skills?** Kiểm tra lỗi trong `/plugin`, sau đó chạy `/reload-plugins`.

> **EN:**
> - **Runtime failure?** Check dependencies, permissions, and paths.

**VI:** - **Lỗi khi chạy?** Kiểm tra các thư viện phụ thuộc, quyền thực thi và đường dẫn.

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - Have you encountered any of these troubleshooting scenarios in your own work? Which fix would have saved you the most time?

**VI:** - Bạn đã từng gặp tình huống khắc phục sự cố nào trong số này khi làm việc thực tế chưa? Cách xử lý nào sẽ giúp bạn tiết kiệm nhiều thời gian nhất?

> **EN:**
> - How would you set up a process to validate skills before sharing them with your team?

**VI:** - Bạn sẽ thiết lập quy trình như thế nào để kiểm tra (validate) các skills trước khi chia sẻ cho nhóm của mình?

## Course wrap-up
## Tổng kết khóa học

> **EN:**
> Congratulations on completing Introduction to Agent Skills! You've learned how to create, configure, share, and troubleshoot skills in Claude Code. As you start building skills for your own workflows, remember that the best skills come from real pain points — start with the instructions you find yourself repeating most often.

**VI:** Chúc mừng bạn đã hoàn thành khóa học Introduction to Agent Skills! Bạn đã học được cách tạo, cấu hình, chia sẻ và khắc phục sự cố cho skills trong Claude Code. Khi bắt đầu xây dựng skills cho quy trình làm việc của riêng mình, hãy nhớ rằng những skills tốt nhất luôn xuất phát từ những khó khăn thực tế — hãy bắt đầu với những chỉ dẫn mà bạn thấy mình phải lặp đi lặp lại thường xuyên nhất.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** When skills don't work, the problem usually falls into one of a few categories. The skill doesn't trigger, doesn't load, has conflicts, or fails at runtime. But, good news, most fixes are pretty straightforward. Here's some of them.

**VI:** Khi skills không hoạt động, vấn đề thường rơi vào một trong vài nhóm sau. Skill không được kích hoạt, không được tải, bị xung đột hoặc gặp lỗi khi chạy. Nhưng tin tốt là hầu hết các cách khắc phục đều khá đơn giản. Dưới đây là một số cách xử lý.

> **EN:** First thing we can do is try the AgentSkillsVerifier command. Depending on your operating system, installation steps will differ, but we recommend using uv as it's the easiest way to get it installed fast. Once installed, either navigate to your skill directory or run this command from anywhere.

**VI:** Điều đầu tiên chúng ta có thể làm là thử chạy lệnh AgentSkillsVerifier. Tùy thuộc vào hệ điều hành mà các bước cài đặt sẽ khác nhau, nhưng chúng tôi khuyên bạn nên dùng uv vì đây là cách dễ nhất để cài đặt nhanh chóng. Sau khi cài xong, bạn có thể di chuyển vào thư mục skill hoặc chạy lệnh này từ bất kỳ đâu.

> **EN:** Your skill exists, it passes the validator, but Claude isn't using it when expected. Hmm. Well, the cause is almost always the description. Claude uses semantic matching, so your request needs to overlap with the description's meaning. If there's not enough overlap... No match. Check your description against how you're phrasing requests. Add trigger phrases users would actually say. Test with variations. Help me profile this. Why is this slow? Make this faster. If any failed to trigger, add those keywords to your description.

**VI:** Skill của bạn đã có sẵn, vượt qua trình kiểm tra validator, nhưng Claude lại không dùng nó như mong đợi. Hmm. Thực ra nguyên nhân hầu như luôn nằm ở phần mô tả. Claude sử dụng cơ chế khớp ngữ nghĩa, nên yêu cầu của bạn cần giao thoa về mặt ý nghĩa với phần mô tả. Nếu độ trùng khớp không đủ... sẽ không khớp. Hãy đối chiếu phần mô tả với cách bạn đang diễn đạt yêu cầu. Thêm các cụm từ kích hoạt mà người dùng thực tế sẽ nói. Thử nghiệm với các biến thể khác nhau. "Help me profile this." "Why is this slow?" "Make this faster." Nếu biến thể nào không kích hoạt được, hãy bổ sung những từ khóa đó vào phần mô tả.

> **EN:** If your skill doesn't appear when you ask Claude what skills are available, well, check these things. Skills must be in the right location with the right structure. The SKILL.md file must be inside of a named directory, not at a skills root. The file name must be exactly SKILL.md, all caps on the skill, lowercase md. Just crossing things off the list here, okay? Just crossing them off. Run claude --debug to see loading errors. Look for messages mentioning your skill name. Sometimes this will just solve the problem for you.

**VI:** Nếu skill của bạn không xuất hiện khi bạn hỏi Claude xem có những skill nào khả dụng, hãy kiểm tra những điểm sau. Skills phải nằm đúng vị trí với cấu trúc chuẩn. File SKILL.md phải nằm trong một thư mục có tên riêng, không phải ở thư mục gốc của skills. Tên file phải chính xác là SKILL.md, viết hoa toàn bộ chữ SKILL và viết thường chữ md. Cứ rà soát từng mục trong danh sách này nhé. Chạy claude --debug để xem các lỗi khi tải. Tìm những thông báo có nhắc đến tên skill của bạn. Đôi khi chỉ bước này thôi cũng đã giúp bạn giải quyết xong vấn đề.

> **EN:** If Claude uses the wrong skill or seems confused, your descriptions are probably too similar. Make them distinct. Remember, being as specific as possible doesn't just help with Claude deciding when to use your skill, but not conflicting with other similar sounding skills.

**VI:** Nếu Claude dùng nhầm skill hoặc có vẻ bối rối, nhiều khả năng các phần mô tả của bạn đang quá giống nhau. Hãy làm cho chúng thật khác biệt. Hãy nhớ rằng, việc mô tả càng cụ thể càng tốt không chỉ giúp Claude quyết định đúng lúc cần dùng skill của bạn, mà còn tránh xung đột với những skill nghe na ná khác.

> **EN:** If your personal skill is being ignored, an enterprise or higher priority skill might have the same name. So investigate that. If you see an enterprise code review and you also have a personal code review, well, the enterprise one will win every time. So your solution is to rename your skill to something a little bit more distinct. Talk to your admin about the enterprise skill, but you'll have a better chance with number one probably.

**VI:** Nếu personal skill của bạn bị bỏ qua, có thể một enterprise skill hoặc skill có độ ưu tiên cao hơn đang trùng tên. Vì vậy hãy kiểm tra điểm này. Nếu có một enterprise skill tên code review và bạn cũng có một personal skill tên code review, thì phiên bản enterprise sẽ luôn thắng. Giải pháp cho bạn là đổi tên skill của mình thành một tên khác biệt hơn một chút. Bạn cũng có thể trao đổi với admin về enterprise skill đó, nhưng khả năng cao là cách thứ nhất sẽ khả thi hơn.

> **EN:** Install the plugin but can't see its skills? Well, clear the cache. Restart Claude Code and reinstall. If skills still don't appear, the plugin structure just might be wrong. This is when the validator tool makes sense.

**VI:** Đã cài plugin nhưng không thấy các skills của nó? Hãy xóa bộ nhớ đệm, khởi động lại Claude Code rồi cài lại. Nếu các skills vẫn chưa xuất hiện, có thể cấu trúc của plugin đang bị sai. Đây chính là lúc công cụ validator phát huy tác dụng.

> **EN:** The skill loads but fails during execution. If your skill uses external packages, they must be installed. Add this info to your description. Scripts need execute permission. Use forward slashes everywhere, even on Windows.

**VI:** Skill đã tải được nhưng gặp lỗi trong quá trình thực thi. Nếu skill của bạn sử dụng các package bên ngoài, chúng phải được cài đặt sẵn. Hãy thêm thông tin này vào phần mô tả (description). Các script cần có quyền thực thi. Hãy sử dụng dấu gạch chéo xuôi (forward slash) ở mọi nơi, kể cả trên Windows.

> **EN:** So here's a quick checklist. Not triggering? Well, improve your description and trigger phrases. Not loading? Check your path, file name, YAML syntax. Wrong skill used? Make your descriptions a little bit more distinct. Are you being shadowed? Check the priority and rename if needed. Plugins are missing? Clear your cache and reinstall. Runtime failure? Check dependencies, permissions, and paths.

**VI:** Đây là một checklist nhanh dành cho bạn. Không kích hoạt được? Hãy cải thiện phần description và các cụm từ kích hoạt (trigger phrase). Không tải được? Hãy kiểm tra đường dẫn, tên file và cú pháp YAML. Dùng nhầm skill? Hãy viết phần description phân biệt rõ ràng hơn một chút. Đang bị che khuất (shadowed)? Hãy kiểm tra mức độ ưu tiên và đổi tên nếu cần. Thiếu plugin? Hãy xóa cache và cài đặt lại. Lỗi khi chạy (runtime)? Hãy kiểm tra các dependency, quyền hạn và đường dẫn.

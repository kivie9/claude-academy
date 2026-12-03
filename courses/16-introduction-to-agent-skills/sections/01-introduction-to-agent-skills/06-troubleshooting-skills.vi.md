# 1.6 — Khắc phục sự cố skills

- **Khóa học:** Giới thiệu về agent skills · **Chương 1:** Giới thiệu về agent skills
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-agent-skills/troubleshooting-skills
- **Bản tiếng Anh gốc:** [`06-troubleshooting-skills.en.md`](./06-troubleshooting-skills.en.md)

---

## Bạn sẽ học được gì

*Thời lượng ước tính: 8 phút*

Sau bài học này, bạn sẽ có thể:

- Sử dụng skills validator để phát hiện các lỗi cấu trúc trước khi gỡ lỗi

- Chẩn đoán và khắc phục các sự cố thường gặp khi kích hoạt và tải skill

- Giải quyết xung đột thứ tự ưu tiên giữa enterprise, personal và project skills

- Gỡ lỗi khi chạy (runtime errors) bao gồm thiếu thư viện phụ thuộc, quyền thực thi và vấn đề đường dẫn

## Khắc phục sự cố skills

Khi skills không hoạt động như mong đợi, nguyên nhân thường rơi vào một vài nhóm lỗi dễ đoán. Video này sẽ đi qua từng nhóm — từ việc skill không được kích hoạt, xung đột thứ tự ưu tiên cho đến lỗi khi chạy — và cung cấp cho bạn phương pháp khắc phục sự cố một cách có hệ thống. Bạn cũng sẽ tìm hiểu về công cụ skills validator và cách dùng `claude --debug` để chẩn đoán các vấn đề khi tải skill.

## Điểm chính cần nhớ

- Bắt đầu với **công cụ skills validator** — công cụ này phát hiện các lỗi cấu trúc trước khi bạn tốn thời gian gỡ lỗi những vấn đề khác

- Nếu một skill **không được kích hoạt**, nguyên nhân hầu như luôn nằm ở phần mô tả — hãy thêm các cụm từ kích hoạt khớp với cách bạn thực sự diễn đạt yêu cầu

- Nếu một skill **không được tải**, hãy kiểm tra xem `SKILL.md` có nằm trong một thư mục có tên riêng (không phải ở thư mục gốc của skills) và tên file có chính xác là `SKILL.md` hay không

- Nếu **skill bị dùng nhầm**, các mô tả của bạn đang quá giống nhau — hãy làm cho chúng khác biệt rõ ràng hơn

- Với **lỗi khi chạy (runtime errors)**, hãy kiểm tra các thư viện phụ thuộc, quyền thực thi file (`chmod +x`) và ký tự phân tách đường dẫn (luôn dùng dấu gạch chéo xuôi ở mọi nơi)

Khi skills không hoạt động, vấn đề thường rơi vào một trong vài nhóm sau: skill không được kích hoạt, không được tải, bị xung đột hoặc gặp lỗi khi chạy. Tin tốt là hầu hết các cách khắc phục đều khá đơn giản.

## Sử dụng Skills Validator

Việc đầu tiên bạn nên thử là lệnh `claude plugin validate`. Trong shell, hãy chạy `claude plugin validate ~/.claude/skills` đối với personal skills hoặc `claude plugin validate .claude/skills` đối với project skills. Lệnh này yêu cầu Claude Code v2.1.233 trở lên.

Công cụ validator sẽ tìm ra các file `SKILL.md` có phần frontmatter không thể phân tích cú pháp, giúp bạn phát hiện lỗi đó trước khi mất thời gian gỡ lỗi các phần khác. Video trên minh họa một trình kiểm tra riêng biệt mà bạn cài đặt bằng `uv`.

## Skill không được kích hoạt

Skill của bạn đã tồn tại và vượt qua bước kiểm tra của validator, nhưng Claude lại không sử dụng nó khi bạn mong đợi. Nguyên nhân hầu như luôn nằm ở phần mô tả.

Claude sử dụng cơ chế khớp ngữ nghĩa (**semantic matching**), vì vậy yêu cầu của bạn cần có sự giao thoa về mặt ý nghĩa với phần mô tả. Nếu độ trùng khớp chưa đủ, hệ thống sẽ không khớp. Bạn hãy thực hiện các bước sau:

- Đối chiếu phần mô tả với cách bạn thực sự diễn đạt yêu cầu

- Thêm các cụm từ kích hoạt mà người dùng thực tế sẽ nói

- Thử nghiệm với nhiều biến thể như "help me profile this", "why is this slow?", "make this faster"

- Nếu có biến thể nào không kích hoạt được skill, hãy bổ sung các từ khóa đó vào phần mô tả

## Skill không được tải

Nếu skill của bạn không xuất hiện khi bạn hỏi Claude "what skills are available", hãy kiểm tra các yêu cầu cấu trúc sau:

- File `SKILL.md` phải nằm bên trong một thư mục có tên riêng, không được đặt ở thư mục gốc của skills

- Tên file phải chính xác là `SKILL.md` — viết hoa toàn bộ chữ "SKILL", viết thường chữ "md"

Chạy `claude --debug` để xem các lỗi khi tải. Tìm những thông báo có nhắc đến tên skill của bạn. Đôi khi chỉ riêng bước này cũng đã chỉ thẳng cho bạn thấy vấn đề.

## Chọn nhầm Skill

Nếu Claude dùng nhầm skill hoặc có vẻ nhầm lẫn giữa các skills, nhiều khả năng các phần mô tả của bạn đang quá giống nhau. Hãy làm cho chúng thật khác biệt. Mô tả càng cụ thể càng tốt không chỉ giúp Claude quyết định đúng lúc cần dùng skill của bạn, mà còn ngăn ngừa xung đột với các skills nghe tương tự khác.

## Xung đột thứ tự ưu tiên Skill

Nếu personal skill của bạn bị bỏ qua, có thể một enterprise skill hoặc một skill có độ ưu tiên cao hơn đang trùng tên với nó.

![](https://academy.claude.com/assets/media/75bd17ace918ad6549313137a838e24a2767a349914def59ee6edf0be1bf5972.png)

Ví dụ: nếu có một enterprise skill "code-review" và bạn cũng có một personal skill "code-review", phiên bản enterprise sẽ luôn được ưu tiên chọn. Các lựa chọn của bạn là:

- Đổi tên skill của bạn thành một tên khác biệt hơn (đây thường là cách dễ dàng hơn)

- Trao đổi với quản trị viên về enterprise skill đó

## Không thấy Plugin Skills

Bạn đã cài đặt plugin nhưng không thấy các skills của nó? Hãy chạy `/plugin` và kiểm tra xem plugin đó có nằm trong danh sách và được bật ở mục **Installed** hay chưa, sau đó đọc tab **Errors**. Nếu bạn mới cài đặt plugin trong phiên làm việc này, hãy chạy `/reload-plugins`.

Nếu sau đó các skills vẫn không xuất hiện, cấu trúc của plugin có thể đã bị sai. Skills được tải từ thư mục `skills/` ở thư mục gốc của plugin, chứ không phải bên trong `.claude-plugin/`. Trong shell, hãy chạy `claude plugin validate` trên thư mục của plugin để kiểm tra tệp manifest và phần frontmatter của từng skill.

## Lỗi khi chạy (Runtime Errors)

Skill đã được tải nhưng lại gặp lỗi trong quá trình thực thi. Dưới đây là một vài nguyên nhân phổ biến:

- **Thiếu thư viện phụ thuộc:** Nếu skill của bạn sử dụng các gói bên ngoài, chúng phải được cài đặt sẵn. Hãy bổ sung thông tin về các gói phụ thuộc vào phần mô tả skill để Claude biết cần những gì.

- **Lỗi phân quyền:** Các script cần có quyền thực thi. Hãy chạy `chmod +x` trên mọi script mà skill của bạn tham chiếu tới.

- **Ký tự phân tách đường dẫn:** Luôn sử dụng dấu gạch chéo xuôi ở mọi nơi, kể cả trên Windows.

## Danh sách kiểm tra nhanh khi khắc phục sự cố

- **Không kích hoạt?** Cải thiện phần mô tả và bổ sung các cụm từ kích hoạt.

- **Không tải được?** Kiểm tra lại đường dẫn, tên file và cú pháp YAML.

- **Dùng nhầm skill?** Làm cho các mô tả khác biệt rõ ràng với nhau hơn.

- **Bị ghi đè (shadowed)?** Kiểm tra thứ tự phân cấp ưu tiên và đổi tên nếu cần.

- **Thiếu plugin skills?** Kiểm tra lỗi trong `/plugin`, sau đó chạy `/reload-plugins`.

- **Lỗi khi chạy?** Kiểm tra các thư viện phụ thuộc, quyền thực thi và đường dẫn.

## Chiêm nghiệm sau bài học

- Bạn đã từng gặp tình huống khắc phục sự cố nào trong số này khi làm việc thực tế chưa? Cách xử lý nào sẽ giúp bạn tiết kiệm nhiều thời gian nhất?

- Bạn sẽ thiết lập quy trình như thế nào để kiểm tra (validate) các skills trước khi chia sẻ cho nhóm của mình?

## Tổng kết khóa học

Chúc mừng bạn đã hoàn thành khóa học Introduction to Agent Skills! Bạn đã học được cách tạo, cấu hình, chia sẻ và khắc phục sự cố cho skills trong Claude Code. Khi bắt đầu xây dựng skills cho quy trình làm việc của riêng mình, hãy nhớ rằng những skills tốt nhất luôn xuất phát từ những khó khăn thực tế — hãy bắt đầu với những chỉ dẫn mà bạn thấy mình phải lặp đi lặp lại thường xuyên nhất.

---

## Phụ đề / Lời giảng Video

Khi skills không hoạt động, vấn đề thường rơi vào một trong vài nhóm sau. Skill không được kích hoạt, không được tải, bị xung đột hoặc gặp lỗi khi chạy. Nhưng tin tốt là hầu hết các cách khắc phục đều khá đơn giản. Dưới đây là một số cách xử lý.

Điều đầu tiên chúng ta có thể làm là thử chạy lệnh AgentSkillsVerifier. Tùy thuộc vào hệ điều hành mà các bước cài đặt sẽ khác nhau, nhưng chúng tôi khuyên bạn nên dùng uv vì đây là cách dễ nhất để cài đặt nhanh chóng. Sau khi cài xong, bạn có thể di chuyển vào thư mục skill hoặc chạy lệnh này từ bất kỳ đâu.

Skill của bạn đã có sẵn, vượt qua trình kiểm tra validator, nhưng Claude lại không dùng nó như mong đợi. Hmm. Thực ra nguyên nhân hầu như luôn nằm ở phần mô tả. Claude sử dụng cơ chế khớp ngữ nghĩa, nên yêu cầu của bạn cần giao thoa về mặt ý nghĩa với phần mô tả. Nếu độ trùng khớp không đủ... sẽ không khớp. Hãy đối chiếu phần mô tả với cách bạn đang diễn đạt yêu cầu. Thêm các cụm từ kích hoạt mà người dùng thực tế sẽ nói. Thử nghiệm với các biến thể khác nhau. "Help me profile this." "Why is this slow?" "Make this faster." Nếu biến thể nào không kích hoạt được, hãy bổ sung những từ khóa đó vào phần mô tả.

Nếu skill của bạn không xuất hiện khi bạn hỏi Claude xem có những skill nào khả dụng, hãy kiểm tra những điểm sau. Skills phải nằm đúng vị trí với cấu trúc chuẩn. File SKILL.md phải nằm trong một thư mục có tên riêng, không phải ở thư mục gốc của skills. Tên file phải chính xác là SKILL.md, viết hoa toàn bộ chữ SKILL và viết thường chữ md. Cứ rà soát từng mục trong danh sách này nhé. Chạy claude --debug để xem các lỗi khi tải. Tìm những thông báo có nhắc đến tên skill của bạn. Đôi khi chỉ bước này thôi cũng đã giúp bạn giải quyết xong vấn đề.

Nếu Claude dùng nhầm skill hoặc có vẻ bối rối, nhiều khả năng các phần mô tả của bạn đang quá giống nhau. Hãy làm cho chúng thật khác biệt. Hãy nhớ rằng, việc mô tả càng cụ thể càng tốt không chỉ giúp Claude quyết định đúng lúc cần dùng skill của bạn, mà còn tránh xung đột với những skill nghe na ná khác.

Nếu personal skill của bạn bị bỏ qua, có thể một enterprise skill hoặc skill có độ ưu tiên cao hơn đang trùng tên. Vì vậy hãy kiểm tra điểm này. Nếu có một enterprise skill tên code review và bạn cũng có một personal skill tên code review, thì phiên bản enterprise sẽ luôn thắng. Giải pháp cho bạn là đổi tên skill của mình thành một tên khác biệt hơn một chút. Bạn cũng có thể trao đổi với admin về enterprise skill đó, nhưng khả năng cao là cách thứ nhất sẽ khả thi hơn.

Đã cài plugin nhưng không thấy các skills của nó? Hãy xóa bộ nhớ đệm, khởi động lại Claude Code rồi cài lại. Nếu các skills vẫn chưa xuất hiện, có thể cấu trúc của plugin đang bị sai. Đây chính là lúc công cụ validator phát huy tác dụng.

Skill đã tải được nhưng gặp lỗi trong quá trình thực thi. Nếu skill của bạn sử dụng các package bên ngoài, chúng phải được cài đặt sẵn. Hãy thêm thông tin này vào phần mô tả (description). Các script cần có quyền thực thi. Hãy sử dụng dấu gạch chéo xuôi (forward slash) ở mọi nơi, kể cả trên Windows.

Đây là một checklist nhanh dành cho bạn. Không kích hoạt được? Hãy cải thiện phần description và các cụm từ kích hoạt (trigger phrase). Không tải được? Hãy kiểm tra đường dẫn, tên file và cú pháp YAML. Dùng nhầm skill? Hãy viết phần description phân biệt rõ ràng hơn một chút. Đang bị che khuất (shadowed)? Hãy kiểm tra mức độ ưu tiên và đổi tên nếu cần. Thiếu plugin? Hãy xóa cache và cài đặt lại. Lỗi khi chạy (runtime)? Hãy kiểm tra các dependency, quyền hạn và đường dẫn.

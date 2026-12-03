# 2.1 — Cải thiện kết quả làm việc của Claude qua memory và hướng dẫn

- **Khóa học:** Giới thiệu về Claude Tag · **Chương 2:** Định hình cách Claude hoạt động trong các channel của bạn
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-tag/refine-claudes-learning-through-feedback
- **Bản tiếng Anh gốc:** [`01-refine-claude-s-work-through-memory-and-instructions.en.md`](./01-refine-claude-s-work-through-memory-and-instructions.en.md)

---

## Cách Claude học hỏi và cách bạn đưa ra phản hồi

Khi bạn chỉnh sửa cho Claude hoặc hướng dẫn cách làm việc của nhóm, thường bạn sẽ muốn điều đó được áp dụng cho cả những lần sau chứ không chỉ riêng trong thread hiện tại. Claude Tag có hai nơi lưu giữ những thông tin cần duy trì lâu dài:

- **Memory (bộ nhớ):** những ghi chú mà Claude tự lưu lại về kênh và công việc của bạn. Bạn cũng có thể bổ sung thêm bằng cách nhắn trực tiếp cho Claude.

- **Channel instructions (hướng dẫn kênh):** các quy tắc do thành viên nhập vào trang cài đặt của kênh. Claude sẽ tuân theo các quy tắc này trong mọi thread.

|  | Memory | Channel instructions |\n| --- | --- | --- |\n| Bản chất | Ghi chú Claude lưu lại về kênh | Quy tắc do thành viên viết riêng cho kênh |\n| Cách thay đổi | Nhắn trực tiếp cho Claude | Chỉnh sửa trên trang cài đặt của kênh (Configure bên dưới bất kỳ phản hồi nào của Claude) |\n| Mục đích sử dụng | Những gì Claude ghi nhận trong quá trình làm việc: các điểm chỉnh sửa, sở thích/ưu tiên, phân công phụ trách | Quy tắc áp dụng cho mọi thread: mục đích của kênh, giọng văn, khi nào cần phản hồi, những điều tuyệt đối không được làm |

Nếu một ghi chú trong memory mâu thuẫn với một hướng dẫn kênh, Claude sẽ ưu tiên làm theo hướng dẫn.

*Để tìm hiểu sâu hơn về những gì Claude học được, hãy xem [những gì Claude ghi nhớ](https://claude.com/docs/claude-tag/users/memory).*

### Memory

Memory là tập hợp các ghi chú của Claude về kênh của bạn. Khi bạn nói với Claude điều gì đó cần áp dụng cho cả lần sau — chẳng hạn như một điểm cần sửa, sở thích làm việc hoặc ai phụ trách việc gì — Claude sẽ lưu lại thành ghi chú. Nó cũng tự động lưu ghi chú trong lúc làm việc. Ở các thread sau đó, Claude sẽ đọc lại các ghi chú này trước khi trả lời. Bất kỳ ai trong kênh đều có thể yêu cầu Claude thêm, sửa hoặc xóa ghi chú. Mỗi ghi chú có phạm vi áp dụng cho một kênh cụ thể hoặc toàn bộ workspace:

- **Để thêm ghi chú:** `@Claude remember for this channel: …`

- **Ghi chú theo kênh (Channel notes)** chỉ áp dụng trong kênh đó. Claude lưu một bộ ghi chú riêng biệt cho từng kênh. Trong tin nhắn trực tiếp (DM) của bạn, Claude cũng lưu ghi chú riêng, và những ghi chú này chỉ nằm trong DM đó chứ không được dùng ở bất kỳ kênh nào khác.

- **Ghi chú toàn workspace (Workspace notes)** áp dụng cho mọi kênh. Claude chỉ lưu loại ghi chú này từ một kênh công khai và chỉ dành cho những thông tin mà tất cả mọi người cần biết, chẳng hạn như quy tắc đặt tên chung của công ty. Xem thêm tại [những gì Claude ghi nhớ](https://claude.com/docs/claude-tag/users/memory).

### Cách giữ cho memory luôn hữu ích theo thời gian

Claude liên tục bổ sung ghi chú trong quá trình làm việc, nên các ghi chú có thể bị lỗi thời khi tổ chức của bạn có thay đổi. Bất cứ lúc nào, bạn cũng có thể yêu cầu Claude hiển thị, chỉnh sửa hoặc cập nhật chúng:

- Để [xem những gì Claude đã ghi nhận](https://claude.com/docs/claude-tag/users/memory#check-and-correct-what-claude-tag-remembers): `@Claude what do you remember about this channel?`

- Nếu có thông tin sai, hãy đính chính: `@Claude remember for this channel: [corrected version]`

- Nếu có thông tin đã cũ, hãy xóa đi: `@Claude that’s outdated, forget the entry about [topic].`

Chủ sở hữu (Owner) tổ chức Claude của bạn cũng có thể [xem, chỉnh sửa và xóa](https://claude.com/docs/claude-tag/users/memory#check-and-correct-what-claude-tag-remembers) ghi chú của từng kênh và ghi chú toàn workspace trong phần cài đặt quản trị của Claude Tag trên claude.ai.

### Channel instructions

Channel instructions là các quy tắc do một thành viên trong nhóm nhập vào trang cài đặt của kênh, ví dụ: "Kênh này xử lý các câu hỏi về thanh toán. Trả lời ngắn gọn. Không bao giờ liên hệ trực tiếp với khách hàng." Claude sẽ đọc các quy tắc này khi bắt đầu mỗi thread. Đây là những định hướng mà Claude tuân thủ chặt chẽ, chứ không phải cơ chế khóa cứng: với bất kỳ điều gì tuyệt đối không được phép xảy ra, hãy dùng thiết lập hệ thống hoặc cơ chế kiểm soát quyền truy cập (access control) thay vì chỉ viết bằng một câu hướng dẫn.

- **Các trường hợp sử dụng phù hợp:** mục đích của kênh, những nội dung cần trả lời mà không cần được tag, giọng văn và độ dài, nguồn dữ liệu dùng để trả lời, và nơi lưu trữ tài liệu.

- **Nơi chỉnh sửa:** nhấp vào [Configure](https://claude.com/docs/claude-tag/users/good-habits#configure-claude-for-a-channel) bên dưới bất kỳ phản hồi nào của Claude. Thông thường, bất kỳ ai trong kênh có tài khoản Claude thuộc tổ chức của bạn đều có thể chỉnh sửa; quản trị viên có thể [khóa trang này](/tutorials/claude-tag-admin-guide#configure-page). Nếu trang bị khóa, hãy liên hệ người quản lý Claude Tag cho kênh của bạn.

- **Các mục khác trên cùng trang:** thiết lập [How Claude participates](https://claude.com/docs/claude-tag/users/when-claude-responds#turn-automatic-replies-on-or-off) dùng để kiểm soát việc Claude có trả lời khi không được tag hay không ([bài học 7](/courses/introduction-to-claude-tag/proactivity-let-claude-reply-without-being-tagged)), cùng danh sách các công cụ đã kết nối — phần này chỉ quản trị viên và [người quản lý kênh](/tutorials/claude-tag-admin-guide#who-can-do-what) mới có quyền thay đổi.

- Các thay đổi sẽ áp dụng cho những thread mới, vì vậy hãy kiểm tra thử trong một thread mới.

- **Tìm hiểu thêm:** xem [cách thiết lập hướng dẫn kênh](https://claude.com/docs/claude-tag/users/good-habits#configure-claude-for-a-channel).

Bạn sẽ được xem toàn bộ trang cài đặt này, bao gồm cả những mục đi kèm với phần hướng dẫn, trong [bài học 10](/courses/introduction-to-claude-tag/expand-what-claude-owns).

Ví dụ về channel instructions cho một kênh phân loại lỗi (bug triaging):

```
This channel triages customer bug reports for the billing service.
When a new message contains an error ID, start a thread:
- look the error up in the monitoring tool
- link the dashboard
- propose an owner
Otherwise stay quiet unless tagged.
Keep replies under six lines; link to logs rather than pasting them.
File confirmed bugs in the tracker with the label from-chat.
Investigation is read-only; never touch production.
```

**Memory cũng có thể lưu quy tắc; chỉ là mức độ ràng buộc sẽ [linh hoạt hơn](https://claude.com/docs/claude-tag/users/memory#make-an-instruction-stick) so với channel instructions.** Một số phản hồi, như quy tắc về định dạng và giọng văn, có thể đặt ở một trong hai nơi. Để thử nghiệm nhanh một quy tắc, bạn chỉ cần nhắn trong kênh cho Claude: "remember for this channel: keep replies under six lines" — Claude sẽ lưu vào memory và làm theo.

### Tóm tắt lại

**Memory** lưu giữ những gì Claude học được trong quá trình làm việc và các quy tắc bạn đang thử nghiệm. **Channel instructions** lưu giữ các quy tắc đã được kiểm chứng hiệu quả và bắt buộc áp dụng trong mọi thread. Khi một quy tắc bạn thử nghiệm trong memory đã ổn định, hãy chuyển nó sang phần channel instructions. Nếu bạn không có quyền chỉnh sửa phần hướng dẫn này, hãy nhờ người quản lý Claude Tag của kênh đưa quy tắc đó lên.

> Kiểm tra thiết lập của bạn: Hỏi @Claude what do you remember here? trong kênh sẽ hiển thị memory. Mở phần cài đặt của kênh sẽ cho biết bạn có thể chỉnh sửa hướng dẫn hay không.

## Cải thiện kết quả của Claude

Giờ bạn đã biết cách hoạt động của memory và hướng dẫn kiểm tra thiết lập của bạn: Hỏi @Claude what do you remember here? trong kênh sẽ hiển thị memory. Mở phần cài đặt của kênh sẽ cho biết bạn có thể chỉnh sửa hướng dẫn hay không.

## Cải thiện kết quả của Claude

Giờ bạn đã nắm được cách memory và hướng dẫn hoạt động, khi kết quả của Claude chưa như kỳ vọng, bạn thường có thể nhận ra ngay nguyên nhân, và mỗi nguyên nhân đều có cách khắc phục:

| Dấu hiệu nhận thấy | Nguyên nhân có thể | Cách khắc phục |\n| --- | --- | --- |\n| Phản hồi sơ sài hoặc chung chung | Claude thiếu quyền truy cập vào các công cụ chứa dữ liệu công việc của bạn | Nhờ người quản lý Claude Tag của kênh [kết nối các công cụ đó vào kênh này](/tutorials/claude-tag-admin-guide#access-editor). Các Connectors của riêng bạn cũng có thể đáp ứng yêu cầu của bạn, nếu tính năng này khả dụng cho tổ chức của bạn. |\n| Claude trả lời cả những nội dung đáng lẽ nên bỏ qua | Claude chưa rõ nhiệm vụ hoặc vai trò của mình trong kênh này | Giao cho Claude một vai trò cụ thể trong [channel instructions](https://claude.com/docs/claude-tag/users/good-habits#configure-claude-for-a-channel) |\n| Cùng một lỗi vẫn lặp đi lặp lại dù đã sửa | Bạn mới nhắc một lần trong một thread mà chưa nói rõ đây là quy tắc áp dụng lâu dài cho cả kênh | Hãy dùng câu “[remember for this channel](https://claude.com/docs/claude-tag/users/memory)” |\n| Claude không phản hồi trong kênh này | Tính năng chưa được bật cho kênh này | Nhờ người quản lý Claude Tag bật tính năng cho kênh này ([khi nào Claude phản hồi](https://claude.com/docs/claude-tag/users/when-claude-responds)) |

## Thực hành

Thực hành điều chỉnh phản hồi của Claude cho một yêu cầu bằng cách trả lời ngay trong thread, và xem cách Claude dùng memory để áp dụng những cải thiện đó vào lần tiếp theo.

#call-prep

Hôm nay

MMarcus1:10 PM

@Claude chuẩn bị giúp tôi cho cuộc gọi gia hạn hợp đồng với Acme lúc 2 giờ

Claude1:11 PM

Dưới đây là phần chuẩn bị cho cuộc gọi gia hạn hợp đồng với Acme lúc 2:00.**Khách hàng (Account).** Acme Logistics, là khách hàng từ năm 2023, ARR 84.000 USD, hạn chốt gia hạn là 30/9. Họ đã mở rộng từ 40 lên 65 tài khoản vào tháng 3.**Nhân sự.** Rosa Ortiz (RevOps) là người ủng hộ chính (champion); CFO mới là Martin Hale mới gia nhập vào tháng 7 và chưa từng gặp chúng ta.**Mức độ sử dụng.** Tăng 22% theo quý, mạnh nhất ở module điều phối (routing). Có hai sự cố hỗ trợ leo thang trong tháng 8, cả hai đều đã được xử lý đúng hạn SLA.**Lịch sử.** Vào tháng 6, họ đề xuất ký hợp đồng 2 năm để được chiết khấu; chúng ta đã gửi bảng giá vào ngày 18 nhưng chưa nhận được phản hồi.…còn 5 dòng nữa · các điểm cần trao đổi, lịch sử, các đầu việc đang mở (vấn đề cản trở nằm ở cuối)

> Ghi chú kênh Chưa có nội dung nào được lưu Những gì Claude đã lưu cho #call-prep. Để xem trong Slack, hãy hỏi “what do you remember here?”. Để xóa một mục, hãy nhắn “forget …”.

Chọn một nội dung để nhắn cho Claude

@Claude ngắn gọn hơn nhé@Claude hãy ghi nhớ đối với các phản hồi trong kênh này, giữ giọng văn tự nhiên, dưới sáu dòng, trình bày dạng gạch đầu dòng và in đậm vấn đề cản trở@Claude khi bạn chuẩn bị tóm tắt ở đây, hãy kiểm tra thêm #legal-review để xem các nội dung pháp lý đang chờ chỉnh sửa@Claude không cần trả lời khi có người chỉ nhắn cảm ơn trong kênh này

Sáng hôm sau

## Thử ngay

### Lưu một mẫu quy tắc và xem nó định hình cách làm việc của Claude như thế nào

Trong workspace của bạn · 5 phút

- Hỏi `@Claude bạn nhớ gì về channel này?` để xem Claude đã học được những gì.

- Chọn một tác vụ mà nhóm bạn thường xuyên thực hiện. Làm việc cùng Claude trên tác vụ đó và chú ý những điểm mà cách tiếp cận của Claude chưa khớp với cách nhóm bạn thực sự tư duy.

- Chỉ rõ nguyên tắc mà Claude đã bỏ sót: "Chúng tôi luôn kiểm tra những gì đã phát hành trước khi đề xuất điều gì mới." "Chúng tôi ưu tiên theo mức độ tác động đến khả năng giữ chân người dùng (retention), chứ không chỉ theo công sức bỏ ra."

- Lưu nguyên tắc đó vào memory: `@Claude hãy ghi nhớ cho channel này: [quy tắc]`.

- Giao lại cho Claude một công việc tương tự trong một thread mới. Nếu sự thay đổi chưa đạt được kết quả như ý, hãy cập nhật lại memory hoặc thử cách diễn đạt khác.

**Hoàn thành khi:** bạn đã thêm một nội dung vào memory và quan sát thấy các câu trả lời tiếp theo của Claude thay đổi ra sao.

## Trước khi chuyển sang phần tiếp theo

**Điểm cốt lõi:** hãy trao đổi ngay trong channel; đưa những nguyên tắc luôn phải áp dụng vào instructions.

**Sau khi thực hành:** Bạn sẽ lưu được một điều chỉnh vào ghi chú của channel, thấy nó thể hiện trong câu trả lời tiếp theo của Claude, và biết được liệu bạn có quyền chỉnh sửa instructions của channel này hay không.

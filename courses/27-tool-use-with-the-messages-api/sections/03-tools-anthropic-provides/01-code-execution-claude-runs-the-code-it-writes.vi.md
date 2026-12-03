# 3.1 — Thực thi mã: Claude chạy mã do mình viết

- **Khóa học:** Tool use với Messages API · **Chương 3:** Các tool do Anthropic cung cấp
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/code-execution
- **Bản tiếng Anh gốc:** [`01-code-execution-claude-runs-the-code-it-writes.en.md`](./01-code-execution-claude-runs-the-code-it-writes.en.md)

---

Thực thi mã: Claude chạy mã do mình viết

Tóm tắt / Bản chép lời

Yêu cầu một mô hình tự ước lượng bằng mắt thường 12 bảng tính là cách chắc chắn nhất để nhận về những con số sai lệch đầy tự tin. Để mô hình viết mã pandas rồi tự chạy mới là tính toán chính xác. Hãy cùng xem code execution (thực thi mã) hoạt động như thế nào. Code execution là một công cụ phía server (server-side tool): môi trường Python và Bash được cô lập (sandbox) trên hạ tầng của Anthropic. Sandbox này không có kết nối mạng ra ngoài và được cài sẵn các thư viện phân tích dữ liệu phổ biến.

Để thêm công cụ này, bạn chỉ cần đưa một mục vào danh sách tools của mình. Tôi đang lấy chuỗi type hiện hành từ tài liệu tham chiếu công cụ (tool reference), và bạn cũng nên làm vậy vì hiện có ba phiên bản đang được sử dụng. Trạng thái Python chỉ được giữ lại qua các lượt hội thoại từ phiên bản code_execution_20260120 trở đi, và bản demo này dựa vào cơ chế đó.

Dữ liệu được đưa vào thông qua Files API. Bạn chỉ cần tải tệp lên một lần rồi tham chiếu đến tệp đó bằng một content block dạng container_upload trong tin nhắn của mình. Files API đã được phát hành chính thức, nên bạn không cần gửi kèm beta header nào ở đây. Ngoài ra, có hai điểm đáng lưu ý về vòng đời container: phản hồi trả về sẽ có container.id để bạn tái sử dụng qua nhiều lượt nhằm duy trì trạng thái; và các container sẽ chuyển sang trạng thái chờ (idle) sau vài phút, nhưng chỉ cần truyền lại container.id là hệ thống sẽ khôi phục lại container đó, bao gồm cả các tệp bên trong. Hãy xem tài liệu để biết khoảng thời gian áp dụng hiện tại.

Ở đây chúng ta đã tải lên 12 tệp CSV, mỗi tệp tương ứng với một trạm bơm. Và prompt của tôi là: tìm tất cả các tháng mà lưu lượng đỉnh của bất kỳ trạm nào vượt quá công suất thiết kế. Báo cáo lại tên trạm, tháng và mức vượt là bao nhiêu.

Hãy cùng chạy thử nhé. Ở đây chúng ta đang tải toàn bộ các tệp này lên Files API. Và bạn có thể thấy Claude đang viết mã pandas ngay tại đây. Nó chạy mã trong sandbox, xem kết quả trung gian, tinh chỉnh lại mã rồi chạy tiếp. Và ngay sau đó, bạn có thể thấy nó sẽ xuất ra một biểu đồ nhờ thư viện matplotlib có sẵn.

Hãy xem này. Chúng ta đã có một biểu đồ nhỏ được tạo bằng matplotlib. Bất kỳ thứ gì Claude ghi vào thư mục đầu ra đều sẽ được trả về dưới dạng một file ID trong kết quả công cụ (tool result). Và script của tôi sẽ tải tệp đó về thông qua Files API.

Điểm quan trọng là không có bất kỳ dataframe trung gian nào bị đưa vào prompt của tôi dưới dạng chuỗi JSON khổng lồ. Mô hình tự xem kết quả đầu ra bên trong sandbox; context của tôi chỉ chứa câu hỏi, đoạn mã và những gì mã đó in ra, chứ không chứa các dòng dữ liệu CSV thô.

Và kết quả trả về cho thấy Trạm 7 vượt ngưỡng hai lần, đều vào các tháng dòng chảy mùa xuân, kèm theo biểu đồ đính kèm. Tại thời điểm quay video này, Haiku đã hỗ trợ các loại tool mới hơn, nhưng trạng thái Python không được giữ lại qua các lượt hội thoại. Vì vậy, bạn nên ưu tiên dùng Sonnet hoặc Opus cho mẫu triển khai này và kiểm tra tài liệu để xem danh sách model hiện tại vì mọi thứ thay đổi rất nhanh.

Code execution cung cấp cho Claude một môi trường sandbox với Python, Bash và các tệp bạn đã tải lên. Trạng thái được lưu trong container, vì vậy hãy tái sử dụng container ID qua các lượt hội thoại. Các bước xử lý trung gian nằm lại trong sandbox thay vì làm tràn context của bạn, và hãy lấy các chuỗi type hiện hành từ tài liệu tham chiếu công cụ thay vì chép từ video này.

Đừng bắt mô hình tự làm máy tính bỏ túi nữa. Hãy đưa cho nó một chiếc máy tính.

*Bản demo trong video này được ghi hình vào tháng 9 năm 2026, chạy trên Claude Sonnet 5 (`claude-sonnet-5`). Kết quả có thể khác trên các model mới hơn.*

Có những câu hỏi đòi hỏi phải tính toán trên nhiều tệp dữ liệu. Đó là việc dành cho code.

Hãy lấy ví dụ về Meridian, một công ty tư vấn kỹ thuật giả định. Công ty này có 12 tệp CSV, mỗi tệp cho một trạm bơm, và mỗi tệp lưu dữ liệu đo lưu lượng trong một năm. Họ muốn biết liệu có trạm nào từng vượt quá công suất thiết kế hay không, và nếu có thì vào thời điểm nào.

Code execution là cách Claude thực hiện công việc đó. **Claude được cấp một container để tự chạy mã Python do mình viết và trả lời dựa trên những gì mã in ra.**

## Thêm công cụ vào request của bạn

Code execution là một server tool — công cụ chạy trực tiếp trên hạ tầng của Anthropic. Bạn không cần viết hàm xử lý (handler) cho nó, và mã của bạn cũng không cần gửi lại `tool_result`.

**Để thêm code execution, bạn chỉ cần thêm một mục vào danh sách `tools`.** Phần ngày tháng ở cuối trường `type` là phiên bản của công cụ, và Meridian đang dùng `code_execution_20260120`. Các phiên bản hiện hành được [liệt kê trong tài liệu tham chiếu Tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-reference#anthropic-provided-tools), vì vậy hãy sao chép giá trị `type` từ đó.

Meridian lưu danh sách này trong một hằng số tên là `TOOLS`, và truyền nó vào request dưới dạng `tools=TOOLS`:

```python
TOOLS = [{"type": "code_execution_20260120", "name": "code_execution"}]
```

Tính đến tháng 10 năm 2026, [code execution](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool#availability-feature-support) hoạt động trên Claude API, Claude Platform trên AWS, các model Claude trên Google Cloud do Anthropic quản lý, và các bản triển khai Microsoft Foundry được lưu trữ trên hạ tầng Anthropic.

## Đưa tệp của bạn vào container

Mã của Claude chạy trong một container ở phía Anthropic. Các tệp của bạn vẫn đang nằm trên máy tính cá nhân, nên container chưa có chúng. Chương trình của Meridian đưa các tệp vào container qua hai bước:

- Tải từng tệp lên bằng [Files API](https://platform.claude.com/docs/en/build-with-claude/files), thao tác này sẽ trả về cho bạn một file ID.

- Đưa file ID đó vào tin nhắn của bạn, bên trong một khối `container_upload`.

**Chương trình của Meridian thêm một khối `container_upload` cho mỗi tệp, nằm trong cùng tin nhắn với câu hỏi.** Sau đó, các tệp sẽ được nạp vào container để mã của Claude có thể mở và đọc chúng.

## Đọc câu trả lời của Claude

**Mã của bạn gửi đi một request và thường sẽ nhận về câu trả lời hoàn chỉnh.**

API có thể tạm dừng một lượt chạy kéo dài và trả về `stop_reason` là `pause_turn`. Khi điều này xảy ra, hãy gửi lại phần nội dung của phản hồi dưới dạng một tin nhắn assistant với cùng danh sách `tools`, và Claude sẽ tiếp tục xử lý.

Câu trả lời của Claude dành cho Meridian là Trạm 7 đã vượt quá công suất thiết kế 600 L/s hai lần, vào tháng 4 và tháng 5 năm 2025. Trong phản hồi, câu trả lời sẽ nằm sau các lệnh mà Claude đã chạy.

## Ghép hoàn chỉnh chương trình

Chương trình của Meridian dưới đây thực hiện việc thêm công cụ, đưa các tệp vào container và đọc câu trả lời. Trong chương trình này, `paths` lưu giữ 12 tệp CSV dưới dạng các đối tượng `pathlib.Path`, còn `QUESTION` chứa câu hỏi của Meridian.

Chọn dòng trong chương trình thực hiện tác vụ này.

Tác vụ 1 / 5

Bạn muốn mã của Claude có thể mở được từng tệp mà bạn đã tải lên.

TOOLS = [{"type": "code_execution_20260120", "name": "code_execution"}]

content = []for path in paths:    uploaded = client.files.upload(file=path)    content.append({"type": "container_upload", "file_id": uploaded.id})content.append({"type": "text", "text": QUESTION})messages = [{"role": "user", "content": content}]

resp = client.messages.create(    model="claude-sonnet-5", max_tokens=8000,    tools=TOOLS, messages=messages,)print("".join(b.text for b in resp.content if b.type == "text"))

Tác vụ tiếp theo / Bắt đầu lại

## Điểm chính cần nhớ

- Code execution là một server tool. Bạn chỉ cần thêm một mục vào `tools`, và mã của Claude sẽ chạy trong một container ở phía Anthropic.

- Bạn tải từng tệp lên bằng Files API, sau đó đặt file ID của tệp vào một khối `container_upload`.

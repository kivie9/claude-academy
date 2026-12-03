# 3.1 — Code execution: Claude runs the code it writes
**Tiêu đề (VI):** Thực thi mã: Claude chạy mã do mình viết
- **Khóa học:** Tool use with the Messages API · **Chương 3:** Tools Anthropic provides
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/code-execution
- **Bản tiếng Anh nguyên gốc:** [`01-code-execution-claude-runs-the-code-it-writes.en.md`](./01-code-execution-claude-runs-the-code-it-writes.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Code execution: Claude runs the code it writes

**VI:** Thực thi mã: Claude chạy mã do mình viết

> **EN:**
> SummaryTranscript

**VI:** Tóm tắt / Bản chép lời

> **EN:**
> Asking a model to eyeball 12 spreadsheets is a recipe for confident nonsense. Letting it write pandas and run it is arithmetic. Let's look at how code execution works. Code execution is a server-side tool. Sandboxed Python and Bash on Anthropic's infrastructure. The sandbox has no outbound network and comes with the usual analysis libraries pre-installed.

**VI:** Yêu cầu một mô hình tự ước lượng bằng mắt thường 12 bảng tính là cách chắc chắn nhất để nhận về những con số sai lệch đầy tự tin. Để mô hình viết mã pandas rồi tự chạy mới là tính toán chính xác. Hãy cùng xem code execution (thực thi mã) hoạt động như thế nào. Code execution là một công cụ phía server (server-side tool): môi trường Python và Bash được cô lập (sandbox) trên hạ tầng của Anthropic. Sandbox này không có kết nối mạng ra ngoài và được cài sẵn các thư viện phân tích dữ liệu phổ biến.

> **EN:**
> Adding it is one entry into your tools list. I'm grabbing the current type string from the tool reference, and you should too, because there are three current versions. Python state only carries between turns on code_execution_20260120 or later, and this demo relies on it.

**VI:** Để thêm công cụ này, bạn chỉ cần đưa một mục vào danh sách tools của mình. Tôi đang lấy chuỗi type hiện hành từ tài liệu tham chiếu công cụ (tool reference), và bạn cũng nên làm vậy vì hiện có ba phiên bản đang được sử dụng. Trạng thái Python chỉ được giữ lại qua các lượt hội thoại từ phiên bản code_execution_20260120 trở đi, và bản demo này dựa vào cơ chế đó.

> **EN:**
> Data goes in through the Files API. You upload it once and then reference the file with a container_upload content block in your message. The Files API is generally available, so there's no beta header to be sending here. Now, two lifecycle facts worth knowing here. The response includes a container.id that you can reuse across turns to keep that state alive. And containers go idle after a few minutes, but pass the container.id back and we restore it. Files included. Check the documentation for the current windows.

**VI:** Dữ liệu được đưa vào thông qua Files API. Bạn chỉ cần tải tệp lên một lần rồi tham chiếu đến tệp đó bằng một content block dạng container_upload trong tin nhắn của mình. Files API đã được phát hành chính thức, nên bạn không cần gửi kèm beta header nào ở đây. Ngoài ra, có hai điểm đáng lưu ý về vòng đời container: phản hồi trả về sẽ có container.id để bạn tái sử dụng qua nhiều lượt nhằm duy trì trạng thái; và các container sẽ chuyển sang trạng thái chờ (idle) sau vài phút, nhưng chỉ cần truyền lại container.id là hệ thống sẽ khôi phục lại container đó, bao gồm cả các tệp bên trong. Hãy xem tài liệu để biết khoảng thời gian áp dụng hiện tại.

> **EN:**
> Now we have 12 CSVs here that are uploaded, one per pump station. And my prompt here is: find any month in which any station's peak flow exceeded its design capacity. Report the stations, month, and by how much.

**VI:** Ở đây chúng ta đã tải lên 12 tệp CSV, mỗi tệp tương ứng với một trạm bơm. Và prompt của tôi là: tìm tất cả các tháng mà lưu lượng đỉnh của bất kỳ trạm nào vượt quá công suất thiết kế. Báo cáo lại tên trạm, tháng và mức vượt là bao nhiêu.

> **EN:**
> So let's run it. So we are uploading to the Files API here, all these. And you can see that Claude is writing pandas code right here. It runs it in the sandbox. It sees the intermediate output, refines it, runs it again. And then we can see right here, it's going to emit a chart. We have matplotlib right there.

**VI:** Hãy cùng chạy thử nhé. Ở đây chúng ta đang tải toàn bộ các tệp này lên Files API. Và bạn có thể thấy Claude đang viết mã pandas ngay tại đây. Nó chạy mã trong sandbox, xem kết quả trung gian, tinh chỉnh lại mã rồi chạy tiếp. Và ngay sau đó, bạn có thể thấy nó sẽ xuất ra một biểu đồ nhờ thư viện matplotlib có sẵn.

> **EN:**
> And look at this. We have a little chart made by matplotlib. Anything Claude writes to its output folder comes back as a file ID in the tool result. And my script downloads it with the Files API.

**VI:** Hãy xem này. Chúng ta đã có một biểu đồ nhỏ được tạo bằng matplotlib. Bất kỳ thứ gì Claude ghi vào thư mục đầu ra đều sẽ được trả về dưới dạng một file ID trong kết quả công cụ (tool result). Và script của tôi sẽ tải tệp đó về thông qua Files API.

> **EN:**
> Now, the important part is that none of these intermediate dataframes even entered my prompt as JSON blobs. The model saw its own output inside of the sandbox, my context carries the question the code and what it printed, and not the raw CSV rows.

**VI:** Điểm quan trọng là không có bất kỳ dataframe trung gian nào bị đưa vào prompt của tôi dưới dạng chuỗi JSON khổng lồ. Mô hình tự xem kết quả đầu ra bên trong sandbox; context của tôi chỉ chứa câu hỏi, đoạn mã và những gì mã đó in ra, chứ không chứa các dòng dữ liệu CSV thô.

> **EN:**
> And so the answer comes back as station 7 twice, both in spring runoff months with the chart attached. As of this video, Haiku accepts the newer tool types, but that Python state doesn't carry between turns. So prefer Sonnet or Opus for this pattern and check the documentation for the current model list as things change really fast.

**VI:** Và kết quả trả về cho thấy Trạm 7 vượt ngưỡng hai lần, đều vào các tháng dòng chảy mùa xuân, kèm theo biểu đồ đính kèm. Tại thời điểm quay video này, Haiku đã hỗ trợ các loại tool mới hơn, nhưng trạng thái Python không được giữ lại qua các lượt hội thoại. Vì vậy, bạn nên ưu tiên dùng Sonnet hoặc Opus cho mẫu triển khai này và kiểm tra tài liệu để xem danh sách model hiện tại vì mọi thứ thay đổi rất nhanh.

> **EN:**
> Code execution gives Claude a sandbox with Python, Bash, and your uploaded files. State lives in the container, so reuse the container ID across turns. Intermediate work stays in the sandbox instead of flooding your context, and pull the current type strings from the tool reference, not from this video.

**VI:** Code execution cung cấp cho Claude một môi trường sandbox với Python, Bash và các tệp bạn đã tải lên. Trạng thái được lưu trong container, vì vậy hãy tái sử dụng container ID qua các lượt hội thoại. Các bước xử lý trung gian nằm lại trong sandbox thay vì làm tràn context của bạn, và hãy lấy các chuỗi type hiện hành từ tài liệu tham chiếu công cụ thay vì chép từ video này.

> **EN:**
> Stop asking the model to be a calculator. Hand it one instead.

**VI:** Đừng bắt mô hình tự làm máy tính bỏ túi nữa. Hãy đưa cho nó một chiếc máy tính.

> **EN:**
> *The demo in this video was recorded in September 2026. It ran on Claude Sonnet 5 (`claude-sonnet-5`). Results may differ on newer models.*

**VI:** *Bản demo trong video này được ghi hình vào tháng 9 năm 2026, chạy trên Claude Sonnet 5 (`claude-sonnet-5`). Kết quả có thể khác trên các model mới hơn.*

> **EN:**
> Some questions need math across many files. That's a job for code.

**VI:** Có những câu hỏi đòi hỏi phải tính toán trên nhiều tệp dữ liệu. Đó là việc dành cho code.

> **EN:**
> Take Meridian, a fictional engineering consultancy. It has 12 CSV files, one for each pump station, and each file holds a year of flow readings. It wants to know whether any station ever went over its design capacity, and if so, when.

**VI:** Hãy lấy ví dụ về Meridian, một công ty tư vấn kỹ thuật giả định. Công ty này có 12 tệp CSV, mỗi tệp cho một trạm bơm, và mỗi tệp lưu dữ liệu đo lưu lượng trong một năm. Họ muốn biết liệu có trạm nào từng vượt quá công suất thiết kế hay không, và nếu có thì vào thời điểm nào.

> **EN:**
> Code execution is how Claude does that job. **Claude gets a container where it can run the Python it writes and answer from what the code prints.**

**VI:** Code execution là cách Claude thực hiện công việc đó. **Claude được cấp một container để tự chạy mã Python do mình viết và trả lời dựa trên những gì mã in ra.**

## Add the tool to your request
## Thêm công cụ vào request của bạn

> **EN:**
> Code execution is a server tool, a tool that runs on Anthropic's infrastructure. You write no handler for it, and your code sends back no `tool_result`.

**VI:** Code execution là một server tool — công cụ chạy trực tiếp trên hạ tầng của Anthropic. Bạn không cần viết hàm xử lý (handler) cho nó, và mã của bạn cũng không cần gửi lại `tool_result`.

> **EN:**
> **Adding code execution takes one entry in your `tools` list.** The date at the end of the entry's `type` is the tool's version, and Meridian uses `code_execution_20260120`. The current versions are [listed in the Tool reference](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-reference#anthropic-provided-tools), so copy the `type` value from there.

**VI:** **Để thêm code execution, bạn chỉ cần thêm một mục vào danh sách `tools`.** Phần ngày tháng ở cuối trường `type` là phiên bản của công cụ, và Meridian đang dùng `code_execution_20260120`. Các phiên bản hiện hành được [liệt kê trong tài liệu tham chiếu Tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-reference#anthropic-provided-tools), vì vậy hãy sao chép giá trị `type` từ đó.

> **EN:**
> Meridian keeps the list in a constant named `TOOLS`, and its request passes it as `tools=TOOLS`:

**VI:** Meridian lưu danh sách này trong một hằng số tên là `TOOLS`, và truyền nó vào request dưới dạng `tools=TOOLS`:

```python
TOOLS = [{"type": "code_execution_20260120", "name": "code_execution"}]
```

> **EN:**
> As of October 2026, [code execution](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool#availability-feature-support) runs on the Claude API, Claude Platform on AWS, the Claude models on Google Cloud that Anthropic manages, and Microsoft Foundry deployments hosted on Anthropic.

**VI:** Tính đến tháng 10 năm 2026, [code execution](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool#availability-feature-support) hoạt động trên Claude API, Claude Platform trên AWS, các model Claude trên Google Cloud do Anthropic quản lý, và các bản triển khai Microsoft Foundry được lưu trữ trên hạ tầng Anthropic.

## Put your files in the container
## Đưa tệp của bạn vào container

> **EN:**
> Claude's code runs in a container on Anthropic's side. Your files are still on your machine, so the container doesn't have them yet. Meridian's program gets them into the container in two steps:

**VI:** Mã của Claude chạy trong một container ở phía Anthropic. Các tệp của bạn vẫn đang nằm trên máy tính cá nhân, nên container chưa có chúng. Chương trình của Meridian đưa các tệp vào container qua hai bước:

> **EN:**
> - Upload each file with the [Files API](https://platform.claude.com/docs/en/build-with-claude/files), which gives you back a file ID.

**VI:** - Tải từng tệp lên bằng [Files API](https://platform.claude.com/docs/en/build-with-claude/files), thao tác này sẽ trả về cho bạn một file ID.

> **EN:**
> - Put that file ID in your message, in a `container_upload` block.

**VI:** - Đưa file ID đó vào tin nhắn của bạn, bên trong một khối `container_upload`.

> **EN:**
> **Meridian's program adds one `container_upload` block for each file, in the same message as its question.** The files are then loaded onto the container, where Claude's code can open them.

**VI:** **Chương trình của Meridian thêm một khối `container_upload` cho mỗi tệp, nằm trong cùng tin nhắn với câu hỏi.** Sau đó, các tệp sẽ được nạp vào container để mã của Claude có thể mở và đọc chúng.

## Read Claude's answer
## Đọc câu trả lời của Claude

> **EN:**
> **Your code sends one request and usually gets back the finished answer.**

**VI:** **Mã của bạn gửi đi một request và thường sẽ nhận về câu trả lời hoàn chỉnh.**

> **EN:**
> The API can pause a long-running turn and return a `stop_reason` of `pause_turn`. When it does, send the response's content back as an assistant message, with the same `tools`, and Claude continues.

**VI:** API có thể tạm dừng một lượt chạy kéo dài và trả về `stop_reason` là `pause_turn`. Khi điều này xảy ra, hãy gửi lại phần nội dung của phản hồi dưới dạng một tin nhắn assistant với cùng danh sách `tools`, và Claude sẽ tiếp tục xử lý.

> **EN:**
> Claude's answer for Meridian is that Station 7 went over its design capacity of 600 L/s twice, in April and May 2025. In the response, the answer comes after the commands Claude ran.

**VI:** Câu trả lời của Claude dành cho Meridian là Trạm 7 đã vượt quá công suất thiết kế 600 L/s hai lần, vào tháng 4 và tháng 5 năm 2025. Trong phản hồi, câu trả lời sẽ nằm sau các lệnh mà Claude đã chạy.

## Put the program together
## Ghép hoàn chỉnh chương trình

> **EN:**
> Meridian's program below adds the tool, puts the files in the container, and reads the answer. In the program, `paths` holds the 12 CSV files as `pathlib.Path` objects, and `QUESTION` holds Meridian's question.

**VI:** Chương trình của Meridian dưới đây thực hiện việc thêm công cụ, đưa các tệp vào container và đọc câu trả lời. Trong chương trình này, `paths` lưu giữ 12 tệp CSV dưới dạng các đối tượng `pathlib.Path`, còn `QUESTION` chứa câu hỏi của Meridian.

> **EN:**
> Select the line of the program that does this job.

**VI:** Chọn dòng trong chương trình thực hiện tác vụ này.

> **EN:**
> Job 1 of 5

**VI:** Tác vụ 1 / 5

> **EN:**
> You want Claude's code to be able to open each file you uploaded.

**VI:** Bạn muốn mã của Claude có thể mở được từng tệp mà bạn đã tải lên.

> **EN:**
> TOOLS = [{"type": "code_execution_20260120", "name": "code_execution"}]

**VI:** TOOLS = [{"type": "code_execution_20260120", "name": "code_execution"}]

> **EN:**
> content = []for path in paths:    uploaded = client.files.upload(file=path)    content.append({"type": "container_upload", "file_id": uploaded.id})content.append({"type": "text", "text": QUESTION})messages = [{"role": "user", "content": content}]

**VI:** content = []for path in paths:    uploaded = client.files.upload(file=path)    content.append({"type": "container_upload", "file_id": uploaded.id})content.append({"type": "text", "text": QUESTION})messages = [{"role": "user", "content": content}]

> **EN:**
> resp = client.messages.create(    model="claude-sonnet-5", max_tokens=8000,    tools=TOOLS, messages=messages,)print("".join(b.text for b in resp.content if b.type == "text"))

**VI:** resp = client.messages.create(    model="claude-sonnet-5", max_tokens=8000,    tools=TOOLS, messages=messages,)print("".join(b.text for b in resp.content if b.type == "text"))

> **EN:**
> Next jobStart over

**VI:** Tác vụ tiếp theo / Bắt đầu lại

## Key takeaways
## Điểm chính cần nhớ

> **EN:**
> - Code execution is a server tool. You add one entry to `tools`, and Claude's code runs in a container on Anthropic's side.

**VI:** - Code execution là một server tool. Bạn chỉ cần thêm một mục vào `tools`, và mã của Claude sẽ chạy trong một container ở phía Anthropic.

> **EN:**
> - You upload each file with the Files API, then put its file ID in a `container_upload` block.

**VI:** - Bạn tải từng tệp lên bằng Files API, sau đó đặt file ID của tệp vào một khối `container_upload`.

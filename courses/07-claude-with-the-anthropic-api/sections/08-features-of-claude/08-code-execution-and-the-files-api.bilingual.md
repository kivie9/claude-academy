# 8.8 — Code execution and the Files API
**Tiêu đề (VI):** Thực thi mã và Files API
- **Khóa học:** Building with the Claude API · **Chương 8:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287777
- **Bản tiếng Anh nguyên gốc:** [`08-code-execution-and-the-files-api.en.md`](./08-code-execution-and-the-files-api.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 00:01

**VI:** 00:01

> **EN:**
> 11:07

**VI:** 11:07

> **EN:**
> The Anthropic API offers two powerful features that work exceptionally well together: the Files API and Code Execution. While they might seem separate at first, combining them opens up some really interesting possibilities for delegating complex tasks to Claude.

**VI:** Anthropic API cung cấp hai tính năng mạnh mẽ phối hợp cực kỳ ăn ý với nhau: Files API và Code Execution (Thực thi mã). Dù ban đầu có vẻ tách biệt, việc kết hợp chúng mở ra nhiều khả năng rất thú vị khi giao phó các tác vụ phức tạp cho Claude.

## Files API
## Files API

> **EN:**
> The Files API provides an alternative way to handle file uploads. Instead of encoding images or PDFs directly in your messages as base64 data, you can upload files ahead of time and reference them later.

**VI:** Files API mang đến một cách tiếp cận khác để xử lý việc tải tệp lên. Thay vì phải mã hóa trực tiếp hình ảnh hoặc tệp PDF thành dữ liệu base64 trong tin nhắn, bạn có thể tải tệp lên trước và tham chiếu lại sau.

> **EN:**
> Here's how it works:

**VI:** Cách hoạt động như sau:

> **EN:**
> - Upload your file (image, PDF, text, etc.) to Claude using a separate API call

**VI:** - Tải tệp của bạn (hình ảnh, PDF, văn bản, v.v.) lên Claude thông qua một lời gọi API riêng

> **EN:**
> - Receive a file metadata object containing a unique file ID

**VI:** - Nhận về một đối tượng file metadata chứa file ID duy nhất

> **EN:**
> - Reference that file ID in future messages instead of including raw file data

**VI:** - Tham chiếu file ID đó trong các tin nhắn sau thay vì đính kèm dữ liệu tệp thô

> **EN:**
> This approach is particularly useful when you want to reference the same file multiple times or when working with larger files that would be cumbersome to include in every request.

**VI:** Cách tiếp cận này đặc biệt hữu ích khi bạn cần tham chiếu cùng một tệp nhiều lần hoặc khi làm việc với các tệp có dung lượng lớn, vốn rất bất tiện nếu phải gửi kèm trong mọi request.

## Code Execution Tool
## Công cụ Code Execution

> **EN:**
> Code execution is a server-based tool that doesn't require you to provide an implementation. You simply include a predefined tool schema in your request, and Claude can optionally execute Python code in an isolated Docker container.

**VI:** Code execution là một tool chạy phía server (server-based tool) mà bạn không cần phải tự viết phần triển khai. Bạn chỉ cần đưa một tool schema định nghĩa sẵn vào request, và Claude có thể tùy chọn thực thi mã Python bên trong một Docker container tách biệt.

> **EN:**
> Key characteristics of the code execution environment:

**VI:** Các đặc điểm chính của môi trường thực thi mã:

> **EN:**
> - Runs in an isolated Docker container

**VI:** - Chạy trong một Docker container tách biệt

> **EN:**
> - No network access (can't make external API calls)

**VI:** - Không có quyền truy cập mạng (không thể gọi API bên ngoài)

> **EN:**
> - Claude can execute code multiple times during a single conversation

**VI:** - Claude có thể thực thi mã nhiều lần trong cùng một cuộc hội thoại

> **EN:**
> - Results are captured and interpreted by Claude for the final response

**VI:** - Kết quả được ghi nhận lại và được Claude phân tích để đưa ra câu trả lời cuối cùng

## Combining Files API and Code Execution
## Kết hợp Files API và Code Execution

> **EN:**
> The real power comes from using these features together. Since the Docker containers have no network access, the Files API becomes the primary way to get data in and out of the execution environment.

**VI:** Sức mạnh thực sự nằm ở việc sử dụng kết hợp cả hai tính năng này. Vì các Docker container không có kết nối mạng, Files API trở thành cầu nối chính để đưa dữ liệu vào và lấy kết quả ra khỏi môi trường thực thi.

> **EN:**
> Here's a typical workflow:

**VI:** Dưới đây là một quy trình làm việc điển hình:

> **EN:**
> - Upload your data file (like a CSV) using the Files API

**VI:** - Tải tệp dữ liệu của bạn (như tệp CSV) lên bằng Files API

> **EN:**
> - Include a container upload block in your message with the file ID

**VI:** - Thêm một block tải lên container (container upload block) kèm theo file ID vào tin nhắn của bạn

> **EN:**
> - Ask Claude to analyze the data

**VI:** - Yêu cầu Claude phân tích dữ liệu

> **EN:**
> - Claude writes and executes code to process your file

**VI:** - Claude tự viết và thực thi mã để xử lý tệp của bạn

> **EN:**
> - Claude can generate outputs (like plots) that you can download

**VI:** - Claude có thể tạo ra các tệp kết quả (như biểu đồ) để bạn tải xuống

## Practical Example
## Ví dụ thực tế

> **EN:**
> Let's look at a real example using streaming service data. The CSV file contains user information including subscription tiers, viewing habits, and whether they've churned (canceled their subscription).

**VI:** Hãy cùng xem một ví dụ thực tế sử dụng dữ liệu của một dịch vụ phát trực tuyến (streaming). Tệp CSV này chứa thông tin người dùng bao gồm các gói đăng ký, thói quen xem và việc họ đã rời bỏ dịch vụ (hủy gói đăng ký) hay chưa.

> **EN:**
> First, upload the file using a helper function:

**VI:** Đầu tiên, tải tệp lên bằng một hàm hỗ trợ (helper function):

```
file_metadata = upload('streaming.csv')
```

> **EN:**
> Then create a message that includes both the uploaded file and a request for analysis:

**VI:** Sau đó, tạo một tin nhắn bao gồm cả tệp vừa tải lên lẫn yêu cầu phân tích:

```
messages = []
add_user_message(
    messages,
    [
        {
            "type": "text",
            "text": """Run a detailed analysis to determine major drivers of churn.
            Your final output should include at least one detailed plot summarizing your findings."""
        },
        {"type": "container_upload", "file_id": file_metadata.id},
    ],
)

chat(
    messages,
    tools=[{"type": "code_execution_20250522", "name": "code_execution"}]
)
```

## Understanding the Response
## Đọc hiểu kết quả trả về

> **EN:**
> When Claude uses code execution, the response contains multiple types of blocks:

**VI:** Khi Claude sử dụng tính năng thực thi mã, phản hồi trả về sẽ chứa nhiều loại block khác nhau:

> **EN:**
> - Text blocks - Claude's analysis and explanations

**VI:** - Text blocks - Phần phân tích và giải thích của Claude

> **EN:**
> - Server tool use blocks - The actual code Claude decided to run

**VI:** - Server tool use blocks - Đoạn mã thực tế mà Claude quyết định chạy

> **EN:**
> - Code execution tool result blocks - Output from running the code

**VI:** - Code execution tool result blocks - Kết quả đầu ra sau khi chạy mã

> **EN:**
> Claude might execute code multiple times during a single response, iteratively building up its analysis. Each execution cycle includes the code and its results.

**VI:** Claude có thể thực thi mã nhiều lần trong cùng một phản hồi để từng bước hoàn thiện phần phân tích của mình. Mỗi chu kỳ thực thi đều bao gồm đoạn mã đã chạy và kết quả tương ứng.

## Downloading Generated Files
## Tải xuống các tệp được tạo ra

> **EN:**
> One of the most powerful features is Claude's ability to generate files (like plots or reports) and make them available for download. When Claude creates a visualization, it gets stored in the container and you can download it using the Files API.

**VI:** Một trong những tính năng mạnh mẽ nhất là khả năng Claude tự tạo ra các tệp (như biểu đồ hoặc báo cáo) và cho phép bạn tải về. Khi Claude tạo ra một biểu đồ trực quan, tệp đó sẽ được lưu trong container và bạn có thể tải xuống thông qua Files API.

> **EN:**
> Look for blocks with `type: "code_execution_output"` in the response - these contain file IDs for generated content:

**VI:** Hãy tìm các block có `type: "code_execution_output"` trong phản hồi — chúng chứa file ID của các nội dung đã được tạo ra:

```
download_file("file_id_from_response")
```

> **EN:**
> The result is a comprehensive analysis with professional visualizations that would have taken significant manual coding to produce.

**VI:** Kết quả thu được là một bản phân tích toàn diện đi kèm các biểu đồ trực quan chuyên nghiệp, những thứ vốn đòi hỏi rất nhiều công sức viết mã thủ công.

## Beyond Data Analysis
## Không chỉ dừng lại ở phân tích dữ liệu

> **EN:**
> While data analysis is a natural fit, the combination of Files API and code execution opens up many possibilities:

**VI:** Dù phân tích dữ liệu là ứng dụng rất tự nhiên, sự kết hợp giữa Files API và code execution còn mở ra nhiều khả năng khác:

> **EN:**
> - Image processing and manipulation

**VI:** - Xử lý và chỉnh sửa hình ảnh

> **EN:**
> - Document parsing and transformation

**VI:** - Trích xuất và chuyển đổi định dạng tài liệu

> **EN:**
> - Mathematical computations and modeling

**VI:** - Tính toán và mô hình hóa toán học

> **EN:**
> - Report generation with custom formatting

**VI:** - Tạo báo cáo với định dạng tùy chỉnh

> **EN:**
> The key is that you can delegate complex, computational tasks to Claude while maintaining control over the inputs and outputs through the Files API. This creates a powerful workflow where Claude becomes your coding assistant that can actually execute and iterate on solutions.

**VI:** Điểm mấu chốt là bạn có thể giao phó các tác vụ tính toán phức tạp cho Claude mà vẫn kiểm soát chặt chẽ dữ liệu đầu vào và đầu ra thông qua Files API. Điều này tạo nên một quy trình làm việc mạnh mẽ, nơi Claude trở thành trợ lý lập trình có khả năng trực tiếp thực thi và cải tiến giải pháp qua từng bước.

#### Downloads
#### Tải xuống

> **EN:**
> - [streaming.csv](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287777) *(tải từ trang bài học)*

**VI:** - [streaming.csv](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287777) *(tải từ trang bài học)*

> **EN:**
> - [005_code_execution.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287777) *(tải từ trang bài học)*

**VI:** - [005_code_execution.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287777) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:01]:** In this video, we're going to take a look at two features offered through the Anthropic API. And these two features are going to seem a little bit different, just a little bit separate, but it turns out they can be combined together in really interesting ways. So let's get to it. We're going to first begin by understanding what the files API is all about. Earlier on inside this course, we discussed how you can pass images into Claude and ask Claude to interpret the image itself. And I showed you how we can include an image block, which can include the actual raw image data, and coded in base64. We also saw a very similar process being used for uploading of PDF documents as well. The file's API allows for a little bit of a twist on this whole system.

**VI [00:01]:** Trong video này, chúng ta sẽ cùng tìm hiểu hai tính năng được cung cấp qua Anthropic API. Thoạt nhìn, hai tính năng này có vẻ hơi khác nhau và tách biệt, nhưng hóa ra chúng có thể kết hợp với nhau theo những cách rất thú vị. Nào, chúng ta cùng bắt đầu nhé. Trước tiên, hãy tìm hiểu xem Files API là gì. Ở phần trước của khóa học, chúng ta đã thảo luận về cách truyền hình ảnh vào Claude và yêu cầu Claude diễn giải hình ảnh đó. Tôi cũng đã chỉ cho bạn cách thêm một image block chứa dữ liệu ảnh thô được mã hóa dưới dạng base64. Chúng ta cũng thấy một quy trình tương tự được áp dụng khi tải lên tài liệu PDF. Files API mang đến một cách tiếp cận mới mẻ hơn cho toàn bộ quy trình này.

> **EN [00:40]:** With a file API, we can make an individual request ahead of time to upload a particular document, be it a PDF or an image or a text file or whatever else. So we might make an initial request off to Claude to upload that file. We'll then get back something called a file metadata object. This file metadata object contains some different information, but the most interesting or important property to us is the file ID. This ID allows us to refer back to that uploaded file at some point in time in the future. So then later on, at some point in the future, a user can submit a message like what do you see inside this image. And inside of our image block right here, rather than including the raw file data from the image itself, we can include just the file ID. So we can put in the file ID right there.

**VI [00:40]:** Với Files API, chúng ta có thể gửi trước một request riêng để tải lên một tài liệu cụ thể, dù đó là PDF, hình ảnh, tệp văn bản hay bất kỳ loại nào khác. Nghĩa là ta có thể gửi một request ban đầu tới Claude để tải tệp đó lên. Sau đó, ta sẽ nhận lại một đối tượng gọi là file metadata object. Đối tượng này chứa một số thông tin khác nhau, nhưng thuộc tính quan trọng và đáng chú ý nhất đối với chúng ta là file ID. ID này cho phép chúng ta tham chiếu lại tệp đã tải lên vào một thời điểm sau đó. Vì vậy, về sau, người dùng có thể gửi một tin nhắn như "bạn thấy gì trong bức ảnh này". Và bên trong image block ngay tại đây, thay vì phải đưa toàn bộ dữ liệu thô của bức ảnh, chúng ta chỉ cần truyền vào file ID. Ta có thể đặt thẳng file ID vào vị trí đó.

> **EN [01:26]:** And that's going to get Claude to go and find that image that we had uploaded ahead of time. Claude is then going to try to interpret the image as best as it can. So the file API allows us to upload a file ahead of time and then make a request later on and include some data about the original file inside the request to Claude. So you can really just think of this as being another way that we can provide an image or PDF to Claude. Now that we understand the basics behind this file API, just the idea that allows us to submit a file and then refer back to it at a future point in time, we are going to switch gears and discuss the other focus of this video, which is code execution. Code execution is a server-based tool. So we do not have to provide an actual implementation for this tool. All we have to do is provide a predefined tool schema. Inside of a initial request we make off to Claude, we will include this especially defined tool schema, along with whatever user-submitted message we want to include. Then behind the scenes, Claude can optionally decide to execute some amount of Python code inside of an isolated Docker container. Claude can run code inside this container multiple different times.

**VI [01:26]:** Khi đó, Claude sẽ tìm lại bức ảnh mà chúng ta đã tải lên trước đó và cố gắng diễn giải nó một cách chính xác nhất có thể. Như vậy, Files API cho phép chúng ta tải tệp lên trước, rồi sau này gửi request kèm thông tin tham chiếu đến tệp gốc cho Claude. Bạn có thể hiểu đơn giản đây là một cách khác để cung cấp hình ảnh hoặc tệp PDF cho Claude. Giờ khi đã nắm được nguyên lý cơ bản của Files API — tức là ý tưởng cho phép tải tệp lên và tham chiếu lại sau — chúng ta sẽ chuyển sang trọng tâm còn lại của video này, đó là code execution. Code execution là một tool chạy phía server, nên chúng ta không cần phải tự viết phần triển khai cho tool này. Tất cả những gì ta cần làm là cung cấp một tool schema định nghĩa sẵn. Trong request ban đầu gửi tới Claude, chúng ta sẽ đính kèm tool schema được định nghĩa riêng này cùng với tin nhắn của người dùng. Sau đó ở phía hậu trường, Claude có thể tùy chọn quyết định thực thi một đoạn mã Python bên trong một Docker container tách biệt. Claude có thể chạy mã bên trong container này nhiều lần.

> **EN [02:31]:** Whatever Claude prints up from these code executions will be sent back to Claude and the Claude can interpret the results and write a final response to us. These Docker containers do not have any network access. That means that Claude cannot write out any code that will make a network request or attempt to access any kind of outside API. Instead, to get information into the Docker container and to get information out of it, we rely upon mixing together that file API that we just discussed, along with this code execution tool. So let me show you how this works in total. Let's imagine that we have a CSV file called maybemydata.csv, and it contains a lot of tabular information that we want to get analyzed by Claude. Rather than going through some really complicated code setup where we ask Claude to write out some code and then we manually execute that ourselves, we can instead make use of this file API and the code execution tool together to get Claude to automatically analyze the file and produce some results for us. So to do so, we will first use the file API to upload our CSV file. So we'll initially up here, upload

**VI [02:31]:** Bất kỳ kết quả nào được in ra từ các lần thực thi mã này sẽ được gửi lại cho Claude để Claude phân tích và viết câu trả lời cuối cùng cho chúng ta. Các Docker container này không có quyền truy cập mạng. Điều đó có nghĩa là Claude không thể viết mã để thực hiện network request hay tìm cách truy cập bất kỳ API bên ngoài nào. Thay vào đó, để đưa dữ liệu vào Docker container và lấy kết quả ra ngoài, chúng ta kết hợp Files API vừa thảo luận với tool code execution này. Hãy để tôi minh họa toàn bộ cách hoạt động của nó. Giả sử chúng ta có một tệp CSV tên là maybemydata.csv chứa rất nhiều dữ liệu dạng bảng mà ta muốn Claude phân tích. Thay vì phải thiết lập quy trình phức tạp — yêu cầu Claude viết mã rồi chúng ta tự chạy thủ công — ta có thể kết hợp Files API và tool code execution để Claude tự động phân tích tệp và trả về kết quả. Để làm điều đó, trước tiên chúng ta sẽ dùng Files API để tải tệp CSV của mình lên. Vậy bước đầu tiên ở trên này, ta sẽ tải lên

> **EN [03:34]:** our CSV file with some amount of data inside of it. And that's going to give us back a file ID. We will then include that file ID inside of a follow-up request to Claude. So we will add in something called a container upload block. A container upload block just means that we want to take a file that we previously uploaded to Claude and somehow inject it or place it inside of the container. So we're going to add in this very specially crafted block with a type of container upload and a file ID property of whatever ID we got back from when we had uploaded our original file. Then inside of a separate text block, we'll ask Claude to do some analysis, maybe something as simple as analyze the data inside this file. Then behind the scenes, Claude is going to make use of the code execution tool.

**VI [03:34]:** file CSV chứa một lượng dữ liệu nhất định. Thao tác này sẽ trả về cho chúng ta một file ID. Sau đó, chúng ta sẽ đính kèm file ID đó vào một request tiếp theo gửi cho Claude bằng cách thêm một thành phần gọi là container upload block. Hiểu đơn giản, container upload block cho biết chúng ta muốn lấy một file đã tải lên Claude trước đó và đưa nó vào bên trong container. Vì vậy, ta sẽ thêm một block được cấu trúc đặc biệt với type là container upload và thuộc tính file ID chính là ID nhận được khi tải file ban đầu lên. Tiếp theo, trong một text block riêng biệt, chúng ta sẽ yêu cầu Claude thực hiện phân tích — có thể đơn giản như 'hãy phân tích dữ liệu bên trong file này'. Đằng sau hậu trường, Claude sẽ sử dụng công cụ code execution.

> **EN [04:16]:** Claude is going to have access to that uploaded file inside the Docker container. So Claude can write out some code to analyze the file, process the results, and then give us a full report of all the data inside that file. Let's now take a look at an example of this entire flow. So I've put together a notebook at a time called 005 code execution. I've also created a separate CSV file called streaming.csv. Inside of here is a bunch of fake data from a video streaming service. This file contains information about particular users, what subscription tier they are included in, so what level of access they have, and then a lot of statistics about this particular user. So in total number of hours they have viewed, top genre, et cetera, et cetera, and then at the very end, the very last column is called churned. Churned is an indication of whether or not the user has canceled their subscription. So as euro means they have not canceled their subscription, and one means they have canceled their subscription. Now I could write out a lot of code to analyze the data inside this file and figure out whether or not there is some correlation

**VI [04:16]:** Claude sẽ có quyền truy cập vào file đã tải lên đó bên trong Docker container. Nhờ vậy, Claude có thể viết code để phân tích file, xử lý kết quả rồi trả về cho chúng ta một báo cáo đầy đủ về toàn bộ dữ liệu trong file. Bây giờ, hãy cùng xem một ví dụ minh họa toàn bộ quy trình này. Tôi đã chuẩn bị sẵn một notebook có tên `005 code execution`, đồng thời tạo riêng một file CSV tên là `streaming.csv`. Bên trong file này chứa dữ liệu giả lập từ một dịch vụ phát video trực tuyến (video streaming). File bao gồm thông tin về từng người dùng, gói đăng ký mà họ đang sử dụng — tức mức độ quyền truy cập của họ — cùng rất nhiều số liệu thống kê về người dùng đó như tổng số giờ đã xem, thể loại yêu thích nhất, v.v. Ở phần cuối cùng, cột ngoài cùng bên phải có tên là `churned`. Cột này cho biết người dùng đã hủy gói đăng ký hay chưa: giá trị 0 nghĩa là họ chưa hủy, còn 1 nghĩa là họ đã hủy gói đăng ký. Thông thường, tôi sẽ phải tự viết khá nhiều code để phân tích dữ liệu trong file này và tìm xem liệu có mối tương quan nào

> **EN [05:20]:** between these different features and whether or not a user has canceled their subscription. But instead of doing all this myself, I might decide to just hand the entire task off to Claude. I could first upload this stringing.csv file and then ask Claude to make use of its code execution tool to do an analysis of all the data inside of here. So let me show you how we would do that. First, back inside the notebook, I want you to take a look at the helper function cell. If you scroll down a little bit, you'll notice that I added in a couple of different functions. I added in a upload function, which will automatically upload a particular file given a file path. I have added in a list files function, which will list out all the different files we have uploaded to Claude. We can delete a file, we can download a file, and we get information about a particular file as well. We're going to make use of these functions very shortly. So I'm going to collapse that cell, and of course, make sure that I run it as well.

**VI [05:20]:** giữa các đặc trưng (feature) khác nhau này với việc người dùng có hủy gói đăng ký hay không. Nhưng thay vì tự làm hết mọi thứ, tôi có thể giao toàn bộ công việc này cho Claude. Trước tiên, tôi tải file `streaming.csv` này lên, rồi yêu cầu Claude sử dụng công cụ code execution để phân tích toàn bộ dữ liệu bên trong. Hãy để tôi chỉ cho bạn cách thực hiện. Đầu tiên, quay lại notebook, bạn hãy xem qua cell chứa các hàm hỗ trợ (helper function). Nếu cuộn xuống một chút, bạn sẽ thấy tôi đã thêm một vài hàm khác nhau: hàm `upload` để tự động tải lên một file dựa trên đường dẫn file, hàm `list files` để liệt kê toàn bộ các file chúng ta đã tải lên Claude, cùng các hàm để xóa file, tải file xuống và lấy thông tin của một file cụ thể. Chúng ta sẽ sớm dùng đến các hàm này. Giờ tôi sẽ thu gọn cell đó lại và tất nhiên là nhớ chạy cell này trước nhé.

> **EN [06:12]:** Then in the next cell down, I'm going to attempt to upload the streaming.csv file. So I'm going to run that cell right away. And we'll get back our file metadata object. And inside of here, there's our ID. So that is the unique ID that identifies this file to Claude. And if we ever want to include it inside of a conversation in the future, we're referred to that particular ID. Then inside the next cell down, I've got a short prompt that is asking Claude to run a detailed analysis and figure out why customers are canceling their subscription. I'm also asking Claude to print out a plot that summarizes all of its findings. Then after that, I've got the Container Upload block, which is going to actually include that uploaded file inside of our request.

**VI [06:12]:** Tiếp theo, ở cell bên dưới, tôi sẽ thử tải file `streaming.csv` lên. Tôi sẽ chạy ngay cell đó và chúng ta sẽ nhận lại một đối tượng metadata của file. Bên trong đối tượng này có trường ID — đây là định danh duy nhất giúp Claude nhận diện file này. Sau này, bất cứ khi nào muốn đưa file vào một cuộc hội thoại, chúng ta chỉ cần tham chiếu đến ID đó. Ở cell kế tiếp, tôi đã viết một prompt ngắn yêu cầu Claude chạy phân tích chi tiết để tìm ra nguyên nhân khách hàng hủy gói đăng ký, đồng thời yêu cầu Claude xuất ra một biểu đồ tóm tắt toàn bộ các phát hiện của mình. Ngay sau đó là Container Upload block để thực sự đính kèm file vừa tải lên vào request của chúng ta.

> **EN [06:52]:** So now I want to run the cell and just be aware that whenever you make use of code execution, it sometimes actually takes a little bit of time to complete. The response we get back is going to contain a tremendous amount of text. Inside this message is going to be all the code that Claude decided to write, along with all the print statements and output that it got, along with some final analysis as well. Claude can decide to run code multiple times inside the container, so we might actually see multiple code blocks and multiple execution results inside this message. Now to help you understand what's going on inside the message, I took all that content and I format it just a little bit more nicely so we can understand what's happening. So here's that message. I got my content list with a variety of different blocks inside of it. The first block is a text block, which is going to contain some amount of text that just has Claude framing the initial problem.

**VI [06:52]:** Bây giờ tôi sẽ chạy cell này. Lưu ý rằng mỗi khi sử dụng code execution, đôi lúc quá trình xử lý sẽ mất một chút thời gian để hoàn tất. Phản hồi (response) nhận về sẽ chứa một lượng văn bản rất lớn. Trong message này sẽ có toàn bộ phần code mà Claude quyết định viết, kèm theo mọi câu lệnh in và output thu được, cùng với phần phân tích cuối cùng. Claude có thể tự quyết định chạy code nhiều lần bên trong container, vì vậy chúng ta có thể sẽ thấy nhiều code block và nhiều kết quả thực thi khác nhau trong cùng một message. Để giúp bạn dễ hình dung những gì đang diễn ra bên trong message đó, tôi đã lấy toàn bộ nội dung và định dạng lại gọn gàng hơn một chút. Đây chính là message đó: tôi có một danh sách `content` chứa nhiều loại block khác nhau. Block đầu tiên là một text block, chứa đoạn văn bản nơi Claude định hình bài toán ban đầu.

> **EN [07:40]:** Claude is then going to provide a server tool use block. This is going to contain some amount of code that Claude wants to run inside the container. And then here is our code execution tool result. It's going to contain some information about the actual execution of that code. So data from standard out, standard error, return code in case there's any error handling required, and so on. And then it looks like in this case, Claude decided to run some more code after that. So it did some further analysis right here, got back some more results, and it did some more analysis, and so on. So in this case, Claude ran some code several times in row to do some thorough analysis. Now, whether or not you decide to show all this content to your users is totally up to you and the particular application that you are working on. If you want to, you could build up a really nice looking report, maybe something like this. So I took all that information that we were just looking at, and I used Claude to just format it very nicely. So now I can see the initial response right there. So that's the exact information from the initial text block that we got back.

**VI [07:40]:** Tiếp theo, Claude sẽ trả về một server tool use block chứa đoạn code mà Claude muốn chạy bên trong container. Ngay sau đó là code execution tool result, bao gồm thông tin về quá trình thực thi thực tế của đoạn code đó: dữ liệu từ standard out, standard error, return code phòng trường hợp cần xử lý lỗi, v.v. Có vẻ như trong trường hợp này, Claude đã quyết định chạy thêm code ngay sau đó — nó tiếp tục phân tích sâu hơn ở đây, nhận thêm kết quả mới, rồi lại phân tích tiếp. Như vậy, Claude đã chạy code nhiều lần liên tiếp để thực hiện một bản phân tích kỹ lưỡng. Việc bạn có muốn hiển thị toàn bộ nội dung này cho người dùng hay không hoàn toàn tùy thuộc vào bạn và ứng dụng cụ thể mà bạn đang xây dựng. Nếu muốn, bạn có thể dựng thành một báo cáo trình bày thật đẹp mắt, chẳng hạn như thế này: tôi đã lấy toàn bộ thông tin vừa xem và dùng chính Claude để định dạng lại cho gọn đẹp. Giờ đây, tôi có thể thấy ngay phản hồi ban đầu ở đây — chính xác là nội dung từ text block đầu tiên mà chúng ta nhận được.

> **EN [08:41]:** Then here's my code execution tool. There's the code that Claude decided to run, along with the output from executing it. And we could see this is repeated several times in a row. So now I've got some more text right here, another code execution, and so on. Finally, I want to show you one of the most interesting aspects of code execution. So you may recall that back inside this prompt that I sent off, I asked Claude to include one detailed plot summarizing its findings. Claude behind the scenes did generate a plot inside of a image file, and that is stored inside of our Docker container. We can use the file API to download that generated plot inside of the Docker container.

**VI [08:41]:** Tiếp đến là phần công cụ code execution, gồm đoạn code mà Claude đã chọn chạy kèm theo output từ quá trình thực thi. Chúng ta có thể thấy chu trình này lặp lại vài lần liên tiếp: thêm một đoạn văn bản ở đây, rồi một lần code execution nữa, cứ thế tiếp tục. Cuối cùng, tôi muốn chỉ cho bạn một trong những khía cạnh thú vị nhất của code execution. Bạn hẳn còn nhớ trong prompt tôi gửi đi ban đầu, tôi đã yêu cầu Claude đính kèm một biểu đồ chi tiết tóm tắt các phát hiện của mình. Đằng sau hậu trường, Claude thực sự đã tạo ra một biểu đồ dưới dạng file ảnh và lưu ngay bên trong Docker container của chúng ta. Chúng ta có thể sử dụng Files API để tải xuống biểu đồ đã được tạo ra đó từ bên trong Docker container.

> **EN [09:21]:** Let me show you how. First, I'm going to go and take a close look at the message that I formatted over here. So if I scroll through, I might eventually see a text block that has an extra nested content property. And inside that, I might see a type of code execution output. So here's mine right here. If you don't see it inside of your response, try searching for code execution output. Right underneath that is a file ID. So I can use this file ID to download the file. I'm going to copy it, go back over to my notebook, I'm going to go down to the very bottom and add in a new cell. Here we go. I'm going to call download file, which was one of those predefined functions that we took a look at at the start of this video. And I'm going to paste in the file ID that I just found inside the response. I'm going to run this. It's going to run successfully. And now if I take a look at the same directory that my notebook is in, I'm going to find maybe a PNG or a JPEG file inside there. Their name is going to be random. It's not truly random per se. It's going to be whatever Claude decided to name it. If I then open up that file, if I then open up that

**VI [09:21]:** Để tôi chỉ cho bạn cách làm. Đầu tiên, tôi sẽ xem kỹ lại message mà mình đã định dạng ở đây. Nếu cuộn qua, cuối cùng bạn sẽ thấy một text block có thêm một thuộc tính `content` lồng bên trong, và trong đó có một phần tử mang type `code execution output`. Đây chính là phần của tôi. Nếu bạn không thấy ngay trong response của mình, hãy thử tìm kiếm cụm `code execution output`. Ngay bên dưới đó sẽ có một file ID. Tôi có thể dùng file ID này để tải file xuống. Tôi sẽ sao chép nó, quay lại notebook, cuộn xuống dưới cùng và thêm một cell mới. Đây rồi. Tôi sẽ gọi hàm `download file` — một trong những hàm được định nghĩa sẵn mà chúng ta đã xem ở đầu video — rồi dán file ID vừa tìm thấy trong response vào. Tôi chạy cell này và nó thực thi thành công. Bây giờ, nếu kiểm tra lại chính thư mục chứa notebook, tôi sẽ thấy một file ảnh PNG hoặc JPEG nằm ở đó. Tên file sẽ có vẻ ngẫu nhiên — thực chất không hẳn là ngẫu nhiên hoàn toàn, mà là tên do Claude tự chọn đặt. Nếu sau đó tôi mở file đó lên,

> **EN [10:25]:** file, I'll see a bunch of information that Claude extracted from that CSV file. So this is a great visualization that tells me everything I need to know. So churn right by viewing hours, by monthly cost ranges, and so on, Claude did a very thorough analysis here to help me understand the contents of this file. So as you can see, based upon this demo, combining together the file API and the code execution tool allows us to delegate rather complex tasks off to Claude. Of course, you are not limited to just doing data analysis. You can use the combination of code execution along with the files API to execute a wide variety of different tasks. And it's really up to you to decide how to integrate this into your application.

**VI [10:25]:** tôi sẽ thấy rất nhiều thông tin mà Claude đã trích xuất từ file CSV đó. Đây thực sự là một biểu đồ trực quan tuyệt vời, cho tôi biết mọi thứ mình cần nắm: tỷ lệ hủy gói (churn rate) theo số giờ xem, theo các mức chi phí hàng tháng, v.v. Claude đã thực hiện một phân tích vô cùng kỹ lưỡng để giúp tôi hiểu rõ nội dung của file này. Như bạn có thể thấy qua bản demo này, việc kết hợp Files API cùng công cụ code execution cho phép chúng ta giao phó những tác vụ khá phức tạp cho Claude. Tất nhiên, bạn không bị giới hạn ở mỗi việc phân tích dữ liệu; bạn có thể kết hợp code execution với Files API để xử lý rất nhiều loại tác vụ khác nhau. Cách tích hợp bộ công cụ này vào ứng dụng như thế nào hoàn toàn tùy thuộc vào quyết định của bạn.

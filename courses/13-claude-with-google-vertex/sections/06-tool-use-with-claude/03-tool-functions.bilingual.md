# 6.3 — Tool functions
**Tiêu đề (VI):** Hàm công cụ (Tool functions)
- **Khóa học:** Claude on Google Cloud · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289176
- **Bản tiếng Anh nguyên gốc:** [`03-tool-functions.en.md`](./03-tool-functions.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building AI applications with Claude, you'll often need to give it access to real-time information or the ability to perform actions. This is where tool functions come in - they're Python functions that Claude can call when it needs additional data to help users.

**VI:** Khi xây dựng các ứng dụng AI với Claude, bạn sẽ thường xuyên cần cấp cho mô hình quyền truy cập vào thông tin thời gian thực hoặc khả năng thực hiện các hành động. Đó là lúc các tool function (hàm công cụ) phát huy tác dụng — đây là những hàm Python mà Claude có thể gọi khi cần thêm dữ liệu để hỗ trợ người dùng.

> **EN:**
> The image above shows three essential tools we'll be implementing: getting the current date/time, adding duration to dates, and setting reminders. Let's start with the first one.

**VI:** Hình trên minh họa ba công cụ thiết yếu mà chúng ta sẽ triển khai: lấy ngày/giờ hiện tại, cộng thêm khoảng thời gian vào ngày, và đặt lời nhắc. Hãy bắt đầu với công cụ đầu tiên.

## What Are Tool Functions?
## Tool Function là gì?

> **EN:**
> A tool function is a plain Python function that gets executed automatically when Claude determines it needs extra information to complete a task. For example, if a user asks "What time is it?", Claude would call your date/time tool to get the current time.

**VI:** Tool function (hàm công cụ) là một hàm Python thông thường được thực thi tự động khi Claude xác định rằng nó cần thêm thông tin để hoàn thành một tác vụ. Ví dụ, nếu người dùng hỏi "Bây giờ là mấy giờ?", Claude sẽ gọi công cụ ngày/giờ của bạn để lấy thời gian hiện tại.

> **EN:**
> Here's an example of a weather tool function. Notice how it validates inputs and provides clear error messages - these are key best practices we'll follow.

**VI:** Dưới đây là một ví dụ về tool function thời tiết. Hãy chú ý cách hàm kiểm tra dữ liệu đầu vào và trả về thông báo lỗi rõ ràng — đây là những nguyên tắc thực hành tốt quan trọng mà chúng ta sẽ tuân theo.

## Best Practices for Tool Functions
## Các nguyên tắc thực hành tốt cho Tool Function

> **EN:**
> When writing tool functions, keep these guidelines in mind:

**VI:** Khi viết các tool function, bạn cần ghi nhớ những nguyên tắc sau:

> **EN:**
> - Use descriptive names: Both your function name and parameter names should clearly indicate their purpose

**VI:** - Đặt tên mang tính mô tả: Cả tên hàm và tên tham số đều phải thể hiện rõ mục đích sử dụng

> **EN:**
> - Validate inputs: Always check that required parameters are present and valid

**VI:** - Kiểm tra dữ liệu đầu vào: Luôn đảm bảo các tham số bắt buộc đều có mặt và hợp lệ

> **EN:**
> - Provide meaningful error messages: If Claude gets an error, it might try calling your function again with corrected parameters

**VI:** - Cung cấp thông báo lỗi có ý nghĩa: Nếu Claude gặp lỗi, nó có thể thử gọi lại hàm của bạn với các tham số đã được điều chỉnh

> **EN:**
> The error handling is particularly important because Claude can learn from failures. If you return a clear error message like "Location cannot be empty", Claude might retry the function call with a proper location value.

**VI:** Việc xử lý lỗi đặc biệt quan trọng vì Claude có thể học từ những lần thất bại. Nếu bạn trả về một thông báo lỗi rõ ràng như "Location cannot be empty", Claude có thể thử gọi lại hàm với một giá trị địa điểm phù hợp.

## Building Your First Tool Function
## Xây dựng Tool Function đầu tiên của bạn

> **EN:**
> Let's create a function to get the current date and time. This function will accept a format string to control how the date appears:

**VI:** Hãy tạo một hàm để lấy ngày và giờ hiện tại. Hàm này sẽ nhận vào một chuỗi định dạng để kiểm soát cách hiển thị ngày giờ:

```
def get_current_datetime(date_format="%Y-%m-%d %H:%M:%S"):
    if not date_format:
        raise ValueError("date_format cannot be empty")
    return datetime.now().strftime(date_format)
```

> **EN:**
> The default format string `"%Y-%m-%d %H:%M:%S"` produces output like "2024-03-15 14:30:45". You can customize this by passing different format strings:

**VI:** Chuỗi định dạng mặc định `"%Y-%m-%d %H:%M:%S"` tạo ra kết quả có dạng như "2024-03-15 14:30:45". Bạn có thể tùy chỉnh định dạng này bằng cách truyền vào các chuỗi định dạng khác:

```
# Get just the time
get_current_datetime("%H:%M")  # Returns "14:30"

# Get a different date format
get_current_datetime("%B %d, %Y")  # Returns "March 15, 2024"
```

## Input Validation
## Kiểm tra dữ liệu đầu vào

> **EN:**
> The validation check `if not date_format:` ensures we don't try to format a date with an empty string. While Claude rarely makes this mistake, providing clear error messages helps the AI understand what went wrong and how to fix it.

**VI:** Câu lệnh kiểm tra `if not date_format:` đảm bảo chúng ta không cố định dạng ngày giờ bằng một chuỗi rỗng. Dù Claude hiếm khi mắc lỗi này, việc cung cấp thông báo lỗi rõ ràng giúp AI hiểu điều gì đã xảy ra và cách khắc phục.

> **EN:**
> When Claude encounters an error, it sees the exact error message. This feedback loop allows Claude to adjust its approach and try again with corrected parameters.

**VI:** Khi gặp lỗi, Claude sẽ nhìn thấy chính xác nội dung thông báo lỗi đó. Vòng phản hồi (feedback loop) này cho phép Claude điều chỉnh cách tiếp cận và thử lại với các tham số đúng hơn.

## Next Steps
## Các bước tiếp theo

> **EN:**
> This tool function is just the first step. Next, you'll need to create a JSON schema that describes this function to Claude, then integrate it into your chat system. The function itself is straightforward Python - the complexity comes in properly connecting it to Claude's tool-calling system.

**VI:** Tool function này mới chỉ là bước đầu tiên. Tiếp theo, bạn sẽ cần tạo một JSON schema để mô tả hàm này cho Claude, sau đó tích hợp nó vào hệ thống chat của bạn. Bản thân hàm này chỉ là mã Python đơn giản — phần phức tạp nằm ở việc kết nối đúng cách với hệ thống tool call của Claude.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_tools.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289176) *(tải từ trang bài học)*

**VI:** - [001_tools.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289176) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's get started working on our first tool, which is going to allow Claude to retrieve the current date time. Before we go any further, I want you to know that I've created a new notebook for you to use. This notebook is titled 001 Tools, and it is attached to this lecture. Inside this notebook, you're going to find a lot of the same code we've already written out inside the course. However, I've also added in a new cell down here, titled Tools and Schemas. Inside this cell, I've placed a tremendous amount of boilerplate code just to save us a little bit of time later on. In particular, you're going to find the add duration to date time function, which you are going to use a little bit later on. So again, I would encourage you to download this notebook that is attached to this lecture and use it as the starting point. All right. So now, once again, we're going to be focused on implementing this first tool of Git the current date time. I'm going to walk you through this entire process step by step. We're going to write out a lot of code inside of our notebook, and we're not going to use any of those helper functions that we've set up inside there. The ones like add user message and add assistant message and so on. The reason for this is that you're going to see that we need to refactor those functions just a little bit to suit tools. So rather than trying to mix updating

**VI [00:00]:** Hãy bắt đầu xây dựng công cụ đầu tiên của chúng ta — công cụ cho phép Claude lấy ngày giờ hiện tại. Trước khi đi sâu hơn, tôi muốn bạn biết rằng tôi đã tạo sẵn một notebook mới để bạn sử dụng. Notebook này có tiêu đề 001 Tools và được đính kèm trong bài giảng này. Bên trong notebook, bạn sẽ thấy rất nhiều đoạn mã quen thuộc mà chúng ta đã viết trong khóa học. Tuy nhiên, tôi cũng đã thêm một cell mới ở bên dưới có tiêu đề Tools and Schemas. Trong cell này, tôi đã đặt sẵn khá nhiều mã khung (boilerplate code) để giúp chúng ta tiết kiệm thời gian ở các bước sau. Cụ thể, bạn sẽ thấy hàm add duration to date time mà chúng ta sẽ dùng đến lát nữa. Vì vậy, một lần nữa, tôi khuyến khích bạn tải về notebook đính kèm trong bài giảng này và dùng nó làm điểm khởi đầu. Được rồi. Bây giờ, chúng ta sẽ tập trung triển khai công cụ đầu tiên là lấy ngày giờ hiện tại. Tôi sẽ hướng dẫn bạn từng bước trong toàn bộ quy trình này. Chúng ta sẽ viết khá nhiều mã trong notebook và tạm thời chưa sử dụng bất kỳ hàm trợ giúp nào đã thiết lập sẵn trong đó, chẳng hạn như add user message hay add assistant message. Lý do là lát nữa bạn sẽ thấy chúng ta cần tái cấu trúc nhẹ các hàm đó để phù hợp với tool. Vì vậy, thay vì cố gắng vừa cập nhật

> **EN [01:04]:** those helper functions and learn about tools at the same time, that would be really confusing. So we're going to instead just focus on making a tool call without using any helper functions as much as possible. OK, so let's get to it. I've broken down this entire process into several different steps. Step one, whenever we are adding in a tool to our implementation, is to write out a tool function. A tool function is a plain Python function that is going to be executed automatically at some point in time when Claude decides that it needs to retrieve some extra information in order to help the user in some way. I've got an example of a possible tool function on the right-hand side called get weather. Claude might be able to make use of this tool function in order to retrieve the current weather at some particular location in the world. Now there's a couple of best practices around tool functions. First, we always want to use well-named and descriptive arguments. So the actual function itself and the arguments to receive should be reasonably well-named and at least give us a hint of what they are about. Second, we want to validate these inputs and raise an error if anything is wrong with the input itself. So for example,

**VI [01:04]:** các hàm trợ giúp đó vừa học về tool cùng một lúc — điều đó sẽ rất dễ gây rối. Thay vào đó, chúng ta sẽ chỉ tập trung vào việc thực hiện một tool call mà hạn chế tối đa việc dùng các hàm trợ giúp. Được rồi, hãy bắt tay vào làm thôi. Tôi đã chia toàn bộ quy trình này thành một số bước khác nhau. Bước một, mỗi khi muốn thêm một tool vào hệ thống của mình, là viết ra một tool function. Tool function là một hàm Python thuần túy sẽ được thực thi tự động vào một thời điểm nào đó khi Claude quyết định rằng nó cần lấy thêm thông tin để hỗ trợ người dùng theo một cách nào đó. Ở phía bên phải, tôi có một ví dụ về tool function tên là get weather. Claude có thể sử dụng tool function này để lấy thông tin thời tiết hiện tại tại một địa điểm bất kỳ trên thế giới. Có một vài nguyên tắc thực hành tốt xoay quanh tool function. Thứ nhất, chúng ta luôn muốn đặt tên tham số rõ ràng và mang tính mô tả. Bản thân tên hàm và các tham số truyền vào đều cần được đặt tên hợp lý, ít nhất là gợi ý được công dụng của chúng. Thứ hai, chúng ta cần kiểm tra tính hợp lệ của các dữ liệu đầu vào này và ném ra lỗi nếu đầu vào có vấn đề. Chẳng hạn như,

> **EN [02:08]:** if we failed to receive a location or if the location is an empty string, we would want to raise an error immediately. And then finally, whenever we do raise an error, we want to make sure that it contains some kind of a meaningful error message. In some cases, if Claude tries to call a tool function, and it results in an error, Claude is going to see the exact error message. And Claude might decide to try to call your tool function again and call it in a slightly different way that attempts to correct for that error. So for example, you can imagine if that if Claude tries to call this get Weather function, and it passes in an empty string, the validation check at the very top would fail, and we would raise an error. Claude would see the error message of location cannot be empty. And Claude might then decide to try to call this tool function again, making sure that it passes in not an empty string anymore. All right, so let's go back over to our notebook, and we're going to put together our first tool function. Remember, the goal of the tool we are putting together is to get the current date time.

**VI [02:08]:** nếu không nhận được địa điểm hoặc địa điểm là một chuỗi rỗng, chúng ta sẽ muốn báo lỗi ngay lập tức. Và cuối cùng, bất cứ khi nào báo lỗi, chúng ta cũng cần đảm bảo thông báo lỗi đó mang một ý nghĩa rõ ràng. Trong một số trường hợp, nếu Claude thử gọi một tool function và gặp lỗi, Claude sẽ nhìn thấy chính xác thông báo lỗi đó. Khi ấy, Claude có thể quyết định thử gọi lại tool function của bạn theo một cách hơi khác một chút để cố gắng khắc phục lỗi. Ví dụ, bạn có thể hình dung nếu Claude thử gọi hàm get Weather này và truyền vào một chuỗi rỗng, bước kiểm tra ở ngay đầu hàm sẽ không đạt và chúng ta sẽ báo lỗi. Claude sẽ thấy thông báo lỗi là location cannot be empty. Sau đó, Claude có thể quyết định gọi lại tool function này và đảm bảo không truyền chuỗi rỗng nữa. Được rồi, bây giờ hãy quay lại notebook của chúng ta để cùng viết tool function đầu tiên. Hãy nhớ rằng mục tiêu của công cụ chúng ta đang xây dựng là lấy ngày giờ hiện tại.

> **EN [03:04]:** So back over here, I'm going to add a new cell at the very bottom and I will define a new function called get current date time. This is going to take in an argument that I will call date format. I will give it a default value. It's going to be a little bit of a complicated string here. I'm going to put in percent capital Y, percent lowercase M, percent lowercase d, and then a space, a percent H colon, percent M colon, percent s. Now that string is a little bit complicated, so I would encourage you to pause the video right here and double check the string you've put in, make sure it exactly matches what I have.

**VI [03:04]:** Quay lại đây, tôi sẽ thêm một cell mới ở dưới cùng và định nghĩa một hàm mới có tên là get current date time. Hàm này sẽ nhận vào một đối số mà tôi đặt tên là date format. Tôi sẽ gán cho nó một giá trị mặc định. Chuỗi này sẽ hơi phức tạp một chút. Tôi sẽ nhập vào phần trăm Y viết hoa, phần trăm m viết thường, phần trăm d viết thường, rồi một khoảng trắng, phần trăm H hai chấm, phần trăm M hai chấm, phần trăm s. Vì chuỗi này khá rắc rối, tôi khuyên bạn nên tạm dừng video ngay tại đây và kiểm tra kỹ lại chuỗi bạn vừa nhập để đảm bảo nó khớp chính xác với chuỗi của tôi.

> **EN [03:45]:** Then inside this function, I'm going to use that date format to get the current date time and format it in a way that matches this date format string. So I will return datetime.now string format time, I'll pass in that date format. So now as a quick example of how we would actually use this function, we could call get current date time. And if we ran it just like this, we would get back a date time in the format of year, month, day, hour, minute, second. Or alternatively, I could put in a custom date format string of something like percent H, colon, percent, capital M. And that will print out just the hour and minute of my current time. A good improvement to this function would be to add in some validation of the date format argument.

**VI [03:45]:** Sau đó ở bên trong hàm này, tôi sẽ dùng date format đó để lấy ngày giờ hiện tại và định dạng nó theo đúng chuỗi định dạng ngày giờ này. Vì vậy tôi sẽ trả về datetime.now rồi gọi string format time và truyền vào date format đó. Bây giờ, để xem nhanh cách chúng ta thực sự sử dụng hàm này, chúng ta có thể gọi get current date time. Nếu chạy nguyên như vậy, chúng ta sẽ nhận lại ngày giờ theo định dạng năm, tháng, ngày, giờ, phút, giây. Hoặc một cách khác, tôi có thể truyền vào một chuỗi định dạng ngày giờ tùy chỉnh, chẳng hạn như phần trăm H, dấu hai chấm, phần trăm M viết hoa. Khi đó hàm sẽ chỉ in ra giờ và phút của thời điểm hiện tại. Một cải tiến tốt cho hàm này là thêm phần kiểm tra tính hợp lệ cho đối số date format.

> **EN [04:30]:** Unfortunately, we can't very easily validate the exact structure. Make sure that this thing is a valid string format time formatter. But we can at least check and make sure that we are not passing in an empty string. So I might decide to add in a little bit of validation here with a if not date format. And then if we fail that validation check, I might raise a value error and say something like date format cannot be empty. So now if I try to call get current date time with an empty string, I would end up getting an error message and it's going to tell me date format cannot be empty. Now to be honest with you, it's kind of unlikely that Claude is going to make this mistake of passing in an empty string here, but at least from the off chance that it does, we are providing some signal back to Claude and we are kind of telling it how it can fix up the error. It can try to call get current date time again and make sure that it passes in a date format that is not empty.

**VI [04:30]:** Tiếc là chúng ta không thể dễ dàng kiểm tra chính xác cấu trúc để đảm bảo chuỗi này là một bộ định dạng string format time hợp lệ. Nhưng ít nhất chúng ta có thể kiểm tra để chắc chắn rằng không có chuỗi rỗng nào được truyền vào. Vì vậy, tôi có thể thêm một bước kiểm tra nhỏ ở đây với câu lệnh if not date format. Và nếu không vượt qua bước kiểm tra đó, tôi sẽ raise một ValueError với nội dung đại loại như date format cannot be empty. Nhờ vậy, giờ nếu tôi thử gọi get current date time với một chuỗi rỗng, tôi sẽ nhận được một thông báo lỗi cho biết date format cannot be empty. Thực lòng mà nói, khả năng Claude mắc phải lỗi truyền vào chuỗi rỗng ở đây là khá thấp, nhưng ít nhất trong trường hợp hy hữu đó xảy ra, chúng ta đã cung cấp một tín hiệu phản hồi cho Claude và gợi ý cho nó cách sửa lỗi. Nó có thể thử gọi lại get current date time và đảm bảo truyền vào một date format không rỗng.

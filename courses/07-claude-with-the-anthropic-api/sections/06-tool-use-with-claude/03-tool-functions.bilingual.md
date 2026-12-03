# 6.3 — Tool functions
**Tiêu đề (VI):** Hàm công cụ (Tool functions)
- **Khóa học:** Building with the Claude API · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287756
- **Bản tiếng Anh nguyên gốc:** [`03-tool-functions.en.md`](./03-tool-functions.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 00:01

**VI:** 00:01

> **EN:**
> 05:22

**VI:** 05:22

> **EN:**
> When building AI applications with Claude, you'll often need to give it access to real-time information or the ability to perform actions. This is where tool functions come in - they're Python functions that Claude can call when it needs additional data to help users.

**VI:** Khi xây dựng các ứng dụng AI với Claude, bạn sẽ thường xuyên cần cấp cho mô hình quyền truy cập vào thông tin thời gian thực hoặc khả năng thực hiện các hành động. Đó là lúc các tool function (hàm công cụ) phát huy tác dụng — đây là những hàm Python mà Claude có thể gọi khi cần thêm dữ liệu để hỗ trợ người dùng.

> **EN:**
> The image above shows three essential tools we'll be implementing: getting the current date/time, adding duration to dates, and setting reminders. Let's start with the first one.

**VI:** Hình trên minh họa ba công cụ thiết yếu mà chúng ta sẽ triển khai: lấy ngày/giờ hiện tại, cộng thêm khoảng thời gian vào ngày, và đặt lời nhắc. Hãy bắt đầu với công cụ đầu tiên.

## What Are Tool Functions?
## Tool Function là gì?

> **EN:**
> A tool function is a plain Python function that gets executed automatically when Claude decides it needs extra information to help a user. For example, if someone asks "What time is it?", Claude would call your date/time tool to get the current time.

**VI:** Một tool function là một hàm Python thuần túy được thực thi tự động khi Claude quyết định rằng nó cần thêm thông tin để hỗ trợ người dùng. Ví dụ, nếu ai đó hỏi "Bây giờ là mấy giờ?", Claude sẽ gọi công cụ ngày/giờ của bạn để lấy thời gian hiện tại.

> **EN:**
> Here's an example of a weather tool function. Notice how it validates inputs and provides clear error messages - these are important best practices.

**VI:** Dưới đây là ví dụ về một tool function xem thời tiết. Hãy chú ý cách hàm này kiểm tra tính hợp lệ của dữ liệu đầu vào và cung cấp thông báo lỗi rõ ràng — đây là những nguyên tắc thực hành tốt rất quan trọng.

## Best Practices for Tool Functions
## Các nguyên tắc thực hành tốt cho Tool Function

> **EN:**
> When writing tool functions, follow these guidelines:

**VI:** Khi viết tool function, hãy tuân theo các hướng dẫn sau:

> **EN:**
> - Use descriptive names: Both your function name and parameter names should clearly indicate their purpose

**VI:** - Đặt tên mang tính mô tả: Cả tên hàm và tên tham số đều phải thể hiện rõ mục đích sử dụng

> **EN:**
> - Validate inputs: Check that required parameters aren't empty or invalid, and raise errors when they are

**VI:** - Kiểm tra dữ liệu đầu vào: Đảm bảo các tham số bắt buộc không bị rỗng hoặc không hợp lệ, và ném ra lỗi khi vi phạm

> **EN:**
> - Provide meaningful error messages: Claude can see error messages and might retry the function call with corrected parameters

**VI:** - Cung cấp thông báo lỗi có ý nghĩa: Claude có thể đọc được thông báo lỗi và có thể thử gọi lại hàm với các tham số đã được điều chỉnh

> **EN:**
> The validation is particularly important because Claude learns from errors. If you raise a clear error like "Location cannot be empty", Claude might try calling the function again with a proper location value.

**VI:** Việc kiểm tra đầu vào đặc biệt quan trọng vì Claude có thể học từ lỗi. Nếu bạn ném ra một thông báo lỗi rõ ràng như "Location cannot be empty", Claude có thể thử gọi lại hàm với một giá trị địa điểm hợp lệ.

## First Tool Function
## Tool Function đầu tiên

> **EN:**
> Let's create a function to get the current date and time. This function will accept a date format parameter so Claude can request the time in different formats:

**VI:** Hãy cùng tạo một hàm để lấy ngày và giờ hiện tại. Hàm này sẽ nhận một tham số định dạng ngày để Claude có thể yêu cầu thời gian theo nhiều định dạng khác nhau:

```
def get_current_datetime(date_format="%Y-%m-%d %H:%M:%S"):
if not date_format:
raise ValueError("date_format cannot be empty")
return datetime.now().strftime(date_format)
```

> **EN:**
> This function uses Python's datetime module to get the current time and format it according to the provided format string. The default format gives us year-month-day hour:minute:second.

**VI:** Hàm này sử dụng module datetime của Python để lấy thời gian hiện tại và định dạng nó theo chuỗi định dạng được cung cấp. Định dạng mặc định sẽ trả về theo thứ tự năm-tháng-ngày giờ:phút:giây.

> **EN:**
> You can test it with different formats:

**VI:** Bạn có thể kiểm thử hàm với nhiều định dạng khác nhau:

```
# Default format: "2024-01-15 14:30:25"
get_current_datetime()

# Just hour and minute: "14:30"
get_current_datetime("%H:%M")
```

> **EN:**
> The validation check ensures Claude can't pass an empty string for the date format. While this specific error is unlikely, it demonstrates the pattern of validating inputs and providing helpful error messages that Claude can learn from.

**VI:** Bước kiểm tra tính hợp lệ đảm bảo Claude không thể truyền vào một chuỗi rỗng cho định dạng ngày. Dù lỗi cụ thể này ít khi xảy ra, nó minh họa cho mẫu thiết kế kiểm tra đầu vào và cung cấp thông báo lỗi hữu ích để Claude có thể học hỏi từ đó.

## Next Steps
## Các bước tiếp theo

> **EN:**
> Creating the function is just the first step. Next, you'll need to write a JSON schema that describes the function to Claude, then integrate it into your chat system. This tool function approach gives Claude powerful capabilities while keeping your code organized and maintainable.

**VI:** Tạo hàm mới chỉ là bước đầu tiên. Tiếp theo, bạn sẽ cần viết một JSON schema để mô tả hàm đó cho Claude, sau đó tích hợp nó vào hệ thống chat của bạn. Cách tiếp cận bằng tool function này mang lại cho Claude những khả năng mạnh mẽ, đồng thời giữ cho mã nguồn của bạn gọn gàng và dễ bảo trì.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_tools.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287756) *(tải từ trang bài học)*

**VI:** - [001_tools.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287756) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's get started working on our first tool, which is going to allow Claude to retrieve the current date time. Before we go any further, I want you to know that I've created a new notebook for you to use. This notebook is titled 001 Tools, and it is attached to this lecture. Inside this notebook, you're going to find a lot of the same code we've already written out inside the course. However, I've also added in a new cell down here, titled Tools and Schemas. Inside this cell, I've placed a tremendous amount of boilerplate code just to save us a little bit of time later on. In particular, you're going to find the add duration to date time function, which you are going to use a little bit later on. So again, I would encourage you to download this notebook that is attached to this lecture and use it as the starting point. All right. So now, once again, we're going to be focused on implementing this first tool of Git the current date time. I'm going to walk you through this entire process step by step. We're going to write out a lot of code inside of our notebook, and we're not going to use any of those helper functions that we've set up inside there. The ones like add user message and add assistant message and so on. The reason for this is that you're going to see that we need to refactor those functions just a little bit to suit tools. So rather than trying to mix updating

**VI [00:00]:** Hãy bắt đầu xây dựng công cụ đầu tiên của chúng ta — công cụ cho phép Claude lấy ngày giờ hiện tại. Trước khi đi sâu hơn, tôi muốn bạn biết rằng tôi đã tạo sẵn một notebook mới để bạn sử dụng. Notebook này có tiêu đề 001 Tools và được đính kèm trong bài giảng này. Bên trong notebook, bạn sẽ thấy rất nhiều đoạn mã quen thuộc mà chúng ta đã viết trong khóa học. Tuy nhiên, tôi cũng đã thêm một cell mới ở bên dưới có tiêu đề Tools and Schemas. Trong cell này, tôi đã đặt sẵn khá nhiều mã khung (boilerplate code) để giúp chúng ta tiết kiệm thời gian ở các bước sau. Cụ thể, bạn sẽ thấy hàm add duration to date time mà chúng ta sẽ dùng đến lát nữa. Vì vậy, một lần nữa, tôi khuyến khích bạn tải về notebook đính kèm trong bài giảng này và dùng nó làm điểm khởi đầu. Được rồi. Bây giờ, chúng ta sẽ tập trung triển khai công cụ đầu tiên là lấy ngày giờ hiện tại. Tôi sẽ hướng dẫn bạn từng bước trong toàn bộ quy trình này. Chúng ta sẽ viết khá nhiều mã trong notebook và tạm thời chưa sử dụng bất kỳ hàm trợ giúp nào đã thiết lập sẵn trong đó, chẳng hạn như add user message hay add assistant message. Lý do là lát nữa bạn sẽ thấy chúng ta cần tái cấu trúc nhẹ các hàm đó để phù hợp với tool. Vì vậy, thay vì cố gắng vừa cập nhật

> **EN [01:04]:** those helper functions and learn about tools at the same time, that would be really confusing. So we're going to instead just focus on making a tool call without using any helper functions as much as possible. OK, so let's get to it. I've broken down this entire process into several different steps. Step one, whenever we are adding in a tool to our implementation, is to write out a tool function. A tool function is a plain Python function that is going to be executed automatically at some point in time when Claude decides that it needs to retrieve some extra information in order to help the user in some way. I've got an example of a possible tool function on the right-hand side called get weather. Claude might be able to make use of this tool function in order to retrieve the current weather at some particular location in the world. Now there's a couple of best practices around tool functions. First, we always want to use well-named and descriptive arguments. So the actual function itself and the arguments to receive should be reasonably well-named and at least give us a hint of what they are about. Second, we want to validate these inputs and raise an error if anything is wrong with the input itself. So for example,

**VI [01:04]:** các hàm trợ giúp đó vừa học về tool cùng một lúc — điều đó sẽ rất dễ gây rối. Thay vào đó, chúng ta sẽ chỉ tập trung vào việc thực hiện một tool call mà hạn chế tối đa việc dùng các hàm trợ giúp. Được rồi, hãy bắt tay vào làm thôi. Tôi đã chia toàn bộ quy trình này thành một số bước khác nhau. Bước một, mỗi khi muốn thêm một tool vào hệ thống của mình, là viết ra một tool function. Tool function là một hàm Python thuần túy sẽ được thực thi tự động vào một thời điểm nào đó khi Claude quyết định rằng nó cần lấy thêm thông tin để hỗ trợ người dùng theo một cách nào đó. Ở phía bên phải, tôi có một ví dụ về tool function tên là get weather. Claude có thể sử dụng tool function này để lấy thông tin thời tiết hiện tại tại một địa điểm bất kỳ trên thế giới. Có một vài nguyên tắc thực hành tốt xoay quanh tool function. Thứ nhất, chúng ta luôn muốn đặt tên tham số rõ ràng và mang tính mô tả. Bản thân tên hàm và các tham số truyền vào đều cần được đặt tên hợp lý, ít nhất là gợi ý được công dụng của chúng. Thứ hai, chúng ta cần kiểm tra tính hợp lệ của các dữ liệu đầu vào này và ném ra lỗi nếu đầu vào có vấn đề. Chẳng hạn như,

> **EN [02:08]:** if we failed to receive a location or if the location is an empty string, we would want to raise an error immediately. And then finally, whenever we do raise an error, we want to make sure that it contains some kind of a meaningful error message. In some cases, if Claude tries to call a tool function, and it results in an error, Claude is going to see the exact error message. And Claude might decide to try to call your tool function again and call it in a slightly different way that attempts to correct for that error. So for example, you can imagine if that if Claude tries to call this get weather function, and it passes in an empty string, the validation check at the very top would fail, and we would raise an error. Claude would see the error message of location cannot be empty. And Claude might then decide to try to call this tool function again, making sure that it passes in not an empty string anymore. All right, so let's go back over to our notebook, and we're going to put together our first tool function. Remember, the goal of the tool we are putting together is to get the current date time.

**VI [02:08]:** nếu không nhận được địa điểm hoặc nếu địa điểm là một chuỗi rỗng, chúng ta sẽ muốn ném ra lỗi ngay lập tức. Và cuối cùng, bất cứ khi nào ném ra lỗi, chúng ta phải đảm bảo nó chứa một thông báo lỗi có ý nghĩa. Trong một số trường hợp, nếu Claude thử gọi một tool function và kết quả trả về lỗi, Claude sẽ nhìn thấy chính xác thông báo lỗi đó. Và Claude có thể quyết định thử gọi lại tool function của bạn theo một cách hơi khác nhằm khắc phục lỗi vừa rồi. Ví dụ, bạn có thể hình dung nếu Claude thử gọi hàm get weather này và truyền vào một chuỗi rỗng, bước kiểm tra đầu vào ở ngay đầu hàm sẽ thất bại và chúng ta sẽ ném ra lỗi. Claude sẽ thấy thông báo lỗi rằng địa điểm không được để trống (location cannot be empty). Khi đó, Claude có thể quyết định thử gọi lại tool function này, đảm bảo lần này không còn truyền vào chuỗi rỗng nữa. Được rồi, hãy quay lại notebook của chúng ta và bắt đầu viết tool function đầu tiên. Hãy nhớ, mục tiêu của công cụ chúng ta đang xây dựng là lấy ngày giờ hiện tại.

> **EN [03:04]:** So back over here, I'm going to add a new cell at the very bottom and I will define a new function called get current date time. This is going to take in an argument that I will call date format. I will give it a default value. It's going to be a little bit of a complicated string here. I'm going to put in percent capital Y, percent lowercase M, percent lowercase d, and then a space, a percent H colon, percent M colon, percent S. Now that string is a little bit complicated, so I would encourage you to pause the video right here and double check the string you've put in, make sure it exactly matches what I have.

**VI [03:04]:** Quay lại đây, tôi sẽ thêm một cell mới ở cuối cùng và định nghĩa một hàm mới tên là get current date time. Hàm này sẽ nhận một tham số mà tôi đặt tên là date format. Tôi sẽ gán cho nó một giá trị mặc định. Chuỗi này hơi phức tạp một chút: tôi sẽ nhập phần trăm chữ Y hoa, phần trăm chữ m thường, phần trăm chữ d thường, rồi một dấu cách, phần trăm H hai chấm, phần trăm M hai chấm, phần trăm S. Vì chuỗi này hơi rắc rối nên tôi khuyến khích bạn tạm dừng video ngay tại đây và kiểm tra kỹ lại chuỗi bạn đã nhập, đảm bảo nó khớp chính xác với chuỗi của tôi.

> **EN [03:45]:** Then inside this function, I'm going to use that date format to get the current date time and format it in a way that matches this date format string. So I will return datetime.now.strftime, I'll pass in that date format. So now as a quick example of how we would actually use this function, we could call get current date time. And if we ran it just like this, we would get back a date time in the format of year, month, day, hour, minute, second. Or alternatively, I could put in a custom date format string of something like percent H, colon, percent, capital M. And that will print out just the hour and minute of my current time. A good improvement to this function would be to add in some validation of the date format argument.

**VI [03:45]:** Sau đó, bên trong hàm này, tôi sẽ dùng date format đó để lấy ngày giờ hiện tại và định dạng nó khớp với chuỗi định dạng ngày này. Vì vậy, tôi sẽ return datetime.now.strftime và truyền vào date format đó. Giờ hãy xem nhanh một ví dụ về cách chúng ta sử dụng hàm này trong thực tế: ta có thể gọi get current date time. Nếu chạy đúng như vậy, ta sẽ nhận lại ngày giờ theo định dạng năm, tháng, ngày, giờ, phút, giây. Hoặc cách khác, tôi có thể truyền vào một chuỗi định dạng ngày tùy chỉnh kiểu như phần trăm H, hai chấm, phần trăm M hoa. Lúc đó hàm sẽ chỉ in ra giờ và phút của thời điểm hiện tại. Một cải tiến tốt cho hàm này là bổ sung bước kiểm tra tính hợp lệ cho tham số date format.

> **EN [04:27]:** Unfortunately, we can't very easily validate the exact structure. Make sure that this thing is a valid string format time formatter. But we can at least check and make sure that we are not passing in an empty string. So I might decide to add in a little bit of validation here with a if not date format. And then if we fail that validation check, I might raise a value error and say something like date format cannot be empty. So now if I try to call get current daytime with an empty string, I would end up getting an error message and it's going to tell me date format cannot be empty. Now to be honest with you, it's kind of unlikely that Claude is going to make this mistake of passing in an empty string here, but at least from the off chance that it does, we are providing some signal back to Claude and we are kind of telling it how it can fix up the error. It can try to call get current date time again and make sure that it passes in a date format that is not empty.

**VI [04:27]:** Rất tiếc là chúng ta không thể dễ dàng kiểm tra chính xác cấu trúc để đảm bảo giá trị này là một bộ định dạng chuỗi thời gian hợp lệ. Nhưng ít nhất, chúng ta có thể kiểm tra để chắc chắn rằng mình không truyền vào một chuỗi rỗng. Vì vậy, mình có thể thêm một bước kiểm tra nhỏ ở đây với điều kiện if not date format. Và nếu không vượt qua bước kiểm tra đó, mình có thể raise một value error với thông báo đại loại như "date format cannot be empty" (định dạng ngày không được để trống). Như vậy, giờ đây nếu mình thử gọi get current date time với một chuỗi rỗng, mình sẽ nhận được thông báo lỗi cho biết "date format cannot be empty". Thành thật mà nói, khả năng Claude mắc lỗi truyền vào chuỗi rỗng ở đây khá thấp, nhưng ít nhất trong trường hợp hi hữu điều đó xảy ra, chúng ta vẫn cung cấp được một tín hiệu phản hồi cho Claude và hướng dẫn cho nó cách khắc phục lỗi. Nó có thể thử gọi lại get current date time và đảm bảo truyền vào một định dạng ngày không rỗng.

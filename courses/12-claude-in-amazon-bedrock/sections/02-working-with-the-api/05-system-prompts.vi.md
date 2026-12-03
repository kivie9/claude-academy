# 2.5 — System prompt

- **Khóa học:** Claude với Amazon Bedrock · **Chương 2:** Làm việc với API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276726
- **Bản tiếng Anh gốc:** [`05-system-prompts.en.md`](./05-system-prompts.en.md)

---

Khi xây dựng chatbot AI cho các trường hợp sử dụng cụ thể, bạn cần có cách kiểm soát cách AI phản hồi. System prompt (prompt hệ thống) chính là chìa khóa để biến một AI đa dụng thành trợ lý chuyên biệt, tuân thủ đúng các nguyên tắc đề ra và bám sát chủ đề.

## Hạn chế của việc đặt hướng dẫn ở cấp độ người dùng

Bạn có thể nghĩ giải pháp là đưa toàn bộ yêu cầu vào ngay trong tin nhắn của người dùng (user message). Chẳng hạn, dặn AI trong mỗi cuộc hội thoại rằng hãy "đề cập đến các dịch vụ AWS" và "không nhắc tới đối thủ cạnh tranh." Cách tiếp cận này có những hạn chế nghiêm trọng:

- Bạn phải lường trước mọi câu hỏi và trường hợp biên (edge case) có thể xảy ra

- Danh sách hướng dẫn trở nên cồng kềnh và lặp đi lặp lại

- Người dùng nhìn thấy toàn bộ hướng dẫn nội bộ, khiến cuộc hội thoại trở nên rối rắm

- Các yêu cầu thay đổi tùy theo từng câu hỏi cụ thể được đặt ra

## System Prompt: Một cách tiếp cận tốt hơn

System prompt giải quyết vấn đề này bằng cách giao cho Claude một vai trò cụ thể. Thay vì liệt kê chi tiết những điều nên làm và không nên làm, bạn yêu cầu Claude đóng vai một chuyên gia trong lĩnh vực nhất định. Khi đó, AI sẽ phản hồi một cách tự nhiên như chính người ở vai trò đó.

System prompt mang lại nhiều lợi ích quan trọng:

- Claude có định hướng rõ ràng để phản hồi một cách nhất quán

- AI tiếp thu tư duy và các giới hạn của vai trò được chỉ định

- Câu trả lời tự động bám sát trọng tâm và phù hợp với thương hiệu

- Bạn không cần phải dự đoán trước mọi kịch bản có thể xảy ra

## Triển khai System Prompt

Để thêm system prompt vào cuộc hội thoại với Claude, bạn truyền nó dưới dạng tham số cho hàm `converse`:

```
system_prompt = """
You are an AWS cloud support specialist. Your job is to answer user queries related
to cloud hosting services on AWS.
"""

response = client.converse(
    modelId=model_id,
    messages=messages,
    system=[{"text": system_prompt}]
)
```

System prompt được truyền vào dưới dạng một list chứa một dictionary với khóa "text". Điều này cho Claude biết cần đảm nhận vai trò nào trước khi đọc bất kỳ tin nhắn nào của người dùng.

## Xây dựng hàm Chat linh hoạt

Dưới đây là một hàm chat có thể tái sử dụng, giúp xử lý system prompt một cách gọn gàng:

```
def chat(messages, system=None):
    params = {"modelId": model_id, "messages": messages}

    if system:
        params["system"] = [{"text": system}]

    response = client.converse(**params)

    return response["output"]["message"]["content"][0]["text"]
```

Cách làm này cho phép bạn tùy chọn truyền vào system prompt hoặc không. Khi không có system prompt, Claude sẽ phản hồi theo cách mặc định. Khi bạn truyền vào một system prompt, Claude sẽ nhập vai đúng theo vai trò đó.

## System Prompt trong thực tế

Sự khác biệt thể hiện rõ ngay lập tức khi bạn thử cùng một câu hỏi lúc có và lúc không có system prompt. Nếu hỏi "How do I host a Postgres database?" (Làm thế nào để lưu trữ cơ sở dữ liệu Postgres?) mà không có system prompt, bạn sẽ nhận được câu trả lời toàn diện bao gồm nhiều nhà cung cấp đám mây khác nhau cũng như các tùy chọn tự lưu trữ (self-hosting).

Với system prompt đóng vai chuyên viên hỗ trợ AWS, phản hồi chỉ tập trung hoàn toàn vào các giải pháp của AWS như RDS, Aurora và triển khai trên EC2. Không có đối thủ cạnh tranh nào được nhắc tới, và câu trả lời còn đi kèm các bước thiết lập riêng cho AWS.

Ấn tượng hơn nữa là cách system prompt xử lý những câu hỏi ngoài chủ đề. Nếu bạn hỏi công thức làm bánh mì khi prompt chuyên viên AWS đang được kích hoạt, Claude sẽ lịch sự từ chối mà vẫn giữ đúng vai trò của mình:

## Một số lưu ý kỹ thuật quan trọng

Khi làm việc với system prompt, hãy ghi nhớ các yêu cầu sau:

- System prompt không được là chuỗi rỗng — phải chứa ít nhất một ký tự

- Tham số system yêu cầu một list các dictionary có khóa "text"

- System prompt được xử lý trước mọi tin nhắn của người dùng trong cuộc hội thoại

- Bạn có thể cập nhật system prompt giữa các cuộc hội thoại, nhưng không thể thay đổi giữa chừng trong cùng một cuộc hội thoại

System prompt mang lại cho bạn khả năng kiểm soát mạnh mẽ hành vi của AI mà không cần đến các hệ thống quy tắc phức tạp. Bằng cách giao cho Claude một vai trò chuyên môn cụ thể, bạn sẽ nhận được những câu trả lời nhất quán, phù hợp và tuân thủ tự nhiên theo đúng phạm vi giới hạn cũng như chuyên môn của vai trò đó.

#### Tải xuống

- [002_System_Messages.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276726) *(tải từ trang bài học)*

- [002_System_Messages_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276726) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Trước đó trong học phần này, chúng ta đã thảo luận về việc tạo một giao diện chat trên nền web. Bây giờ, tôi muốn quay lại ví dụ đó với một chút biến tấu. Hãy thử hình dung cách chúng ta có thể biến ví dụ ấy thành một chatbot chuyên viên hỗ trợ AWS. Chẳng hạn, người dùng có thể đặt câu hỏi như: "Làm thế nào để lưu trữ cơ sở dữ liệu Postgres?" Khi đó, câu trả lời nhận về cần đáp ứng một số yêu cầu nhất định. Ví dụ, phản hồi hiển thị cho người dùng nên trả lời trực tiếp vào câu hỏi và liệt kê một số cách lưu trữ Postgres trên AWS. Thậm chí, nó có thể hướng dẫn người dùng qua một vài bước thiết lập ban đầu. Và cuối cùng, phản hồi cũng có thể gợi ý thêm một số dịch vụ AWS liên quan mà người dùng có thể quan tâm.

**[00:41]** Bên cạnh những nội dung muốn đưa vào, cũng có những loại nội dung mà câu trả lời tuyệt đối không được đề cập. Chẳng hạn, chúng ta không muốn thấy bất kỳ câu trả lời nào nhắc đến cách lưu trữ Postgres bằng giải pháp của đối thủ cạnh tranh. Chúng ta cũng không muốn chatbot trả lời những câu hỏi chẳng liên quan gì đến dịch vụ đám mây. Vì vậy, nếu người dùng hỏi: "Làm thế nào để sửa xe ô tô của tôi?" thì chúng ta muốn chatbot lịch sự từ chối trả lời câu hỏi đó. Bây giờ, hãy cùng xem xét hai cách khả thi để triển khai một chatbot như vậy, giúp người dùng đặt câu hỏi và nhận lại câu trả lời tuân thủ đúng các yêu cầu đặt ra.

**[01:20]** Cách thứ nhất — có lẽ không phải lựa chọn tối ưu nhưng chúng ta vẫn cứ xem xét — là viết một user message (tin nhắn người dùng) liệt kê toàn bộ các yêu cầu đó. Trong user message, chúng ta có thể viết: "Hãy đảm bảo bạn đề cập đến cách lưu trữ trên AWS." Rồi thêm: "Không được nhắc đến cách lưu trữ dịch vụ bên ngoài AWS." Và cũng đừng trả lời những câu hỏi không liên quan gì đến AWS. Tuy nhiên, dùng cách thứ nhất sẽ rất rườm rà và tốn công, vì chúng ta phải tự nghĩ ra một danh sách cực kỳ đầy đủ những điều nên và không nên làm để bao quát mọi câu hỏi mà người dùng có thể đặt ra.

**[01:56]** Vậy nên đây có lẽ chưa phải giải pháp tốt nhất, hẳn phải có cách xử lý hiệu quả hơn. Với suy nghĩ đó, hãy để tôi giới thiệu cách thứ hai, một hướng giải quyết tốt hơn nhiều cho bài toán này. Ở cách thứ hai, chúng ta sẽ truyền một system prompt vào lời gọi hàm converse. System prompt sẽ cung cấp cho Claude định hướng cụ thể về cách phản hồi, bằng cách gán cho Claude một vai trò. Vai trò ở đây có nghĩa là về cơ bản chúng ta bảo Claude đóng vai như thể nó đang làm một công việc thực thụ ngoài đời. Trong trường hợp này, system prompt của chúng ta có thể là: "You are an AWS cloud support specialist" (Bạn là một chuyên viên hỗ trợ đám mây AWS). Điều này sẽ buộc Claude nhập vai như một chuyên viên hỗ trợ đám mây thực thụ.

**[02:35]** Và Claude sẽ cố gắng phản hồi theo đúng cách mà một chuyên viên hỗ trợ ngoài đời vẫn làm. Thông thường, một chuyên viên thực thụ sẽ không bao giờ trả lời bằng giải pháp của đối thủ cạnh tranh, và chắc chắn sẽ từ chối một cách rất lịch sự đối với các câu hỏi không liên quan đến dịch vụ đám mây. Chỉ bằng việc gán system prompt này, Claude cũng sẽ hành xử tương tự và cố gắng phản hồi như một chuyên viên hỗ trợ thực sự. Cách tốt nhất để nắm vững system prompt là bắt tay vào viết code. Vậy nên hãy quay lại Jupyter notebook của chúng ta để thực hành một chút với system prompt nhé. Ở đây, tôi đã tạo một notebook mới, nhưng phần lớn code vẫn giống như trước.

**[03:15]** Tức là tôi vẫn khởi tạo một client, một model ID, rồi định nghĩa ba hàm trợ giúp (helper function) như trước. Tôi cũng chuẩn bị thêm một cell khác ở đây chỉ để hỏi một câu rất đơn giản: làm thế nào để lưu trữ cơ sở dữ liệu Postgres? Tại thời điểm này, tôi chưa gắn bất kỳ system message nào cả. Vì vậy, nếu chạy cell này, tôi dự đoán câu trả lời trả về sẽ giống như một phản hồi đa dụng thông thường của Claude. Nó sẽ trả lời theo cách mặc định bằng một câu trả lời khá toàn diện, và sẽ không đáp ứng được những yêu cầu cốt lõi cho chatbot của chúng ta. Cụ thể, nếu xem kỹ phản hồi ở đây, khả năng cao là nó sẽ nhắc tới một số đối thủ cạnh tranh — điều mà chúng ta hoàn toàn không mong muốn. Vậy một cách để khắc phục điều này là thêm system message vào.

**[03:56]** Hiện tại, mình sẽ tạm thời hard-code một system message vào đây. Sau đó, mình sẽ chỉ cho bạn cách làm cho hàm chat này dễ tái sử dụng hơn một chút. Đầu tiên, bên trong hàm chat, mình sẽ thêm một system prompt ngay tại đây. Mình sẽ sao chép và dán một system prompt vào để tiết kiệm chút thời gian. Nó chính là nội dung bạn vừa thấy trên sơ đồ lúc nãy. Nội dung chỉ đơn giản nói rằng bạn là một chuyên viên hỗ trợ đám mây, và bạn chỉ cần trả lời các câu hỏi liên quan đến cloud hosting. Tiếp theo, để truyền nội dung này vào lệnh gọi converse, chúng ta sẽ thêm keyword system ngay tại đây. Giá trị của nó sẽ là một list chứa một dictionary có trường text mang nội dung của system prompt đó, như thế này.

**[04:36]** Bây giờ mình sẽ chạy lại cell đó để định nghĩa lại hàm chat. Sau đó mình sẽ thử chạy lại đoạn hội thoại ngay tại đây và xem câu trả lời được cập nhật như thế nào. Hy vọng là nó sẽ phản hồi với một số giải pháp Postgres riêng của AWS và không nhắc đến bất kỳ đối thủ cạnh tranh nào. Và kết quả đúng như những gì chúng ta thấy ở đây. Chúng ta sẽ thấy các giải pháp được quản lý (managed) khác nhau, một vài lựa chọn tự quản lý (self-managed), rồi một số hướng dẫn thiết lập ban đầu. Và đáng chú ý là nó không hề nhắc đến bất kỳ đối thủ nào hay thứ gì tương tự. Tương tự, chúng ta cũng có thể thử cập nhật truy vấn sang một chủ đề hoàn toàn không liên quan đến cloud hosting. Cách này không phải lúc nào cũng hiệu quả, nhưng thường là có tác dụng.

**[05:13]** Vậy nên mình sẽ thử hỏi một câu đại loại như cho tôi công thức làm bánh mì. Và hãy xem lần này chúng ta nhận được kiểu phản hồi nào. Đương nhiên, nếu không có system prompt, chúng ta sẽ kỳ vọng nhận lại một công thức làm bánh thực sự. Nhưng khi có system prompt, chúng ta nhận được lời từ chối rất lịch sự này. Nó nói đại ý là: được rồi, tôi hiểu điều bạn đang muốn hỏi, nhưng chuyên môn của tôi thực sự là hỗ trợ AWS cloud. Vì vậy nếu bạn có câu hỏi nào về chủ đề đó thì tôi có thể giúp, còn nếu không thì có lẽ tôi không thể trả lời câu hỏi về bánh mì của bạn. Hãy quay lại hàm chat ở trên nhé. Như mình đã nói, mình muốn refactor lại hàm này để việc truyền vào system prompt dễ dàng hơn một chút, thay vì lúc nào cũng phải hard-code như hiện tại.

**[05:54]** Cũng lưu ý với bạn là nếu chúng ta truyền keyword system ngay tại đây, chúng ta bắt buộc phải đưa vào một system prompt có ít nhất một ký tự bên trong. Vì thế nếu thử truyền vào một chuỗi rỗng như thế này, rồi mình chạy cell này và cell kế tiếp bên dưới, mình sẽ nhận lại một thông báo lỗi rất dài. Nó sẽ báo rằng mình đã cung cấp một system prompt có độ dài bằng 0, trong khi phải có ít nhất một ký tự bên trong. Vậy nên để refactor đoạn này và giúp chúng ta chỉ định system prompt dễ dàng hơn một chút, mình sẽ sao chép và dán một đoạn code vào đây để tiết kiệm thời gian cho chúng ta. Mình sẽ thay thế hàm chat như thế này. Bây giờ mình sẽ thiết kế để hàm nhận vào một system prompt, với giá trị mặc định.

**[06:33]** Giá trị đó sẽ là None. Sau đó mình tạo trước đối tượng params. Rồi nếu có system prompt được truyền vào, mình sẽ thêm nó vào keyword system và truyền toàn bộ params đó vào hàm converse. Bây giờ, để minh họa nhanh cách sử dụng hàm chat vừa cập nhật này, mình sẽ chạy lại cell đó. Mình sẽ kéo xuống dưới đây. Và lúc này khi gọi chat, mình có thể truyền vào tham số system là bạn là một chuyên viên hỗ trợ AWS. Tất nhiên chúng ta hoàn toàn có thể viết chi tiết hơn nữa. Nhưng hiện tại, hãy thử với nội dung đó và kiểm tra xem chúng ta vẫn nhận được kết quả phù hợp ở đây chứ.

**[07:11]** Cụ thể là nó không nên trả về kết quả hữu ích nào cho yêu cầu vẫn là câu cho tôi công thức làm bánh mì. Và có vẻ như, đúng rồi, chúng ta chắc chắn đã nhận lại được kết quả như mong muốn.

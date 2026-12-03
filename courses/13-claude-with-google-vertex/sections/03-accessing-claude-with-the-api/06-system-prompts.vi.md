# 3.6 — System prompt

- **Khóa học:** Claude trên Google Cloud · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289153
- **Bản tiếng Anh gốc:** [`06-system-prompts.en.md`](./06-system-prompts.en.md)

---

System prompt là một cách mạnh mẽ để tùy chỉnh cách Claude phản hồi trước đầu vào của người dùng. Thay vì nhận về những câu trả lời chung chung, bạn có thể định hình giọng điệu, phong cách và cách tiếp cận của Claude sao cho phù hợp với từng trường hợp sử dụng cụ thể.

## Tại sao System Prompt lại quan trọng

Hãy thử hình dung bạn đang xây dựng một chatbot gia sư toán học. Khi một học sinh hỏi "Làm thế nào để giải phương trình 5x + 2 = 3 tìm x?", bạn muốn Claude đóng vai như một gia sư thực thụ, chứ không chỉ đưa ra đáp án ngay lập tức. Một gia sư toán giỏi nên:

- Ban đầu chỉ đưa ra gợi ý thay vì lời giải hoàn chỉnh

- Kiên nhẫn hướng dẫn học sinh giải quyết bài toán từng bước một

- Đưa ra lời giải của các bài toán tương tự làm ví dụ

Chắc chắn bạn không muốn Claude:

- Đưa ra đáp án trực tiếp ngay lập tức

- Bảo học sinh cứ dùng máy tính mà bấm

## Cách System Prompt hoạt động

System prompt cung cấp cho Claude chỉ dẫn về cách phản hồi. Bạn định nghĩa chúng dưới dạng chuỗi văn bản thuần túy và truyền vào lời gọi hàm create. Những lợi ích chính bao gồm:

- System prompt cung cấp cho Claude định hướng về cách phản hồi

- Claude sẽ cố gắng phản hồi giống như cách một người ở vai trò được chỉ định sẽ trả lời

- Giúp giữ cho Claude bám sát nhiệm vụ

Dưới đây là cấu trúc cơ bản:

```
system_prompt = """
You are a patient math tutor.
Do not directly answer a student's questions.
Guide them to a solution step by step.
"""

client.messages.create(
    model=model,
    messages=messages,
    max_tokens=1000,
    system=system_prompt
)
```

## Thấy rõ sự khác biệt

Khi không có system prompt, Claude sẽ đưa ra ngay một lời giải hoàn chỉnh từng bước một. Điều này có thể hữu ích, nhưng lại không khuyến khích học sinh tự suy nghĩ để tìm hướng giải quyết bài toán.

Khi có system prompt gia sư toán học, câu trả lời của Claude thay đổi rõ rệt. Thay vì cung cấp toàn bộ lời giải, Claude đặt những câu hỏi gợi mở như: "Theo em, bước đầu tiên hợp lý để cô lập x là gì? Hãy cân nhắc phép tính nào chúng ta cần thực hiện ở cả hai vế để bắt đầu chuyển các hạng tử."

## Xây dựng hàm Chat linh hoạt

Thay vì viết cứng (hard-code) system prompt, bạn có thể giúp hàm chat của mình dễ tái sử dụng hơn bằng cách nhận system prompt dưới dạng tham số:

```
def chat(messages, system=None):
    params = {
        "model": model,
        "max_tokens": 1000,
        "messages": messages,
    }

    if system:
        params["system"] = system

    message = client.messages.create(**params)
    return message.content[0].text
```

Cách tiếp cận này xử lý một chi tiết quan trọng: API của Claude không chấp nhận `system=None`, vì vậy bạn chỉ nên thêm tham số system có điều kiện khi nó được cung cấp.

Giờ đây bạn có thể gọi hàm chat của mình kèm hoặc không kèm system prompt:

```
# Without system prompt
answer = chat(messages)

# With system prompt
system = """
You are a patient math tutor.
Do not directly answer a student's questions.
Guide them to a solution step by step.
"""
answer = chat(messages, system=system)
```

System prompt là yếu tố thiết yếu để tạo ra các ứng dụng AI hoạt động nhất quán và phù hợp với mục đích thiết kế. Chúng biến những phản hồi AI chung chung thành các tương tác chuyên biệt, đúng với vai trò mong muốn.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này, chúng ta sẽ tìm hiểu cách tùy chỉnh giọng điệu và phong cách phản hồi mà Claude tạo ra. Để giúp bạn hiểu tại sao điều này lại quan trọng, hãy tưởng tượng chúng ta đang xây dựng một chatbot gia sư toán học. Người dùng sẽ dùng chatbot này để nhờ trợ giúp giải các bài toán. Ví dụ, người dùng có thể hỏi cách giải phương trình 5x cộng 2 bằng 3. Có một vài điều chúng ta muốn gia sư toán của mình làm và một vài điều chắc chắn không muốn nó làm. Chẳng hạn, ban đầu chúng ta muốn Claude chỉ đưa ra cho học sinh vài gợi ý — có thể chỉ là một hai mẹo nhỏ về cách tiếp cận bài toán lúc đầu. Sau đó, nếu học sinh vẫn chưa hiểu rõ cách giải, lúc đó mới từng bước hướng dẫn học sinh đi qua lời giải. Chúng ta cũng có thể muốn Claude đưa ra lời giải của một bài toán tương tự để học sinh có thêm ý tưởng về cách tiếp cận bài toán này. Tương tự như vậy, có những điều chúng ta tuyệt đối không muốn Claude làm. Ví dụ, chúng ta không muốn Claude phản hồi ngay lập tức bằng một đáp án hoàn chỉnh. Và chúng ta cũng không muốn Claude bảo học sinh cứ lấy máy tính ra mà giải hay đại loại thế. Vậy nên để giải quyết

**[01:04]** vấn đề này, chúng ta sẽ sử dụng một kỹ thuật gọi là system prompting. System prompt được dùng để tùy chỉnh phong cách và giọng điệu phản hồi của Claude. Chúng ta định nghĩa một system prompt dưới dạng một chuỗi văn bản thuần túy rồi truyền nó vào lời gọi hàm create. Dòng đầu tiên của system prompt thường sẽ gán cho Claude một vai trò, nên ta có thể nói thẳng với Claude rằng nó là một gia sư toán học kiên nhẫn. Điều này sẽ khuyến khích Claude phản hồi giống như cách một gia sư toán thực thụ trả lời: có lẽ sẽ rất kiên nhẫn, giải thích cặn kẽ, nhưng sẽ không trả lời trực tiếp câu hỏi của học sinh mà thay vào đó dẫn dắt các em tìm ra lời giải. Bây giờ, để xem thực tế ra sao, hãy quay lại notebook của chúng ta và xem Claude phản hồi các câu hỏi toán học như thế nào khi có và không có system prompt. Trong notebook của mình, tôi đã tạo một notebook mới và chỉ mang sang phần khởi tạo client ban đầu cùng ba hàm trợ giúp kia. Bạn không cần phải tạo notebook mới đâu, tôi chỉ nói cho bạn biết là tôi làm vậy để sắp xếp code gọn gàng hơn thôi.

**[01:58]** Tiếp theo, ở cell bên dưới đây, tôi sẽ hỏi Claude một câu hỏi rất đơn giản — tôi sẽ yêu cầu nó giải một bài toán cơ bản và xem ban đầu nó phản hồi ra sao. Có lẽ nó sẽ đưa ngay cho chúng ta đáp án trực tiếp. Sau đó chúng ta sẽ quay lại thêm vào một system prompt để khuyến khích nó giải thích nhiều hơn một chút, theo hướng tiếp cận của một gia sư. Hãy xem Claude trả lời thế nào khi hoàn toàn không có system message. Tôi sẽ tạo một danh sách messages, thêm một user message vào danh sách đó và yêu cầu nó giải phương trình 5x cộng 3 bằng 2 tìm x. Sau đó tôi lấy câu trả lời bằng cách gọi hàm chat với danh sách messages của mình rồi in kết quả ra. Khi chạy cell này, có lẽ tôi sẽ thấy một lời giải chi tiết từng bước về cách giải bài này. Điều này có thể hữu ích cho học sinh vì nó chỉ cho các em cách giải từng bước, nhưng vẫn chưa đúng với mục tiêu của chúng ta. Chúng ta muốn học sinh phải suy nghĩ và tự mình tìm ra lời giải.

**[02:48]** Chúng ta chỉ muốn đưa ra cho các em những bước nhỏ và dẫn dắt đi đúng hướng. Vì vậy, chúng ta sẽ tùy chỉnh cách Claude phản hồi bằng cách sử dụng system prompt. Để tôi chỉ cho bạn cách làm. Ở phía trên trong hàm chat của tôi, tôi sẽ tạo một biến mới tên là system, gán cho nó một chuỗi nhiều dòng (multi-line string), và đặt vào đó đoạn system prompt mà tôi đã viết sẵn từ trước. Tôi sẽ nói với Claude rằng nó là một gia sư toán học kiên nhẫn, không nên trả lời trực tiếp câu hỏi của học sinh mà thay vào đó hãy hướng dẫn các em đôi chút về cách giải bài toán. Tôi sẽ đảm bảo truyền system prompt này vào dưới dạng đối số từ khóa (keyword argument) system cho hàm create. Sau đó tôi chạy lại cell này, rồi quay xuống dưới xem bây giờ Claude phản hồi như thế nào. Được rồi, đây trông giống một câu trả lời tốt hơn nhiều. Thay vì nói thẳng cho học sinh biết bài toán được giải ra sao, giờ đây Claude đang gợi ý để người dùng tự đi qua lời giải từng bước một. Claude hỏi học sinh có lẽ trước tiên nên cô lập x ở một vế của phương trình, rồi hỏi học sinh xem chúng ta có thể làm điều đó bằng cách nào. Như vậy bây giờ chúng ta đã có một trải nghiệm tương tác cao hơn nhiều cho học sinh. Và điều này sẽ giúp

**[03:51]** hy vọng sẽ giúp họ hiểu rõ hơn điều gì đang diễn ra ở đây thay vì chỉ đưa ra câu trả lời trực tiếp. Được rồi, rõ ràng việc sử dụng system prompt là một công cụ mạnh mẽ để điều hướng Claude cách trả lời một đầu vào cụ thể của người dùng theo hướng nhất định. Trước khi chuyển sang phần tiếp theo, tôi muốn refactor nhẹ một chút cho hàm chat của chúng ta. Thay vì hard-code sẵn một system prompt bên trong đây, tôi muốn có thể chỉ định system prompt mỗi khi chúng ta gọi hàm chat. Nói cách khác, tôi muốn cắt đoạn này ngay tại đây, đặt xuống bên dưới trong cell tiếp theo, rồi có thể truyền vào một system prompt như thế này. Nhờ vậy, giờ đây chúng ta đã có một hàm chat dễ tái sử dụng hơn nhiều, có thể áp dụng cho đa dạng các bài toán khác nhau trong tương lai mà không bị gắn cứng system prompt bên trong. Bây giờ, chúng ta cần đảm bảo nhận tham số system này và truyền nó vào hàm create. Tuy nhiên, làm vậy sẽ cần thêm một chút xử lý so với bạn nghĩ đấy. Để tôi chỉ cho bạn thấy tại sao. Tôi sẽ thêm nhanh một keyword argument là system vào hàm chat và đặt mặc định là None. Nếu giờ tôi chạy cell này, rồi chạy cell bên dưới đây, mọi thứ vẫn hoạt động ổn thỏa, đúng như mong đợi.

**[04:55]** Tuy nhiên, nếu tôi xuống phần hàm chat và quyết định hoàn toàn không truyền system prompt ở đây — tức là xóa phần đó đi rồi chạy lại cell — thì tôi sẽ nhận được một thông báo lỗi. Như vậy, chúng ta không được phép truyền system prompt có giá trị None. Vì thế, chúng ta cần lắp ghép các tham số truyền vào hàm create một cách linh hoạt hơn một chút. Và nếu system có giá trị là None, chúng ta hoàn toàn không muốn đưa tham số này vào. Hãy để tôi chỉ cho bạn cách thực hiện điều đó qua một bước refactor nhỏ. Đầu tiên, tôi sẽ tạo một dictionary tham số ngay phía trên. Tôi sẽ cắt và dán model, max tokens và messages vào đó. Tôi sẽ chuyển đoạn này sang cú pháp dictionary, dùng dấu ngoặc kép, dấu ngoặc kép và dấu hai chấm như thế này. Sau đó, tôi sẽ kiểm tra xem có system prompt nào được truyền vào hay không. Nếu có, tôi sẽ thêm nó vào làm key system bên trong dictionary params như thế này. Tiếp theo, tôi sẽ cập nhật lời gọi create ở bên dưới thành **parameters. Và thế là

**[05:58]** xong. Giờ tôi sẽ chạy lại cell đó. Tôi sẽ quay xuống cell tiếp theo. Và nếu tôi gọi chat mà không truyền keyword argument system nào thì cũng không vấn đề gì. Mọi thứ đều chạy ổn. Còn nếu tôi quyết định truyền một system prompt, vâng, cách đó cũng hoạt động hoàn toàn bình thường. OK, trông ổn rồi đấy. Vậy là giờ chúng ta đã hỗ trợ system prompt bên trong hàm chat của mình.

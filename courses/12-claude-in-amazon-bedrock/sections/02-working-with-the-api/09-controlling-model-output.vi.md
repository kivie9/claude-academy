# 2.9 — Kiểm soát đầu ra của mô hình

- **Khóa học:** Claude với Amazon Bedrock · **Chương 2:** Làm việc với API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-amazon-bedrock/controlling-model-output
- **Bản tiếng Anh gốc:** [`09-controlling-model-output.en.md`](./09-controlling-model-output.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Đoạn mã setup/model đã được cập nhật trên Claude Academy:
> ```python
> messages = []
> add_user_message(messages, "Is coffee or tea better for breakfast?")
> add_assistant_message(messages, "Coffee is better because")
>
> chat(messages)
>
> def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
>     params = {
>         "modelId": model_id,
>         "messages": messages,
>         "inferenceConfig": {
>             "temperature": temperature,
>             "stopSequences": stop_sequences
>         },
>     }
>
>     if system:
>         params["system"] = [{"text": system}]
>
>     response = client.converse(**params)
>     return response["output"]["message"]["content"][0]["text"]
> ```

Ngoài việc viết prompt tốt hơn, có hai kỹ thuật mạnh mẽ giúp bạn kiểm soát đầu ra của Claude: điền sẵn tin nhắn assistant (prefilled assistant messages) và chuỗi dừng (stop sequences). Các phương pháp này cho phép bạn kiểm soát chính xác cách Claude phản hồi cũng như thời điểm mô hình dừng tạo văn bản.

## Tin nhắn Assistant được điền sẵn (Prefilled Assistant Messages)

Kỹ thuật điền sẵn tin nhắn (message prefilling) cho phép bạn cung cấp phần mở đầu cho câu trả lời của Claude, qua đó định hướng mạnh mẽ nội dung phản hồi. Thay vì để Claude tự quyết định cách bắt đầu, bạn đưa cho nó một câu mở đầu cụ thể để dẫn dắt cuộc hội thoại.

Cách hoạt động như sau: bạn tạo danh sách tin nhắn bình thường với câu hỏi của người dùng, nhưng sau đó thêm một tin nhắn assistant ở cuối chứa phần mở đầu câu trả lời mà bạn mong muốn. Khi Claude xử lý danh sách này, nó sẽ thấy tin nhắn assistant đó và hiểu rằng: "Mình đã bắt đầu trả lời câu hỏi này rồi, nên mình cần viết tiếp từ chỗ còn dang dở."

Ví dụ, nếu bạn hỏi "Is tea or coffee better at breakfast?" (Trà hay cà phê tốt hơn cho bữa sáng?) và điền sẵn "Coffee is better because" (Cà phê tốt hơn vì), Claude sẽ viết tiếp từ điểm đó và xây dựng câu trả lời ủng hộ cà phê. Điểm mấu chốt là Claude sẽ nối tiếp chính xác từ vị trí kết thúc của phần văn bản bạn đã điền sẵn — nó sẽ không lặp lại những gì bạn đã viết.

Hãy xem cách hoạt động trong thực tế:

```
messages = []
add_user_message(messages, "Is coffee or tea better for breakfast?")
add_assistant_message(messages, "Coffee is better because")

chat(messages)
```

Đoạn mã này sẽ trả về kết quả dạng như "it has more caffeine." (nó chứa nhiều caffeine hơn.). Lưu ý rằng Claude viết tiếp trực tiếp từ phần văn bản bạn đã điền sẵn, vì vậy bạn cần ghép cả hai phần lại để có được câu trả lời hoàn chỉnh: "Coffee is better because it has more caffeine."

Bạn có thể điều hướng Claude theo bất kỳ hướng nào bằng cách thay đổi đoạn văn bản điền sẵn:

- `"Tea is better because"` - hướng câu trả lời nghiêng về trà

- `"They are the same because"` - tạo ra câu trả lời trung lập

## Chuỗi dừng (Stop Sequences)

Stop sequences (chuỗi dừng) buộc Claude kết thúc câu trả lời ngay lập tức khi mô hình sinh ra một đoạn văn bản cụ thể. Điều này rất hữu ích khi bạn muốn cắt ngắn đầu ra tại một điểm nhất định hoặc ngăn Claude viết tiếp vượt qua một mốc đánh dấu nào đó.

Nguyên lý rất đơn giản: bạn cung cấp một danh sách các chuỗi ký tự, và ngay khi Claude tạo ra bất kỳ chuỗi nào trong số đó, mô hình sẽ dừng lại và trả về toàn bộ phần nội dung đã tạo trước đó. Bản thân chuỗi dừng sẽ không nằm trong kết quả trả về.

Để sử dụng stop sequences, bạn cần chỉnh sửa hàm chat để nhận chúng làm tham số:

```
def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
    params = {
        "modelId": model_id,
        "messages": messages,
        "inferenceConfig": {
            "temperature": temperature,
            "stopSequences": stop_sequences
        },
    }
```

Dưới đây là một ví dụ thực tế:

```
messages = []
add_user_message(messages, "Count from 1 to 10")

chat(messages, stop_sequences=["5"])
```

Kết quả trả về là "1, 2, 3, 4," và dừng lại trước khi xuất hiện số "5". Bạn có thể chỉ định nhiều stop sequence cùng lúc, và Claude sẽ dừng tại chuỗi nào mà nó gặp trước tiên:

```
chat(messages, stop_sequences=["5", "3, 4"])
```

Stop sequences đặc biệt hữu ích cho việc:

- Kiểm soát độ dài của câu trả lời

- Dừng tại các điểm ngắt tự nhiên trong đầu ra có cấu trúc

- Ngăn Claude viết tiếp vượt qua các ký hiệu đánh dấu hoặc dấu phân cách (delimiter) cụ thể

Cả hai kỹ thuật này đều mang lại cho bạn khả năng kiểm soát chi tiết hành vi của Claude, cho phép bạn định hình câu trả lời theo những cách mà việc viết prompt đơn thuần không thể đạt được.

#### Tải xuống

- [004_Controlling_Output_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276723) *(tải từ trang bài học)*

- [004_Controlling_Output.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276723) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Ngoài việc chỉ thay đổi các prompt gửi cho Claude, còn có hai cách khác giúp chúng ta tác động mạnh mẽ đến đầu ra nhận được. Vì vậy, trong video này, chúng ta sẽ tìm hiểu hai kỹ thuật: thứ nhất là điền sẵn tin nhắn assistant (pre-filling assistant messages), và thứ hai là stop sequences (chuỗi dừng). Trước tiên, hãy cùng xem xét kỹ thuật điền sẵn tin nhắn assistant. Giả sử chúng ta gửi cho Claude một câu hỏi thực sự khó phân định, chẳng hạn như trà hay cà phê tốt hơn cho bữa sáng. Tôi hoàn toàn không biết Claude sẽ đưa ra câu trả lời như thế nào. Thực tế là hãy mở nhanh Jupyter notebook để xem ngay ban đầu chúng ta nhận được phản hồi ra sao. Quay lại đây, tôi đã tạo một notebook mới, nhưng vẫn giữ nguyên toàn bộ đoạn mã như trước: vẫn khởi tạo client, gán model ID, và định nghĩa ba hàm hỗ trợ (helper functions) đó.

**[00:44]** Ở cell tiếp theo bên dưới, tôi sẽ tạo một danh sách tin nhắn, thêm một tin nhắn người dùng với nội dung hỏi xem cà phê hay trà tốt hơn cho bữa sáng, rồi cùng xem kết quả nhận được. Sau một khoảng dừng ngắn, chúng ta có thể sẽ nhận lại một tin nhắn khá dài vì Claude có rất nhiều góc nhìn về chủ đề này, nhưng bạn có thể thấy ngay là mô hình không thực sự nghiêng về bên nào cả. Vì vậy, sẽ có những tình huống chúng ta muốn tác động mạnh mẽ đến Claude theo hướng này hay hướng khác, tức là muốn định hướng đầu ra hoặc câu trả lời của mô hình theo một chiều hướng cụ thể.

**[01:20]** Một cách để làm điều đó là điền sẵn câu trả lời của assistant (pre-filling an assistant response). Với kỹ thuật message pre-filling, chúng ta vẫn tạo một danh sách tin nhắn và đưa prompt của người dùng vào trong đó, nhưng có một điểm khác biệt nhỏ. Chúng ta sẽ tự tay thêm một tin nhắn assistant vào ngay cuối danh sách, và tự soạn nội dung bên trong tin nhắn assistant đó. Sau đó, chúng ta gửi danh sách này tới Bedrock. Ở phía Claude, bạn có thể hình dung quá trình diễn ra bên trong như sau: Claude sẽ đọc tin nhắn đầu tiên và tự nhủ, "Được rồi, người dùng muốn biết mình nghĩ gì về cà phê so với trà." Tiếp theo, nó sẽ xem đến tin nhắn thứ hai, vốn là một tin nhắn assistant.

**[02:00]** Và vì đó là một tin nhắn assistant, Claude sẽ tự hiểu rằng: "Ồ, có vẻ như mình đã có sẵn một số ý kiến về vấn đề này rồi." Nên nó sẽ tiếp tục hoàn thiện câu trả lời cuối cùng dựa trên phần mở đầu đó. Về cơ bản, Claude sẽ dùng đoạn này làm điểm bắt đầu cho phản hồi của mình. Khi thấy câu "Coffee is better because" (Cà phê tốt hơn vì), Claude sẽ bị định hướng rất mạnh theo hướng ủng hộ rằng cà phê tốt hơn cho bữa sáng. Do đó, nhiều khả năng Claude sẽ trả về một tin nhắn assistant cuối cùng đại loại như "It has higher caffeine" (Nó có lượng caffeine cao hơn), ngầm hiểu là đang nói về cà phê. Một điểm cực kỳ quan trọng cần phân biệt ở đây là mỗi khi chúng ta thêm tin nhắn assistant cuối cùng này vào, Claude sẽ mặc định rằng đó là nội dung đã được viết sẵn, và nó sẽ viết tiếp câu trả lời từ ngay cuối câu đó.

**[02:50]** Vì vậy, có thể bạn sẽ nghĩ Claude trả về cả câu đầy đủ như "Coffee is better because it has a higher caffeine", nhưng thực tế không phải vậy. Nó chỉ viết tiếp từ ngay cuối phần bạn đã điền sẵn. Nói cách khác, phần trả về chưa hẳn là một câu hoàn chỉnh. Nếu muốn sử dụng kết quả này, bạn sẽ cần ghép phần văn bản điền sẵn ở đây với phần văn bản được trả về ở kia lại với nhau. Khi giải thích bằng lời thì nghe có vẻ hơi khó hiểu, nhưng trong thực tế lại cực kỳ đơn giản một khi bạn xem qua một vài ví dụ minh họa. Hãy cùng viết thêm một ít mã để xem nó thực sự hoạt động như thế nào. Quay lại màn hình chính, kỹ thuật message pre-filling rất đơn giản.

**[03:28]** Tất cả những gì chúng ta cần làm là thêm tin nhắn assistant với nội dung "Coffee is better because", và khi gửi đi, hy vọng Claude sẽ trả về một câu trả lời ủng hộ cà phê mạnh mẽ hơn nhiều so với trước đó. Trước đây, mô hình trả lời khá trung dung kiểu như "Ừ, trà hay cà phê đều ổn cả", nhưng giờ đây với message pre-filling, chúng ta đã điều hướng nó nghiêng hẳn về việc chọn cà phê. Tất nhiên, chúng ta cũng có thể điền "Tea is better because" — cách này cũng hoạt động tốt. Và dĩ nhiên, chúng ta cũng có thể định hướng theo lập trường trung lập bằng cách điền "They are the same because", khi đó kết quả nhận về sẽ là một phản hồi trung lập hơn, không thiên vị bên nào.

**[04:11]** Một lần nữa, tôi muốn bạn lưu ý rằng khi sử dụng message pre-filling, chúng ta nhận được một phần phản hồi chưa hoàn chỉnh như ở đây, chỉ vỏn vẹn là "Both drinks don't have any nutrients." (Cả hai thức uống đều không có chất dinh dưỡng nào.). Vì vậy, như tôi đã đề cập khi xem sơ đồ, khi dùng kỹ thuật này, bạn cần kết hợp phần câu trả lời bạn đã điền sẵn với phần phản hồi thực tế nhận được. Vậy là chúng ta đã tìm hiểu xong message pre-filling; giờ hãy chuyển sang chủ đề tiếp theo của video này: stop sequences. Stop sequences sẽ buộc Claude ngừng tạo câu trả lời ngay khi nó sinh ra một chuỗi ký tự cụ thể mà bạn cung cấp. Hãy tưởng tượng chúng ta đưa ra một prompt yêu cầu đếm từ 1 đến 10. Theo lẽ tự nhiên, chúng ta sẽ kỳ vọng nhận lại kết quả 1, 2, 3, 4, 5, cho đến tận 10.

**[04:53]** Chúng ta có thể dừng quá trình sinh nội dung sớm bằng cách cung cấp một **stop sequence** (chuỗi dừng) là chuỗi 5. Khi đó, ở bên trong, bất cứ khi nào Claude tạo ra chuỗi 5, nó sẽ lập tức dừng phản hồi và gửi lại cho chúng ta toàn bộ phần nội dung đã tạo được trước đó. Một lần nữa, hãy cùng xem nhanh một ví dụ về tính năng này. Các stop sequence được truyền vào dưới dạng một tham số bổ sung cho hàm `converse`. Vì vậy, tôi sẽ cuộn lên một chút, tìm vị trí định nghĩa hàm `chat` ngay tại đây, vì đó là nơi chúng ta thực sự gọi `converse`. Tôi sẽ thêm một keyword argument tùy chọn bổ sung vào chính hàm `chat`. Tôi sẽ đặt tên cho nó là `stop_sequences` và gán giá trị mặc định là một list rỗng. Sau đó, bên trong dictionary inference config, tôi sẽ truyền `stop_sequences` vào như thế này.

**[05:39]** Tiếp theo, tôi sẽ đảm bảo chạy lại cell đó. Bây giờ hãy thử nghiệm tính năng này. Tôi sẽ đi xuống tận cuối notebook và tạo một cell mới. Tôi sẽ sao chép toàn bộ nội dung từ cell trước để đỡ phải gõ lại nhiều. Tôi sẽ xóa tin nhắn được điền sẵn (pre-filled message) rồi cập nhật tin nhắn của người dùng thành yêu cầu đếm từ 1 đến 10. Và nếu tôi chạy nguyên như vậy, tôi sẽ kỳ vọng nhận lại được danh sách đầy đủ từ 1 đến 10. Vì thế, nếu muốn cắt ngắn phản hồi hoặc dừng nó tại một điểm nhất định, giờ đây chúng ta có thể thêm keyword argument `stop_sequences` vào hàm `chat`. Tham số này sẽ là một list.

**[06:15]** Và bên trong đó, chúng ta sẽ đưa vào tất cả các ký tự khác nhau mà mình muốn dừng lại khi gặp. Chúng không nhất thiết phải là từng ký tự đơn lẻ, mà có thể là cả một từ hoàn chỉnh. Vì vậy, tôi có thể thiết lập dừng lại bất cứ khi nào in ra ký tự 5. Và nếu bây giờ tôi chạy đoạn mã này, chúng ta sẽ chỉ thấy 1, 2, 3, 4. Bạn cũng sẽ nhận thấy kết quả không bao gồm ký tự 5, tức là số 5 đã bị loại bỏ hoàn toàn. Chúng ta có thể đưa vào bao nhiêu stop sequence tùy thích. Chẳng hạn, tôi cũng có thể đưa vào 3, 4 như thế này. Và phản hồi sẽ dừng ngay lập tức khi bắt gặp bất kỳ chuỗi nào trong số các chuỗi khác nhau đó.

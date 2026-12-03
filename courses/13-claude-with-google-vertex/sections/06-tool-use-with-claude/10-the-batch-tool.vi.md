# 6.10 — Công cụ batch

- **Khóa học:** Claude trên Google Cloud · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289189
- **Bản tiếng Anh gốc:** [`10-the-batch-tool.en.md`](./10-the-batch-tool.en.md)

---

Khi làm việc với khả năng gọi tool của Claude, bạn có thể nhận thấy Claude có thể đưa nhiều tool use block vào trong một tin nhắn assistant duy nhất. Điều này cho phép Claude chạy song song nhiều tool thay vì phải gửi từng request riêng lẻ cho mỗi tool. Tuy nhiên, việc khiến Claude thực hiện điều này một cách nhất quán trong thực tế lại không hề đơn giản.

## Vấn đề với nhiều tool call

Giả sử bạn yêu cầu Claude đặt hai lời nhắc cho cùng một ngày. Về mặt lý thuyết, Claude hoàn toàn có thể trả về một phản hồi duy nhất chứa hai tool use block — mỗi block cho một lời nhắc. Nhưng trên thực tế, Claude thường lại gửi các phản hồi riêng lẻ.

Thông thường, Claude sẽ thực hiện tool call đầu tiên, chờ kết quả, rồi mới thực hiện tool call thứ hai ở tin nhắn tiếp theo. Điều này tạo ra sự trao đổi qua lại không cần thiết trong khi các thao tác lẽ ra có thể được thực hiện đồng thời.

## Giải pháp Batch Tool

Giải pháp là triển khai một "batch tool" — một tool đặc biệt nhận vào danh sách các tool call khác để thực thi đồng thời. Về bản chất, đây là một cách xử lý khéo (workaround) nhằm đánh lừa để Claude thực hiện nhiều tool call cùng một lúc.

Cách hoạt động như sau:

- Bạn định nghĩa một batch tool schema cho Claude biết rằng nó có thể chạy song song nhiều tool khác

- Thay vì gọi trực tiếp từng tool, Claude sẽ gọi batch tool kèm theo một danh sách các lệnh gọi tool

- Code của bạn sẽ xử lý danh sách này và thực thi từng tool call

- Bạn trả lại toàn bộ kết quả đã gộp cho Claude

## Triển khai Batch Tool Schema

Batch tool schema định nghĩa cách Claude cần cấu trúc request của mình khi muốn chạy nhiều tool cùng lúc:

```
batch_tool_schema = {
    "name": "batch_tool",
    "description": "Invoke multiple other tool calls simultaneously",
    "input_schema": {
        "type": "object",
        "properties": {
            "invocations": {
                "type": "array",
                "description": "The tool calls to invoke",
                "items": {
                    "type": "object",
                    "properties": {
                        "name": {
                            "type": "string",
                            "description": "The name of the tool to invoke"
                        },
                        "arguments": {
                            "type": "object",
                            "description": "The arguments to pass to the tool"
                        }
                    }
                }
                             }
                }
            }
        }
    }
}
```

## Xử lý các Batch Tool Call

Khi Claude sử dụng batch tool, bạn cần xử lý danh sách các lệnh gọi và thực thi từng lệnh một. Dưới đây là phần triển khai:

```
def run_batch(invocations=[]):
    batch_output = []

    for invocation in invocations:
        name = invocation["name"]
        args = json.loads(invocation["arguments"])

        tool_output = run_tool(name, args)

        batch_output.append({
            "tool_name": name,
            "output": tool_output
        })

    return batch_output
```

Bạn cũng sẽ cần cập nhật hàm điều hướng tool chính để xử lý các lệnh gọi batch tool:

```
def run_tool(tool_name, tool_input):
    if tool_name == "get_current_datetime":
        return get_current_datetime(**tool_input)
    elif tool_name == "add_duration_to_datetime":
        return add_duration_to_datetime(**tool_input)
    elif tool_name == "set_reminder":
        return set_reminder(**tool_input)
    elif tool_name == "batch_tool":
        return run_batch(**tool_input)
```

## Kết quả

Khi đã triển khai batch tool, Claude sẽ có xu hướng gom nhóm các thao tác liên quan lại với nhau cao hơn nhiều. Thay vì gửi các request riêng lẻ cho từng lời nhắc, Claude sẽ sử dụng batch tool để đặt cả hai lời nhắc cùng lúc.

Luồng hội thoại trở nên gọn gàng hơn hẳn — một request từ người dùng, một phản hồi từ Claude kèm lệnh gọi batch tool, và một lượt gửi tiếp theo chứa toàn bộ kết quả. Cách này giúp giảm độ trễ và làm cho ứng dụng của bạn hoạt động hiệu quả hơn.

Dù thoạt nhìn có vẻ như một cách giải quyết tạm thời (và đúng là như vậy), mô hình batch tool lại là một phương pháp hiệu quả để khuyến khích Claude cân nhắc các thao tác có thể chạy song song và thực thi chúng tối ưu hơn.

---

## Phụ đề / Lời giảng Video

**[00:00]** Tôi đã nhắc lại nhiều lần rằng một tin nhắn assistant duy nhất có thể chứa nhiều tool use block bên trong. Ví dụ, nếu chúng ta yêu cầu Claude tính 10 cộng 10 và 30 cộng 30, Claude có thể gửi lại một tin nhắn assistant chứa hai tool use block riêng biệt. Claude nhận ra rằng hai phép tính này có thể chạy song song. Nhờ vậy, chúng ta có thể thực hiện cả hai tool call cùng lúc rồi gửi lại cho Claude một phản hồi duy nhất chứa kết quả của cả hai phép tính. Tuy nhiên, bạn sẽ nhận thấy rằng trong thực tế, việc khiến Claude làm như vậy đôi khi hơi khó khăn. Để tôi cho bạn thấy lý do. Quay lại với notebook của mình, tôi đã cập nhật prompt. Giờ tôi đang yêu cầu Claude thực hiện song song hai tác vụ: đặt hai lời nhắc riêng biệt vào cùng một ngày. Lời nhắc đầu tiên sẽ có nội dung như ở đây, và lời nhắc thứ hai ở ngay đây. Không có bất kỳ lý do nào khiến Claude không thể trả về một phản hồi duy nhất chứa hai tool use block bên trong. Nhưng nếu tôi chạy cell này, chúng ta sẽ thấy ngay rằng thực tế lại không diễn ra như vậy. Nếu xem các tin nhắn được xuất ra, chúng ta sẽ thấy tin nhắn assistant đầu tiên nhận về

**[01:04]** thực chất chỉ có một tool use block duy nhất bên trong. Sau đó tôi phải đi qua thêm một lượt request nữa ngay tại đây, và tin nhắn assistant thứ hai nhận về mới có thêm một tool use block khác. Để tôi minh họa điều đang xảy ra dưới dạng sơ đồ cho bạn xem. Được rồi, đây là những gì đang diễn ra. Chúng ta gửi tin nhắn user ban đầu tới Claude để yêu cầu đặt hai lời nhắc riêng biệt. Và rồi trong phản hồi đầu tiên nhận lại, chỉ có duy nhất một tool use block. Tiếp theo, chúng ta phản hồi lại bằng kết quả của tool đó, và rồi mới nhận được riêng một tool use block khác. Lượt request bổ sung ngay đây là hoàn toàn không cần thiết. Lý tưởng nhất là mọi thứ nên diễn ra như thế này: chúng ta gửi tin nhắn user ban đầu đi và nhận lại một tin nhắn assistant chứa hai tool use block riêng biệt bên trong. Một block để đặt lịch hẹn hạn nộp thuế và một block cho lịch hẹn bác sĩ. Dù Claude có khả năng trả về một phản hồi với nhiều tool use block bên trong, nó lại không thường xuyên làm điều đó như chúng ta mong muốn.

**[01:56]** Tuy nhiên, có một mẹo nhỏ chúng ta có thể dùng để tăng đáng kể khả năng Claude gửi về nhiều tool use trong cùng một tin nhắn. Mẹo đó là triển khai một batch tool. Để tôi giải thích chính xác batch tool là gì. Batch tool đơn giản đến bất ngờ. Đây chỉ là một tool khác, giống như get current date time hay add duration to date time — những tool mà chúng ta đã tạo sẵn. Vậy nên bạn và tôi sẽ định nghĩa schema và một hàm cho tool này. Sau đó, chúng ta sẽ truyền nó vào cho Claude, giống hệt như cách chúng ta truyền tất cả các tool khác đã tạo trước đó. Batch tool schema cho Claude biết rằng nó có thể chạy song song nhiều tool khác. Nếu Claude quyết định thực sự muốn chạy nhiều tool khác, thay vì gọi trực tiếp các tool đó, nó sẽ gọi batch tool. Và nó sẽ cung cấp các tham số trông giống như những gì bạn thấy ở đây: đó là một danh sách các object, trong đó mỗi object đại diện cho một tool khác mà Claude muốn gọi. Vì vậy, chúng ta có thể có một object ở đây đại diện cho việc đặt lời nhắc lịch hẹn bác sĩ, và một object khác ở đây đại diện cho việc đặt lời nhắc hạn nộp thuế. Bất cứ khi nào chúng ta nhận lại một phản hồi có chứa

**[02:59]** lệnh tool use cho batch tool, bạn và tôi sẽ viết code để lấy mảng các object ngay đây. Chúng ta sẽ lặp qua mảng này và gọi từng tool được liệt kê trong đó. Bạn có thể hình dung cách này giống như một lớp trừu tượng nằm phía trên các tool use block kia. Vấn đề ở đây một lần nữa là Claude không thực sự muốn phản hồi với nhiều tool use block, nên chúng ta cung cấp cho nó một lớp trừu tượng ở mức cao hơn có chức năng y hệt như việc dùng nhiều tool use block. Điểm khác biệt duy nhất là bạn và tôi đang xử lý thủ công thông qua việc triển khai batch tool này. Nghe có vẻ hơi điên rồ khi cách này lại hiệu quả, và tôi cũng thấy nó hơi điên rồ thật, nhưng như tôi đã nói, đây thực chất là một mẹo. Chúng ta đang phần nào đánh lừa để Claude gọi nhiều tool song song.

**[03:40]** Vậy hãy quay lại notebook của chúng ta và thử triển khai batch tool này. Được rồi, quay lại đây, để hỗ trợ chúng ta, ở ngay cuối phần Tools and Schema, tôi đã cung cấp sẵn một schema cho batch tool. Bất cứ khi nào Claude quyết định gọi batch tool, nó sẽ cung cấp cho chúng ta một danh sách các invocations. Danh sách này là mô tả của tất cả các tool khác mà Claude muốn gọi. Bên trong danh sách invocations này sẽ có tên của một tool khác mà Claude muốn gọi cùng với các tham số cần truyền cho tool đó. Tôi muốn trình diễn nhanh cho bạn thấy cách thức hoạt động của nó. Vì vậy, tôi sẽ thu gọn cell đó lại. Tôi sẽ đi tới hàm run conversation của chúng ta ngay đây và thêm batch tool schema vào. Sau đó, tôi nhớ chạy cell đó. Tiếp theo, tôi sẽ cuộn xuống cell minh họa ở bên dưới, nơi tôi đang yêu cầu Claude làm hai việc — hy vọng là sẽ chạy song song.

**[04:32]** Bây giờ tôi sẽ chạy lại đoạn code này. Trước khi xem kết quả, có một điểm rất quan trọng mà tôi muốn lưu ý ở đây. Hiện tại chúng ta mới chỉ thêm batch tool schema, chứ chưa thực sự viết phần triển khai cho nó. Nói cách khác, chưa có đoạn code nào lấy danh sách các invocation mà Claude muốn thực hiện để chạy chúng cả. Vì vậy, đây là phần chúng ta vẫn cần phải triển khai. Hãy cùng xem danh sách các message để biết Claude đã quyết định làm gì. Được rồi, chúng ta có user message ban đầu, và tiếp theo là một assistant message phản hồi. Bên trong đó có một text block và một tool use block duy nhất. Nếu bạn nhìn kỹ, Claude thực sự đã quyết định sử dụng batch tool. Cụ thể, Claude muốn chạy hai tool riêng biệt, được liệt kê trong danh sách invocations. Như vậy chúng ta sẽ thực hiện hai lời gọi riêng biệt: một lần gọi set reminder với nội dung "I have a doctor's appointment", và lần thứ hai với nội dung "taxes are due". Rõ ràng là Claude đã chọn dùng batch tool để chạy song song hai lời gọi set reminder riêng biệt này. Vậy việc duy nhất còn lại là cung cấp phần triển khai thực tế cho batch tool. Để tôi chỉ cho bạn cách làm. Trước tiên, tôi sẽ cuộn lên

**[05:36]** hàm run tool của chúng ta. Nó nằm ngay đây. Tôi sẽ thêm một nhánh else if nữa. Theo đó, nếu Claude muốn chạy batch tool, tôi sẽ trả về kết quả gọi một hàm mới mà chúng ta sắp triển khai có tên là run batch. Và một lần nữa, tôi sẽ truyền **tool input vào đó. Tiếp theo, tôi sẽ viết hàm run batch ngay phía trên hàm này. Chúng ta sẽ định nghĩa hàm run batch nhận vào một danh sách invocations, với giá trị mặc định là một danh sách rỗng. Bên trong hàm này, chúng ta sẽ viết logic rất giống với những gì đã làm ở phía dưới trong hàm run tools. Cụ thể, chúng ta sẽ duyệt qua tất cả các invocation khác nhau mà Claude yêu cầu, chạy tool tương ứng, sau đó tạo phản hồi, thêm tất cả các phản hồi đó vào một danh sách, rồi trả về danh sách này ở cuối hàm. Cách thực hiện như sau. Đầu tiên, tôi tạo một danh sách để chứa output từ tất cả các tool call khác nhau mà chúng ta thực hiện, đặt tên là batch output, và đảm bảo sẽ return danh sách này ở cuối hàm. Ở giữa, tôi sẽ lặp qua toàn bộ các invocation mà Claude đã yêu cầu. Với mỗi invocation trong invocations,

**[06:41]** tôi sẽ trích xuất tên của tool mà Claude muốn chạy cùng với các tham số truyền vào cho nó. Lưu ý rằng các tham số được truyền vào ở đây đang được mã hóa dưới dạng JSON. Vì vậy, chúng ta cần parse chuỗi JSON đó bằng module JSON mà ta đã import sẵn ở trên — tôi có thể bọc nó bằng lời gọi load chuỗi JSON. Tiếp theo, chúng ta sẽ chạy tool được yêu cầu thông qua chính hàm run tool ngay đây. Hàm run tool vốn đã nhận vào tên tool cùng các tham số và gọi đúng tool tương ứng, nên ta có thể tận dụng lại hàm này để đảm bảo gọi đúng tool cần thiết. Tôi sẽ nhận về tool output bằng cách gọi run tool với name và args. Sau đó, tôi sẽ thêm một bản ghi mới vào danh sách batch output để mô tả invocation này cùng kết quả trả về từ nó: tôi sẽ append vào batch output một phần tử có tool name là name và output là tool output. Bây giờ hãy cùng chạy thử.

**[07:45]** Tôi sẽ đảm bảo chạy lại cell này, rồi kéo xuống cell kiểm thử ở dưới cùng và chạy lại nó. Giờ đây, khi chúng ta đã viết phần triển khai thực tế cho các invocation, ta sẽ nhanh chóng thấy hai lời nhắc riêng biệt được thiết lập hoàn toàn song song. Rất tốt, nó đã hoạt động. Nếu nhìn vào danh sách các message được liệt kê, một lần nữa ta thấy assistant block ngay đây, bên trong có một tool use block đang gọi batch tool với hai invocation riêng biệt. Sau đó, chúng ta phản hồi lại bằng một tool result, và bên trong đó có thể thấy kết quả của hai lần gọi set reminder riêng biệt. Giá trị output là null, đây là điều hoàn toàn bình thường vì hiện tại tool set reminder chưa thực sự trả về giá trị gì.

# 6.12 — Công cụ chỉnh sửa văn bản

- **Khóa học:** Claude trên Google Cloud · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289180
- **Bản tiếng Anh gốc:** [`12-the-text-edit-tool.en.md`](./12-the-text-edit-tool.en.md)

---

Lưu ý quan trọng: Bạn có thể xem chuỗi phiên bản (version string) của công cụ cho tất cả các phiên bản model tại đây: [https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/text-editor-tool](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/text-editor-tool)

Claude đi kèm với một công cụ tích hợp sẵn mà bạn không cần tự tạo từ đầu: công cụ text editor (trình chỉnh sửa văn bản). Công cụ này cho phép Claude làm việc với tệp và thư mục giống như cách bạn thao tác trong một trình chỉnh sửa văn bản thông thường.

## Công cụ Text Editor có thể làm gì

Công cụ text editor cung cấp cho Claude một bộ tính năng thao tác tệp toàn diện:

- Xem nội dung tệp hoặc thư mục

- Xem các khoảng dòng cụ thể trong tệp

- Thay thế văn bản trong tệp

- Tạo tệp mới

- Chèn văn bản tại các dòng cụ thể trong tệp

- Hoàn tác (undo) các chỉnh sửa gần đây trên tệp

Điều này mở rộng đáng kể năng lực của Claude và về cơ bản giúp Claude có thể hoạt động như một kỹ sư phần mềm ngay từ đầu.

## Hiểu về yêu cầu triển khai

Đây là điểm dễ gây nhầm lẫn: mặc dù tool schema đã được tích hợp sẵn trong Claude, bạn vẫn cần tự viết phần triển khai (implementation) thực tế. Hãy hình dung theo cách này — Claude biết cách yêu cầu thực hiện các thao tác trên tệp, nhưng bạn cần viết mã nguồn để trực tiếp thực thi những thao tác đó.

Khi sử dụng các custom tool (công cụ tùy chỉnh), bạn thường phải tự viết cả JSON schema lẫn phần cài đặt hàm thực thi. Với công cụ text editor, Claude đã nắm sẵn cấu trúc schema, nhưng bạn vẫn cần viết các hàm để xử lý những yêu cầu từ Claude như tạo file, đọc thư mục, thay thế văn bản, v.v.

## Các phiên bản Schema

Bạn vẫn cần đính kèm một đoạn schema ngắn gọn (schema stub) khi dùng công cụ text editor, và cấu trúc schema chính xác sẽ phụ thuộc vào model Claude bạn đang sử dụng:

```
def get_text_edit_schema(model):
    if model.startswith("claude-3-7-sonnet"):
        return {
            "type": "text_editor_20250124",
            "name": "str_replace_editor",
        }
    elif model.startswith("claude-3-5-sonnet"):
        return {
            "type": "text_editor_20241022",
            "name": "str_replace_editor",
        }
```

Claude sẽ tự động mở rộng đoạn schema nhỏ này thành một bản đặc tả lớn và chi tiết hơn nhiều, bao gồm đầy đủ tất cả các tham số và thao tác khả dụng.

## Ví dụ thực tế

Hãy cùng xem công cụ text editor hoạt động trong thực tế. Khi bạn yêu cầu Claude làm việc với tệp, Claude sẽ dùng công cụ này để đọc, chỉnh sửa và tạo tệp khi cần.

Chẳng hạn, nếu bạn yêu cầu Claude "Mở tệp ./main.py và tóm tắt nội dung của nó", Claude sẽ:

- Dùng công cụ text editor để xem tệp

- Đọc nội dung tệp

- Cung cấp cho bạn bản tóm tắt

Bạn có thể tiến xa hơn nữa và yêu cầu Claude chỉnh sửa trực tiếp các file. Ví dụ: "Hãy mở file ./main.py và viết một hàm tính số pi đến chữ số thứ 5. Sau đó tạo file ./test.py để kiểm thử phần cài đặt của bạn."

Claude sẽ:

- Xem tệp main.py hiện có

- Thay thế nội dung tệp bằng mã nguồn mới có chứa hàm tính số pi

- Tạo tệp test.py mới với các unit test phù hợp

## Tại sao nên dùng công cụ Text Editor?

Có thể bạn sẽ thắc mắc tại sao công cụ này lại tồn tại khi các trình soạn thảo mã hiện đại đều đã tích hợp sẵn trợ lý AI. Công cụ text editor phát huy giá trị trong những tình huống sau:

- Bạn đang xây dựng các ứng dụng cần chỉnh sửa tệp một cách tự động bằng mã nguồn

- Bạn đang làm việc trong môi trường không có trình soạn thảo mã đầy đủ tính năng

- Bạn muốn tích hợp trực tiếp khả năng chỉnh sửa tệp vào các ứng dụng sử dụng Claude của mình

Về bản chất, công cụ text editor cho phép bạn tái hiện phần lớn tính năng của một trình soạn thảo mã nguồn tích hợp AI hiện đại ngay trong ứng dụng của mình, giúp Claude trở thành một trợ lý lập trình thực thụ có khả năng đọc, ghi và chỉnh sửa các file trên hệ thống tệp của bạn.

#### Tải xuống

- [005_text_editor_tool.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289180) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Như chúng ta đã thấy ở phần trước của học phần này, thông thường với tư cách là lập trình viên, bạn sẽ tự định nghĩa tất cả các công cụ khác nhau để truyền cho Claude. Tuy nhiên, có một công cụ mà Claude được cấp quyền truy cập mặc định. Công cụ đó gọi là Text Editor tool và được tích hợp trực tiếp vào Claude. Công cụ này cung cấp cho Claude rất nhiều khả năng, bao phủ hầu hết mọi thao tác bạn có thể làm trong một trình chỉnh sửa văn bản thông thường. Chẳng hạn, công cụ này cho phép Claude mở tệp hoặc thư mục và đọc nội dung, xem những đoạn văn bản cụ thể trong tệp, thêm hoặc thay thế văn bản trong tệp, tạo tệp mới, hay thực hiện hoàn tác (undo). Về cơ bản là mọi thứ bạn thường làm trong một trình chỉnh sửa văn bản bình thường.

**[00:41]** Điều này mở rộng đáng kể năng lực của Claude và gần như ngay lập tức giúp Claude có khả năng hoạt động như một kỹ sư phần mềm. Tuy nhiên, việc hiểu rõ công cụ text editor ban đầu hơi dễ gây bối rối một chút, nên tôi muốn cùng bạn đi qua một vài sơ đồ để làm rõ công cụ này làm sẵn những gì cho bạn và chúng ta cần phải tự làm những gì để thực sự sử dụng được nó trong một dự án. Điều đầu tiên cần nắm là chỉ có phần JSON schema mới thực sự được tích hợp sẵn vào Claude. Để tôi giải thích rõ hơn ý này. Hãy nhớ rằng khi muốn sử dụng các công cụ, chúng ta thực chất phải tạo ra hai phần tách biệt. Thứ nhất, ở phía bên trái, chúng ta phải viết phần đặc tả JSON schema. Phần này được gửi cho Claude để cho Claude biết về một công cụ mà nó có thể dùng cùng tất cả các tham số mà công cụ đó yêu cầu. Và ở phía bên phải, bạn và tôi phải viết phần triển khai hàm (tool function implementation) tương ứng với JSON schema đó. Đây là những hàm thực tế được cài đặt trong codebase của chúng ta, sẽ được gọi vào thời điểm Claude muốn sử dụng công cụ. Như vậy, chúng ta thực sự phải tự viết cả hai phía: vừa phải làm phần JSON

**[01:44]** schema, vừa phải làm phần triển khai hàm của công cụ. Vì vậy, khi sử dụng công cụ text editor, thứ duy nhất thực sự được cung cấp sẵn hay tích hợp sẵn trong Claude chỉ là phần JSON schema — tức bộ hướng dẫn cho Claude biết cách sử dụng công cụ này. Bạn vẫn phải tự cung cấp phần triển khai thực tế để xử lý toàn bộ các yêu cầu sử dụng công cụ text editor từ Claude. Phần đó không có sẵn, mà là thứ bạn phải tự viết trong codebase của mình. Nói cách khác, bất cứ khi nào Claude quyết định thực hiện một thao tác, chẳng hạn như tạo tệp mới, và gửi lại cho chúng ta một phần tử tool use với nội dung rằng nó muốn tạo tệp mới, thì chúng ta phải cung cấp một hàm thực tế để thực sự tạo tệp đó ở đâu đó trên ổ cứng. Vì thế, có thể nói việc dùng công cụ text editor không hoàn toàn "miễn phí"; nó đòi hỏi một chút công sức từ phía chúng ta vì ta phải viết một vài hàm khác nhau. Bây giờ, hãy chuyển sang Jupyter notebook để chạy minh họa cách sử dụng công cụ này và xem cách viết một số hàm đó như thế nào. Quay lại đây, tôi đang ở trong một notebook mới

**[02:46]** có tên là 005 Text Editor Tool. Như thường lệ, bạn có thể tìm thấy notebook này được đính kèm cùng bài giảng. Bên trong notebook có rất nhiều đoạn mã hỗ trợ giống hệt những gì chúng ta đã làm việc từ trước đến giờ. Nhưng nếu bạn nhìn xuống cell thứ ba từ trên xuống, có dòng chú thích ở đầu là implementation of the text editor tool, bạn sẽ thấy bên trong có rất nhiều code. Đây là một class mà tôi đã chuẩn bị sẵn từ trước, chứa tất cả các hàm khác nhau cần thiết để sử dụng công cụ text editor. Nói cách khác, class này chính là mảnh ghép nằm ở phần này. Hãy nhớ rằng cách đây một lát tôi vừa nói với bạn là chúng ta phải viết code để xử lý toàn bộ các yêu cầu từ Claude khi dùng công cụ text editor. Tôi đã viết sẵn phần code đó cho bạn bên trong class này. Nếu cuộn xuống một chút bên trong class, bạn sẽ thấy có một số phương thức như view, dùng để xem nội dung của một file hoặc một thư mục. Ngoài ra còn có hàm string replace dùng để thay thế một chuỗi bên trong file, rồi hàm tạo file, v.v. Tức là mọi thứ đều đã được cung cấp sẵn cho bạn trong class này. Tôi sẽ thu gọn cell này lại. Và điều tiếp theo tôi muốn chỉ cho bạn là cell có dòng chú thích make the text edit

**[03:49]** schema dựa trên phiên bản model đang sử dụng. Đây là chỗ mọi thứ hơi rối một chút, nên để tôi cho bạn xem nhanh một sơ đồ để dễ hình dung chuyện gì đang xảy ra ở đây. Tôi đã nhắc lại vài lần rằng schema của text editor tool này đã được tích hợp sẵn trong Claude và chúng ta không cần phải đưa nó vào. Điều đó đúng phần lớn, nhưng có một lưu ý nhỏ ở đây khiến mọi thứ hơi khó hiểu một chút. Khi gửi request tới Claude và muốn sử dụng text editor tool này, chúng ta vẫn cần đính kèm một schema rất, rất nhỏ — cụ thể là gửi một phần schema trông như thế này. Chuỗi `type` chính xác mà chúng ta đặt vào đây — bạn để ý là nó có kèm ngày tháng — sẽ thay đổi tùy theo phiên bản Claude cụ thể đang dùng. Vì vậy, bên trong hàm này, tôi đang kiểm tra xem bạn có đang sử dụng Claude 3.7 Sonnet hay không.

**[04:32]** Nếu đúng vậy, tôi sẽ trả về schema có ngày tháng như ở ngay đây. Còn nếu bạn đang dùng Claude 3.5, nó sẽ có một ngày tháng hơi khác một chút. Như vậy, ngày tháng này sẽ khác nhau đôi chút tùy thuộc vào phiên bản model chính xác. Khi chúng ta gửi schema rất nhỏ này tới Claude, nó sẽ tự động được mở rộng thành một schema lớn hơn rất nhiều, trông đại khái như thế này. Claude sẽ thấy chúng ta đang đính kèm một stub schema rất nhỏ có tên là string replace editor, đồng thời cũng nhận biết chính xác giá trị `type` mà chúng ta đặt ở đó. Sau đó ở phía hậu trường, bạn có thể hình dung rằng schema rất nhỏ này được thay thế bằng schema lớn hơn nhiều này — nơi liệt kê hàng loạt thông tin hướng dẫn Claude chính xác cách sử dụng text editor tool. Bây giờ khi đã hiểu rõ hơn một chút về cơ chế bên dưới, tôi muốn minh họa nhanh cho bạn thấy text editor tool có thể làm được gì. Trong cùng thư mục với notebook của tôi, tôi sẽ tạo một file mới tên là `main.py`. Bên trong đó, tôi sẽ viết một hàm rất đơn giản tên là `greeting` để in ra "hi there" như thế này, rồi nhớ lưu file đó lại.

**[05:34]** Sau đó tôi sẽ quay lại notebook của mình, và ở phía dưới cùng, tôi đã thêm một cell để đưa vào một tin nhắn user rỗng rồi gửi danh sách messages vào hàm run conversation. Tôi sẽ yêu cầu Claude mở file main.py và cho tôi biết bên trong file này có gì. Cụ thể, tôi sẽ yêu cầu Claude mở file ./main.py và tóm tắt nội dung của nó. Sau đó tôi chạy cell này. Trong phần phản hồi, chúng ta có thể thấy Claude thực sự đã lấy được nội dung của file đó, và trả về bản tóm tắt những gì diễn ra bên trong. Nếu nhìn vào danh sách messages, ta sẽ thấy một block tool use ngay tại đây, nơi Claude đang yêu cầu xem nội dung của file main.py. Đoạn code bên trong class công cụ text editor mà tôi vừa cho bạn xem cách đây ít phút sẽ tiếp nhận lệnh đó, tự động mở file lên, rồi gửi lại nội dung đó cho Claude. Thực tế chúng ta có thể thấy ngay phần nội dung đó ở đây. Đến lúc này, có lẽ bạn sẽ hơi tò mò tại sao công cụ text edit lại tồn tại ngay từ đầu. Nói cách khác, nó thực sự làm được gì cho chúng ta? Nó mang lại tính năng gì ngoài việc hiển nhiên là có thể thao tác với các file trên hệ thống

**[06:38]** tệp? Rất có thể ngay lúc này bạn đang sử dụng một trình soạn thảo code có tích hợp sẵn trợ lý AI rất xịn sò. Và bạn có thể yêu cầu trợ lý đó refactor file, tạo file mới hay làm bất cứ việc gì khác. Hóa ra chúng ta có thể tái hiện phần lớn mọi tính năng của trình soạn thảo code hiện đại đó chỉ bằng cách sử dụng công cụ text edit này. Ví dụ, tôi sẽ cập nhật prompt gửi cho Claude. Tôi sẽ yêu cầu Claude mở file đó lên và viết một hàm tính số pi đến chữ số thứ năm. Sau khi làm xong việc đó, tôi sẽ yêu cầu Claude tạo tiếp một file ./test.py để kiểm thử phần cài đặt của bạn. Tôi sẽ chạy đoạn này. Sau khi yêu cầu hoàn tất, tôi sẽ cuộn xuống xem danh sách các tin nhắn đã trao đổi.

**[07:25]** Ở phía dưới đây, chúng ta có user message ban đầu, tiếp theo là assistant message, trong đó Claude quyết định sử dụng text edit tool — cụ thể là muốn thử xem một file. Sau đó chúng ta gửi lại nội dung của file đó. Claude liền phản hồi đại ý là: được rồi, tôi đã biết bên trong file này có gì, giờ tôi sẽ thử thay thế nội dung của nó bằng cách ghi vào nội dung mới. Vì vậy, chúng ta có thể thấy ngay tại đây là phần cài đặt thực tế cho việc tính số pi. Kéo xuống thêm một chút nữa, chúng ta phản hồi lại rằng đã cập nhật file thành công. Tiếp đó, Claude sẽ thử tạo file `test.py` và ghi nội dung vào đó, cụ thể là một số bài test để kiểm tra phần cài đặt mà nó vừa viết. Chúng ta có thể xác minh toàn bộ quá trình này bằng cách mở xem lại file `main.py` mới được cập nhật: giờ đây ta sẽ thấy phần cài đặt tính số pi, cùng với file `test.py` đi kèm chứa các bài test. Như vậy một lần nữa, chỉ với tool này, chúng ta có thể dễ dàng mô phỏng lại gần như một trình soạn thảo code xịn sò. Và có thể bạn đang nghĩ: được rồi, sao tôi không dùng luôn trình soạn thảo code của mình? Thực tế sẽ có những tình huống trên một số ứng dụng khác nhau

**[08:28]** mà bạn có thể sẽ làm việc cùng, nơi bạn cần chỉnh sửa các file trong một hệ thống tệp hoặc môi trường tương tự mà không thực sự có sẵn một trình soạn thảo code đầy đủ tính năng. Đó chính là lúc bạn sẽ muốn sử dụng text edit tool.

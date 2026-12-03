# 2.2 — Gửi một request

- **Khóa học:** Claude với Amazon Bedrock · **Chương 2:** Làm việc với API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276719
- **Bản tiếng Anh gốc:** [`02-making-a-request.en.md`](./02-making-a-request.en.md)

---

Để thực hiện API request đầu tiên tới AWS Bedrock, bạn cần ba thành phần thiết yếu: một Bedrock Runtime Client để kết nối tới dịch vụ, một Model ID để chỉ định model bạn muốn chạy, và một User Message chứa văn bản bạn muốn đưa vào model.

## Thiết lập Bedrock Client

Bắt đầu bằng cách tạo một client sử dụng boto3 để kết nối tới dịch vụ Bedrock runtime:

```
import boto3

client = boto3.client("bedrock-runtime", region_name="us-west-2")
```

## Hiểu về Model ID và tính khả dụng theo vùng

Đây là chỗ mọi thứ bắt đầu phức tạp. Không phải model nào cũng khả dụng ở mọi vùng (region) của AWS. Nếu bạn cố chạy một model không tồn tại ở region bạn đã chọn, bạn sẽ nhận được một thông báo lỗi khó hiểu cho biết model không tồn tại.

Ví dụ: nếu Claude Sonnet khả dụng ở us-west-2 nhưng bạn gửi request từ us-east-1, request của bạn sẽ thất bại.

## Sử dụng Inference Profile

Inference profile giải quyết vấn đề khả dụng theo region bằng cách tự động định tuyến (route) các request của bạn tới một region thực sự đang lưu trữ (host) model bạn đã chọn.

Thay vì phải tự theo dõi xem model nào nằm ở region nào, bạn có thể dùng một inference profile vốn biết rõ model đó khả dụng ở nhiều region như us-west-2 và us-east-2.

Khi bạn gửi request bằng inference profile, AWS sẽ tự động định tuyến request đó tới đúng region có model của bạn, ngay cả khi bạn đang kết nối từ một region khác.

Để tìm inference profile ID, hãy truy cập AWS Bedrock console và tìm trong mục "Cross-region inference" thay vì dùng model ID từ trang model catalog chính.

Sao chép inference profile ID cho model bạn đã chọn.

## Tạo User Message

User message có một cấu trúc cụ thể mà ban đầu thoạt nhìn có vẻ quá phức tạp, nhưng điều này hoàn toàn có lý do:

```
user_message = {
    "role": "user",
    "content": [
        {"text": "What's 1+1?"}
    ]
}
```

Trường content là một danh sách (list) vì một message duy nhất có thể chứa nhiều loại nội dung khác nhau — văn bản, hình ảnh hoặc các loại media khác. Cấu trúc này cho phép bạn gửi các request đa phương thức (multimodal).

## Thực hiện Request

Bây giờ bạn có thể thực hiện lời gọi API bằng phương thức converse:

```
response = client.converse(
    modelId=model_id,
    messages=[user_message]
)
```

Response trả về chứa rất nhiều metadata, nhưng để chỉ lấy phần văn bản được tạo ra, bạn cần đi qua cấu trúc của response:

```
response["output"]["message"]["content"][0]["text"]
```

## Hiểu về các loại Message

Có hai loại message chính bạn sẽ làm việc cùng:

- User message - Nội dung bạn muốn đưa vào model (role: "user")

- Assistant message - Nội dung do model tạo ra (role: "assistant")

Cả hai loại message đều tuân theo cùng một cấu trúc gồm role và danh sách content. Sự nhất quán này giúp bạn dễ dàng xây dựng các cuộc hội thoại bằng cách luân phiên giữa user message và assistant message.

Assistant message bạn nhận lại từ Bedrock tuân theo chính xác cùng định dạng với user message của bạn, chỉ khác ở role. Cấu trúc chuẩn hóa này giúp việc nối tiếp nhiều request với nhau cho các cuộc hội thoại dài trở nên rất đơn giản.

#### Tải xuống

- [001_Api_Requests.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276719) *(tải từ trang bài học)*

- [001_Api_Requests_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276719) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy bắt tay vào thực hành và viết một chút code nhé. Trong video này, chúng ta sẽ tập trung thực hiện API request đầu tiên tới AWS Bedrock. Chúng ta sẽ chạy một model và chỉ tạo ra một đoạn văn bản rất ngắn. Bạn có thể thấy mình đã tạo sẵn một Python notebook. Mình khuyến khích bạn tạm dừng video ngay lúc này và tự tạo một notebook riêng để có thể code cùng mình, qua đó làm quen với việc thực hiện các API request này. Để gửi request đầu tiên, chúng ta sẽ cần ba thành phần khác nhau. Thứ nhất, chúng ta cần một client để thực sự truy cập vào Bedrock. Chúng ta sẽ tạo client này bằng module Python boto3. Thứ hai, chúng ta cần một model ID. Đây sẽ là ID của chính xác model được host bên trong Bedrock mà chúng ta muốn chạy. Và cuối cùng, chúng ta cũng cần một thứ gọi là user message. Đây sẽ là một object được định dạng rất đặc biệt chứa một lượng văn bản mà chúng ta muốn đưa vào model. Quay lại bên trong notebook của mình, để mình chỉ cho bạn cách tạo client đó, lấy model ID và tạo user message. Đầu tiên, mình sẽ tạo một client bằng module boto3. Cụ thể là mình sẽ kết nối tới Bedrock runtime và chỉ định một

**[01:03]** region name. Trong trường hợp của mình, mình sẽ dùng US West 2. Tiếp theo, chúng ta cần chỉ định model ID, giá trị này sẽ là một chuỗi (string). Không may là model ID thực tế sẽ phức tạp hơn một chút so với vẻ ngoài ban đầu. Vì vậy, để mình cho bạn xem một vài sơ đồ giúp bạn hiểu chuyện gì đang diễn ra. Nhắc lại một chút, mỗi khi gửi request tới Bedrock, chúng ta cần đính kèm ID của model thực tế mà mình muốn chạy. Và chúng ta sẽ gửi request đó tới một region rất cụ thể. Trong trường hợp của mình, mình điền US West 2. Nhưng có một điểm bẫy khá lớn ở đây — một điều không được nêu quá rõ ràng trong tài liệu, nhưng bạn rất cần phải lưu ý. Hóa ra là không phải mọi model đều được host ở mọi region.

**[01:44]** Ví dụ, US East 1 là một region khác trong AWS. Và US East 1 có thể thực sự không chạy chính xác model mà mình muốn thực thi. Vì vậy, nếu mình gửi request này vào US East 1, nhiều khả năng mình sẽ nhận được một thông báo lỗi cho biết model này đơn giản là không khả dụng. Để khắc phục lỗi đó, mình có thể thử tìm xem region nào thực sự đang host model mà mình cần. Hoặc cách khác, mình có thể cố gắng theo dõi xem model nào được host ở region nào. Nhưng có một cách dễ hơn để giải quyết vấn đề này bằng thứ gọi là inference profile. Inference profile được dùng để định tuyến request tới một region khác nơi model bạn chọn thực sự được host. Ví dụ, chúng ta có thể có một inference profile quy định rằng model cụ thể này được đảm bảo host tại US West 2 và US East 2. Đây là những gì inference profile làm ở hậu trường: chúng ta vẫn gửi request tới một region cụ thể nào đó trên AWS.

**[02:37]** Nhưng thay vì chỉ định một model ID cụ thể, chúng ta sẽ chỉ định ID của một inference profile. Sau đó, khi chúng ta gửi request đó đi, AWS sẽ tự động định tuyến lại request của chúng ta sang một region khác nơi model chúng ta đang tìm thực sự được host. Lý do mình nói rằng model ID ở đây hơi khó hiểu một chút là vì nó được gọi là model ID ở khắp mọi nơi. Nhưng trên thực tế, chúng ta thường không thực sự điền vào một model ID. Thay vào đó, chúng ta cung cấp ID của một inference profile để có được tính năng tự động định tuyến request đó. Để mình cho bạn xem nhanh một ví dụ về việc này bên trong Bedrock dashboard, để ý tưởng về inference profile trở nên thật rõ ràng. Bên trong Bedrock dashboard của mình, mình đã vào mục Model catalog ở phía bên trái.

**[03:21]** Sau đó mình sẽ xem một trong các model thuộc dòng Claude. Trên trang này, nếu cuộn xuống một chút, mình sẽ thấy ngay tại đây, đúng là mình có một model ID. Nhưng một lần nữa, model ID này có lẽ không phải là thứ chúng ta thực sự muốn đưa vào request. Thay vào đó, thứ chúng ta muốn dùng nằm ở phía bên trái này: mình sẽ tìm thấy mục Cross-region inference. Và nếu nhấp vào đó, mình sẽ tìm thấy model mình đang cần. Đây rồi. Và trên trang này, mình sẽ tìm thấy inference profile ID của mình. Và inference profile ID đó chính là thứ chúng ta muốn, vì nó sẽ tự động định tuyến request của chúng ta tới một region nơi model chắc chắn được host. Vì vậy, mình sẽ lấy inference profile ID đó, sao chép nó, rồi quay lại dán vào bên trong notebook của mình và gán cho model ID. Thứ cuối cùng chúng ta cần tạo trước khi gửi request là user message. Hãy nhớ rằng đây là một object được định dạng rất đặc biệt chứa văn bản mà chúng ta muốn đưa vào model. Mình sẽ tạo một biến ở dưới đây gọi là user message. Nó sẽ là một dictionary trong Python với role là user và content là một list chứa một

**[04:25]** một dictionary lồng bên trong chứa một đoạn văn bản. Giá trị text sẽ là bất cứ nội dung nào tôi muốn đưa vào model. Trong trường hợp này, tôi sẽ hỏi model: một cộng một bằng mấy? Tôi sẽ giải thích kỹ hơn về cấu trúc của user message ngay sau đây. Nhưng trước hết, hãy tập trung vào việc gửi request để đảm bảo chúng ta thực sự có thể tạo ra văn bản. Để thực hiện request, tôi sẽ cuộn xuống một chút và thêm lệnh gọi client.converse. Chúng ta sẽ truyền vào model ID, và lưu ý rằng keyword argument ở đây là model ID với chữ I viết hoa. Tôi cũng sẽ truyền thêm messages. Đây sẽ là danh sách các message của chúng ta. Trong trường hợp này, chúng ta chỉ có một message thôi, chính là user message mà chúng ta vừa tạo. Sau đó, tôi sẽ chạy cả hai cell này. Tiếp theo, tôi thêm một cell mới ở bên dưới và in ra response. Có rất nhiều thông tin trong response này, nhưng nếu nhìn kỹ, chúng ta có thể thấy mình thực sự đã nhận được câu trả lời cho câu hỏi vừa đặt ra là 1 cộng 1 bằng mấy. Kết quả trả về là 1 cộng 1 bằng 2. Vì vậy, nếu chỉ muốn lấy riêng phần văn bản được tạo ra, chúng ta cần viết kiểu như response rồi truy xuất tiếp output

**[05:30]** message, content, 0, text. Cách viết này sẽ truy cập vào thuộc tính output, tìm đến message bên trong đó, tiếp tục vào content bên trong, lấy phần tử đầu tiên trong danh sách đó, rồi lấy ra text — và đó chính là nơi chứa đoạn văn bản được tạo ra. Bây giờ nếu tôi chạy lại cell này, tôi sẽ chỉ thấy mỗi đoạn văn bản kết quả là 1 cộng 1 bằng 2. Tiếp theo, tôi sẽ sửa nhanh dòng này một chút. Tôi sẽ xóa các phần truy xuất content, 0 và text đi, rồi chạy lại cell đó. Lúc này, tôi nhận được một dictionary có role là assistant và một phần content được gán kèm. Và nếu bạn nhìn vào dictionary này, có lẽ bạn sẽ thấy nó hơi quen quen. Nó khá giống với một cấu trúc mà chúng ta vừa tạo cách đây ít phút, cụ thể là user message ngay tại đây. Vậy hãy để tôi giúp bạn hiểu rõ các message này thực chất là gì và chúng có vai trò gì. Các message chứa văn bản mà chúng ta muốn đưa vào model, đồng thời cũng chứa văn bản cuối cùng được model tạo ra. Có hai loại message khác nhau: user message và assistant message. Một user message sẽ luôn chứa văn bản mà chúng ta muốn gửi vào cho model. Còn

**[06:33]** assistant message sẽ chứa văn bản do chính model tạo ra. Cấu trúc của hai loại message này về bản chất luôn rất giống nhau. Điểm khác biệt lớn duy nhất giữa chúng là một user message sẽ luôn có role là user, còn assistant message sẽ luôn có role là assistant. Cả hai loại message đều luôn có một thuộc tính content trỏ tới một list (danh sách). Có thể bạn sẽ hơi thắc mắc tại sao ở đó lại phải dùng đến một list, mà không chỉ là một thuộc tính text đơn giản cho biết chúng ta đã đưa gì vào model hay nhận lại được gì. Thuộc tính content là một list bởi vì sau này chúng ta sẽ thấy một message duy nhất có thể gắn kèm nhiều phần khác nhau. Ví dụ, chúng ta có thể muốn gửi cho model một message chứa cả hình ảnh lẫn một đoạn văn bản. Khi đó, chúng ta sẽ mã hóa hình ảnh và văn bản thành các phần riêng biệt bên trong danh sách các mục content này. Chúng ta chưa cần bận tâm đến các message có nhiều phần nội dung bên trong ngay lúc này. Tôi chỉ nhắc tới điều đó để bạn hiểu tại sao lại có thêm một chút cú pháp như vậy. Vậy là chúng ta đã thực hiện thành công request đầu tiên rồi. Chúng ta sẽ quay lại ngay sau đây để đi sâu vào chi tiết hơn nhé.

# 2.2 — Making a request
**Tiêu đề (VI):** Gửi một request
- **Khóa học:** Claude with Amazon Bedrock · **Chương 2:** Working with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276719
- **Bản tiếng Anh nguyên gốc:** [`02-making-a-request.en.md`](./02-making-a-request.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Making your first API request to AWS Bedrock requires three essential components: a Bedrock Runtime Client to connect to the service, a Model ID to specify which model you want to run, and a User Message containing the text you want to feed into the model.

**VI:** Để thực hiện API request đầu tiên tới AWS Bedrock, bạn cần ba thành phần thiết yếu: một Bedrock Runtime Client để kết nối tới dịch vụ, một Model ID để chỉ định model bạn muốn chạy, và một User Message chứa văn bản bạn muốn đưa vào model.

## Setting Up the Bedrock Client
## Thiết lập Bedrock Client

> **EN:**
> Start by creating a client using boto3 to connect to the Bedrock runtime service:

**VI:** Bắt đầu bằng cách tạo một client sử dụng boto3 để kết nối tới dịch vụ Bedrock runtime:

```
import boto3

client = boto3.client("bedrock-runtime", region_name="us-west-2")
```

## Understanding Model IDs and Regional Availability
## Hiểu về Model ID và tính khả dụng theo vùng

> **EN:**
> Here's where things get tricky. Not every model is available in every AWS region. If you try to run a model that doesn't exist in your chosen region, you'll get a cryptic error message saying the model doesn't exist.

**VI:** Đây là chỗ mọi thứ bắt đầu phức tạp. Không phải model nào cũng khả dụng ở mọi vùng (region) của AWS. Nếu bạn cố chạy một model không tồn tại ở region bạn đã chọn, bạn sẽ nhận được một thông báo lỗi khó hiểu cho biết model không tồn tại.

> **EN:**
> For example, if Claude Sonnet is available in us-west-2 but you're making requests from us-east-1, your request will fail.

**VI:** Ví dụ: nếu Claude Sonnet khả dụng ở us-west-2 nhưng bạn gửi request từ us-east-1, request của bạn sẽ thất bại.

## Using Inference Profiles
## Sử dụng Inference Profile

> **EN:**
> Inference profiles solve the regional availability problem by automatically routing your requests to a region where your chosen model is actually hosted.

**VI:** Inference profile giải quyết vấn đề khả dụng theo region bằng cách tự động định tuyến (route) các request của bạn tới một region thực sự đang lưu trữ (host) model bạn đã chọn.

> **EN:**
> Instead of tracking which models are in which regions, you can use an inference profile that knows the model is available in multiple regions like us-west-2 and us-east-2.

**VI:** Thay vì phải tự theo dõi xem model nào nằm ở region nào, bạn có thể dùng một inference profile vốn biết rõ model đó khả dụng ở nhiều region như us-west-2 và us-east-2.

> **EN:**
> When you make a request using an inference profile, AWS automatically routes it to the correct region where your model exists, even if you're connecting from a different region.

**VI:** Khi bạn gửi request bằng inference profile, AWS sẽ tự động định tuyến request đó tới đúng region có model của bạn, ngay cả khi bạn đang kết nối từ một region khác.

> **EN:**
> To find inference profile IDs, go to the AWS Bedrock console and look under "Cross-region inference" rather than using the model ID from the main model catalog page.

**VI:** Để tìm inference profile ID, hãy truy cập AWS Bedrock console và tìm trong mục "Cross-region inference" thay vì dùng model ID từ trang model catalog chính.

> **EN:**
> Copy the inference profile ID for your chosen model.

**VI:** Sao chép inference profile ID cho model bạn đã chọn.

## Creating User Messages
## Tạo User Message

> **EN:**
> User messages have a specific structure that might look overly complex at first, but there's a good reason for it:

**VI:** User message có một cấu trúc cụ thể mà ban đầu thoạt nhìn có vẻ quá phức tạp, nhưng điều này hoàn toàn có lý do:

```
user_message = {
    "role": "user",
    "content": [
        {"text": "What's 1+1?"}
    ]
}
```

> **EN:**
> The content is a list because a single message can contain different types of content - text, images, or other media types. This structure allows you to send multimodal requests.

**VI:** Trường content là một danh sách (list) vì một message duy nhất có thể chứa nhiều loại nội dung khác nhau — văn bản, hình ảnh hoặc các loại media khác. Cấu trúc này cho phép bạn gửi các request đa phương thức (multimodal).

## Making the Request
## Thực hiện Request

> **EN:**
> Now you can make your API call using the converse method:

**VI:** Bây giờ bạn có thể thực hiện lời gọi API bằng phương thức converse:

```
response = client.converse(
    modelId=model_id,
    messages=[user_message]
)
```

> **EN:**
> The response contains a lot of metadata, but to get just the generated text, you need to navigate through the response structure:

**VI:** Response trả về chứa rất nhiều metadata, nhưng để chỉ lấy phần văn bản được tạo ra, bạn cần đi qua cấu trúc của response:

```
response["output"]["message"]["content"][0]["text"]
```

## Understanding Message Types
## Hiểu về các loại Message

> **EN:**
> There are two main message types you'll work with:

**VI:** Có hai loại message chính bạn sẽ làm việc cùng:

> **EN:**
> - User messages - Content you want to feed into the model (role: "user")

**VI:** - User message - Nội dung bạn muốn đưa vào model (role: "user")

> **EN:**
> - Assistant messages - Content the model has produced (role: "assistant")

**VI:** - Assistant message - Nội dung do model tạo ra (role: "assistant")

> **EN:**
> Both message types follow the same structure with a role and content list. This consistency makes it easy to build conversations by alternating between user and assistant messages.

**VI:** Cả hai loại message đều tuân theo cùng một cấu trúc gồm role và danh sách content. Sự nhất quán này giúp bạn dễ dàng xây dựng các cuộc hội thoại bằng cách luân phiên giữa user message và assistant message.

> **EN:**
> The assistant message you get back from Bedrock follows the exact same format as your user message, just with a different role. This standardized structure makes it straightforward to chain multiple requests together for longer conversations.

**VI:** Assistant message bạn nhận lại từ Bedrock tuân theo chính xác cùng định dạng với user message của bạn, chỉ khác ở role. Cấu trúc chuẩn hóa này giúp việc nối tiếp nhiều request với nhau cho các cuộc hội thoại dài trở nên rất đơn giản.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_Api_Requests.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276719) *(tải từ trang bài học)*

**VI:** - [001_Api_Requests.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276719) *(tải từ trang bài học)*

> **EN:**
> - [001_Api_Requests_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276719) *(tải từ trang bài học)*

**VI:** - [001_Api_Requests_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276719) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's get our hands dirty and write out a little bit of code. In this video we're going to focus on making our first API request off to AWS Bedrock. We are going to run a model and just generate a very small amount of text. Now you'll notice that I've already created a Python notebook. I would encourage you to pause the video right here and create a notebook of your own so you can code along with me just to get some experience in making these API requests. In order to make our first request, we are going to need three different things. First, we need a client to actually access Bedrock. We're going to make this client using the Bodo3 Python module. Second, we need a model ID. This is going to be the ID of the exact model that is hosted inside of Bedrock that we actually want to run. And then finally, we also need something called a user message. This is going to be a very specially formatted object that contains some amount of text that we want to feed into the model. So back inside of my notebook, let me show you how we're going to create that client, get the model ID, and create a user message. First, I'm going to make a client using the Bodo3 module. I'm going to specifically connect to the Bedrock runtime and specify a

**VI [00:00]:** Hãy bắt tay vào thực hành và viết một chút code nhé. Trong video này, chúng ta sẽ tập trung thực hiện API request đầu tiên tới AWS Bedrock. Chúng ta sẽ chạy một model và chỉ tạo ra một đoạn văn bản rất ngắn. Bạn có thể thấy mình đã tạo sẵn một Python notebook. Mình khuyến khích bạn tạm dừng video ngay lúc này và tự tạo một notebook riêng để có thể code cùng mình, qua đó làm quen với việc thực hiện các API request này. Để gửi request đầu tiên, chúng ta sẽ cần ba thành phần khác nhau. Thứ nhất, chúng ta cần một client để thực sự truy cập vào Bedrock. Chúng ta sẽ tạo client này bằng module Python boto3. Thứ hai, chúng ta cần một model ID. Đây sẽ là ID của chính xác model được host bên trong Bedrock mà chúng ta muốn chạy. Và cuối cùng, chúng ta cũng cần một thứ gọi là user message. Đây sẽ là một object được định dạng rất đặc biệt chứa một lượng văn bản mà chúng ta muốn đưa vào model. Quay lại bên trong notebook của mình, để mình chỉ cho bạn cách tạo client đó, lấy model ID và tạo user message. Đầu tiên, mình sẽ tạo một client bằng module boto3. Cụ thể là mình sẽ kết nối tới Bedrock runtime và chỉ định một

> **EN [01:03]:** region name. In my case, I'm going to use US West 2. Next up, we need to designate our model ID, which is going to be a string. Now, unfortunately, the model ID is actually going to end up being a little bit more complex than it might seem at first glance. So let me show you a couple of diagrams, help you understand what's going on. Now, as a reminder, whenever we make a request off to Bedrock, we need to include the ID of the actual model that we want to run. And we're going to send that request off to a very specific region. In my case, I put in US-S2. But there is a really big gotcha here, something that's not super clearly outlined in the documentation, but something that you very much need to be aware of. It turns out that not every single model is hosted in every region.

**VI [01:03]:** region name. Trong trường hợp của mình, mình sẽ dùng US West 2. Tiếp theo, chúng ta cần chỉ định model ID, giá trị này sẽ là một chuỗi (string). Không may là model ID thực tế sẽ phức tạp hơn một chút so với vẻ ngoài ban đầu. Vì vậy, để mình cho bạn xem một vài sơ đồ giúp bạn hiểu chuyện gì đang diễn ra. Nhắc lại một chút, mỗi khi gửi request tới Bedrock, chúng ta cần đính kèm ID của model thực tế mà mình muốn chạy. Và chúng ta sẽ gửi request đó tới một region rất cụ thể. Trong trường hợp của mình, mình điền US West 2. Nhưng có một điểm bẫy khá lớn ở đây — một điều không được nêu quá rõ ràng trong tài liệu, nhưng bạn rất cần phải lưu ý. Hóa ra là không phải mọi model đều được host ở mọi region.

> **EN [01:44]:** So for example, US East 1 is another region in AWS. And US East 1 might not be actually running the exact model that I want to execute. So if I were to send this request into US East 1, I would probably end up getting an air message, saying something about this model just plain not being available. To fix that error, I could try to figure out which region actually is hosting the model that I'm looking for. Or, alternatively, I could try to keep track of what model is hosted in which region. But there's an easier way to solve this problem using something called an inference profile. Inference profiles are used to route requests to a different region where your chosen model is actually hosted. So as an example, we might have an inference profile that says that this particular model is guaranteed to be hosted in U.S. West 2 and U.S. East 2. Here's what the inference profile does behind the scenes. We are still going to make a request off to some particular region hosted in AWS.

**VI [01:44]:** Ví dụ, US East 1 là một region khác trong AWS. Và US East 1 có thể thực sự không chạy chính xác model mà mình muốn thực thi. Vì vậy, nếu mình gửi request này vào US East 1, nhiều khả năng mình sẽ nhận được một thông báo lỗi cho biết model này đơn giản là không khả dụng. Để khắc phục lỗi đó, mình có thể thử tìm xem region nào thực sự đang host model mà mình cần. Hoặc cách khác, mình có thể cố gắng theo dõi xem model nào được host ở region nào. Nhưng có một cách dễ hơn để giải quyết vấn đề này bằng thứ gọi là inference profile. Inference profile được dùng để định tuyến request tới một region khác nơi model bạn chọn thực sự được host. Ví dụ, chúng ta có thể có một inference profile quy định rằng model cụ thể này được đảm bảo host tại US West 2 và US East 2. Đây là những gì inference profile làm ở hậu trường: chúng ta vẫn gửi request tới một region cụ thể nào đó trên AWS.

> **EN [02:37]:** But rather than specifying a specific model ID, we're going to instead specify the ID of an inference profile. When we then send that request in, AWS is going to automatically reroute our request to another region where the model that we are looking for actually is hosted. So the reason that I mentioned that this model ID right here is a little bit tricky to understand is that it is referred to as a model ID all over the place. But in reality, we usually don't actually put in a model ID. Instead, we provide the ID of an inference profile so that we get that automatic request routing. Let me very quickly show you an example of this inside of the bedrock dashboard, just so this idea of an inference profile is super clear. So inside of my bedrock dashboard, I've gone to the model catalog on the left-hand side.

**VI [02:37]:** Nhưng thay vì chỉ định một model ID cụ thể, chúng ta sẽ chỉ định ID của một inference profile. Sau đó, khi chúng ta gửi request đó đi, AWS sẽ tự động định tuyến lại request của chúng ta sang một region khác nơi model chúng ta đang tìm thực sự được host. Lý do mình nói rằng model ID ở đây hơi khó hiểu một chút là vì nó được gọi là model ID ở khắp mọi nơi. Nhưng trên thực tế, chúng ta thường không thực sự điền vào một model ID. Thay vào đó, chúng ta cung cấp ID của một inference profile để có được tính năng tự động định tuyến request đó. Để mình cho bạn xem nhanh một ví dụ về việc này bên trong Bedrock dashboard, để ý tưởng về inference profile trở nên thật rõ ràng. Bên trong Bedrock dashboard của mình, mình đã vào mục Model catalog ở phía bên trái.

> **EN [03:21]:** I'm then going to take a look at one of the Claude series of models. Then on this page, if I scroll down a little bit, I will see right here, yes, I have a model ID. But again, this model ID is probably not what we actually want to add into our request. Instead, what we're probably going to want to use over here on the left hand side, I'll find cross region inference. And if I click on that, I'll then find the model that I'm looking for. Here we go. And then on this page, I'll find my inference profile ID. And that inference profile ID is what we want, because that's what's going to automatically route our request off to some region where our model is guaranteed to be hosted. So I'm going to take that inference profile ID, I'm going to copy it, and then put it back over here inside of my notebook and assign it to model ID. The last thing that we need to create before we make a request is our user message. Remember that this is a very specially formatted object that contains the text that we want to feed into the model. I'm going to make a variable down here called user message. It's going to be a Python dictionary with a role of user and a content that's going to be a list with another

**VI [03:21]:** Sau đó mình sẽ xem một trong các model thuộc dòng Claude. Trên trang này, nếu cuộn xuống một chút, mình sẽ thấy ngay tại đây, đúng là mình có một model ID. Nhưng một lần nữa, model ID này có lẽ không phải là thứ chúng ta thực sự muốn đưa vào request. Thay vào đó, thứ chúng ta muốn dùng nằm ở phía bên trái này: mình sẽ tìm thấy mục Cross-region inference. Và nếu nhấp vào đó, mình sẽ tìm thấy model mình đang cần. Đây rồi. Và trên trang này, mình sẽ tìm thấy inference profile ID của mình. Và inference profile ID đó chính là thứ chúng ta muốn, vì nó sẽ tự động định tuyến request của chúng ta tới một region nơi model chắc chắn được host. Vì vậy, mình sẽ lấy inference profile ID đó, sao chép nó, rồi quay lại dán vào bên trong notebook của mình và gán cho model ID. Thứ cuối cùng chúng ta cần tạo trước khi gửi request là user message. Hãy nhớ rằng đây là một object được định dạng rất đặc biệt chứa văn bản mà chúng ta muốn đưa vào model. Mình sẽ tạo một biến ở dưới đây gọi là user message. Nó sẽ là một dictionary trong Python với role là user và content là một list chứa một

> **EN [04:25]:** nested dictionary inside of it with some text. The text value is going to be whatever I want to feed into my model. So in my case, I'm going to ask the model, what's one plus one? Now, I'm going to tell you more about the structure of the user message in just a moment. But for right now, let's just focus on making a request to make sure that we can actually generate some text. To make our actual request, I'm going to go down a little bit and add in a call to client.converse. We're going to feed in our model ID and notice that the keyword argument here is model ID with a capital I. I'm also going to add in messages. That's going to be our list of messages. In this case, we only have one. It's going to be the user message that we just created. Then I'm going to make sure that I run both cells. Then I'm going to add in a new cell underneath this one and print out response. There's a lot of information inside this response, but if we look very closely, we can see that we actually do get a answer to the question that I put in, which was what is 1 plus 1? So I got an output of 1 plus 1 equals 2. So if we wanted to get just the generated text by itself, we would have to write out something like response and then look up output

**VI [04:25]:** một dictionary lồng bên trong chứa một đoạn văn bản. Giá trị text sẽ là bất cứ nội dung nào tôi muốn đưa vào model. Trong trường hợp này, tôi sẽ hỏi model: một cộng một bằng mấy? Tôi sẽ giải thích kỹ hơn về cấu trúc của user message ngay sau đây. Nhưng trước hết, hãy tập trung vào việc gửi request để đảm bảo chúng ta thực sự có thể tạo ra văn bản. Để thực hiện request, tôi sẽ cuộn xuống một chút và thêm lệnh gọi client.converse. Chúng ta sẽ truyền vào model ID, và lưu ý rằng keyword argument ở đây là model ID với chữ I viết hoa. Tôi cũng sẽ truyền thêm messages. Đây sẽ là danh sách các message của chúng ta. Trong trường hợp này, chúng ta chỉ có một message thôi, chính là user message mà chúng ta vừa tạo. Sau đó, tôi sẽ chạy cả hai cell này. Tiếp theo, tôi thêm một cell mới ở bên dưới và in ra response. Có rất nhiều thông tin trong response này, nhưng nếu nhìn kỹ, chúng ta có thể thấy mình thực sự đã nhận được câu trả lời cho câu hỏi vừa đặt ra là 1 cộng 1 bằng mấy. Kết quả trả về là 1 cộng 1 bằng 2. Vì vậy, nếu chỉ muốn lấy riêng phần văn bản được tạo ra, chúng ta cần viết kiểu như response rồi truy xuất tiếp output

> **EN [05:30]:** message. Content, zero, text. So that's going to look at the output property, look at message inside there, look at the content inside there, look at the first element inside this list, and then get our text, and that's where our generated text actually sits. So if I now run this cell again, I'll see just the generated text of 1 plus 1 equals 2. Now very quickly, I'm going to make a change to this line. I'm going to remove the content, the zero in text lookups, and then run that cell again. Now I'm going to get a dictionary that has a role of assistant and some content assigned to it. And if you look at this dictionary, it might actually look a little bit familiar. It looks rather similar to a structure we created just a moment ago, specifically the user message right here. So let me help you understand what these message things are all about and what they do for us. Messages contain the text that we want to feed into our model, and they also contain the text that eventually gets generated by the model as well. There are two different types of messages, user messages and assistant messages. So a user message is always going to contain the text that we want to feed into the model. And

**VI [05:30]:** message, content, 0, text. Cách viết này sẽ truy cập vào thuộc tính output, tìm đến message bên trong đó, tiếp tục vào content bên trong, lấy phần tử đầu tiên trong danh sách đó, rồi lấy ra text — và đó chính là nơi chứa đoạn văn bản được tạo ra. Bây giờ nếu tôi chạy lại cell này, tôi sẽ chỉ thấy mỗi đoạn văn bản kết quả là 1 cộng 1 bằng 2. Tiếp theo, tôi sẽ sửa nhanh dòng này một chút. Tôi sẽ xóa các phần truy xuất content, 0 và text đi, rồi chạy lại cell đó. Lúc này, tôi nhận được một dictionary có role là assistant và một phần content được gán kèm. Và nếu bạn nhìn vào dictionary này, có lẽ bạn sẽ thấy nó hơi quen quen. Nó khá giống với một cấu trúc mà chúng ta vừa tạo cách đây ít phút, cụ thể là user message ngay tại đây. Vậy hãy để tôi giúp bạn hiểu rõ các message này thực chất là gì và chúng có vai trò gì. Các message chứa văn bản mà chúng ta muốn đưa vào model, đồng thời cũng chứa văn bản cuối cùng được model tạo ra. Có hai loại message khác nhau: user message và assistant message. Một user message sẽ luôn chứa văn bản mà chúng ta muốn gửi vào cho model. Còn

> **EN [06:33]:** assistant messages are going to contain the text that was generated by the model itself. The structure of these two different message types are always going to be a very similar nature. The only big difference between them is that a user message will always have a role of user, and an assistant will always have a role of assistant. Both message types will always have a content property that we refer to a list. And you might be a little bit curious why there's a list there at all, why isn't it just some simple text property that tells us whatever we fed into the model or what we got out. The content property is a list because eventually we're going to see that a single message can have many different parts tied to it. For example, we might to send a message into our model that contains both an image and some amount of text as well. We would encode the image and the text as separate parts inside of this list of content items. We are not going to worry about messages with multiple content parts inside them just yet. I only mentioned it to help you understand why there's that extra little bit of syntax. Okay, so now we've made our first request successfully. Let's come back in just a moment and go into a little bit more detail.

**VI [06:33]:** assistant message sẽ chứa văn bản do chính model tạo ra. Cấu trúc của hai loại message này về bản chất luôn rất giống nhau. Điểm khác biệt lớn duy nhất giữa chúng là một user message sẽ luôn có role là user, còn assistant message sẽ luôn có role là assistant. Cả hai loại message đều luôn có một thuộc tính content trỏ tới một list (danh sách). Có thể bạn sẽ hơi thắc mắc tại sao ở đó lại phải dùng đến một list, mà không chỉ là một thuộc tính text đơn giản cho biết chúng ta đã đưa gì vào model hay nhận lại được gì. Thuộc tính content là một list bởi vì sau này chúng ta sẽ thấy một message duy nhất có thể gắn kèm nhiều phần khác nhau. Ví dụ, chúng ta có thể muốn gửi cho model một message chứa cả hình ảnh lẫn một đoạn văn bản. Khi đó, chúng ta sẽ mã hóa hình ảnh và văn bản thành các phần riêng biệt bên trong danh sách các mục content này. Chúng ta chưa cần bận tâm đến các message có nhiều phần nội dung bên trong ngay lúc này. Tôi chỉ nhắc tới điều đó để bạn hiểu tại sao lại có thêm một chút cú pháp như vậy. Vậy là chúng ta đã thực hiện thành công request đầu tiên rồi. Chúng ta sẽ quay lại ngay sau đây để đi sâu vào chi tiết hơn nhé.

# 2.7 — Temperature
**Tiêu đề (VI):** Tham số Temperature
- **Khóa học:** Claude with Amazon Bedrock · **Chương 2:** Working with the API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-amazon-bedrock/temperature
- **Bản tiếng Anh nguyên gốc:** [`07-temperature.en.md`](./07-temperature.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> def chat(messages, system=None, temperature=1.0):
>     params = {
>         "modelId": model_id,
>         "messages": messages,
>         "inferenceConfig": {"temperature": temperature}
>     }
>
>     if system:
>         params["system"] = [{"text": system}]
>
>     response = client.converse(**params)
>     return response["output"]["message"]["content"][0]["text"]
> ```

**Bản dịch ghi chú cập nhật (VI):** Đoạn mã cài đặt/model đã được cập nhật trên Claude Academy:
```python
def chat(messages, system=None, temperature=1.0):
    params = {
        "modelId": model_id,
        "messages": messages,
        "inferenceConfig": {"temperature": temperature}
    }
    
    if system:
        params["system"] = [{"text": system}]
    
    response = client.converse(**params)
    return response["output"]["message"]["content"][0]["text"]
```

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Temperature is a powerful parameter that controls how creative or deterministic Claude's responses will be. Understanding how to use it effectively can dramatically improve your AI applications.

**VI:** Temperature là một tham số mạnh mẽ giúp kiểm soát mức độ sáng tạo hay tính tất định (deterministic) trong các phản hồi của Claude. Hiểu cách sử dụng tham số này hiệu quả có thể cải thiện đáng kể các ứng dụng AI của bạn.

## How Claude Generates Text
## Cách Claude tạo văn bản

> **EN:**
> Before diving into temperature, it's helpful to understand Claude's text generation process. When you send Claude a prompt like "What do you think?", it goes through three phases:

**VI:** Trước khi đi sâu vào temperature, bạn nên hiểu sơ qua quy trình tạo văn bản của Claude. Khi bạn gửi cho Claude một prompt như "What do you think?", mô hình sẽ trải qua ba giai đoạn:

> **EN:**
> - Tokenization: Breaking your input into smaller chunks

**VI:** - Tokenization (Tách token): Chia nhỏ dữ liệu đầu vào của bạn thành các phần nhỏ hơn

> **EN:**
> - Prediction: Calculating probabilities for possible next tokens

**VI:** - Prediction (Dự đoán): Tính toán xác suất cho các token tiếp theo có thể xuất hiện

> **EN:**
> - Sampling: Selecting a token based on those probabilities

**VI:** - Sampling (Lấy mẫu): Chọn một token dựa trên các xác suất đó

> **EN:**
> In the diagram above, you can see how Claude might assign different probabilities to potential next tokens. The word "about" has a 30% chance, "would" has 20%, and so on. This process repeats for each token until the response is complete.

**VI:** Trong sơ đồ trên, bạn có thể thấy cách Claude gán các mức xác suất khác nhau cho những token tiếp theo tiềm năng. Từ "about" có xác suất 30%, "would" có 20%, v.v. Quá trình này lặp lại cho từng token cho đến khi hoàn thành phản hồi.

## What Temperature Does
## Tác dụng của Temperature

> **EN:**
> Temperature is a decimal value between 0 and 1 that directly influences these token selection probabilities. Think of it as a creativity dial:

**VI:** Temperature là một giá trị thập phân từ 0 đến 1, tác động trực tiếp đến xác suất lựa chọn các token này. Bạn có thể hình dung nó như một núm điều chỉnh độ sáng tạo:

> **EN:**
> - Low temperature (near 0): Makes the highest probability token much more likely to be selected

**VI:** - Temperature thấp (gần 0): Làm cho token có xác suất cao nhất nhiều khả năng được chọn hơn hẳn

> **EN:**
> - High temperature (near 1): Distributes probability more evenly across all possible tokens

**VI:** - Temperature cao (gần 1): Phân bổ xác suất đồng đều hơn trên tất cả các token khả dĩ

> **EN:**
> At temperature 0, Claude becomes deterministic - it will always pick the most probable token. At temperature 1, lower-probability tokens have a much better chance of being selected, leading to more creative and varied outputs.

**VI:** Ở mức temperature bằng 0, Claude trở nên tất định (deterministic) — nó sẽ luôn chọn token có xác suất cao nhất. Ở mức temperature bằng 1, các token có xác suất thấp hơn có cơ hội được chọn cao hơn nhiều, dẫn đến đầu ra sáng tạo và đa dạng hơn.

## Temperature Ranges and Use Cases
## Các khoảng Temperature và trường hợp sử dụng

> **EN:**
> Different tasks call for different temperature settings:

**VI:** Các tác vụ khác nhau đòi hỏi các mức thiết lập temperature khác nhau:

### Low Temperature (0.0 - 0.3)
### Temperature thấp (0.0 - 0.3)

> **EN:**
> - Factual responses

**VI:** - Trả lời dựa trên sự thật

> **EN:**
> - Coding assistance

**VI:** - Hỗ trợ lập trình

> **EN:**
> - Data extraction

**VI:** - Trích xuất dữ liệu

> **EN:**
> - Content moderation

**VI:** - Kiểm duyệt nội dung

### Medium Temperature (0.4 - 0.7)
### Temperature trung bình (0.4 - 0.7)

> **EN:**
> - Summarization

**VI:** - Tóm tắt nội dung

> **EN:**
> - Educational content

**VI:** - Nội dung giáo dục

> **EN:**
> - Problem-solving

**VI:** - Giải quyết vấn đề

> **EN:**
> - Creative writing with constraints

**VI:** - Viết sáng tạo có ràng buộc

### High Temperature (0.8 - 1.0)
### Temperature cao (0.8 - 1.0)

> **EN:**
> - Brainstorming

**VI:** - Brainstorming (động não tìm ý tưởng)

> **EN:**
> - Creative writing

**VI:** - Viết sáng tạo

> **EN:**
> - Marketing content

**VI:** - Nội dung marketing

> **EN:**
> - Joke generation

**VI:** - Tạo câu chuyện cười

## Setting Temperature in Code
## Thiết lập Temperature trong code

> **EN:**
> By default, Claude's temperature is set to 1.0, which means maximum creativity. You can override this by adding temperature to your inference configuration:

**VI:** Mặc định, temperature của Claude được đặt là 1.0, tương ứng với mức sáng tạo tối đa. Bạn có thể ghi đè giá trị này bằng cách thêm temperature vào cấu hình suy luận (inference configuration) của mình:

```
def chat(messages, system=None, temperature=1.0):
    params = {
        "modelId": model_id,
        "messages": messages,
        "inferenceConfig": {"temperature": temperature}
    }

    if system:
        params["system"] = [{"text": system}]

    response = client.converse(**params)
    return response["output"]["message"]["content"][0]["text"]
```

## Temperature in Practice
## Temperature trong thực tế

> **EN:**
> Here's a practical example using movie idea generation. With temperature set to the default (1.0), you might get creative responses like:

**VI:** Dưới đây là một ví dụ thực tế về việc tạo ý tưởng kịch bản phim. Khi đặt temperature ở mức mặc định (1.0), bạn có thể nhận được những phản hồi đầy sáng tạo như:

> **EN:**
> "A reclusive origami master discovers her intricate paper creations come to life at night, leading her on a magical journey to save their miniature world from a mysterious shadow creature threatening to unfold their existence."

**VI:** "Một nghệ nhân origami sống ẩn dật phát hiện ra những tác phẩm giấy tinh xảo của mình bỗng có sự sống vào ban đêm, dẫn cô bước vào hành trình kỳ diệu để giải cứu thế giới thu nhỏ của chúng khỏi một sinh vật bóng tối bí ẩn đang đe dọa xóa sổ sự tồn tại của họ."

> **EN:**
> But when you set temperature to 0.0 for the same prompt, you'll consistently get more predictable responses:

**VI:** Nhưng khi bạn đặt temperature thành 0.0 cho cùng prompt đó, bạn sẽ luôn nhận được những phản hồi dễ đoán hơn:

> **EN:**
> "A time-traveling archaeologist must prevent ancient artifacts from being stolen by a tech billionaire who's using them to build a doomsday device that harnesses their forgotten power."

**VI:** "Một nhà khảo cổ học du hành thời gian phải ngăn chặn các cổ vật bị đánh cắp bởi một tỷ phú công nghệ đang dùng chúng để chế tạo cỗ máy tận thế khai thác sức mạnh bị lãng quên của chúng."

> **EN:**
> Running the low-temperature version multiple times will produce very similar responses, often with repeated themes like "time-traveling historian" or "time-traveling archaeologist."

**VI:** Nếu chạy phiên bản temperature thấp này nhiều lần, kết quả trả về sẽ rất giống nhau, thường lặp lại các mô-típ như "nhà sử học du hành thời gian" hay "nhà khảo cổ học du hành thời gian".

## Key Takeaways
## Điểm chính cần nhớ

> **EN:**
> Temperature gives you direct control over Claude's creativity level. Use lower temperatures when you need consistent, factual responses, and higher temperatures when you want creative, varied outputs. The default temperature of 1.0 maximizes creativity, so consider lowering it for tasks requiring precision and consistency.

**VI:** Temperature cho bạn quyền kiểm soát trực tiếp mức độ sáng tạo của Claude. Hãy dùng temperature thấp hơn khi bạn cần phản hồi nhất quán, bám sát thực tế, và dùng temperature cao hơn khi muốn đầu ra sáng tạo, đa dạng. Giá trị mặc định 1.0 tối ưu cho sự sáng tạo tối đa, vì vậy hãy cân nhắc giảm xuống đối với các tác vụ đòi hỏi độ chính xác và tính nhất quán.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Earlier on, inside this course, we spoke very briefly about how Claude actually generates text. Remember, we feed some amount of text into Claude, like the words " What do you think?" Claude is then going to tokenize this text, or break it up into smaller chunks. Claude is then going to go through a prediction phase, where it decides what possible words could come next, and assign a probability to each of those different options. Finally, in the sampling phase, a token is actually chosen based upon these probabilities. So in this diagram I have on the screen, given inputs of "What do you think?" Possible next tokens might be about, wood, of, and so on, everything you see here on the right-hand side.

**VI [00:00]:** Trước đó trong khóa học này, chúng ta đã nói sơ qua về cách Claude thực sự tạo ra văn bản. Hãy nhớ rằng, khi chúng ta đưa một đoạn văn bản vào Claude, ví dụ như câu "What do you think?", Claude sẽ tiến hành tokenize đoạn văn bản này, tức là chia nhỏ nó thành các phần nhỏ hơn. Sau đó, Claude đi qua giai đoạn dự đoán, nơi nó quyết định những từ nào có thể xuất hiện tiếp theo và gán xác suất cho từng lựa chọn đó. Cuối cùng, ở giai đoạn lấy mẫu (sampling), một token thực sự được chọn dựa trên các xác suất này. Trong sơ đồ tôi hiển thị trên màn hình, với đầu vào là "What do you think?", các token tiếp theo có thể là "about", "would", "of", v.v. — tất cả những gì bạn thấy ở phía bên phải đây.

> **EN [00:40]:** Each of these gets assigned a probability, and then maybe, in this case, Claude settles on "about" as being the best possible next token. So we would end up with a phrase "What do you think about?" This entire process is then repeated to complete the sentence or complete the entire message. Now just to make sure things are really clear, the numbers I'm showing here are probabilities, the percentage chance of each token being selected. Just to make things a little bit more clear with these probabilities, I'm going to display them in a chart for the rest of this video. So still the same probability is just in a format that's easier for us to understand.

**VI [00:40]:** Mỗi token này đều được gán một xác suất, và trong trường hợp này, Claude có thể chốt chọn "about" là token tiếp theo phù hợp nhất. Khi đó chúng ta sẽ có cụm từ "What do you think about?". Toàn bộ quá trình này sau đó được lặp lại để hoàn thành câu hoặc toàn bộ thông điệp. Để làm rõ hơn nữa, các con số tôi đang hiển thị ở đây chính là xác suất — tức tỷ lệ phần trăm cơ hội mỗi token được chọn. Để dễ hình dung hơn về các xác suất này, tôi sẽ hiển thị chúng dưới dạng biểu đồ trong phần còn lại của video. Vẫn là các xác suất đó thôi, nhưng ở định dạng giúp chúng ta dễ hiểu hơn.

> **EN [01:17]:** You also notice I've kind of sorted them from left to right. There's no actual internal sorting going on. I'm just sorting them greatest to least probability, just to make this chart a little bit easier to understand. So now that we have a reminder on how Claude generates text, I want to show you one way that we can directly influence these probabilities and control which token Claude might actually decide to select. So we can control these probabilities using a parameter called "tem perature." Temperature is a decimal value between 0 and 1 that we provide when we make our model call, so whenever we call that "converse" function. Temperature is going to influence the exact distribution of probabilities.

**VI [01:17]:** Bạn cũng sẽ thấy tôi đã sắp xếp chúng từ trái sang phải. Thực tế bên trong không có bước sắp xếp nào diễn ra cả; tôi chỉ sắp xếp theo thứ tự từ xác suất cao nhất đến thấp nhất để biểu đồ này dễ theo dõi hơn một chút. Vậy là chúng ta đã ôn lại cách Claude tạo văn bản, giờ tôi muốn chỉ cho bạn một cách để tác động trực tiếp đến các xác suất này và kiểm soát xem Claude thực sự có thể chọn token nào. Chúng ta có thể điều chỉnh các xác suất này bằng một tham số gọi là "temperature". Temperature là một giá trị thập phân từ 0 đến 1 mà ta truyền vào khi gọi model, tức là mỗi khi ta gọi hàm "converse" đó. Temperature sẽ chi phối sự phân bổ chính xác của các xác suất.

> **EN [01:59]:** This is a little bit tricky to understand, so you can look at the plot or these charts I've got right here, or alternatively, I put together a quick little demo with Claude itself just to give you a better idea of what's going on. So let me show you that demo. Okay, so this is the same chart we were just looking at in that diagram a moment ago. Whenever we provide a temperature value going down to 0, so you'll see I got temperature right here, the highest probability becomes more likely to occur. So our highest probability was about, and it's going to increase all the way up to 100%. So at temperatures of 0, we start to get what we call deterministic output, where we always select the token that has the highest initial probability.

**VI [01:59]:** Khái niệm này hơi khó hình dung một chút, nên bạn có thể nhìn vào đồ thị hay các biểu đồ tôi có ngay đây, hoặc tôi cũng đã chuẩn bị sẵn một bản demo nhỏ với chính Claude để bạn dễ nắm bắt điều gì đang xảy ra hơn. Để tôi cho bạn xem bản demo đó. Được rồi, đây chính là biểu đồ chúng ta vừa xem trong sơ đồ lúc nãy. Bất cứ khi nào ta đưa giá trị temperature giảm xuống về 0 — bạn thấy thanh temperature của tôi ở ngay đây — xác suất cao nhất sẽ càng có khả năng xảy ra hơn. Token có xác suất cao nhất của chúng ta là "about", và nó sẽ tăng vọt lên tới 100%. Vì vậy ở mức temperature bằng 0, chúng ta bắt đầu thu được thứ gọi là đầu ra tất định (deterministic), nơi mô hình luôn chọn token có xác suất ban đầu cao nhất.

> **EN [02:38]:** Then as we start to increase our temperature, it increases the chances of us selecting a token that has a lower initial probability. So we go from maybe having a 0% chance of selecting "we" as the next token, all the way up to say 9%. So this is the theory behind temperature, but what does this actually mean in the real world? Well, we start to use different values of temperature, given the actual task that we're trying to complete. These are some example ranges and tasks that might fit into each sample range. For something like, say, data extraction, we really don't want a lot of randomness or a creativity. If we give Claude a big chunk of text and ask it to extract very specific pieces of information, no real creativity required there whatsoever.

**VI [02:38]:** Sau đó, khi chúng ta bắt đầu tăng temperature lên, cơ hội chọn một token có xác suất ban đầu thấp hơn sẽ tăng theo. Chẳng hạn, xác suất chọn "we" làm token tiếp theo có thể tăng từ 0% lên đến khoảng 9%. Đó là lý thuyết đằng sau temperature, nhưng trong thực tế điều này có ý nghĩa gì? Chúng ta sẽ sử dụng các giá trị temperature khác nhau tùy thuộc vào tác vụ cụ thể đang muốn hoàn thành. Đây là một số khoảng giá trị ví dụ và các tác vụ phù hợp với từng khoảng đó. Với một tác vụ như trích xuất dữ liệu chẳng hạn, chúng ta thực sự không muốn có nhiều sự ngẫu nhiên hay sáng tạo. Nếu đưa cho Claude một đoạn văn bản dài và yêu cầu trích xuất những mẩu thông tin rất cụ thể, thì ở đó hoàn toàn không cần sự sáng tạo nào cả.

> **EN [03:20]:** We just want Claude to look at the exact text we provided and pull out the most relevant information. And then on the higher temperature side, this is where we start to get more creative, and we start to see less common tokens being used. We probably are going to want to use higher temperatures anytime you 're doing any kind of really creative focus task, such as brainstorming, writing, maybe doing some really creative marketing, or something like a joke where a lot of jokes really depend upon using words in ways that are not always quite expected. Now that we have an idea of what temperature is all about, let's take a look at how we can play around with it with the bedrock API. So the first thing I want to show you is in the bedrock documentation or specifically the bedrock user guide. Inside of here, on the left hand side, I've navig ated down to Anthropic Claude models, and I'm taking a look at some documentation around Claude Sonnet.

**VI [03:20]:** Chúng ta chỉ muốn Claude xem xét chính xác văn bản đã cung cấp và rút trích ra những thông tin liên quan nhất. Ngược lại, ở phía temperature cao hơn, đây là lúc mô hình bắt đầu sáng tạo hơn và chúng ta thấy các token ít phổ biến hơn được sử dụng. Có lẽ bạn sẽ muốn dùng temperature cao bất cứ khi nào thực hiện các tác vụ thiên về sáng tạo, chẳng hạn như brainstorming, viết lách, làm nội dung marketing sáng tạo, hoặc thứ gì đó như kể chuyện cười — nơi nhiều câu đùa phụ thuộc rất nhiều vào việc dùng từ theo những cách không mấy khi ngờ tới. Giờ bạn đã hiểu temperature là gì rồi, hãy cùng xem cách chúng ta có thể thử nghiệm nó với Bedrock API. Đầu tiên, tôi muốn cho bạn xem tài liệu của Bedrock, cụ thể là hướng dẫn sử dụng Bedrock. Ở đây, ở thanh bên trái, tôi đã điều hướng xuống mục các mô hình Anthropic Claude và đang xem tài liệu về Claude Sonnet.

> **EN [04:11]:** If I do a search on this page for temperature, and then go down a little bit, I'll finally find temperature right here, so a description of this parameter, and you'll see that by default, temperature is set to one. So that means that by default, whenever we access Claude through bedrock, we're going to usually get back some really creative responses, which may or may not be good. So we might want to control this temperature value to sometimes make sure that we're getting more deterministic output for tasks like , say, data extraction, and then maybe we could adjust temperature depending upon whether we want a more creative task, like say, writing a script for a movie or something like that. So now back inside of Jupiter, I have the same notebook I was working on in the last video.

**VI [04:11]:** Nếu tôi tìm kiếm từ khóa temperature trên trang này rồi cuộn xuống một chút, cuối cùng tôi sẽ thấy mục temperature ngay đây — phần mô tả cho tham số này, và bạn sẽ thấy mặc định temperature được đặt là 1. Điều đó có nghĩa là theo mặc định, bất cứ khi nào chúng ta truy cập Claude thông qua Bedrock, ta thường sẽ nhận lại những phản hồi rất sáng tạo, điều này có thể tốt hoặc không tùy trường hợp. Vì vậy, chúng ta có thể muốn kiểm soát giá trị temperature này để đôi khi đảm bảo nhận được đầu ra mang tính tất định hơn cho các tác vụ như trích xuất dữ liệu, và rồi điều chỉnh temperature tùy theo việc ta có muốn làm một tác vụ sáng tạo hơn không, chẳng hạn như viết kịch bản phim chẳng hạn. Giờ hãy quay lại Jupyter, tôi đang mở sẵn cùng notebook mà chúng ta đã làm việc ở video trước.

> **EN [04:54]:** I have added in a new cell here, where I've made a new list of messages. I'm adding in a user message where I'm asking Claude to generate a movie idea in one sentence. I then call chat, get back some text and print it out. And before running this, let's update our chat function. So it will take in an optional temperature parameter, and we'll pass that through to our converse call. So we can adjust the creativity of our model a little bit. I'm going to go back up to the chat function right here. I'm going to add in an additional argument of temperature, and I'm going to match the default temperature value of the model itself, which is 1.0. I'm then going to pass that through this params dictionary. So I'm going to put in a new key to this of inference config. And notice that this is the word inference.

**VI [04:54]:** Ở đây tôi đã thêm một cell mới, trong đó tạo một danh sách message mới. Tôi thêm một user message yêu cầu Claude nghĩ ra một ý tưởng phim chỉ trong một câu. Sau đó tôi gọi hàm chat, nhận về đoạn văn bản và in ra. Trước khi chạy cell này, chúng ta hãy cập nhật hàm chat để nó nhận thêm một tham số temperature tùy chọn, rồi truyền giá trị đó vào lệnh gọi converse nhằm điều chỉnh đôi chút mức độ sáng tạo của mô hình. Tôi sẽ quay lại phần định nghĩa hàm chat ngay phía trên đây, thêm một tham số temperature và đặt giá trị mặc định khớp với mặc định của chính mô hình là 1.0. Tiếp theo, tôi sẽ truyền giá trị này thông qua dictionary params bằng cách thêm một key mới là inference config. Lưu ý đây là từ inference.

> **EN [05:43]:** It is not interface. So make sure you get the spelling there correct. I'll then put in a temperature of whatever temperature was passed in. And that's it. So now if I rerun that cell just to redefine chat, I'll then go back down to the cell I had added down here to generate movie ideas. And remember, now we have a default temperature of one, I'm going to leave it like that for right now. And if I run this once , I should get back a movie idea that it is at least somewhat creative. And if I read this over a reclusive origami master, this is a very creative movie idea, you can tell right away, I'll run it again. And we're definitely going to expect to get back another movie idea that is really creative. Okay, that also looks reasonable just one more. And yeah, reasonably creative.

**VI [05:43]:** Không phải interface đâu nhé, nên bạn hãy đảm bảo viết đúng chính tả từ này. Sau đó tôi gán cho temperature giá trị temperature đã được truyền vào. Thế là xong. Bây giờ, tôi chạy lại cell đó để định nghĩa lại hàm chat, rồi quay xuống cell vừa thêm ở dưới để tạo ý tưởng phim. Hãy nhớ rằng lúc này giá trị temperature mặc định đang là 1, và tạm thời tôi sẽ giữ nguyên như vậy. Khi chạy thử một lần, tôi sẽ nhận được một ý tưởng phim ít nhiều mang tính sáng tạo. Đọc qua kết quả này xem: một bậc thầy origami sống ẩn dật — bạn có thể thấy ngay đây là một ý tưởng phim rất sáng tạo. Tôi sẽ chạy lại lần nữa, và chắc chắn chúng ta cũng kỳ vọng nhận được một ý tưởng phim khác thật sự sáng tạo. Được rồi, kết quả này cũng khá ổn. Thử thêm một lần nữa nhé. Ừm, khá sáng tạo đấy.

> **EN [06:37]:** So now I'm going to add in the temperature and set it to flat zero. Now in theory, we're going to get back some ideas for movies that are a little bit less creative in nature perhaps. So if I run this, I'll see a time traveling archaeologist. Now it's kind of hard for you and I to just run this prompt a couple times and decide whether or not it is creative. But let's run this one or two more times. And I think you're going to notice a theme really quickly. Notice how this is a time traveling archaeologist. So if I run this again myself, I'm probably going to see another response here about yeah, there we go, a time traveling something related to history. I'll do it again. And I'll probably see again, a time traveling historian. So you can start to see right away that we start to get responses that are a little bit less creative and they tend to be rather similar to all other responses that we get when we feed in this identical initial prompt of generate a movie idea in one sentence. Okay, so that's temperature. Now remember, there's some general guidance

**VI [06:37]:** Bây giờ tôi sẽ truyền tham số temperature vào và đặt bằng 0 tuyệt đối. Về lý thuyết, chúng ta sẽ nhận lại những ý tưởng phim có phần ít sáng tạo hơn. Khi chạy thử, kết quả trả về là một nhà khảo cổ học du hành thời gian. Tất nhiên, chỉ chạy prompt này vài lần thì hơi khó để bạn và tôi đánh giá ngay liệu nó có sáng tạo hay không. Nhưng hãy thử chạy thêm một hoặc hai lần nữa, tôi nghĩ bạn sẽ nhanh chóng nhận ra một mô típ lặp lại. Hãy để ý kết quả vừa rồi là một nhà khảo cổ học du hành thời gian. Nếu tôi tự chạy lại lần nữa, có lẽ kết quả tiếp theo sẽ lại là... đúng như dự đoán, một nhân vật du hành thời gian liên quan đến lịch sử. Tôi chạy lại thêm lần nữa xem sao, và nhiều khả năng lại ra một sử gia du hành thời gian. Vậy là bạn có thể thấy ngay rằng câu trả lời bắt đầu bớt sáng tạo đi và có xu hướng khá giống nhau giữa các lần chạy khi chúng ta đưa vào cùng một prompt ban đầu là yêu cầu tạo một ý tưởng phim trong một câu. Được rồi, đó là cách hoạt động của temperature. Hãy nhớ rằng có một nguyên tắc chung

> **EN [07:38]:** here. Whenever we are doing tasks that require less creativity or where we want to have very deterministic output, we're going to use that lower temperature. And then whenever we have a task that requires a little bit more creativity, that's when we start to start to want to think about dialing up the creativity a little bit.

**VI [07:38]:** ở đây: bất cứ khi nào chúng ta thực hiện các tác vụ đòi hỏi ít tính sáng tạo hơn hoặc cần đầu ra mang tính tất định (deterministic) cao, chúng ta sẽ sử dụng mức temperature thấp. Ngược lại, khi gặp tác vụ cần nhiều sự sáng tạo hơn, đó là lúc bạn nên cân nhắc tăng mức độ sáng tạo lên một chút.

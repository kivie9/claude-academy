# 3.8 — Temperature
**Tiêu đề (VI):** Tham số Temperature
- **Khóa học:** Building with the Claude API · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://academy.claude.com/courses/building-with-the-claude-api/temperature
- **Bản tiếng Anh nguyên gốc:** [`08-temperature.en.md`](./08-temperature.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> This lesson works with Claude Haiku 4.5 and with the anthropic package below version 1, both set up in "Making a request". Claude 4.7 and later models return an error for any temperature other than the default of 1.0, and later versions of the package have no temperature argument. On those models, guide the output with your prompt . The effort parameter is a different control, for how much work Claude puts into a response.

**Bản dịch ghi chú cập nhật (VI):** Bài học này hoạt động với Claude Haiku 4.5 và package anthropic phiên bản dưới 1, cả hai đều được thiết lập trong bài "Making a request". Claude 4.7 và các model mới hơn sẽ trả về lỗi nếu đặt bất kỳ giá trị temperature nào khác mặc định là 1.0, và các phiên bản mới hơn của package cũng không có tham số temperature. Trên các model đó, hãy định hướng đầu ra bằng prompt của bạn. Tham số effort là một tùy chỉnh khác, dùng để kiểm soát mức độ công sức mà Claude bỏ ra cho một câu trả lời.

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Temperature is a powerful parameter that controls how predictable or creative Claude's responses will be. Understanding how to use it effectively can dramatically improve your AI applications.

**VI:** Temperature (độ ngẫu nhiên) là một tham số mạnh mẽ giúp kiểm soát mức độ dễ đoán hay sáng tạo trong các câu trả lời của Claude. Hiểu cách sử dụng tham số này hiệu quả có thể cải thiện đáng kể các ứng dụng AI của bạn.

## How Claude Generates Text
## Cách Claude tạo văn bản

> **EN:**
> Before diving into temperature, it helps to understand Claude's text generation process. When you send Claude a prompt like "What do you think?", it goes through three key steps:

**VI:** Trước khi đi sâu vào temperature, việc nắm rõ quy trình tạo văn bản của Claude sẽ rất hữu ích. Khi bạn gửi cho Claude một prompt như "What do you think?", mô hình sẽ trải qua ba bước chính:

> **EN:**
> - **Tokenization** - Breaking your input into smaller chunks

**VI:** - **Tokenization** (tách token) - Chia nhỏ dữ liệu đầu vào của bạn thành các phần nhỏ hơn

> **EN:**
> - **Prediction** - Calculating probabilities for possible next words

**VI:** - **Prediction** (dự đoán) - Tính toán xác suất cho các từ tiếp theo có thể xuất hiện

> **EN:**
> - **Sampling** - Choosing a token based on those probabilities

**VI:** - **Sampling** (lấy mẫu) - Chọn một token dựa trên các xác suất đó

> **EN:**
> In this example, Claude might assign a 30% probability to "about", 20% to "would", 10% to "of", and so on. The model then selects one token and repeats this entire process to build complete sentences.

**VI:** Trong ví dụ này, Claude có thể gán xác suất 30% cho "about", 20% cho "would", 10% cho "of", v.v. Sau đó, model sẽ chọn một token và lặp lại toàn bộ quy trình này để tạo thành các câu hoàn chỉnh.

## What Temperature Does
## Tác dụng của Temperature

> **EN:**
> Temperature is a decimal value between 0 and 1 that directly influences these selection probabilities. It's like adjusting the "creativity dial" on Claude's responses.

**VI:** Temperature là một giá trị thập phân từ 0 đến 1, tác động trực tiếp đến các xác suất lựa chọn này. Nó giống như việc điều chỉnh "núm vặn độ sáng tạo" cho các câu trả lời của Claude.

> **EN:**
> At low temperatures (near 0), Claude becomes very deterministic - it almost always picks the highest probability token. At high temperatures (near 1), Claude distributes probability more evenly across options, leading to more varied and creative outputs.

**VI:** Ở mức temperature thấp (gần 0), Claude trở nên rất nhất quán (deterministic) — hầu như luôn chọn token có xác suất cao nhất. Ở mức temperature cao (gần 1), Claude phân bổ xác suất đồng đều hơn giữa các lựa chọn, dẫn đến đầu ra đa dạng và sáng tạo hơn.

## Interactive Temperature Demo
## Demo tương tác về Temperature

> **EN:**
> You can see temperature in action with Claude's interactive demo. Watch how the probability distribution changes as you adjust the temperature slider:

**VI:** Bạn có thể quan sát cách temperature hoạt động qua bản demo tương tác của Claude. Hãy xem phân phối xác suất thay đổi như thế nào khi bạn kéo thanh trượt temperature:

> **EN:**
> At temperature 0.0, "about" gets 100% probability - completely deterministic. At temperature 1.0, probabilities spread more evenly across all possible tokens, introducing randomness and creativity.

**VI:** Ở mức temperature 0.0, "about" đạt xác suất 100% — hoàn toàn tất định. Ở mức temperature 1.0, xác suất được phân bổ đều hơn trên tất cả các token khả dĩ, tạo ra tính ngẫu nhiên và sự sáng tạo.

## Choosing the Right Temperature
## Chọn mức Temperature phù hợp

> **EN:**
> Different tasks call for different temperature ranges:

**VI:** Các tác vụ khác nhau sẽ phù hợp với các khoảng temperature khác nhau:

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

## Implementing Temperature in Code
## Triển khai Temperature trong code

> **EN:**
> Adding temperature support to your chat function is straightforward. Here's how to modify your existing function:

**VI:** Việc bổ sung hỗ trợ temperature vào hàm chat của bạn rất đơn giản. Dưới đây là cách chỉnh sửa hàm hiện có:

```
def chat(messages, system=None, temperature=1.0):
 params = {
 "model": model,
 "max_tokens": 1000,
 "messages": messages,
 "temperature": temperature
 }

 if system:
 params["system"] = system

 message = client.messages.create(**params)
 return message.content[0].text
```

> **EN:**
> The key changes are adding `temperature=1.0` as a parameter and including `"temperature": temperature` in the params dictionary.

**VI:** Những thay đổi chính là thêm `temperature=1.0` làm tham số và đưa `"temperature": temperature` vào dictionary params.

## Testing Temperature Effects
## Kiểm thử ảnh hưởng của Temperature

> **EN:**
> To see temperature in action, try generating movie ideas with different settings:

**VI:** Để thấy temperature hoạt động trong thực tế, hãy thử tạo ý tưởng phim với các thiết lập khác nhau:

```
# Low temperature - more predictable
answer = chat(messages, temperature=0.0)

# High temperature - more creative
answer = chat(messages, temperature=1.0)
```

> **EN:**
> At temperature 0.0, you might consistently get responses like "A time-traveling archaeologist must prevent ancient artifacts from being stolen." At temperature 1.0, you'll see much more variety in themes, characters, and plot elements.

**VI:** Ở mức temperature 0.0, bạn có thể nhận được các câu trả lời lặp lại khá nhất quán như "Một nhà khảo cổ học du hành thời gian phải ngăn chặn việc đánh cắp các cổ vật." Ở mức temperature 1.0, bạn sẽ thấy sự đa dạng hơn hẳn về chủ đề, nhân vật và các yếu tố cốt truyện.

## Key Takeaways
## Điểm chính cần nhớ

> **EN:**
> Remember that temperature doesn't guarantee different outputs - it just changes the probability of getting them. Even at high temperatures, Claude might occasionally produce similar responses. The key is matching your temperature choice to your specific use case:

**VI:** Hãy nhớ rằng temperature không đảm bảo sẽ luôn tạo ra các đầu ra khác nhau — nó chỉ thay đổi xác suất xuất hiện của chúng. Ngay cả ở mức temperature cao, Claude đôi khi vẫn có thể tạo ra các câu trả lời tương tự nhau. Điều quan trọng là chọn mức temperature phù hợp với trường hợp sử dụng cụ thể của bạn:

> **EN:**
> - Need consistent, factual responses? Use low temperature

**VI:** - Cần câu trả lời nhất quán, chính xác theo sự thật? Hãy dùng temperature thấp

> **EN:**
> - Want creative brainstorming? Dial up the temperature

**VI:** - Muốn brainstorming sáng tạo? Hãy tăng temperature lên

> **EN:**
> - Somewhere in between? Medium temperatures work well for most general tasks

**VI:** - Cần sự cân bằng ở giữa? Mức temperature trung bình hoạt động tốt cho hầu hết các tác vụ thông thường

> **EN:**
> Temperature is one of the most practical parameters you can adjust to fine-tune Claude's behavior for your specific needs.

**VI:** Temperature là một trong những tham số thiết thực nhất mà bạn có thể điều chỉnh để tinh chỉnh hành vi của Claude cho đúng với nhu cầu cụ thể của mình.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Earlier on inside this course, we spoke very briefly about how Claude actually generates text. Remember, we feed some amount of text into Claude, like the words, what do you think. Claude is then going to tokenize this text or break it up into smaller chunks. Claude is then going to go through a prediction phase where it decides what possible words could come next and assign a probability to each of those different options. Finally, in the sampling phase, a token is actually chosen based upon these probabilities. So in this diagram I have on the screen, given inputs of what do you think possible next tokens might be about, wood, and so on. Everything you see here on the right-hand side. Each of these gets assigned a probability. And then maybe in this case, Claude settles on about as being the best possible next token. So we would end up with a phrase, what do you think about?

**VI [00:00]:** Trước đó trong khóa học này, chúng ta đã nói rất ngắn gọn về cách Claude thực sự tạo ra văn bản. Hãy nhớ rằng, chúng ta đưa một lượng văn bản vào Claude, chẳng hạn như cụm từ "what do you think". Sau đó, Claude sẽ thực hiện tokenize văn bản này, tức là chia nhỏ nó thành các phần nhỏ hơn. Tiếp theo, Claude đi qua giai đoạn dự đoán, nơi nó xác định những từ nào có thể xuất hiện tiếp theo và gán xác suất cho từng lựa chọn đó. Cuối cùng, ở giai đoạn lấy mẫu (sampling), một token thực sự được chọn dựa trên các xác suất này. Vì vậy, trong sơ đồ tôi đang hiển thị trên màn hình, với đầu vào là "what do you think", các token tiếp theo khả dĩ có thể là "about", "would", v.v. — tất cả những gì bạn thấy ở phía bên phải đây. Mỗi token này đều được gán một xác suất. Và trong trường hợp này, có lẽ Claude chọn "about" là token tiếp theo phù hợp nhất. Nhờ đó, chúng ta sẽ có cụm từ "what do you think about?".

> **EN [00:52]:** This entire process is then repeated to complete the sentence or complete the entire message. Now just to make sure things are really clear, the numbers I'm showing here are probabilities, the percentage chance of each token being selected. And just to make things a little bit more clear with these probabilities, I'm going to display them in a chart for the rest of this video. So still the same probability is just in a format that's easier for us to understand. You also notice I've kind of sorted them from left to right. There's no actual internal sorting going on. I'm just sorting them greatest to these probability just to make this chart a little bit easier to understand. So now that we have a reminder on how Claude generates text, I want to show you one way that we can directly influence these probabilities and control which token Claude might actually decide to select.

**VI [00:52]:** Toàn bộ quy trình này sau đó được lặp lại để hoàn thành câu hoặc hoàn thành toàn bộ thông điệp. Để mọi thứ thật rõ ràng, các con số tôi đang hiển thị ở đây là xác suất — tức là tỷ lệ phần trăm cơ hội mỗi token được chọn. Và để làm rõ hơn nữa các xác suất này, tôi sẽ hiển thị chúng dưới dạng biểu đồ trong phần còn lại của video. Vẫn là những xác suất đó thôi, chỉ là ở định dạng giúp chúng ta dễ hiểu hơn. Bạn cũng sẽ nhận thấy tôi đã sắp xếp chúng từ trái sang phải. Thực tế bên trong không có quá trình sắp xếp nào diễn ra cả; tôi chỉ sắp xếp từ xác suất lớn nhất đến nhỏ nhất để biểu đồ này dễ theo dõi hơn một chút. Vậy là sau khi ôn lại cách Claude tạo văn bản, tôi muốn chỉ cho bạn một cách để chúng ta tác động trực tiếp đến các xác suất này và kiểm soát token nào Claude có thể quyết định chọn.

> **EN [01:41]:** So we can control these probabilities using a parameter called temperature. Temperature is a decimal value between 0 and 1 that we provide when we make our model call. So whenever we call that converse function, temperature is going to influence the exact distribution of probabilities. This is a little bit tricky to understand. So you can look at the plot or these charts I've got right here. Or alternatively, I put together a quick little demo with plot itself just to give you a better idea of what's going on. So let me show you that demo. Okay, so this is the same chart we were just looking at in that diagram a moment ago. Whenever we provide a temperature value going down to zero, as you'll see, I got temperature right here, the highest probability becomes more likely to occur. So our highest probability was about, and it's going to increase all the way up to 100%. So at temperatures of zero, we start to get what we call a deterministic output, where we always select the token that has the highest initial probability. Then, as we start to increase our temperature, it increases the chances of us selecting a token that has a lower initial probability.

**VI [01:41]:** Chúng ta có thể kiểm soát các xác suất này bằng một tham số gọi là temperature. Temperature là một giá trị thập phân từ 0 đến 1 mà chúng ta truyền vào khi gọi model. Vì vậy, bất cứ khi nào chúng ta gọi hàm converse đó, temperature sẽ tác động đến sự phân bổ chính xác của các xác suất. Điều này hơi khó hình dung một chút, nên bạn có thể nhìn vào đồ thị hoặc các biểu đồ tôi có ngay tại đây. Hoặc cách khác, tôi đã dựng nhanh một bản demo nhỏ ngay với chính biểu đồ đó để giúp bạn hình dung rõ hơn chuyện gì đang diễn ra. Hãy để tôi cho bạn xem bản demo đó. Được rồi, đây chính là biểu đồ chúng ta vừa xem trong sơ đồ lúc nãy. Bất cứ khi nào chúng ta đưa vào một giá trị temperature giảm dần về 0 — như bạn thấy, tôi có thanh temperature ngay đây — thì xác suất cao nhất càng có khả năng xảy ra cao hơn. Xác suất cao nhất của chúng ta là từ "about", và nó sẽ tăng dần lên đến 100%. Vì vậy, ở mức temperature bằng 0, chúng ta bắt đầu thu được thứ gọi là đầu ra tất định (deterministic), nơi chúng ta luôn chọn token có xác suất ban đầu cao nhất. Sau đó, khi chúng ta bắt đầu tăng temperature lên, cơ hội chọn phải một token có xác suất ban đầu thấp hơn cũng tăng theo.

> **EN [02:45]:** So we go from maybe having a 0% chance of selecting we as the next token, although it to say 9%. So this is the theory behind temperature, but what does this actually mean in the real world? Well, we start to use different values of temperature, given the actual task that we're trying to complete. These are some example ranges and tasks that might fit into each sample range. For something like, say, data extraction, we really don't want a lot of randomness or creativity. If we give Claude a big chunk of text and ask it to extract very specific pieces of information, no real creativity required there whatsoever. We just want Claude to look at the exact text we provided and pull out the most relevant information.

**VI [02:45]:** Nhờ đó, từ chỗ có thể có 0% cơ hội chọn "we" làm token tiếp theo, tỷ lệ này tăng lên chẳng hạn 9%. Đó là lý thuyết đằng sau temperature, nhưng điều này thực sự có ý nghĩa gì trong thực tế? Chúng ta sẽ sử dụng các giá trị temperature khác nhau tùy thuộc vào tác vụ cụ thể mà mình đang muốn hoàn thành. Đây là một vài khoảng giá trị ví dụ và các tác vụ phù hợp với từng khoảng đó. Đối với những việc như trích xuất dữ liệu chẳng hạn, chúng ta thực sự không muốn có nhiều sự ngẫu nhiên hay sáng tạo. Nếu chúng ta đưa cho Claude một đoạn văn bản dài và yêu cầu trích xuất những mẩu thông tin rất cụ thể, thì ở đây hoàn toàn không cần đến sự sáng tạo nào cả. Chúng ta chỉ muốn Claude xem xét chính xác văn bản đã cung cấp và rút ra những thông tin phù hợp nhất.

> **EN [03:25]:** And then on the higher temperature side, this is where we start to get more creative. And we start to see less common tokens being used. We probably are going to want to use higher temperatures anytime we are doing any kind of really creative focus task, such as brainstorming, writing, maybe doing some really creative marketing, or something like a joke where a lot of jokes really depend upon using words in ways that are not always quite expected. Now that we understand what temperature is all about, let's go back over to our notebook and understand how we can adjust temperature on the fly. I would like to update our chat function so that it takes in a temperature argument that we're going to pass through to our create function call. So inside of the list of arguments, I'm going to add in temperature and I'm going to default my temperature to be 1.0. So I want to fall on the more creative side of things. Then I'm going to take in that argument and add it into the Params object as temperature. And that's all we have to do to add in support for adjusting the temperature inside of our application. So now to test this out, I'm going to rerun this cell. I'm then going to go down to the next cell, and I'm going to ask

**VI [03:25]:** Và ở phía temperature cao hơn, đây là lúc mọi thứ bắt đầu trở nên sáng tạo hơn, và chúng ta bắt đầu thấy những token ít phổ biến hơn được sử dụng. Có lẽ bạn sẽ muốn dùng temperature cao hơn bất cứ khi nào thực hiện các tác vụ đòi hỏi tính sáng tạo cao, chẳng hạn như brainstorming, viết lách, làm marketing thật sáng tạo, hay viết một câu chuyện cười — vì rất nhiều câu chuyện cười dựa vào việc dùng từ ngữ theo những cách không phải lúc nào cũng đoán trước được. Bây giờ khi đã hiểu rõ temperature là gì, hãy quay lại notebook của chúng ta để xem cách điều chỉnh temperature trực tiếp. Tôi muốn cập nhật hàm chat để nó nhận thêm đối số temperature rồi truyền đối số này vào lời gọi hàm create. Vì vậy, trong danh sách tham số, tôi sẽ thêm temperature và đặt giá trị mặc định là 1.0, vì tôi muốn thiên về hướng sáng tạo hơn. Sau đó, tôi sẽ lấy đối số đó và thêm vào đối tượng Params dưới dạng temperature. Vậy là xong, đó là tất cả những gì chúng ta cần làm để hỗ trợ điều chỉnh temperature trong ứng dụng của mình. Bây giờ, để thử nghiệm điều này, tôi sẽ chạy lại cell này, rồi chuyển xuống cell tiếp theo và hỏi

> **EN [04:28]:** Claude to generate a one sentence movie idea. And initially, I'm going to provide a temperature of 0.0. So now in theory, I should be getting back movie ideas that always tend to be a little bit similar in nature. So I'm going to run this. And the first time, I'm going to get back a time-traveling archeologist. You're going to see that this is a very common pattern, at least for me. I very often, when I have a temperature of zero, get movie ideas that are about a time-traveling something. So if I run this again, I'm probably going to see another time-traveling thing. Yep, same thing. Maybe one more time. And yeah, same kind of idea, a jaded time-traveling historian. Let's now try adjusting our temperature a little bit to hopefully encourage Claude to give us some more original or creative ideas. I'm going to try adjusting my temperature up to 1.0. Now if I run this again, I hopefully will not get an idea about a jaded time traveler or something like that. And almost immediately you can see that I do. So this is something to be aware of. Just because you dial up the temperature doesn't mean you're always going to get dramatically different ideas.

**VI [04:28]:** Claude tạo một ý tưởng phim chỉ trong một câu. Ban đầu, tôi sẽ thiết lập giá trị temperature là 0.0. Vậy theo lý thuyết, tôi sẽ nhận về những ý tưởng phim có xu hướng khá giống nhau về mặt bản chất. Giờ tôi sẽ chạy thử. Lần đầu tiên, tôi nhận được ý tưởng về một nhà khảo cổ học du hành thời gian. Bạn sẽ thấy đây là một mô-típ rất phổ biến, ít nhất là đối với tôi. Khi đặt temperature bằng 0, tôi rất thường xuyên nhận được các ý tưởng phim về một nhân vật du hành thời gian nào đó. Vì vậy nếu chạy lại lần nữa, nhiều khả năng tôi sẽ lại thấy một câu chuyện du hành thời gian khác. Đúng thật, y hệt như vậy. Thử thêm một lần nữa xem sao. Và đúng thế, vẫn kiểu ý tưởng đó: một nhà sử học du hành thời gian đã chán chường với cuộc đời. Bây giờ, hãy thử điều chỉnh temperature một chút với hy vọng khuyến khích Claude đưa ra những ý tưởng mới mẻ hoặc sáng tạo hơn. Tôi sẽ thử tăng temperature lên 1.0. Lúc này nếu chạy lại, hy vọng tôi sẽ không nhận được ý tưởng về một người du hành thời gian chán đời hay đại loại thế nữa. Nhưng gần như ngay lập tức, bạn có thể thấy tôi vẫn nhận được kết quả tương tự. Vì vậy, đây là điều bạn cần lưu ý: việc tăng temperature lên không có nghĩa là lúc nào bạn cũng sẽ nhận được những ý tưởng khác biệt hoàn toàn.

> **EN [05:32]:** It just increases the chances of getting a different one. So if I run this again, I might end up seeing out more creative idea. Okay, that's definitely more creative. Nothing about time travel this time and be one more test year. And there we go, again, not about a time traveler or anything like that. All right, so that is temperature. Now remember, there's some general guidance here. Whenever we are doing tasks that require less creativity, or whenever we want to have a very deterministic output, we want to use that lower temperature value. And whenever we have a task that requires a little bit more creativity, that's when we want to start to think about dialing up the temperature a little bit.

**VI [05:32]:** Nó chỉ làm tăng khả năng nhận được một ý tưởng khác đi mà thôi. Vì thế nếu tôi chạy lại lần nữa, có thể tôi sẽ thấy một ý tưởng sáng tạo hơn. Được rồi, ý tưởng này chắc chắn sáng tạo hơn hẳn. Lần này không hề liên quan đến du hành thời gian, và hãy thử thêm một lần nữa ở đây. Và đó, một lần nữa không còn là câu chuyện về người du hành thời gian hay đại loại thế nữa. Rồi, vậy đó chính là temperature. Giờ hãy nhớ rằng chúng ta có một nguyên tắc chung ở đây: bất cứ khi nào thực hiện các tác vụ đòi hỏi ít sự sáng tạo hơn, hoặc khi muốn có đầu ra mang tính tất định (deterministic) cao, chúng ta nên dùng giá trị temperature thấp hơn. Còn bất cứ khi nào có một tác vụ đòi hỏi thêm một chút sáng tạo, đó là lúc chúng ta bắt đầu cân nhắc tăng temperature lên một chút.

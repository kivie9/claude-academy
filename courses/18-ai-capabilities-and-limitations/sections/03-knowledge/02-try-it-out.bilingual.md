# 3.2 — Try it out
**Tiêu đề (VI):** Thực hành
- **Khóa học:** AI Capabilities and Limitations · **Chương 3:** Knowledge
- **Link bài học gốc:** https://anthropic.skilljar.com/ai-capabilities-and-limitations/456454
- **Bản tiếng Anh nguyên gốc:** [`02-try-it-out.en.md`](./02-try-it-out.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

# Visualizing 1024D Space
# Trực quan hóa không gian 1024D

> **EN:**
> How multidimensional "nearness" works

**VI:** Cách hoạt động của khái niệm "độ gần" đa chiều

## The Problem with Strings
## Vấn đề với chuỗi ký tự

> **EN:**
> Search "car" and you'll find every document containing the word "car." You won't find "automobile." Or "vehicle." Or "my Civic needs new brakes."

**VI:** Tìm kiếm từ "car", bạn sẽ nhận được mọi tài liệu chứa từ "car". Bạn sẽ không tìm thấy "automobile", "vehicle", hay "my Civic needs new brakes" (chiếc Civic của tôi cần thay phanh mới).

> **EN:**
> For decades, that was search, returning results based on string similarity rather than meaning. Google continuously made incremental improvements with engineering: Synonym dictionaries mapped "car" to "automobile," Stemming rules connected "running" to "run," and click-pattern mining surfaced that people who search "NYC apartments" want the same results as "Manhattan rentals." The connections between non-matching strings had to be mapped more or less by hand.

**VI:** Trong nhiều thập kỷ, tìm kiếm hoạt động theo cách đó: trả về kết quả dựa trên sự tương đồng về chuỗi ký tự chứ không phải ý nghĩa. Google đã liên tục cải tiến dần bằng kỹ thuật: từ điển từ đồng nghĩa ánh xạ "car" với "automobile", quy tắc tách gốc từ (stemming) nối "running" với "run", và việc khai thác hành vi nhấp chuột cho thấy những người tìm "NYC apartments" (căn hộ ở NYC) muốn kết quả giống như "Manhattan rentals" (thuê nhà ở Manhattan). Mối liên hệ giữa các chuỗi không khớp nhau ít nhiều đều phải được thiết lập thủ công.

> **EN:**
> **Embeddings** challenged all of this with the idea that **meaning** could be a *place*. By converting text into coordinates, similar concepts end up near each other. This mapping of semantic space isn't manual, but rather **emergent** from training data.

**VI:** **Embeddings** (vector nhúng) đã thay đổi hoàn toàn cách tiếp cận này với ý tưởng rằng **ý nghĩa** có thể là một *vị trí*. Bằng cách chuyển đổi văn bản thành tọa độ, các khái niệm tương tự nhau sẽ nằm gần nhau. Cách ánh xạ không gian ngữ nghĩa này không hề thủ công, mà **tự hình thành** (emergent) từ dữ liệu huấn luyện.

## Encoding
## Mã hóa (Encoding)

> **EN:**
> Let's start with a simplified example.

**VI:** Hãy bắt đầu với một ví dụ đơn giản hóa.

> **EN:**
> Imagine you were to score every document in a corpus of knowledge on two dimensions: how much it relates to dinosaurs, and how much it relates to roller coasters. Documents about similar topics would end up near each other.

**VI:** Hãy tưởng tượng bạn chấm điểm mọi tài liệu trong một kho tri thức theo hai chiều: mức độ liên quan đến khủng long và mức độ liên quan đến tàu lượn siêu tốc. Những tài liệu có chủ đề tương tự nhau sẽ nằm gần nhau.

> **EN:**
> Let's start with just three sources. Place each of these where you think they belong.

**VI:** Hãy bắt đầu chỉ với ba nguồn tài liệu. Đặt từng nguồn vào vị trí mà bạn cho là phù hợp.

> **EN:**
> How much does this relate to **roller coasters**? →

**VI:** Mức độ liên quan đến **tàu lượn siêu tốc**? →

> **EN:**
> not at all
>           very
>           very
>           click to place selected item

**VI:** hoàn toàn không
          rất nhiều
          rất nhiều
          nhấp để đặt mục đã chọn

> **EN:**
> How much does this relate to **dinosaurs**? →

**VI:** Mức độ liên quan đến **khủng long**? →

> **EN:**
> Sources

**VI:** Các nguồn tài liệu

> **EN:**
> 🦕
>           A children's book about dinosaursclick to select

**VI:** 🦕
          Một cuốn sách thiếu nhi về khủng long nhấp để chọn

> **EN:**
> 🎢
>           The Velocicoaster web pageclick to select

**VI:** 🎢
          Trang web về tàu lượn Velocicoaster nhấp để chọn

> **EN:**
> 📚
>           An entire encyclopediaclick to select

**VI:** 📚
          Cả một bộ bách khoa toàn thư nhấp để chọn

> **EN:**
> You've just mapped meaning in 2D space, plotting our collection of items based on what they're about.

**VI:** Bạn vừa ánh xạ ý nghĩa trong không gian 2D, biểu diễn tập hợp các tài liệu của chúng ta dựa trên nội dung của chúng.

## Retrieval
## Truy xuất (Retrieval)

> **EN:**
> Now let's search this space.

**VI:** Bây giờ hãy tìm kiếm trong không gian này.

> **EN:**
> Plot a question on the same graph with the same axes. By mapping your question with the same logic you used to map sources, you can be sure that the nearest items will be the most relevant. Bonus feature: Use the slider to control how many get retrieved.

**VI:** Hãy đặt một câu hỏi lên cùng biểu đồ với hai trục tọa độ đó. Bằng cách ánh xạ câu hỏi theo đúng logic bạn đã dùng để ánh xạ các nguồn tài liệu, bạn có thể chắc chắn rằng những mục nằm gần nhất sẽ là những mục liên quan nhất. Tính năng bổ sung: Dùng thanh trượt để điều chỉnh số lượng nguồn được truy xuất.

> **EN:**
> Sources to retrieve (k):

**VI:** Số nguồn cần truy xuất (k):

> **EN:**
> 2

**VI:** 2

> **EN:**
> How much does this relate to **roller coasters**? →

**VI:** Mức độ liên quan đến **tàu lượn siêu tốc**? →

> **EN:**
> not at all
>           very
>           very
>           click to place the question

**VI:** hoàn toàn không
          rất nhiều
          rất nhiều
          nhấp để đặt câu hỏi

> **EN:**
> 🦕🎢📚

**VI:** 🦕🎢📚

> **EN:**
> How much does this relate to **dinosaurs**? →

**VI:** Mức độ liên quan đến **khủng long**? →

> **EN:**
> Question

**VI:** Câu hỏi

> **EN:**
> ❓ "What's the best dinosaur-themed roller coaster?"

**VI:** ❓ "Tàu lượn siêu tốc chủ đề khủng long nào hay nhất?"

> **EN:**
> click graph to place

**VI:** nhấp vào biểu đồ để đặt

> **EN:**
> That's **similarity search** in a nutshell. We plot the question and find the nearest k items. Instead of keyword matching or synonym tables, we use multi-dimensional proximity.

**VI:** Đó chính là nguyên lý cốt lõi của **tìm kiếm tương đồng** (similarity search). Chúng ta biểu diễn câu hỏi lên không gian và tìm k mục gần nhất. Thay vì khớp từ khóa hay dùng bảng từ đồng nghĩa, chúng ta sử dụng khoảng cách gần nhau trong không gian đa chiều.

> **EN:**
> Two axes is a start. But two dimensions can only capture two concepts. The real world has more than two topics, so we need more **dimensions**.

**VI:** Hai trục tọa độ là một khởi đầu tốt. Nhưng hai chiều chỉ có thể biểu diễn hai khái niệm. Thế giới thực có nhiều hơn hai chủ đề, vì vậy chúng ta cần thêm nhiều **chiều** (dimensions).

## Mor## More Dimensions
## Thêm nhiều chiều hơn

> **EN:**
> What if we added a third axis? Let's use **biology**.

**VI:** Điều gì sẽ xảy ra nếu ta thêm trục thứ ba? Hãy thử dùng chủ đề **sinh học**.

> **EN:**
> The children's book scores high (species, habitats, diets). The encyclopedia covers some. The Velocicoaster page barely mentions it.

**VI:** Cuốn sách thiếu nhi đạt điểm cao (loài, môi trường sống, chế độ ăn). Bộ bách khoa toàn thư có đề cập một phần. Còn trang web Velocicoaster hầu như không nhắc tới.

> **EN:**
> Drag to rotate.

**VI:** Kéo để xoay.

> **EN:**
> Three dimensions, three coordinates per document. The Velocicoaster page is now (0.50, 0.90, 0.05) instead of (0.50, 0.90).

**VI:** Ba chiều, mỗi tài liệu có ba tọa độ. Trang web Velocicoaster giờ đây có tọa độ là (0.50, 0.90, 0.05) thay vì (0.50, 0.90).

> **EN:**
> Now try to picture a fourth axis.

**VI:** Bây giờ hãy thử hình dung đến trục thứ tư.

> **EN:**
> Since I only exist in 3 dimensions, I personally can't 😔 but that actually doesn't matter! Each new dimension just adds another coordinate to each point and another squared term to the distance formula. The spatial representation stops working at 4D, but the math keeps working.

**VI:** Vì bản thân tôi chỉ tồn tại trong không gian 3 chiều nên tôi không thể tự hình dung được 😔 nhưng điều đó thực ra không quan trọng! Mỗi chiều mới chỉ đơn giản là thêm một tọa độ vào mỗi điểm và thêm một số hạng bình phương vào công thức tính khoảng cách. Khả năng biểu diễn trực quan trong không gian dừng lại ở 4D, nhưng toán học thì vẫn tiếp tục hoạt động.

> **EN:**
> We're going to have to push well past 4D, because real **embedding models** use around a thousand dimensions. Each document and each query becomes a point in that thousand-dimensional space. "Find the nearest documents" still means the same thing it meant on the 2D graph. It's just a longer distance calculation.

**VI:** Chúng ta sẽ phải tiến xa hơn rất nhiều so với 4D, vì các **embedding model** (mô hình nhúng) thực tế sử dụng khoảng một nghìn chiều. Mỗi tài liệu và mỗi truy vấn trở thành một điểm trong không gian nghìn chiều đó. "Tìm các tài liệu gần nhất" vẫn mang đúng ý nghĩa như trên biểu đồ 2D, chỉ là phép tính khoảng cách dài hơn mà thôi.

## Unlabeled Axes
## Các trục không nhãn

> **EN:**
> We chose the axes: dinosaurs, roller coasters, biology. But who determines which 1,024 topics make it into a real embedding model?

**VI:** Chúng ta đã tự chọn các trục: khủng long, tàu lượn siêu tốc, sinh học. Nhưng ai là người quyết định xem 1.024 chủ đề nào sẽ được đưa vào một embedding model thực tế?

> **EN:**
> In point of fact, no one decides. The meaning of each axis is emergent (meaning it just shows up in training), and more of a black box. You can't look at dimension 847 and say "that's the dinosaur axis." The dimensions don't correspond to anything a human could name.

**VI:** Thực tế là không ai quyết định cả. Ý nghĩa của từng trục tự hình thành trong quá trình huấn luyện và giống như một hộp đen. Bạn không thể nhìn vào chiều thứ 847 và nói "đó là trục khủng long". Các chiều này không tương ứng với bất kỳ khái niệm cụ thể nào mà con người có thể gọi tên.

> **EN:**
> This makes the space harder to reason about. We can't interrogate dimension 847 to understand why two texts landed near each other, or why something we expected to be close ended up far away.

**VI:** Điều này khiến việc suy luận về không gian trở nên khó khăn hơn. Chúng ta không thể kiểm tra chiều thứ 847 để hiểu tại sao hai đoạn văn bản lại nằm gần nhau, hay tại sao thứ chúng ta nghĩ lẽ ra phải gần lại nằm cách xa nhau.

## Text as Coordinates
## Văn bản dưới dạng tọa độ

> **EN:**
> So who assigns the coordinates? An **embedding model**. Any string in, a fixed-length list of numbers out.

**VI:** Vậy ai là người gán các tọa độ đó? Đó là **embedding model**. Đầu vào là bất kỳ chuỗi văn bản nào, đầu ra là một danh sách các con số có độ dài cố định.

> **EN:**
> Text
>           "work from home"

**VI:** Văn bản
          "làm việc tại nhà"

> **EN:**
> →

**VI:** →

> **EN:**
> Embedding
>           [0.23, -0.87, 0.41, ...]

**VI:** Embedding
          [0.23, -0.87, 0.41, ...]

> **EN:**
> 1,024 values

**VI:** 1.024 giá trị

> **EN:**
> Text
>           "Employees may work remotely up to two days per week with manager approval."

**VI:** Văn bản
          "Nhân viên có thể làm việc từ xa tối đa hai ngày mỗi tuần khi có sự chấp thuận của quản lý."

> **EN:**
> →

**VI:** →

> **EN:**
> Embedding
>           [0.71, 0.09, -0.33, ...]

**VI:** Embedding
          [0.71, 0.09, -0.33, ...]

> **EN:**
> 1,024 values

**VI:** 1.024 giá trị

> **EN:**
> The output is always the same length (1,024 values in our specific case, since we're using VoyageAI's embeddings model) and this is true whether the input is three words or three paragraphs. One chunk of text corresponds to one point in space. The embedding model reads the text and outputs a single **vector**.

**VI:** Đầu ra luôn có cùng độ dài (1.024 giá trị trong trường hợp cụ thể này, vì chúng ta đang sử dụng mô hình embeddings của VoyageAI) và điều này đúng bất kể đầu vào là ba từ hay ba đoạn văn. Một đoạn văn bản tương ứng với một điểm trong không gian. Embedding model đọc văn bản và xuất ra một **vector** duy nhất.

> **EN:**
> The math-eyed among you will recognize that "vector" and "coordinate set" aren't actually interchangeable, but for our purposes, it's appropriate to think of the vector as the address where this text lives relative to everything else.

**VI:** Những bạn rành toán sẽ nhận ra rằng "vector" và "tập tọa độ" thực chất không hoàn toàn thay thế cho nhau được, nhưng trong phạm vi bài học này, bạn có thể hình dung vector như địa chỉ nơi đoạn văn bản đó cư ngụ so với mọi thứ khác.

## Similarity
## Độ tương đồng

> **EN:**
> "Nearest" on our 2D graph meant straight-line distance. In practice, similarity search uses **cosine similarity** instead. Cosine similarity is just another measure of how similar two pieces of text are, based on the direction their vectors point rather than how far apart they sit.

**VI:** "Gần nhất" trên biểu đồ 2D của chúng ta có nghĩa là khoảng cách đường thẳng. Trong thực tế, tìm kiếm tương đồng sử dụng **cosine similarity** (độ tương đồng cosin) để thay thế. Cosine similarity đơn giản là một thước đo khác về mức độ giống nhau giữa hai đoạn văn bản, dựa trên hướng mà các vector trỏ tới thay vì khoảng cách giữa chúng.

> **EN:**
> Try it yourself! Pick two sources to see their cosine similarity.

**VI:** Hãy tự mình thử xem! Chọn hai nguồn tài liệu để xem độ tương đồng cosin của chúng.

> **EN:**
> Source A

**VI:** Nguồn A

> **EN:**
> ❓
>             🦕
>             🎢
>             📚

**VI:** ❓
            🦕
            🎢
            📚

> **EN:**
> ❓ Best dinosaur roller coaster?

**VI:** ❓ Tàu lượn khủng long hay nhất?

> **EN:**
> 0.420.81-0.120.330.67-0.050.28...0.59

**VI:** 0.420.81-0.120.330.67-0.050.28...0.59

> **EN:**
> Source B

**VI:** Nguồn B

> **EN:**
> ❓
>             🦕
>             🎢
>             📚

**VI:** ❓
            🦕
            🎢
            📚

> **EN:**
> 🦕 Children's dinosaur book

**VI:** 🦕 Sách thiếu nhi về khủng long

> **EN:**
> 0.850.110.63-0.220.140.71-0.08...0.33

**VI:** 0.850.110.63-0.220.140.71-0.08...0.33

> **EN:**
> Cosine similarity
>           0.2894

**VI:** Độ tương đồng cosin
          0.2894

> **EN:**
> -1 *opposite*
>             0 *unrelated*
>             1 *identical*

**VI:** -1 *trái ngược*
            0 *không liên quan*
            1 *giống hệt*

> **EN:**
> Try comparing the Velocicoaster page to the dinosaur book — their vectors point in very different directions. The encyclopedia lands somewhere in between everything, which fits, since it's a jack of all trades but a master of none.

**VI:** Hãy thử so sánh trang web Velocicoaster với cuốn sách về khủng long — hai vector của chúng trỏ theo những hướng rất khác nhau. Bộ bách khoa toàn thư nằm ở khoảng giữa mọi thứ, điều này hoàn toàn hợp lý vì nó cái gì cũng biết một chút nhưng không chuyên sâu vào lĩnh vực nào cả.

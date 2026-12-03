# 6.3 — Text embeddings
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 6:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276777
- **Bản tiếng Anh nguyên gốc:** [`03-text-embeddings.en.md`](./03-text-embeddings.en.md)
- **Video bài giảng:** Video Player - 09 - 003 - Text Embeddings.mp4
- **File phụ đề (.srt):** [`06-03-text-embeddings.en.srt`](../../transcripts/06-03-text-embeddings.en.srt)
- **Tệp đính kèm trên trang bài học:** [002_embeddings.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276777), [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276777)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> After breaking a document into chunks, the next step in a RAG pipeline is finding which chunks are most relevant to a user's question. This is fundamentally a search problem - you need to look through all your text chunks and identify the ones that relate to what the user is asking about.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Finding Relevant Chunks
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The challenge is determining which chunks are "related" to a user's question. This isn't as simple as keyword matching - you need to understand the meaning and context of both the question and the chunks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The most common solution is semantic search, which uses text embeddings to understand what each piece of text is actually about, rather than just looking for exact word matches.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What Are Text Embeddings?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A text embedding is a numerical representation of the meaning contained in some text. Think of it as converting words and sentences into a format that computers can work with mathematically.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's how it works:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - You feed text into an embedding model

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The model outputs a long list of numbers (typically 1024 numbers)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Each number represents a "score" for some quality of the input text

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The numbers range from -1 to +1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Understanding the Numbers
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Each number in an embedding is like a score for some aspect of the text. While we don't know exactly what each position represents, it's helpful to think of them as measuring different qualities.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For example, one number might score "how happy the text is" while another might measure "how much the text talks about oceans." The key point is that we don't actually know what each number represents - the embedding model learns these patterns during training, and they're not human-interpretable.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Generating Embeddings with Code
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Creating embeddings is straightforward. Here's the basic process:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
def generate_embedding(
text,
embedding_model_id="amazon.titan-embed-text-v2:0",
dimensions=1024,
normalize=True,
):
request_body = {
"inputText": text,
"dimensions": dimensions,
"normalize": normalize,
}

request_json = json.dumps(request_body)
response = client.invoke_model(
modelId=embedding_model_id,
body=request_json,
accept="application/json",
contentType="application/json",
)

response_body = json.loads(response.get("body").read())
return response_body["embedding"]
```

> **EN:**
> When you run this function on a text chunk, you get back a list of 1024 numbers that represent the semantic meaning of that text.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Note that you might need to request access to the Titan embedding model in the AWS Bedrock console. If version 2 isn't available, version 1 works just as well for learning purposes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Why Embeddings Matter for RAG
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The power of embeddings becomes clear when you realize that similar texts will have similar embedding values. This means you can mathematically compare a user's question to your document chunks and find the most semantically similar ones - even if they don't share the exact same words.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This numerical representation is what makes semantic search possible and much more effective than simple keyword matching for finding relevant context in RAG systems.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [002_embeddings.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276777) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276777) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** After extracting some number of text chunks out of a source document, the next step inside of our rag pipeline is to wait for a user to submit a question or a query or something like that. And whenever that occurs, we need to take a look at all of our different text chunks and find some number that seem to be somehow related to the user's question, so that we can add them as context into our prompt. Now, this process of finding some number of text chunks that are related to the user's question, oh, there's a lot of complexity hidden there. But when we really think about it, this truly is a search problem. We want to take the user's question and search through all of our different chunks until we find some related content and then surface those in some way.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:40]:** The most common way of implementing this inside of a rag pipeline is by implementing a system known as semantic search. Semantic search utilizes something called text embeddings to better understand what each chunk of text is all about and somehow find the chunk of text most related to the user's question. Now, we're gonna spend a decent amount of time now to focus on text embeddings and really understand what they are doing for us. So let's take a look at a couple of diagrams. A text embedding is a numerical representation of the meaning contained in some text. These text embeddings are generated by something called an embedding model. We feed text into an embedding model, such as I'm very happy today and the embedding model is going to spit out a long list of numbers.

**VI [00:40]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:23]:** That long list of numbers is our actual embedding. The numbers inside the embedding can range from negative one up to positive one. So now the question is, what do these numbers really mean? Each number inside of an embedding represents a score of some quality of the input text. Now, this is where things get a little confusing because I'm showing two conflicting ideas in this diagram. Let me break this down for you and just be super clear. In reality, we do not know what quality each number inside the embedding is actually tied to. So when I label that first number and say, "This is a score of how happy the text is," that's not entirely accurate. We simply don't know what that first number truly represents.

**VI [01:23]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:02]:** Nonetheless, it is very helpful to think of these numbers in that way. It is helpful to imagine that the first number might be one score of how happy the text is and the second is how much the text is talking about fruit, et cetera. Again, these labels are completely made up by me and we don't actually know what each number represents, but it's extremely helpful to think about embeddings in this way. So that's how you really want to picture each of these numbers. They are kind of like scores of some different qualities of the input text. Now that we have a vague idea of what embeddings are all about, let's go back over to our notebook. We're gonna try to create an embedding and get a better handle on what they are going to do for us. All right, so back over here, I've opened up a new notebook called 002 underscore embeddings.

**VI [02:02]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:44]:** Make sure you open up that notebook as well. Inside of here, at the very top, I am creating a bedrock client, just as we've done many times previously. And then a little bit further down, I've made a function called generate embedding. So this is a function that we can call, we'll pass in a bit of text, it's gonna reach out to AWS bedrock and generate embedding for us. To use it, I'm gonna go down to the bottom. And down here, the first thing I want to point out is that you do need to specify a embedding model ID. As I mentioned a moment ago, there are different embedding models out there. So we want to use a very particular one in this case.

**VI [02:44]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:22]:** It is Titan embed text V2. Now, you might not have default access to this model. If you don't, that's totally fine. You can hop onto the bedrock console and request access for it. And if you still can't even do that, you can always use version one, that is totally fine as well. For our purposes, it will work just as well as version two. Then inside the rest of the notebook, I'm gonna open up the file, report.md once again. I'm going to chunk it by section, and then I'm going to pass in the first chunk to the generate embedding function. Let's run that and see what we get back. So we get back a huge list of numbers.

**VI [03:22]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:59]:** So these are our individual embedding values. If you scroll down a little bit, you can see the list goes on for quite a while. By default, you're going to get back a list of embeddings that is 1024 elements long. So as you can see, generating embeddings is super easy and straightforward. There's truly not a lot of complexity here. So the real question that we need to understand is not really so much how do we generate an embedding, so much as it is, what do embeddings do for us? And how are they useful during the rag pipeline? Remember, we got into this entire topic when we started talking about semantic search. So we're gonna take a quick pause right here.

**VI [03:59]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:36]:** We're gonna come back in just a moment, and we're going to outline the entire rag pipeline in greater detail. And I'm going to show you where embeddings really fit into the entire process and why this idea of having a mathematical or numerical representation of some chunk of text is useful at all.

**VI [04:36]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**

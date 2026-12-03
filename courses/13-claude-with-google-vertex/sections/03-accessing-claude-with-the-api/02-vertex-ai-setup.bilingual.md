# 3.2 — Vertex AI Setup
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/307525
- **Bản tiếng Anh nguyên gốc:** [`02-vertex-ai-setup.en.md`](./02-vertex-ai-setup.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> In the next video we will be making a request to Vertex AI in order to call a Claude model. To do so, you need to go through a little bit of setup.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Step One: Ensure Anthropic models are enabled in Vertex
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - In your browser, navigate to [https://console.cloud.google.com/vertex-ai/dashboard](https://console.cloud.google.com/vertex-ai/dashboard)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - In the left hand nav, click on 'Model Garden'

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - In the 'Search models' box, enter 'Anthropic'

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Click on the model that you want to use.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Step Two: Enable the Model
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Once you've found the model you want to use, you may need to enable it. On the model information page, click the 'Enable' button

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - If you don't see an 'Enable' button then you already have access to the model

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Step Three: Install the gcloud CLI
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> If you don't already have the gcloud CLI installed, follow the directions here to install and authenticate with the CLI: [https://cloud.google.com/sdk/docs/install](https://cloud.google.com/sdk/docs/install)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Step Four: Login and set up authentication with the gcloud CLI
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> If you have not already logged in to the gcloud CLI, do so by running:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
gcloud init
gcloud auth login
```

> **EN:**
> Then, set your project ID and set your default credentials:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
gcloud config set project YOUR_PROJECT_ID
gcloud auth application-default login
```

> **EN:**
> That's it! The Anthropic SDK will automatically use these credentials when attempting to access Vertex.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**

# 3.2 — Vertex AI Setup
**Tiêu đề (VI):** Thiết lập Vertex AI
- **Khóa học:** Claude on Google Cloud · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/307525
- **Bản tiếng Anh nguyên gốc:** [`02-vertex-ai-setup.en.md`](./02-vertex-ai-setup.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> In the next video we will be making a request to Vertex AI in order to call a Claude model. To do so, you need to go through a little bit of setup.

**VI:** Trong video tiếp theo, chúng ta sẽ gửi một request tới Vertex AI để gọi một mô hình Claude. Để làm được điều đó, bạn cần thực hiện một vài bước thiết lập ban đầu.

#### Step One: Ensure Anthropic models are enabled in Vertex
#### Bước 1: Đảm bảo các mô hình Anthropic đã được bật trong Vertex

> **EN:**
> - In your browser, navigate to [https://console.cloud.google.com/vertex-ai/dashboard](https://console.cloud.google.com/vertex-ai/dashboard)

**VI:** - Trong trình duyệt, hãy truy cập [https://console.cloud.google.com/vertex-ai/dashboard](https://console.cloud.google.com/vertex-ai/dashboard)

> **EN:**
> - In the left hand nav, click on 'Model Garden'

**VI:** - Ở thanh điều hướng bên trái, nhấn vào 'Model Garden'

> **EN:**
> - In the 'Search models' box, enter 'Anthropic'

**VI:** - Trong ô 'Search models', nhập 'Anthropic'

> **EN:**
> - Click on the model that you want to use.

**VI:** - Nhấn vào mô hình bạn muốn sử dụng.

#### Step Two: Enable the Model
#### Bước 2: Bật mô hình

> **EN:**
> - Once you've found the model you want to use, you may need to enable it. On the model information page, click the 'Enable' button

**VI:** - Sau khi tìm thấy mô hình muốn sử dụng, bạn có thể cần bật mô hình đó lên. Trên trang thông tin của mô hình, hãy nhấn nút 'Enable'

> **EN:**
> - If you don't see an 'Enable' button then you already have access to the model

**VI:** - Nếu bạn không thấy nút 'Enable' nghĩa là bạn đã có quyền truy cập vào mô hình đó rồi

#### Step Three: Install the gcloud CLI
#### Bước 3: Cài đặt gcloud CLI

> **EN:**
> If you don't already have the gcloud CLI installed, follow the directions here to install and authenticate with the CLI: [https://cloud.google.com/sdk/docs/install](https://cloud.google.com/sdk/docs/install)

**VI:** Nếu bạn chưa cài đặt gcloud CLI, hãy làm theo hướng dẫn tại đây để cài đặt và xác thực với CLI: [https://cloud.google.com/sdk/docs/install](https://cloud.google.com/sdk/docs/install)

#### Step Four: Login and set up authentication with the gcloud CLI
#### Bước 4: Đăng nhập và thiết lập xác thực với gcloud CLI

> **EN:**
> If you have not already logged in to the gcloud CLI, do so by running:

**VI:** Nếu bạn chưa đăng nhập vào gcloud CLI, hãy thực hiện bằng cách chạy lệnh:

```
gcloud init
gcloud auth login
```

> **EN:**
> Then, set your project ID and set your default credentials:

**VI:** Sau đó, hãy thiết lập project ID và cấu hình thông tin xác thực (credentials) mặc định của bạn:

```
gcloud config set project YOUR_PROJECT_ID
gcloud auth application-default login
```

> **EN:**
> That's it! The Anthropic SDK will automatically use these credentials when attempting to access Vertex.

**VI:** Vậy là xong! Anthropic SDK sẽ tự động sử dụng các thông tin xác thực này khi truy cập vào Vertex.

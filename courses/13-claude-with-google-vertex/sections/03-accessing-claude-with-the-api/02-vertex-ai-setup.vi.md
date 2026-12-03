# 3.2 — Thiết lập Vertex AI

- **Khóa học:** Claude trên Google Cloud · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/307525
- **Bản tiếng Anh gốc:** [`02-vertex-ai-setup.en.md`](./02-vertex-ai-setup.en.md)

---

Trong video tiếp theo, chúng ta sẽ gửi một request tới Vertex AI để gọi một mô hình Claude. Để làm được điều đó, bạn cần thực hiện một vài bước thiết lập ban đầu.

#### Bước 1: Đảm bảo các mô hình Anthropic đã được bật trong Vertex

- Trong trình duyệt, hãy truy cập [https://console.cloud.google.com/vertex-ai/dashboard](https://console.cloud.google.com/vertex-ai/dashboard)

- Ở thanh điều hướng bên trái, nhấn vào 'Model Garden'

- Trong ô 'Search models', nhập 'Anthropic'

- Nhấn vào mô hình bạn muốn sử dụng.

#### Bước 2: Bật mô hình

- Sau khi tìm thấy mô hình muốn sử dụng, bạn có thể cần bật mô hình đó lên. Trên trang thông tin của mô hình, hãy nhấn nút 'Enable'

- Nếu bạn không thấy nút 'Enable' nghĩa là bạn đã có quyền truy cập vào mô hình đó rồi

#### Bước 3: Cài đặt gcloud CLI

Nếu bạn chưa cài đặt gcloud CLI, hãy làm theo hướng dẫn tại đây để cài đặt và xác thực với CLI: [https://cloud.google.com/sdk/docs/install](https://cloud.google.com/sdk/docs/install)

#### Bước 4: Đăng nhập và thiết lập xác thực với gcloud CLI

Nếu bạn chưa đăng nhập vào gcloud CLI, hãy thực hiện bằng cách chạy lệnh:

```
gcloud init
gcloud auth login
```

Sau đó, hãy thiết lập project ID và cấu hình thông tin xác thực (credentials) mặc định của bạn:

```
gcloud config set project YOUR_PROJECT_ID
gcloud auth application-default login
```

Vậy là xong! Anthropic SDK sẽ tự động sử dụng các thông tin xác thực này khi truy cập vào Vertex.

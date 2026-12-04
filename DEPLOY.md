# Hướng dẫn Deploy Claude Academy lên Cloudflare Workers Static Assets

Dự án được cấu hình sẵn để deploy theo mô hình tối ưu: **GitHub → Cloudflare Workers Builds → Workers Static Assets** (miễn phí, không giới hạn static request, hỗ trợ SPA routing chuẩn và tự động build khi cập nhật bài học).

---

## 1. Kiểm tra build local trước khi push

Mở terminal tại thư mục gốc `claude-academy/` và chạy:

```powershell
pnpm --dir web run build
```

*(Tùy chọn: Bạn có thể xóa hẳn file `web/public/_redirects` trước khi commit vì nó đã được vô hiệu hóa bằng comment và SPA fallback hiện do `web/wrangler.jsonc` xử lý.)*

---

## 2. Khởi tạo Git tại thư mục gốc và push lên GitHub

> **Quan trọng:** Phải khởi tạo Git ở thư mục gốc `claude-academy/` (nơi chứa cả `courses/` và `web/`), **không** `git init` riêng bên trong `web/`, vì script `web/scripts/build-data.mjs` đọc nội dung từ `../courses`.

1. Tạo một repository mới trên GitHub (để **Private** hay **Public** đều được hỗ trợ miễn phí trên Cloudflare).
2. Chạy các lệnh sau tại `e:\code\project\antigravity\claude-academy`:

```powershell
git init
git branch -M main
git add .
git commit -m "Initial commit: Claude Academy web & courses"
git remote add origin https://github.com/kivie9/claude-academy.git
git push -u origin main
```

---

## 3. Kết nối GitHub với Cloudflare Workers Builds

1. Đăng nhập **Cloudflare Dashboard** → **Compute (Workers)** → **Workers & Pages** → bấm **Create application**.
2. Chọn tab **Workers** → bấm **Import a repository** (cấp quyền GitHub App cho repository nếu là lần đầu).
3. Chọn repository vừa tạo và điền thông số **Build settings**:
   - **Project name:** `claude-academy-vn` *(khớp với `name` trong `web/wrangler.jsonc`)*
   - **Root directory:** `web`
   - **Build command:** `pnpm install && pnpm run build`
   - **Deploy command:** `npx wrangler deploy`
4. Bấm **Deploy** và chờ bản build đầu tiên hoàn tất (~30–60 giây).

---

## 4. Cấu hình Build watch paths (bắt buộc để tự deploy khi sửa `courses/`)

Vì **Root directory** đang đặt là `web`, hãy thiết lập để Cloudflare theo dõi cả thư mục khóa học:

1. Vào **Worker `claude-academy-vn` → Settings → Builds → Build watch paths**.
2. Ở mục **Include paths**, đảm bảo có đủ cả hai đường dẫn:
   - `web/*`
   - `courses/*`

Từ giờ, mỗi khi bạn thêm hoặc sửa bài học trong `courses/` rồi `git push`, Cloudflare sẽ tự động chạy lại `prebuild` (`build-data.mjs`) và cập nhật bản web mới.

---

## 5. Gắn Custom Domain

Vì domain đã nằm sẵn trên Cloudflare:

1. Vào **Worker `claude-academy-vn` → Settings → Domains & Routes → + Add → Custom domain**.
2. Nhập domain hoặc subdomain muốn sử dụng (ví dụ: `academy.yourdomain.com` hoặc `yourdomain.com`) rồi bấm **Add domain**.
3. Cloudflare sẽ tự động tạo bản ghi DNS và cấp chứng chỉ SSL (thường kích hoạt sau ~30 giây).

> **Lưu ý quan trọng:** Chỉ chọn quản lý Custom Domain ở **Cloudflare Dashboard** HOẶC khai báo `routes` trong `web/wrangler.jsonc` — không cấu hình đồng thời cả hai nơi để tránh bị ghi đè cấu hình khi deploy.
>
> Sau khi Custom Domain đã hoạt động ổn định, bạn có thể đổi `"workers_dev": false` trong `web/wrangler.jsonc` rồi push lại để tránh công cụ tìm kiếm index trùng bản `*.workers.dev`.

---

## 6. Kiểm tra sau khi deploy & Tùy chọn bảo mật

1. **Kiểm tra SPA Routing:** Truy cập trực tiếp một URL bài học sâu (ví dụ `/course/01-claude-101/...`) và nhấn **F5**. Trang phải tải lại bình thường (`200 OK`), không bị lỗi `404`.
2. **Kiểm tra Nén & Cache:** Mở **DevTools → Network**, tải lại trang và kiểm tra request `/data/catalog.json`:
   - `content-encoding`: `br` (hoặc `zstd`)
   - `cache-control`: `public, max-age=3600, stale-while-revalidate=86400`
## 7. Cấu hình Cloudflare D1 & Better Auth cho Production (Lưu & Đồng bộ tiến độ)

Nếu bạn muốn bật tính năng **Đăng ký / Đăng nhập / Đổi mật khẩu** và **Đồng bộ tiến độ học tập đa thiết bị** trên Cloudflare D1:

1. **Tạo D1 Database trên Cloudflare:**

```powershell
cd web
npx wrangler d1 create claude-academy-db
```

2. **Cập nhật `database_id`:** Copy `database_id` từ output vừa tạo và thay cho `"00000000-0000-0000-0000-000000000000"` trong `web/wrangler.jsonc`.
3. **Chạy migration lên D1 Production:**

```powershell
pnpm --dir web run db:migrate:remote
```

4. **Thiết lập `BETTER_AUTH_SECRET` cho Worker:**

```powershell
cd web
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
npx wrangler secret put BETTER_AUTH_SECRET
```

*(Nếu dùng Cloudflare Workers Builds tự động từ GitHub, bạn cũng có thể thêm biến môi trường `BETTER_AUTH_SECRET` trong **Worker → Settings → Variables and Secrets**.)*

5. **Phát triển ở máy local:**

```powershell
# Tạo file web/.dev.vars từ web/.dev.vars.example và chạy migration local:
pnpm --dir web run db:migrate:local
pnpm --dir web run build
pnpm --dir web run dev:worker
```


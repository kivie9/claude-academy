# 2.1 — Cài đặt Claude Code

- **Khóa học:** Claude Code 101 · **Chương 2:** Prompt đầu tiên của bạn
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/installing-claude-code
- **Bản tiếng Anh gốc:** [`01-installing-claude-code.en.md`](./01-installing-claude-code.en.md)

---

### Cài đặt Claude Code

Claude Code rất dễ cài đặt, dù bạn muốn sử dụng trên terminal, trên web hay trong IDE.

## Terminal

Trên **macOS, Linux hoặc WSL**, bạn dùng lệnh curl để cài đặt trọn gói chỉ trong một bước. Nếu thích Homebrew, bạn cũng có thể dùng `brew install`, nhưng lưu ý là cách này mặc định không tự động cập nhật.

Trên **Windows**, bạn có một vài lựa chọn. Trong PowerShell, hãy dùng lệnh `Invoke-RestMethod`. Trong CMD, hãy dùng lệnh curl. Ngoài ra còn có lệnh winget, nhưng cũng giống như Homebrew, cách này mặc định sẽ không tự động cập nhật.

![Terminal showing Claude Code successfully installed via curl](https://academy.claude.com/assets/media/1d77aec524053a8a70e5fd7cc1513d9a179be737f93093001ca96f1f1aaa9fa2.jpg)

Sau khi cài đặt xong, bạn có thể chạy lệnh `claude`. Nếu chưa được, hãy khởi động lại terminal. Sau đó, điều hướng vào thư mục dự án của bạn và chạy:

`claude`

Bạn sẽ đi qua một vài bước thiết lập ban đầu như chọn giao diện màu (color theme) và đăng nhập bằng tài khoản Claude (Pro, Max, Ultra, Team hoặc Enterprise) hoặc sử dụng API key. Nếu tổ chức của bạn có tài khoản Claude Enterprise, hãy nhớ chọn tùy chọn đó.

![Claude Code login method selection: subscription, API, or third-party platform](https://academy.claude.com/assets/media/6000796786763c8a1862b6cbfbcb1d7b99a61503fd9faf6c39f6e2b98d644119.jpg)

Bất kể bạn chạy `claude` trong thư mục nào, công cụ này sẽ có quyền truy cập vào thư mục đó và toàn bộ các thư mục con bên trong.

## Visual Studio Code

Mở bảng Extensions và tìm kiếm "Claude Code". Tìm extension của Anthropic có dấu tích xanh xác minh rồi nhấn Install.

Sau khi cài đặt, bạn có thể cần khởi động lại VS Code. Khi VS Code đã chạy, mở command palette bằng tổ hợp phím `Ctrl/Cmd + Shift + P` và tìm "Claude Code Open in New Tab". Bạn cũng có thể nhấp vào biểu tượng Claude nếu thấy nó hiển thị trên thanh sidebar.

![Claude Code extension page in VS Code marketplace](https://academy.claude.com/assets/media/1a09d51136d3df5f2a31fa884d575b477a6bc379401ec229abedbc9336828c25.jpg)

Extension trên VS Code mang lại trải nghiệm rất giống với terminal. Bạn cũng có thể tắt giao diện UI và sử dụng trực tiếp trải nghiệm terminal trong phần cài đặt.

## JetBrains

Cài đặt plugin Claude Code từ JetBrains Marketplace. Sau khi cài xong, hãy khởi động lại IDE. Khi mở lại, bạn sẽ thấy biểu tượng Claude. Nhấp vào đó sẽ mở ra một khung (pane) mang lại trải nghiệm terminal, hoạt động song song ngay cạnh trình soạn thảo của bạn.

![Claude Code plugin in the JetBrains Marketplace](https://academy.claude.com/assets/media/a7656728ab6cf289ed0d6a523c2f0b230053e7e69908e77675603f69da0eed2d.jpg)

## Desktop

Sau khi cài đặt và đăng nhập vào Claude Desktop, bạn sẽ thấy một tab ở phía trên có nhãn "Code". Giao diện và cảm giác sử dụng tương tự như phần chat, nhưng cho phép bạn làm việc trong một thư mục cụ thể, thay đổi quyền truy cập và thậm chí làm việc trong môi trường cloud.

![Claude Desktop Code view showing recent project folders](https://academy.claude.com/assets/media/c90ed7e7f396c11d7fa195f4fb8a624f471bb1d84131fab14e1c6d80daa2f7a4.jpg)

## Web

Trên web, bạn có thể truy cập Claude Code bằng cách vào `claude.ai/code`, hoặc nhấp vào mục "Code" trên thanh sidebar của ứng dụng chat. Phiên bản này hoạt động tương tự ứng dụng desktop, nhưng bạn chỉ làm việc được với các GitHub repository.

![Claude Code on the web at claude.ai/code with repository selection](https://academy.claude.com/assets/media/3c3609161934207b9e3aeeb18e056f878b86d589601ebd7e39bc23d094b081f1.jpg)

## Bạn nên dùng phiên bản nào?

Nếu bạn muốn luôn cập nhật những tính năng mới nhất, **terminal** là lựa chọn tốt nhất — các tính năng mới luôn được phát hành ở đây đầu tiên. Các tích hợp IDE mang lại trải nghiệm gần như tương đồng nếu bạn thích Claude Code gắn kết chặt chẽ hơn với trình soạn thảo mã nguồn của mình.

**Desktop** rất phù hợp để để Claude chạy ngầm trong khi bạn xử lý các công việc khác.

**Claude Code trên web** là một lựa chọn đáng tin cậy nếu bạn muốn làm việc từ xa trên các dự án thông qua GitHub repository.

Việc sử dụng Claude Code theo cách nào hoàn toàn tùy thuộc vào bạn.

---

## Phụ đề / Lời giảng Video

Đính chính: Danh sách các gói được nhắc đến trong video còn thiếu Ultra và Team. Phần chữ trong ngoặc vuông ở mốc 0:42 dùng để bổ sung chính xác cho nội dung trong video.

Claude Code rất dễ cài đặt, dù bạn muốn sử dụng trên terminal, trên web hay trong IDE.

Nếu bạn đang dùng macOS, Linux hoặc WSL, hãy dùng lệnh curl này để cài đặt trọn gói chỉ trong một bước. Nếu thích dùng Homebrew, bạn cũng có thể dùng brew install để cài đặt, nhưng lưu ý là cách này không hỗ trợ tính năng tự động cập nhật. Với Windows, bạn cũng có một vài cách. Trong PowerShell, hãy dùng lệnh Invoke-RestMethod. Nếu đang ở CMD, bạn cũng có thể dùng lệnh curl này. Chúng tôi cũng có lệnh winget nếu bạn muốn dùng, nhưng giống như Homebrew, cách này sẽ không tự động cập nhật.

Giờ hãy di chuyển vào thư mục dự án của bạn và chạy Claude. Bạn sẽ đi qua một vài hướng dẫn ban đầu như chọn giao diện màu (color theme) và đăng nhập bằng tài khoản Claude — có thể là gói Pro, Max, [Ultra, Team,] hoặc Enterprise. Hoặc bạn có thể dùng API key. Nếu tổ chức của bạn có tài khoản Claude Enterprise, hãy nhớ chọn tùy chọn đó. Bất kể bạn quyết định chạy Claude trong thư mục nào, công cụ này sẽ có quyền truy cập vào thư mục đó và toàn bộ các thư mục con bên trong.

Trong Visual Studio Code, mở bảng Extensions và tìm kiếm Claude Code. Bạn sẽ thấy extension do Anthropic phát hành. Hãy đảm bảo nó có dấu tích xanh xác minh và nhấn Install. Sau khi cài đặt, bạn có thể cần khởi động lại VS Code. Tiếp theo, bạn có thể mở Command Palette bằng phím Control hoặc Command + Shift + P rồi tìm "Claude Code: Open in New Tab". Bạn cũng có thể nhấp vào biểu tượng Claude nếu thấy nó hiển thị khi đang mở một file. Ngoài ra, bạn có thể tắt giao diện UI và dùng trực tiếp trải nghiệm terminal ngay trong file cấu hình settings của mình.

Đối với các IDE của JetBrains, bạn có thể cài đặt plugin Claude Code từ JetBrains Marketplace. Sau khi cài xong, hãy khởi động lại IDE. Khi mở lại, bạn sẽ thấy biểu tượng Claude. Nhấp vào đó sẽ mở ra một khung (pane) hiển thị trải nghiệm terminal và hoạt động song song cùng bạn.

Trên Claude Desktop, bạn cũng có thể chạy Claude Code. Sau khi cài đặt Claude Desktop và đăng nhập, bạn sẽ thấy một nút chuyển đổi (toggle) ở phía trên ghi chữ Code. Giao diện và cảm giác sử dụng tương tự như phần Claude Chat, nhưng cho phép bạn làm việc trong một thư mục cụ thể, thay đổi quyền truy cập và thậm chí làm việc trong môi trường cloud.

Trên web, bạn có thể truy cập Claude Code bằng cách vào claude.ai/code. Phiên bản này hoạt động rất giống ứng dụng desktop. Tuy nhiên, bạn chỉ làm việc được với các GitHub repository.

Nếu bạn muốn luôn được cập nhật đầy đủ mọi thứ mới nhất, terminal là lựa chọn tốt nhất. Các tính năng mới được phát hành ở đây nhanh nhất. Nhìn chung, bạn sẽ có trải nghiệm cực kỳ tương đồng với các tích hợp IDE nếu bạn muốn Claude Code gắn kết chặt chẽ hơn với trình soạn thảo mã nguồn yêu thích của mình. Desktop rất tuyệt để cho Claude chạy ngầm trong khi bạn thực hiện các tác vụ khác. Claude Code trên web là một lựa chọn tuyệt vời nếu bạn muốn làm việc từ xa trên một dự án thông qua GitHub repository hoặc chạy nhiều phiên làm việc song song. Bạn muốn dùng Claude Code theo cách nào là tùy ở bạn.

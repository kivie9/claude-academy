# 2.1 — Installing Claude Code
**Tiêu đề (VI):** Cài đặt Claude Code
- **Khóa học:** Claude Code 101 · **Chương 2:** Your first prompt
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/installing-claude-code
- **Bản tiếng Anh nguyên gốc:** [`01-installing-claude-code.en.md`](./01-installing-claude-code.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### Installing Claude Code
### Cài đặt Claude Code

> **EN:**
> Claude Code is simple to install whether you want to use it in your
> terminal, on the web, or in your IDE.

**VI:** Claude Code rất dễ cài đặt, dù bạn muốn sử dụng trên terminal, trên web hay trong IDE.

## Terminal
## Terminal

> **EN:**
> On **macOS, Linux, or WSL**, use the curl command to install it in one go. If you prefer Homebrew, you can also use `brew install`, but note that this method doesn't auto-update by default.

**VI:** Trên **macOS, Linux hoặc WSL**, bạn dùng lệnh curl để cài đặt trọn gói chỉ trong một bước. Nếu thích Homebrew, bạn cũng có thể dùng `brew install`, nhưng lưu ý là cách này mặc định không tự động cập nhật.

> **EN:**
> On **Windows**, there are a few options. In PowerShell, use the `Invoke-RestMethod` command. In CMD, use the curl command. There's also a winget command available, though like Homebrew, it won't auto-update by default.

**VI:** Trên **Windows**, bạn có một vài lựa chọn. Trong PowerShell, hãy dùng lệnh `Invoke-RestMethod`. Trong CMD, hãy dùng lệnh curl. Ngoài ra còn có lệnh winget, nhưng cũng giống như Homebrew, cách này mặc định sẽ không tự động cập nhật.

![Terminal showing Claude Code successfully installed via curl](https://academy.claude.com/assets/media/1d77aec524053a8a70e5fd7cc1513d9a179be737f93093001ca96f1f1aaa9fa2.jpg)

> **EN:**
> After installation, you should be able to run the `claude` command. If not, restart your terminal. Navigate to your project directory and run:

**VI:** Sau khi cài đặt xong, bạn có thể chạy lệnh `claude`. Nếu chưa được, hãy khởi động lại terminal. Sau đó, điều hướng vào thư mục dự án của bạn và chạy:

> **EN:**
> `claude`

**VI:** `claude`

> **EN:**
> You'll go through some initial setup steps like choosing your color theme and signing in with your Claude account (Pro, Max, Ultra, Team, or Enterprise) or using an API key. If your organization has a Claude Enterprise account, be sure to select that option.

**VI:** Bạn sẽ đi qua một vài bước thiết lập ban đầu như chọn giao diện màu (color theme) và đăng nhập bằng tài khoản Claude (Pro, Max, Ultra, Team hoặc Enterprise) hoặc sử dụng API key. Nếu tổ chức của bạn có tài khoản Claude Enterprise, hãy nhớ chọn tùy chọn đó.

![Claude Code login method selection: subscription, API, or third-party platform](https://academy.claude.com/assets/media/6000796786763c8a1862b6cbfbcb1d7b99a61503fd9faf6c39f6e2b98d644119.jpg)

> **EN:**
> Whatever directory you run `claude` in, it will have access to that directory and all of its subfolders.

**VI:** Bất kể bạn chạy `claude` trong thư mục nào, công cụ này sẽ có quyền truy cập vào thư mục đó và toàn bộ các thư mục con bên trong.

## Visual Studio Code
## Visual Studio Code

> **EN:**
> Open your Extensions panel and search for "Claude Code." Look for the extension by Anthropic with the blue verification check. Hit install.

**VI:** Mở bảng Extensions và tìm kiếm "Claude Code". Tìm extension của Anthropic có dấu tích xanh xác minh rồi nhấn Install.

> **EN:**
> After installation, you may need to restart VS Code. Once it's running, open the command palette with `Ctrl/Cmd + Shift + P` and search for "Claude Code Open in New Tab." You can also click the Claude logo if it's visible in your sidebar.

**VI:** Sau khi cài đặt, bạn có thể cần khởi động lại VS Code. Khi VS Code đã chạy, mở command palette bằng tổ hợp phím `Ctrl/Cmd + Shift + P` và tìm "Claude Code Open in New Tab". Bạn cũng có thể nhấp vào biểu tượng Claude nếu thấy nó hiển thị trên thanh sidebar.

![Claude Code extension page in VS Code marketplace](https://academy.claude.com/assets/media/1a09d51136d3df5f2a31fa884d575b477a6bc379401ec229abedbc9336828c25.jpg)

> **EN:**
> The VS Code extension provides a very similar experience to the terminal. You can also opt out of the UI and use the terminal experience directly in your settings.

**VI:** Extension trên VS Code mang lại trải nghiệm rất giống với terminal. Bạn cũng có thể tắt giao diện UI và sử dụng trực tiếp trải nghiệm terminal trong phần cài đặt.

## JetBrains
## JetBrains

> **EN:**
> Install the Claude Code plugin from the JetBrains Marketplace. After installation, restart your IDE. When you reopen it, you'll see the Claude logo. Clicking it opens a pane with the terminal experience that works alongside your editor.

**VI:** Cài đặt plugin Claude Code từ JetBrains Marketplace. Sau khi cài xong, hãy khởi động lại IDE. Khi mở lại, bạn sẽ thấy biểu tượng Claude. Nhấp vào đó sẽ mở ra một khung (pane) mang lại trải nghiệm terminal, hoạt động song song ngay cạnh trình soạn thảo của bạn.

![Claude Code plugin in the JetBrains Marketplace](https://academy.claude.com/assets/media/a7656728ab6cf289ed0d6a523c2f0b230053e7e69908e77675603f69da0eed2d.jpg)

## Desktop
## Desktop

> **EN:**
> After installing and signing into Claude Desktop, you'll see a tab at the top labeled "Code." The look and feel is similar to the chat side of things, but it lets you work in a specific folder, change permissions, and even work in a cloud environment.

**VI:** Sau khi cài đặt và đăng nhập vào Claude Desktop, bạn sẽ thấy một tab ở phía trên có nhãn "Code". Giao diện và cảm giác sử dụng tương tự như phần chat, nhưng cho phép bạn làm việc trong một thư mục cụ thể, thay đổi quyền truy cập và thậm chí làm việc trong môi trường cloud.

![Claude Desktop Code view showing recent project folders](https://academy.claude.com/assets/media/c90ed7e7f396c11d7fa195f4fb8a624f471bb1d84131fab14e1c6d80daa2f7a4.jpg)

## Web
## Web

> **EN:**
> On the web, access Claude Code by going to `claude.ai/code`, or by clicking the "Code" label in the sidebar of the chat app. This works similarly to the desktop app, but you're restricted to GitHub repositories.

**VI:** Trên web, bạn có thể truy cập Claude Code bằng cách vào `claude.ai/code`, hoặc nhấp vào mục "Code" trên thanh sidebar của ứng dụng chat. Phiên bản này hoạt động tương tự ứng dụng desktop, nhưng bạn chỉ làm việc được với các GitHub repository.

![Claude Code on the web at claude.ai/code with repository selection](https://academy.claude.com/assets/media/3c3609161934207b9e3aeeb18e056f878b86d589601ebd7e39bc23d094b081f1.jpg)

## Which One Should I Use?
## Bạn nên dùng phiên bản nào?

> **EN:**
> If you want to stay on the cutting edge, the **terminal** is your best bet — features ship there first. The IDE integrations offer a nearly identical experience if you prefer Claude Code to feel more intertwined with your code editor.

**VI:** Nếu bạn muốn luôn cập nhật những tính năng mới nhất, **terminal** là lựa chọn tốt nhất — các tính năng mới luôn được phát hành ở đây đầu tiên. Các tích hợp IDE mang lại trải nghiệm gần như tương đồng nếu bạn thích Claude Code gắn kết chặt chẽ hơn với trình soạn thảo mã nguồn của mình.

> **EN:**
> **Desktop** is great for letting Claude run in the background while you handle other tasks.

**VI:** **Desktop** rất phù hợp để để Claude chạy ngầm trong khi bạn xử lý các công việc khác.

> **EN:**
> **Claude Code on the web** is a solid option if you want to remotely work on projects through a GitHub repository.

**VI:** **Claude Code trên web** là một lựa chọn đáng tin cậy nếu bạn muốn làm việc từ xa trên các dự án thông qua GitHub repository.

> **EN:**
> However you want to use Claude Code is up to you.

**VI:** Việc sử dụng Claude Code theo cách nào hoàn toàn tùy thuộc vào bạn.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Correction: The video's list of plans leaves out Ultra and Team. The words in brackets, at 0:42, correct what the video says.

**VI:** Đính chính: Danh sách các gói được nhắc đến trong video còn thiếu Ultra và Team. Phần chữ trong ngoặc vuông ở mốc 0:42 dùng để bổ sung chính xác cho nội dung trong video.

> **EN:** Claude Code is simple to install whether you want to use it in your terminal, the web, or your IDE.

**VI:** Claude Code rất dễ cài đặt, dù bạn muốn sử dụng trên terminal, trên web hay trong IDE.

> **EN:** If you're on macOS, Linux, or WSL, use this curl command to install it in one go. If you prefer to use Homebrew, you can also use brew install to install it, but note that this doesn't have auto-update capabilities. For Windows, there's also a couple ways. In PowerShell, use the Invoke-RestMethod command. If you're on CMD, you can also use this curl command. We also have a winget command as well if you'd prefer, but just like Homebrew, it won't auto-update.

**VI:** Nếu bạn đang dùng macOS, Linux hoặc WSL, hãy dùng lệnh curl này để cài đặt trọn gói chỉ trong một bước. Nếu thích dùng Homebrew, bạn cũng có thể dùng brew install để cài đặt, nhưng lưu ý là cách này không hỗ trợ tính năng tự động cập nhật. Với Windows, bạn cũng có một vài cách. Trong PowerShell, hãy dùng lệnh Invoke-RestMethod. Nếu đang ở CMD, bạn cũng có thể dùng lệnh curl này. Chúng tôi cũng có lệnh winget nếu bạn muốn dùng, nhưng giống như Homebrew, cách này sẽ không tự động cập nhật.

> **EN:** Now go to your project directory and run Claude. You will go through some initial instructions like choosing your color theme and signing in with your Claude account, which could be the Pro, Max, [Ultra, Team,] or Enterprise. Or you can use an API key. If your organization has a Claude Enterprise account, be sure to select that option. Whatever directory you decide to run Claude in, it will have access to that directory and all of its subfolders.

**VI:** Giờ hãy di chuyển vào thư mục dự án của bạn và chạy Claude. Bạn sẽ đi qua một vài hướng dẫn ban đầu như chọn giao diện màu (color theme) và đăng nhập bằng tài khoản Claude — có thể là gói Pro, Max, [Ultra, Team,] hoặc Enterprise. Hoặc bạn có thể dùng API key. Nếu tổ chức của bạn có tài khoản Claude Enterprise, hãy nhớ chọn tùy chọn đó. Bất kể bạn quyết định chạy Claude trong thư mục nào, công cụ này sẽ có quyền truy cập vào thư mục đó và toàn bộ các thư mục con bên trong.

> **EN:** In Visual Studio Code, open up your extensions panel and search for Claude Code. You will see the extension by Anthropic. Make sure it has the blue check and hit Install. After installation, you might need to restart VS Code. After that, you can open up the Command Palette with Control or Command and Shift and P and search "Claude Code: Open in New Tab". You can also click on the Claude logo if you see it when a file is open. You can also opt out of the UI and just use the terminal experience directly in your settings file.

**VI:** Trong Visual Studio Code, mở bảng Extensions và tìm kiếm Claude Code. Bạn sẽ thấy extension do Anthropic phát hành. Hãy đảm bảo nó có dấu tích xanh xác minh và nhấn Install. Sau khi cài đặt, bạn có thể cần khởi động lại VS Code. Tiếp theo, bạn có thể mở Command Palette bằng phím Control hoặc Command + Shift + P rồi tìm "Claude Code: Open in New Tab". Bạn cũng có thể nhấp vào biểu tượng Claude nếu thấy nó hiển thị khi đang mở một file. Ngoài ra, bạn có thể tắt giao diện UI và dùng trực tiếp trải nghiệm terminal ngay trong file cấu hình settings của mình.

> **EN:** For JetBrains IDEs, you can install the Claude Code plugin from the JetBrains Marketplace. Once you install, restart your IDE. And when you reopen, you'll see the Claude logo. This will open up a pane where you can see the terminal experience. And this will work alongside you.

**VI:** Đối với các IDE của JetBrains, bạn có thể cài đặt plugin Claude Code từ JetBrains Marketplace. Sau khi cài xong, hãy khởi động lại IDE. Khi mở lại, bạn sẽ thấy biểu tượng Claude. Nhấp vào đó sẽ mở ra một khung (pane) hiển thị trải nghiệm terminal và hoạt động song song cùng bạn.

> **EN:** On Claude Desktop, you can also run Claude Code. After you installed Claude Desktop and signed in, you will see a toggle at the top that says Code. The look and feel is similar to Claude Chat side of things, but allows you to work in a specific folder, change permissions, and even work in a cloud environment.

**VI:** Trên Claude Desktop, bạn cũng có thể chạy Claude Code. Sau khi cài đặt Claude Desktop và đăng nhập, bạn sẽ thấy một nút chuyển đổi (toggle) ở phía trên ghi chữ Code. Giao diện và cảm giác sử dụng tương tự như phần Claude Chat, nhưng cho phép bạn làm việc trong một thư mục cụ thể, thay đổi quyền truy cập và thậm chí làm việc trong môi trường cloud.

> **EN:** On the web, you can access Claude Code by going to claude.ai/code. This works very similar to the desktop app. However, you're restricted to GitHub repositories only.

**VI:** Trên web, bạn có thể truy cập Claude Code bằng cách vào claude.ai/code. Phiên bản này hoạt động rất giống ứng dụng desktop. Tuy nhiên, bạn chỉ làm việc được với các GitHub repository.

> **EN:** If you want to constantly keep up to date with everything, the terminal is the best bet. Features ship there the fastest. For the most part, you'll have extremely similar experiences with the IDE integrations if you'd like Claude Code to feel more intertwined with your favorite code editor. Desktop is great for letting Claude run in the background while you run other tasks. Claude Code on the web is a great option if you want to remotely work on a project through a GitHub repository or have multiple sessions work in parallel. However you want to use Claude Code, it's up to you.

**VI:** Nếu bạn muốn luôn được cập nhật đầy đủ mọi thứ mới nhất, terminal là lựa chọn tốt nhất. Các tính năng mới được phát hành ở đây nhanh nhất. Nhìn chung, bạn sẽ có trải nghiệm cực kỳ tương đồng với các tích hợp IDE nếu bạn muốn Claude Code gắn kết chặt chẽ hơn với trình soạn thảo mã nguồn yêu thích của mình. Desktop rất tuyệt để cho Claude chạy ngầm trong khi bạn thực hiện các tác vụ khác. Claude Code trên web là một lựa chọn tuyệt vời nếu bạn muốn làm việc từ xa trên một dự án thông qua GitHub repository hoặc chạy nhiều phiên làm việc song song. Bạn muốn dùng Claude Code theo cách nào là tùy ở bạn.

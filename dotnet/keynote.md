---
sidebar_position: 1
draft: true
tags: [AIDriven, AgenticArchitectures, Composability, AutonomousEnterpriseOperation]
---

## QUY TRÌNH BIÊN DỊCH (COMPILATION PROCESS)

### a. Các bước biên dịch

1. **C# Compiler (.NET Compiler Platform (Roslyn)`csc.exe`)**
    - Dịch source `.cs` → **IL (Intermediate Language)** + Metadata. → A**ssembly** (`.exe` hoặc `.dll`).
2. **IL (Intermediate Language)**
    - Là ngôn ngữ trung gian của .NET. Không phụ thuộc vào hệ điều hành hoặc kiến trúc CPU.
3. **Metadata**
    - Lưu trữ thông tin về class, namespace, phương thức, thuộc tính… CLR (Common Language Runtime) dùng Metadata để quản lý và thực thi.

### b. Vai trò của CLR

- **CLR (Common Language Runtime)** là môi trường chạy của .NET.
- Chịu trách nhiệm:
    - Nạp assembly.
    - Kiểm tra bảo mật.
    - Quản lý bộ nhớ (Garbage Collection).
    - Xử lý ngoại lệ (Exception Handling).
    - Quản lý thread và đồng bộ.

### c. JIT (Just-In-Time Compilation)/ RyuJIT

- Khi chạy, CLR dùng **JIT compiler** sẽ dịch từng đoạn IL thành mã máy thực tế. Các phương thức chỉ được JIT khi lần đầu gọi → giúp tiết kiệm thời gian biên dịch. Sau khi dịch, mã máy có thể được cache để lần sau chạy nhanh hơn.

### d. Các kiểu biên dịch

1. **RyuJIT** (hiện tại JIT mặc định của .NET Core/.NET 5+)
Khi chạy, CLR dùng **JIT** để dịch IL → mã máy.
Ưu điểm: chỉ dịch phần code nào được chạy → tiết kiệm thời gian khởi động.
Nhược điểm: lần đầu chạy method sẽ hơi chậm vì phải JIT.
2. **ReadyToRun (R2R) / Crossgen**
Khi publish (`dotnet publish /p:PublishReadyToRun=true`), code IL được **biên dịch trước một phần** sang native code.
Giúp ứng dụng ASP.NET Core **khởi động nhanh hơn** (vì ít JIT hơn).
Nhược: file lớn hơn.
3. **AOT (Ahead-Of-Time) Compilation – Native AOT**
Biên dịch toàn bộ IL → mã máy native **ngay từ lúc publish**.
Tạo ra executable chạy mà **không cần JIT và gần như không cần CLR**.
Ưu điểm: chạy rất nhanh, khởi động nhanh, phù hợp microservices / serverless.
Nhược điểm: ít linh hoạt, build lâu hơn, chưa hỗ trợ tất cả thư viện.

## ĐÓNG GÓI (PACKAGING)

### a. Đóng gói cơ bản

- Khi biên dịch, các file `.cs` trong **project** sẽ được biên dịch thành:
    - **.exe** (nếu project là ứng dụng console, WinForms, WPF).
    - **.dll** (nếu project là thư viện hoặc ASP.NET Core web app).
- Các file phụ thuộc (dependency) cũng có thể đi kèm, ví dụ các file `.dll` của NuGet packages.

### b. Các hình thức đóng gói phổ biến

1. **Assembly** (mặc định)
    - Output cơ bản của project: `.exe` hoặc `.dll`. Được sử dụng trực tiếp khi chạy hoặc tham chiếu từ project khác.
2. **NuGet Package (.nupkg)**
    - Nếu viết thư viện dùng chung, có thể đóng gói thành package để đưa lên **NuGet Gallery**.
3. **Framework-dependent deployment**
    - Chỉ đóng gói file chương trình (`.dll`, `.exe`) mà không kèm .NET runtime. Máy đích phải cài .NET runtime sẵn.
4. **Self-contained deployment**
    - Đóng gói cả chương trình + runtime .NET. Tạo ra bộ file lớn hơn, nhưng chạy trên máy không cần cài .NET.
5. **Single-file executable**
    - .NET Core 3.1+ và .NET 5+ hỗ trợ gom toàn bộ (code + runtime) vào **một file .exe duy nhất**. Dễ triển khai, chỉ cần copy một file là chạy.

## CÀI ĐẶT (DEPLOYMENT)

### a. Đối với ứng dụng console / desktop

- Có thể **copy trực tiếp file .exe + các DLL phụ thuộc** sang máy đích. Nếu build dạng **self-contained** hoặc **single-file**, chỉ cần duy nhất 1 file `.exe`.

### b. Đối với ứng dụng web (ASP.NET Core)

- Có 2 cách chính:
    1. **Host trên IIS** (Windows): publish project rồi cấu hình IIS để chạy.
    2. **Kestrel + Reverse Proxy** (Linux/Windows): chạy web server Kestrel, proxy qua Nginx hoặc Apache.

### c. Đối với phần mềm cần bộ cài

- Có thể tạo **installer**:
    - **ClickOnce**: tạo bộ cài đặt và cập nhật tự động cho ứng dụng desktop.
    - **MSI / Setup Project**: dùng để build file cài đặt truyền thống trên Windows.

### d. Cài đặt đa nền tảng

- Với .NET 5/6/7+, có thể build cho **Windows, Linux, macOS**.
- Hỗ trợ **Docker** → gói ứng dụng vào container để triển khai nhanh chóng trên cloud/server.

## QUY TRÌNH CHẠY (EXECUTION PROCESS)

1. **Người dùng chạy ứng dụng**
    - Double click `.exe` (desktop) hoặc khởi động web server (ASP.NET).
2. **CLR khởi động**
    - Nạp assembly vào bộ nhớ.
    - Đọc metadata để hiểu cấu trúc chương trình.
    - Kiểm tra quyền truy cập, version, tính hợp lệ.
3. **JIT Compiler hoạt động**
    - Khi một method lần đầu được gọi, JIT dịch IL → mã máy CPU.
    - Mã máy này được lưu trong RAM, lần sau gọi lại thì chạy trực tiếp.
4. **Thực thi chương trình**
    - CLR quản lý việc gọi hàm, tạo object, cấp phát bộ nhớ.
    - Garbage Collector tự động thu hồi bộ nhớ khi object không còn được tham chiếu.
    - Exception được CLR xử lý qua cơ chế try-catch-finally.
5. **Kết thúc chương trình**
    - CLR thu hồi toàn bộ tài nguyên.
    - Trả quyền điều khiển lại cho hệ điều hành.
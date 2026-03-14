document
  .getElementById("registerForm")
  .addEventListener("submit", function (event) {
    event.preventDefault(); // Ngăn form reload trang

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const errorMessage = document.getElementById("errorMessage");

    // Reset thông báo lỗi
    errorMessage.textContent = "";

    // Kiểm tra dữ liệu
    if (username.length < 3) {
      errorMessage.textContent = "Tên đăng nhập phải có ít nhất 3 ký tự.";
      return;
    }

    if (!email.includes("@")) {
      errorMessage.textContent = "Email không hợp lệ.";
      return;
    }

    if (password.length < 6) {
      errorMessage.textContent = "Mật khẩu phải có ít nhất 6 ký tự.";
      return;
    }

    if (password !== confirmPassword) {
      errorMessage.textContent = "Mật khẩu xác nhận không khớp.";
      return;
    }

    // Nếu hợp lệ
    alert("Đăng ký thành công!\nTên: " + username + "\nEmail: " + email);

    // Có thể gửi dữ liệu lên server bằng fetch hoặc AJAX
    // fetch("/register", { method: "POST", body: JSON.stringify({username, email, password}) })
  });

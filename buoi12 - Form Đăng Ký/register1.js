document.addEventListener("DOMContentLoaded", function () {
  const registerFormForm = document.getElementById("registerForm");
  const errorMessage = document.getElementById("errorMessage");

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Bước 1: Lấy danh sách người dùng từ Local Storage
    const userLists = JSON.parse(localStorage.getItem("userLists")) || [];

    // Bước 2: Lấy thông tin người dùng nhập vào
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    // Bước 3: Kiểm tra thông tin ban đầu
    if (!username || !password) {
      errorMessage.textContent = "Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.";
      return;
    }

    // Bước 4: Kiểm tra username và password có khớp không
    const matchedUser = userLists.find(
      (user) => user.username === username && user.password === password
    );

    if (matchedUser) {
      // Bước 5: Nếu khớp, lưu trạng thái đăng nhập và chuyển hướng
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUser", JSON.stringify(matchedUser));
      window.location.href = "dashboard.html";
    } else {
      // Nếu không khớp, thông báo lỗi
      errorMessage.textContent = "Thông tin đăng nhập không hợp lệ. Vui lòng kiểm tra lại.";
    }
  });
});
document.getElementById("btnRegister").addEventListener("click", function () {
  const email = document.getElementById("email").value.trim();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const rePassword = document.getElementById("rePassword").value;

  // 1. Kiểm tra bắt buộc nhập
  if (!email || !username || !password || !rePassword) {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  // 2. Kiểm tra định dạng email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Email không đúng định dạng!");
    return;
  }

  // 3. Kiểm tra mật khẩu mạnh
  // - Ít nhất 6 ký tự
  // - Ít nhất 1 chữ hoa
  // - Ít nhất 1 chữ thường
  // - Ít nhất 1 số
  // - Ít nhất 1 ký tự đặc biệt
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/;

  if (!passwordRegex.test(password)) {
    alert(
      "Mật khẩu phải có ít nhất 6 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt!",
    );
    return;
  }

  // 4. Kiểm tra nhập lại mật khẩu
  if (password !== rePassword) {
    alert("Mật khẩu nhập lại không khớp!");
    return;
  }

  // 5. Thành công
  alert("Đăng ký thành công 🎉");
});

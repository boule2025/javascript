/**
 * Ý tưởng:
 *
 * Làm 1 trang đăng nhập, gồm:
 *  + h1 chứa tiêu đề trang
 *  + 1 ô input để nhập username
 *  + 1 ô input để nhập mật khẩu
 *  + 1 button để bấm vào đăng nhập
 *
 * Yêu cầu:
 *
 *  1. Username là "admin" và password là "123" thì thông báo đăng nhập thành công
 * ngược lại thì thông báo "Đăng nhập thất bại. Vui lòng kiểm tra lại"
 *
 *  Hành động click thì được gọi 1 sự kiện (event) click chuột.
 * Vậy để trình duyệt biết được khi nào người dùng click vào thứ gì đó trên trang thì phải nhờ 1 thằng Event Listener (lắng nghe sự kiện)
 *
 *  => Phải gắn event listener cho cái button đăng nhập
 *
 *  Bước 1: tác động được cái button bằng cách gọi nó ra bằng ID
 * Bước 2: gắn event listener cho nó
 *
 */

let btnLogin = document.getElementById("btnLogin");

// console.log(btnLogin);
btnLogin.addEventListener("click", function () {
  // viết code ở đây
  // alert("la lên nè");

  // Lấy username và password người dùng nhập cái đã
  let txtUsername = document.getElementById("txtUsername");
  // console.log(txtUsername);
  let txtPassword = document.getElementById("txtPassword");

  // Kiểm tra username và mật khẩu
  if (
    txtUsername.value.trim().toLowerCase() === "admin" &&
    txtPassword.value === "123"
  ) {
    alert("Đăng nhập thành công");
    window.location.href = "admin/dashboard.html";
  } else {
    // alert("Đăng nhập thất bại. Vui lòng kiểm tra lại.");
    let errorElements = document.getElementsByClassName("error");
    // console.log(errorElements);
    // console.log(errorElements[0]);
    // classList: lấy ra danh sách class của 1 phần tử html
    // remove: xoá class của phần tử html
    errorElements[0].classList.remove("hidden");
  }
});

// Functions
// 1. function expressopn (biếu thức hàm)
// 2. arrow function (hàm mũi tên trong ES6)

//Get cai gi thi return cai do
let getUserList = function () {
  // lay duoc danh sach tai khoan nam o tren local storage (phia trinh duyet nguoi dung)
  //neu khong lay duoc userList (tuc no bang null) thi gan mang rong cho bien userList
  let userList = localStorage.getItem("userList") || [];
  return userList;
};

let isEmailExisted = function (email) {
  let userList = getUserList();
  let length = userList.length; // do dai cua mang
  for (let i = 0; i < length; i++) {
    if (userList[i].email === email) {
      return true;
    }
  }
  return false;
};

//Kiem tra do manh mat khau
let checkPassStrength = function (password) {
  // do dai it nhat la 6 ky tu
  let length = password.length;
  if (length < 6) return false;
  if (
    !hasLowercase(password) &&
    !hasUppercase(password && !hasDigit(password) && !hasSpecialChar(password))
  ) {
    return false;
    // alert(`Mat khau phai co:
    //     1. ky tu viet hoa
    //     2. ky tu viet thuong
    //     3. so 0 -9
    //     4. ky tu dac biet
    //     Vui long nhap lai mat khau!`);
  }
  return true;
};

//Ham kiem tra xem co ky tu viet hoa hay khong?
let hasUppercase = function (str) {
  for (let i = 0; i < str.length; i++) {
    if (str[i] >= "A" && str[i] <= "Z") {
      return true;
    }
  }
  return false;
};

let hasLowercase = function (str) {
  for (let i = 0; i < str.length; i++) {
    if (str[i] >= "a" && str[i] <= "z") {
      return true;
    }
  }
  return false;
};

let hasDigit = function (str) {
  for (let i = 0; i < str.length; i++) {
    if (str[i] >= "0" && str[i] <= "9") {
      return true;
    }
  }
  return false;
};

let hasSpecialChar = function (str) {
  if (!hasUppercase(str) && !hasLowercase(str) && !hasDigit(str)) {
    return true;
  }
  return false;
};

let registerEventHandler = function () {
  //1. Email khong duoc trung voi danh sach da co tren he thong
  //   let userList = localStorage.getItem("userList") || []; //danh sách người dùng
  let txtEmail = document.getElementById("txtEmail");
  if (isEmailExisted(txtEmail.ariaValueMax.trim()) === true) {
    alert("Email nay da duoc su dung. Vui long dien email khac!");
  }

  let txtPassword = document.getElementById("txtPassword");
  let txtRetypePassword = document.getElementById("txtRetypePassword");
  if (txtPassword.value !== txtRetypePassword.value) {
    alert("Nhap lai mat khau khong trung khop. Vui long kiem tra lai!");
  } else {
    let isPassStrength = checkPassStrength (txtPassword.value);
    if (isPassStrength !=== false) {
        alert (`Mat khau phai co:
    //     1. ky tu viet hoa
    //     2. ky tu viet thuong
    //     3. so 0 -9
    //     4. ky tu dac biet
    //     Vui long nhap lai mat khau!`);
    }
  }
};
//End functions

let btnRegister = document.getElementById("btnRegister");

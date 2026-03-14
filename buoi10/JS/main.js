// alert("Hello");
// let name = prompt("Nhập họ tên của bạn: ");
// alert(name);

// console.log("Hello World");

// function tinhTong(){
// }

/*
1. var (lỗi thời)
2. let (Có từ pphien bản ES6)
3. const (constant: hằng)
*/

//Gán giá trị là chuỗi "Lê Duy Vũ" cho biến tên là name
// let hoTen = "Lê Duy Vũ";
// console.log(hoTen);

//Kiểm tra các kiểu dữ liệu của biến hoTen trong javascript
/* console.log(typeof hoTen); //string
console.log(typeof 5); //number
console.log(typeof 3.14); //number
console.log(typeof ""); //string
console.log(typeof ""); //string
console.log(typeof ``); //backtick keyboard string
console.log(typeof undefined); //undefined
console.log(typeof [1, 2, 3]); //object chứ không phải array
console.log(typeof null); //object
console.log(typeof true); //boollean
*/

//khai báo biến (declaration)
// let a; //khai báo một biến tên là a

// console.log("Hello " + "World"); //="Hello World", đây là phép nối chuỗi

//khi khai báo biến mà không gán giá trị cho nó thì mặc định nó sẽ có gia trị là undefined
// // (chưa được định nghĩa)
// console.log("giá trị của a là: " + a);

//Initialization: khởi tạo là khai báo và gán giá trị cho biến
//console.log(typeof undefined);
//console.log(typeof null);//Kiểu của null là object
//console.log(typeof true);
// console.log (5 == 5);
// console.log (5 == "5"); // == chỉ so sánh giá trị chứ không quan tâm kiểu dữ liệu
// console.log(5 === "5"); //===là so sánh giá trị và cả kiểu dữ liệu
//chuỗi + số thành chuỗi

//ctrl + /:comment
//tạo ra 1 khối code (code block) để tìm hiểu về block scope (phạm vi khối)
//1 khối code sẽ được bao bọc bằng cặp ngoặc nhọn{}
// {
//   let a = 5;
//   console.log("Giá trị của biến a trong phạm vi khối này là: " + a);
// }
// console.log("Giá trị của biến a nằm ngoài khối là: " + a);

// const: constant (hằng)
// const pi = 3.14;
// console.log("Giá trị của biến PI là: " + pi);

/** CÁC CÁCH NỐI CHUỖI (STRING CONCATENATION) */

//cách nối chuỗi 1:SỬ DỤNG TOÁN TỬ CỘNG
// console.log("Độ dài của chuỗi là: " + str.length); //phép nỗi chuỗi (concatenation)

//cách nối chuỗi 2: SỬ DỤNG DẤU COMMA (PHẨY)
let ho = "Lê";
let ten = "Duy Vũ";
// console.log("họ tên đầy đủ là: ", ho, ten);

//cách nối chuỗi 3: sử dụng template string (được công bố trong phiên bản ES6)
//console.log(`${str} world`); //dấu back-tick nằm ngay dưới phím ESC
console.log(`Họ tên đầy đủ là: ${ho} ${ten}`);



//Hoisting: đưa phần khai báo lên đầu tập lệnh
// và phạm vi của nó là phạm vi global (global scope)
//declaration: khai báo
// let hoTen;
// console.log(hoTen);

// let str = "hello";
// console.log(typeof str.length);

// let year = 2026;
// console.log(`xin chào các bạn. Happy New Year $(year)`);

// let ho = "Võ";
// let tenDem = "Thanh";
// let ten = "Duy";
// console.log(`Ten cua toi la: $(ho) $(tenDem) $(ten)`);

// let str = "0123456789";
// console.log(str.substring(0, 3));
// console.log(str[str.length - 1]); //kí tự nằm ở vị trí thứ 0 của chuỗi str
// // str.length là độ dài của chuỗi
// str.length - 1 là vị trí cuối cùng của chuỗi

// console.log(str.substring(0, 3)); //cắt đến vị trí cuối cùng - 1

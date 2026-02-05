let booksId = [];
let booksName = [];
let bookStatus = [];

let n = Number(prompt("Có bao nhiêu cuốn sách cần kiểm tra?"));

for (let i = 0; i < n; i++) {
    let id = prompt("Nhập mã sách:");
    let name = prompt("Nhập tên sách:");

    let choice = Number(prompt(
        "Chọn tình trạng:\n1. Hỏng nhẹ\n2. Hỏng nặng\n3. Cần sửa gấp"
    ));

    let status = "";
    if (choice === 1) status = "Hỏng nhẹ";
    if (choice === 2) status = "Hỏng nặng";
    if (choice === 3) status = "Cần sửa gấp";

    booksId.push(id);
    booksName.push(name);
    bookStatus.push(status);
}

console.log("DANH SÁCH BAN ĐẦU");
for (let i = 0; i < booksId.length; i++) {
    console.log(booksId[i], booksName[i], bookStatus[i]);
}

let menu;
do {
    menu = Number(prompt(
        "1. Sửa tình trạng\n2. Xóa sách\n0. Kết thúc"
    ));

    if (menu === 1) {
        let editId = prompt("Nhập mã sách cần sửa:");

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === editId) {
                let newChoice = Number(prompt(
                    "1. Hỏng nhẹ\n2. Hỏng nặng\n3. Cần sửa gấp\n4. Đã sửa xong\n5. Loại bỏ"
                ));

                if (newChoice === 1) bookStatus[i] = "Hỏng nhẹ";
                if (newChoice === 2) bookStatus[i] = "Hỏng nặng";
                if (newChoice === 3) bookStatus[i] = "Cần sửa gấp";
                if (newChoice === 4) bookStatus[i] = "Đã sửa xong";
                if (newChoice === 5) bookStatus[i] = "Loại bỏ";
            }
        }
    }

    if (menu === 2) {
        let deleteId = prompt("Nhập mã sách cần xóa:");

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === deleteId) {
                booksId.splice(i, 1);
                booksName.splice(i, 1);
                bookStatus.splice(i, 1);
                break;
            }
        }
    }

    console.log("DANH SÁCH HIỆN TẠI");
    for (let i = 0; i < booksId.length; i++) {
        console.log(booksId[i], booksName[i], bookStatus[i]);
    }

} while (menu !== 0);

let repaired = 0;
let removed = 0;

for (let i = 0; i < bookStatus.length; i++) {
    if (bookStatus[i] === "Đã sửa xong") repaired++;
    if (bookStatus[i] === "Loại bỏ") removed++;
}

console.log("BÁO CÁO CUỐI");
console.log("Số sách còn lại:", booksId.length);
console.log("Đã sửa xong:", repaired);
console.log("Loại bỏ:", removed);

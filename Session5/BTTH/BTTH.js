let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];
let choice;

do {
    alert(`
===QUẢN LÝ THƯ VIỆN 4.0===
1. Xem danh sách
2. Thêm sách
3. Mượn sách (Xóa)
4. Cập nhật tên sách
5. Sắp xếp A-Z
0. Thoát
    `);

    choice = Number(prompt("Nhập lựa chọn của bạn:"));

    switch (choice) {
        case 1:
            console.log(`Số lượng sách hiện có là: ${books.length}`);
            for (let i = 0; i < books.length; i++) {
                console.log(`${i + 1}. ${books[i]}`);
            }
            break;

        case 2:
            let inputBook = prompt("Nhập tên cuốn sách mới:");
            books.push(inputBook);
            console.log("Đã thêm thành công!");
            break;

        case 0:
            console.log("Thoát chương trình.");
            break;

        default:
            console.log("Lựa chọn không hợp lệ, vui lòng chọn lại!");
    }

} while (choice !== 0);

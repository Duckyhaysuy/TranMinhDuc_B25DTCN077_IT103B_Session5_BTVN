let bookMenu = [];
let bookNumber = Number(prompt("Bạn muốn trả bao nhiêu cuốn sách ?"));

for(let i =0; i < bookNumber; i++){
    let bookName = prompt(`Nhập tên cuốn sách thứ ${i+1}: `);
    let bookPrice = Number(prompt(`Nhập giá của cuốn sách thứ ${i+1}: `));
    bookMenu.push({"Tên sách": bookName, "Giá": bookPrice});
}

console.log(`Số lượng sách được trả: ` + bookNumber);
console.log("Danh sách sách được trả: " + JSON.stringify(bookMenu));


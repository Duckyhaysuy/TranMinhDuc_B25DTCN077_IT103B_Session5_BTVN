let booksId = [];
let booksName = [];
let inventoryQuantity = [];
let n = Number(prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?"));

while (isNaN(n) || n <= 0) {
    n = Number(prompt("Vui lòng nhập số nguyên dương!"));
}

for (let i = 0; i < n; i++) {
  
    do {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);
    } while (!id);
    do {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`);
    } while (!name);
    do {
        quantity = Number(prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`));
    } while (isNaN(quantity) || quantity < 0);

    booksId.push(id);
    booksName.push(name);
    inventoryQuantity.push(quantity);
}

console.log("Tổng số loại sách đang kiểm tra:", booksId.length);

let needRestock = 0;
for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] <= 5) {
        needRestock++;
    }
}
console.log("Số sách cần ưu tiên bổ sung (≤ 5 bản):", needRestock);

console.log("Danh sách mã sách đã hết hàng:");
let hasOutOfStock = false;
for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] === 0) {
        console.log("- " + booksId[i]);
        hasOutOfStock = true;
    }
}
if (!hasOutOfStock) {
    console.log("Không có sách nào hết hàng.");
}

console.log("DANH SÁCH CHI TIẾT SÁCH:");
for (let i = 0; i < booksId.length; i++) {
    console.log(
        `${i + 1}. Mã sách: ${booksId[i]} | Tên sách: ${booksName[i]} | Tồn kho: ${inventoryQuantity[i]}`
    );
}

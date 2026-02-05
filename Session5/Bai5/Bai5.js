let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];

let n = Number(prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?"));

for (let i = 0; i < n; i++) {
    console.log(`\nNhập thông tin sách thứ ${i + 1}`);

    let id;
    do {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);
        if (!id) {
            alert("Mã sách không được để trống!");
        } else if (booksId.includes(id)) {
            alert("Mã sách đã tồn tại, vui lòng nhập mã khác!");
        }
    } while (!id || booksId.includes(id));

    let name;
    do {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`);
        if (!name) alert("Tên sách không được để trống!");
    } while (!name);

    let category = prompt(
        `Nhập các thể loại của sách thứ ${i + 1} (cách nhau bởi dấu phẩy):`
    );

    let quantity;
    do {
        quantity = Number(
            prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`)
        );
        if (quantity < 0 || isNaN(quantity)) {
            alert("Số lượng phải là số >= 0!");
        }
    } while (quantity < 0 || isNaN(quantity));

    booksId.push(id);
    booksName.push(name);
    booksCategory.push(category);
    inventoryQuantity.push(quantity);
}

let countLapTrinh = 0;
for (let i = 0; i < booksCategory.length; i++) {
    if (booksCategory[i].toLowerCase().includes("lập trình")) {
        countLapTrinh++;
    }
}
console.log("Tổng số sách thuộc thể loại 'Lập trình':", countLapTrinh);

console.log("Các mã sách thuộc cả 'JavaScript' và 'Web':");
for (let i = 0; i < booksCategory.length; i++) {
    let cate = booksCategory[i].toLowerCase();
    if (cate.includes("javascript") && cate.includes("web")) {
        console.log(booksId[i]);
    }
}

let minIndex = 0;
for (let i = 1; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] < inventoryQuantity[minIndex]) {
        minIndex = i;
    }
}

console.log("Sách có số lượng tồn kho thấp nhất:");
console.log("Mã sách:", booksId[minIndex]);
console.log("Tên sách:", booksName[minIndex]);
console.log("Số lượng:", inventoryQuantity[minIndex]);

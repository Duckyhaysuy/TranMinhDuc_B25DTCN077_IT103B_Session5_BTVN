let cardIds = [];
let names = [];
let booksList = [];
let lateDays = [];
let n = Number(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));

for (let i = 0; i < n; i++) {
    alert(`Nhập thông tin bạn đọc thứ ${i + 1}`);

    // Nhập mã thẻ (không trùng)
    let cardId;
    do {
        cardId = prompt("Nhập mã thẻ bạn đọc:");
        let isDuplicate = false;

        for (let j = 0; j < cardIds.length; j++) {
            if (cardIds[j] === cardId) {
                isDuplicate = true;
                alert("Mã thẻ bị trùng, nhập lại!");
                break;
            }
        }

        if (!isDuplicate) break;
    } while (true);
    cardIds.push(cardId);

    let name;
    do {
        name = prompt("Nhập tên bạn đọc:");
        if (!name) alert("Tên không được để trống!");
    } while (!name);
    names.push(name);

    let books = prompt("Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy):");
    booksList.push(books);

    let days;
    do {
        days = Number(prompt("Nhập số ngày quá hạn:"));
        if (days < 0) alert("Số ngày phải >= 0!");
    } while (days < 0);
    lateDays.push(days);
}

let count10 = 0;
for (let i = 0; i < lateDays.length; i++) {
    if (lateDays[i] >= 10) count10++;
}
console.log("Số bạn đọc quá hạn từ 10 ngày trở lên:", count10);

console.log("Mã thẻ mượn cả sách JS và PYT:");
for (let i = 0; i < booksList.length; i++) {
    let books = booksList[i].split(",");
    let hasJS = false;
    let hasPYT = false;

    for (let j = 0; j < books.length; j++) {
        let code = books[j].trim();
        if (code.startsWith("JS")) hasJS = true;
        if (code.startsWith("PYT")) hasPYT = true;
    }

    if (hasJS && hasPYT) {
        console.log(cardIds[i]);
    }
}

let maxDays = lateDays[0];
let indexMax = 0;

for (let i = 1; i < lateDays.length; i++) {
    if (lateDays[i] > maxDays) {
        maxDays = lateDays[i];
        indexMax = i;
    }
}
console.log("Bạn đọc quá hạn nhiều nhất:", names[indexMax]);

let count7 = 0;
for (let i = 0; i < lateDays.length; i++) {
    if (lateDays[i] >= 7) count7++;
}
if (count7 === 0) {
    console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (count7 <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}

function upDate(previewPic) {
    console.log("Event kích hoạt");

    let altText = previewPic.alt;
    let imgSrc = previewPic.src;

    document.getElementById("image").innerHTML = altText;
    document.getElementById("image").style.backgroundImage =
        "url('" + imgSrc + "')";
}

function unDo() {
    console.log("Reset");

    document.getElementById("image").style.backgroundImage = "url('')";
    document.getElementById("image").innerHTML =
        "Di chuột hoặc dùng bàn phím để xem ảnh";
}

// 🔥 onload + vòng lặp + tabindex
function init() {
    console.log("Trang đã load");

    let images = document.getElementsByTagName("img");

    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
        console.log("Đã thêm tabindex cho ảnh " + i);
    }
}
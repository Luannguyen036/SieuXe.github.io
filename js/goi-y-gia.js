function dich(vanBan, giaTri) {
    return window.apexTranslate ? window.apexTranslate(vanBan, giaTri) : vanBan;
}

var formGoiYGia = document.getElementById("bieu-mau-hang-xe");
var oGiaTu = document.getElementById("gia-tu");
var oGiaDen = document.getElementById("gia-den");
var ketQua = document.getElementById("ket-qua-goi-y-gia");
var lanTimGanNhat = null;
var mucGia = [
    {
        hang: "McLaren",
        gia: 80,
        noiDung: "Solus GT có giá công bố ban đầu trên £2,5 triệu, tương đương trên 80 tỷ đồng."
    },
    {
        hang: "777 Motors",
        gia: 196.56,
        noiDung: "777 Hypercar có giá công bố khoảng €7 triệu (xấp xỉ 196,56 tỷ đồng)."
    },
    {
        hang: "Bugatti",
        gia: 106.7,
        noiDung: "Tourbillon có giá khởi điểm khoảng €3,8 triệu (xấp xỉ 106,7 tỷ đồng), trước thuế."
    },
    {
        hang: "Pagani",
        gia: 140.4,
        noiDung: "Huayra Imola có giá công bố ban đầu khoảng €5 triệu (xấp xỉ 140,4 tỷ đồng)."
    },
    {
        hang: "Apollo",
        gia: 84.24,
        noiDung: "Apollo EVO có giá khởi điểm khoảng €3 triệu (xấp xỉ 84,24 tỷ đồng), chưa gồm thuế."
    },
    {
        hang: "Apollo",
        gia: 64.58,
        noiDung: "Apollo Intensa Emozione có giá công bố khi ra mắt khoảng €2,3 triệu (xấp xỉ 64,58 tỷ đồng), chưa gồm thuế."
    },
    {
        hang: "BMW",
        gia: 2.94,
        noiDung: "BMW M4 Competition có giá niêm yết tại Đức từ khoảng €104.700 (xấp xỉ 2,94 tỷ đồng), đã gồm VAT."
    },
    {
        hang: "Bugatti",
        gia: 140.4,
        noiDung: "Bugatti Divo có giá công bố ban đầu khoảng €5 triệu (xấp xỉ 140,4 tỷ đồng), chưa gồm thuế."
    }
];

function hienThiKetQua(hangXe, giaTu, giaDen) {
    var ketQuaGia = mucGia.filter(function (muc) {
        var dungHang = hangXe === "Tất cả" || hangXe === muc.hang;
        var namTrongKhoang = giaTu <= muc.gia && giaDen >= muc.gia;
        return dungHang && namTrongKhoang;
    });

    ketQua.replaceChildren();
    if (ketQuaGia.length) {
        var tieuDe = document.createElement("strong");
        tieuDe.textContent = dich("Mẫu xe có mức giá tham khảo trong khoảng này:");
        ketQua.appendChild(tieuDe);

        ketQuaGia.forEach(function (muc) {
            var dong = document.createElement("p");
            var tenHang = document.createElement("strong");
            tenHang.textContent = muc.hang + " — ";
            dong.appendChild(tenHang);
            dong.appendChild(document.createTextNode(dich(muc.noiDung)));
            ketQua.appendChild(dong);
        });
        return;
    }

    ketQua.textContent = dich(hangXe === "Lamborghini"
        ? "Hai mẫu Lamborghini trong bộ sưu tập chưa có giá công khai để so khớp ngân sách."
        : hangXe === "Ferrari"
            ? "Ferrari FXX-K Evo chưa có giá công bố công khai để so khớp ngân sách."
            : "Chưa tìm thấy mẫu có giá công bố nằm trong khoảng này. Giá xe chỉ mang tính tham khảo.");
}

formGoiYGia.addEventListener("submit", function (event) {
    event.preventDefault();

    var hangXe = document.getElementById("chon-hang-xe").value;
    var giaTu = Number(oGiaTu.value);
    var giaDen = Number(oGiaDen.value);

    oGiaDen.setCustomValidity("");
    if (!formGoiYGia.reportValidity()) {
        return;
    }

    if (giaTu > giaDen) {
        oGiaDen.setCustomValidity(dich("Giá đến phải lớn hơn hoặc bằng giá từ."));
        formGoiYGia.reportValidity();
        return;
    }

    lanTimGanNhat = { hangXe: hangXe, giaTu: giaTu, giaDen: giaDen };
    hienThiKetQua(hangXe, giaTu, giaDen);
});

oGiaDen.addEventListener("input", function () {
    oGiaDen.setCustomValidity("");
});

document.addEventListener("apexLanguageChanged", function () {
    oGiaDen.setCustomValidity("");
    if (lanTimGanNhat) {
        hienThiKetQua(lanTimGanNhat.hangXe, lanTimGanNhat.giaTu, lanTimGanNhat.giaDen);
    }
});

// Chinese & Adventures · cau-hinh.js (bản Trung – Việt của Season 1)
// Nạp TRƯỚC core.js. Season 1 gốc không có tệp này: engine dùng giá trị mặc định cho mục không khai.
"use strict";
var CTP = window.CTP = window.CTP || {};
CTP.CAU_HINH = CTP.CAU_HINH || {};

// ---- Bản Trung – Việt: tieng-trung/tools/dung-ban.py thêm khối này, sửa ở đó, đừng sửa tay ----
(function (C) {
  C.ngon_ngu = "zh";            // bật CTP.ZH trong core.js: chữ Hán kèm pinyin, giọng zh-CN
  C.duoi_giong = "ogg";          // giọng thu sẵn: Opus
  C.ten = "Chinese & Adventures · 梦想之旅"; C.ten_ngan = "Chinese & Adventures";
  C.phien_ban = "0.1.3";
  C.khoa_luu = "ctpzh.";          // không trùng bản tiếng Anh nên hai game không đọc bản lưu của nhau
  C.phu_de = {"vi": "Hành trình của những giấc mơ", "en": "梦想之旅"};
  C.phan = [{"id": 1, "ten": {"vi": "Phần 1 · Thung lũng và biển hồ", "en": "第一部分 · 山谷和湖"}, "so": [1, 2, 3]}, {"id": 2, "ten": {"vi": "Phần 2 · Thư viện truyện cổ", "en": "第二部分 · 老故事图书馆"}, "so": [4, 5, 6, 7, 8, 9]}, {"id": 3, "ten": {"vi": "Phần 3 · Hành trình của những giấc mơ", "en": "第三部分 · 梦想之旅"}, "so": [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]}];
  // Câu chỉ chỗ kéo vật phẩm: tên tiếng Việt kèm tên chữ Hán
  C.cauThuVat = function (vp) { return { vi: "Kéo " + vp.vi + " (" + vp.en + ") vào đây thử xem.", en: "把" + vp.en + "拖到这里试试。" }; };
  // Logo: tên game chữ Latinh như bản gốc, dòng dưới chữ Hán kèm pinyin (luôn hiện pinyin)
  var cu = C.veLogo;
  C.veLogo = function (logo, U) {
    var el = CTP.el, esc = CTP.esc;
    logo.className += " logo-zh";
    logo.setAttribute("aria-label", C.ten);
    logo.appendChild(el("div", "ruy-bang", esc("Chinese & Adventures")));
    logo.appendChild(el("span", "chu-logo2 chu-logo-zh", U.han("梦想之旅", "mèng xiǎng zhī lǚ", { luon: true, mau: true })));
    logo.appendChild(el("span", "chu-logo3", esc(U.tt("Hành trình của những giấc mơ", "Where words become magic"))));
  };
})(CTP.CAU_HINH);

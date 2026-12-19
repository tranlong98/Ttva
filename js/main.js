// 1. Chọn các phần tử cần dùng
const nut = document.querySelector('.nut-menu');
const menu = document.querySelector('#menu-chinh');
const lopPhu = document.querySelector('.lop-phu');
const chuNut = nut ? nut.querySelector('.an-chu') : null;
const manHinhRong = window.matchMedia('(min-width: 768px)');

// 2. Kiểm tra menu đang mở hay không
function dangMo() {
  if (!nut) return false;
  return nut.getAttribute('aria-expanded') === 'true';
}

function layMucDauTien() {
  if (!menu) return null;
  return menu.querySelector('a, button, [tabindex]:not([tabindex="-1"])');
}

// 3. Mở menu
function moMenu() {
  if (!nut || !menu) return;
  nut.setAttribute('aria-expanded', 'true');
  if (chuNut) chuNut.textContent = 'Đóng menu';
  document.body.classList.add('menu-dang-mo');
  if (lopPhu) lopPhu.hidden = false;
  const mucDau = layMucDauTien();
  if (mucDau) mucDau.focus();
}

// 4. Đóng menu; traFocus = true thì đưa con trỏ về nút ☰
function dongMenu(traFocus = true) {
  if (!nut || !menu) return;
  nut.setAttribute('aria-expanded', 'false');
  if (chuNut) chuNut.textContent = 'Mở menu';
  document.body.classList.remove('menu-dang-mo');
  if (lopPhu) lopPhu.hidden = true;
  if (traFocus) nut.focus();
}

// 5. Bấm nút ☰: đang mở thì đóng, đang đóng thì mở
if (nut) {
  nut.addEventListener('click', () => {
    if (dangMo()) {
      dongMenu();
    } else {
      moMenu();
    }
  });
}

// 6. Các cách đóng khác
if (lopPhu) {
  lopPhu.addEventListener('click', () => dongMenu());
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && dangMo()) dongMenu();
});

if (menu) {
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a') && dangMo()) dongMenu(false);
  });
}

manHinhRong.addEventListener('change', (e) => {
  if (e.matches && dangMo()) dongMenu(false);
});

// black friday
const formUuDai = document.querySelector('.form-uu-dai-bf');
if (formUuDai) {
  formUuDai.addEventListener('submit', (e) => {
    e.preventDefault();
    const ten = formUuDai.querySelector('#bf-hoten')?.value.trim() || '';
    const thongBao = formUuDai.querySelector('.thong-bao-form');
    if (thongBao) {
      thongBao.hidden = false;
      thongBao.textContent = `Đã ghi nhận đăng ký ưu đãi Black Friday cho ${ten || 'quý khách'}.`;
    }
    formUuDai.reset();
  });
}
// sản phẩm
const danhSachGio = document.querySelector('#danh-sach-gio');
const tongTienEl = document.querySelector('#tong-tien-gio');
const gioHang = [];

function dinhDangTien(so) {
  return so.toLocaleString('vi-VN') + 'đ';
}

function capNhatGioHang() {
  if (!danhSachGio || !tongTienEl) return;
  if (gioHang.length === 0) {
    danhSachGio.innerHTML = '<li class="gio-trong">Chưa có sản phẩm nào trong giỏ hàng. Hãy bấm <strong>+ Chọn</strong> ở sản phẩm phía trên.</li>';
    tongTienEl.textContent = '0đ';
    return;
  }

  let tong = 0;
  danhSachGio.innerHTML = gioHang.map((item, idx) => {
    const thanhTien = item.gia * item.soLuong;
    tong += thanhTien;
    return `<li>
      <span>${item.ten} (x${item.soLuong})</span>
      <span>
        <strong>${dinhDangTien(thanhTien)}</strong>
        <button type="button" class="btn btn-outline nut-xem-them nut-xoa-gio" data-index="${idx}">Xóa</button>
      </span>
    </li>`;
  }).join('');
  tongTienEl.textContent = dinhDangTien(tong);
}

document.querySelectorAll('.nut-them-gio').forEach((btn) => {
  btn.addEventListener('click', () => {
    const ten = btn.dataset.ten || 'Sản phẩm';
    const gia = Number(btn.dataset.gia) || 0;
    const daCo = gioHang.find((sp) => sp.ten === ten);
    if (daCo) {
      daCo.soLuong += 1;
    } else {
      gioHang.push({ ten, gia, soLuong: 1 });
    }
    capNhatGioHang();
  });
});

if (danhSachGio) {
  danhSachGio.addEventListener('click', (e) => {
    const nutXoa = e.target.closest('.nut-xoa-gio');
    if (!nutXoa) return;
    const idx = Number(nutXoa.dataset.index);
    gioHang.splice(idx, 1);
    capNhatGioHang();
  });
}

const formThanhToan = document.querySelector('.form-thanh-toan');
if (formThanhToan) {
  formThanhToan.addEventListener('submit', (e) => {
    e.preventDefault();
    const ten = formThanhToan.querySelector('#tt-hoten')?.value.trim() || 'quý khách';
    const thongBao = formThanhToan.querySelector('.thong-bao-form');
    if (thongBao) {
      thongBao.hidden = false;
      thongBao.textContent = gioHang.length === 0
        ? 'Giỏ hàng đang trống. Vui lòng chọn ít nhất 1 sản phẩm trước khi đặt hàng.'
        : `Đã tiếp nhận đơn hàng của ${ten}. Cảm ơn bạn đã mua sắm tại HASAKI!`;
    }
    if (gioHang.length > 0) {
      gioHang.length = 0;
      capNhatGioHang();
      formThanhToan.reset();
    }
  });
}
// dịch vụ
const formDatLich = document.querySelector('.form-dat-lich');
const selectDichVu = document.querySelector('#dl-dichvu');

document.querySelectorAll('.nut-chon-dv').forEach((link) => {
  link.addEventListener('click', () => {
    const tenDv = link.dataset.dichvu;
    if (selectDichVu && tenDv) {
      selectDichVu.value = tenDv;
    }
  });
});

if (formDatLich) {
  formDatLich.addEventListener('submit', (e) => {
    e.preventDefault();
    const ten = formDatLich.querySelector('#dl-hoten')?.value.trim() || 'quý khách';
    const dv = selectDichVu?.value || '';
    const ngay = formDatLich.querySelector('#dl-ngay')?.value || '';
    const gio = formDatLich.querySelector('#dl-gio')?.value || '';
    const thongBao = formDatLich.querySelector('.thong-bao-form');
    if (thongBao) {
      thongBao.hidden = false;
      thongBao.textContent = `Đã đặt lịch "${dv}" lúc ${gio} ngày ${ngay} cho ${ten}.`;
    }
    formDatLich.reset();
  });
}
// account
const formDangNhap = document.querySelector('.form-dang-nhap');
if (formDangNhap) {
  formDangNhap.addEventListener('submit', (e) => {
    e.preventDefault();
    const taiKhoan = formDangNhap.querySelector('#dn-taikhoan')?.value.trim() || 'khách hàng';
    const thongBao = formDangNhap.querySelector('.thong-bao-form');
    if (thongBao) {
      thongBao.hidden = false;
      thongBao.textContent = `Đã đăng nhập tài khoản ${taiKhoan}.`;
    }
    formDangNhap.reset();
  });
}
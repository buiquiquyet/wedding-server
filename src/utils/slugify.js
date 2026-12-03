const slugify = (text) => {
  return text
    .toString()
    .trim()
    .toLowerCase()
    // Chuyển chữ đ thành d
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    // Loại bỏ dấu tiếng Việt
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    // Chỉ giữ chữ cái, số và khoảng trắng
    .replace(/[^a-z0-9\s-]/g, "")
    // Chuyển khoảng trắng thành dấu gạch ngang
    .replace(/\s+/g, "-")
    // Loại bỏ dấu gạch ngang liên tiếp
    .replace(/-+/g, "-")
    // Xóa dấu gạch ngang ở đầu và cuối
    .replace(/^-|-$/g, "");
};

module.exports = slugify;
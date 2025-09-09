const form = document.getElementById("register-form");
const message = document.getElementById("message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;

  if (!email || !password || !confirm) {
    message.textContent = "Vui lòng điền đầy đủ thông tin.";
    return;
  }

  if (password !== confirm) {
    message.textContent = "Mật khẩu xác nhận không khớp.";
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const exists = users.find(user => user.email === email);
  if (exists) {
    message.textContent = "Email đã được đăng ký.";
    return;
  }


  users.push({ email, password });
  localStorage.setItem("users", JSON.stringify(users));
  message.style.color = "green";
  message.textContent = "Đăng ký thành công!";
  form.reset();
});
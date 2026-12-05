function copyIP() {
  // استبدل العنوان أدناه بآي بي السيرفر الفعلي عند الافتتاح
  const serverConnect = "connect play.ricktown.gg";
  navigator.clipboard.writeText(serverConnect).then(() => {
    const msg = document.getElementById("copy-msg");
    msg.textContent = "تـم نـسـخ أمـر الاتـصـال بنجاح: " + serverConnect;
    setTimeout(() => {
      msg.textContent = "";
    }, 4000);
  });
}

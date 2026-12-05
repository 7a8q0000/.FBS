function copyDiscordLink() {
  // استبدل الرابط أدناه برابط سيرفر الديسكورد الخاص بك
  const discordInvite = "https://discord.gg/HHrJQe2dw";

  navigator.clipboard.writeText(discordInvite).then(() => {
    const msg = document.getElementById("copy-msg");
    msg.textContent = "تـم نـسـخ رابـط الـديـسـكـورد بنجاح: " + discordInvite;
    setTimeout(() => {
      msg.textContent = "";
    }, 4000);
  });
}

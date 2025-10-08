let passwordLangth = document.getElementById("passwordLangth");
let password = document.getElementById("password");
let saveButton = document.getElementById("saveButton")

function generatePassword(panjang) {
  const loweralphabet = "abcdefghijklmnopqrstuvwxyz";
  const upperalphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numerik = "0123456789";
  const symbol = "~`!@#$%^&*()_-+=|]}[{';:/?.>,<";

  const data = loweralphabet + upperalphabet + numerik + symbol;
  let generator = "";
  for (let index = 0; index < panjang; index++) {
    generator += data[~~(Math.random() * data.length)];
  }
  return generator
}

function getPassword() {
  const newPassword = generatePassword(passwordLangth.value)
  password.value = newPassword
  setTimeout(() => {
    alert("password telah dibuat")
  }, 1000);
}

function savePassword() {
  document.title = password.value
  saveButton.setAttribute("href", "data:text/plain;charset=utf-8," +encodeURIComponent(`password saya: ${document.title}`))
  saveButton.setAttribute("download", "MyPasswordGenerator.txt")
  setTimeout(() => {
    alert("password berhasil disimpan")
  }, 1000);
}

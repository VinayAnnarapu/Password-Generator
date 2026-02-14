let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lower = "abcdefghijklmnopqrstuv";
let num = "0123456789";
let special = "!@#$%^&*<>?+-_=";

let allChars = upper + lower + num + special;

function createPass() {
  let pwd = "";

  pwd += upper[Math.floor(Math.random() * upper.length)];
  pwd += lower[Math.floor(Math.random() * lower.length)];
  pwd += num[Math.floor(Math.random() * num.length)];
  pwd += special[Math.floor(Math.random() * special.length)];

  while (pwd.length <= 12) {
    pwd += allChars[Math.floor(Math.random() * allChars.length)];
  }
  let inp = document.getElementById("inp");
  inp.value = pwd;
}

function copy() {
  let inp = document.getElementById("inp");
  navigator.clipboard
    .writeText(inp.value)
    .then(() => alert("Password copied!"))
    .catch((err) => console.error("Failed to copy: ", err));
}

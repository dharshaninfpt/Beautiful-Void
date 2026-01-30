const messages = [
  "Still empty.",
  "You clicked it.",
  "Nothing happened.",
  "That was unnecessary.",
  "But it looked nice."
];

function changeText() {
  const random = Math.floor(Math.random() * messages.length);
  document.getElementById("text").innerText = messages[random];
}

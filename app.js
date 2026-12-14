
function sendMessage() {
  const input = document.getElementById("prompt");
  const status = document.getElementById("status");

  if (!input || !status) return;

  const message = input.value.trim();

  if (!message) {
    status.textContent = "Pehle apna message likho.";
    return;
  }

  status.textContent =
    "RUNA: Tumhara message receive ho gaya. AI connection abhi setup hona baaki hai.";

  input.value = "";
}

console.log("RUNA AI Studio loaded.");

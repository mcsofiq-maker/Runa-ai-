
const RUNA_API = "https://runa-ai-backend.mcsofiq.workers.dev";
async function sendMessage() {
  const input = document.getElementById("prompt");
  const status = document.getElementById("status");

  const message = input.value.trim();
  if (!message) {
    status.textContent = "Pehle message likho.";
    return;
  }

  status.textContent = "RUNA soch raha hai...";
  
  try {
    const response = await fetch(RUNA_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "AI connection failed");
    }

    status.textContent = "RUNA: " + data.reply;
    input.value = "";

  } catch (error) {
    status.textContent = "Error: " + error.message;
  }
}

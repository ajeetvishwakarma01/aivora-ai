
const generateBtn = document.getElementById("generateBtn");
const promptInput = document.getElementById("prompt");
const result = document.getElementById("result");

generateBtn.addEventListener("click", function() {
  const prompt = promptInput.value.trim();

  if (!prompt) {
    result.textContent = "Please enter your prompt!";
    return;
  }

  result.textContent =
    "Welcome to AIvora AI! AI API integration is coming soon.";
});

document.getElementById("loginBtn").addEventListener("click", function() {
  alert("Login system coming soon!");
});

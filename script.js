
const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll(".nav");
const pageTitle = document.getElementById("pageTitle");
const sidebar = document.querySelector(".sidebar");

function openPage(pageId) {
  pages.forEach(page => {
    page.classList.toggle("active-page", page.id === pageId);
  });

  navButtons.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === pageId
    );
  });

  const titles = {
    dashboard: "Dashboard",
    chat: "AI Chat",
    image: "AI Image Generator",
    video: "AI Video Generator",
    writer: "AI Writer",
    code: "AI Code Assistant"
  };

  pageTitle.textContent = titles[pageId] || "Dashboard";
  sidebar.classList.remove("open");
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    openPage(button.dataset.page);
  });
});

document.getElementById("menuBtn").addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

// Login demo
document.getElementById("loginBtn").addEventListener("click", () => {
  alert("Login and Signup feature will be added soon!");
});

// AI Chat demo
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

document.getElementById("sendChat").addEventListener("click", sendMessage);

chatInput.addEventListener("keydown", event => {
  if (event.key === "Enter") sendMessage();
});

function sendMessage() {
  const message = chatInput.value.trim();

  if (!message) {
    alert("Please enter a message!");
    return;
  }

  addMessage(message, "user");
  chatInput.value = "";

  let answer = "Thanks for your message! I am an AIvora demo assistant. Real AI responses require an AI model.";

  const text = message.toLowerCase();

  if (text.includes("hello") || text.includes("hi")) {
    answer = "Hello! Welcome to AIvora AI. How can I help you today?";
  } else if (text.includes("your name")) {
    answer = "My name is AIvora Demo Assistant.";
  } else if (text.includes("who are you")) {
    answer = "I am the demo assistant of AIvora AI.";
  } else if (text.includes("help")) {
    answer = "I can show you the AIvora AI demo tools: Chat, Image, Video, Writer and Code.";
  }

  addMessage(answer, "bot");
}

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = "message " + type;
  message.textContent = text;

  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Image demo
document.getElementById("imageBtn").addEventListener("click", () => {
  const prompt = document.getElementById("imagePrompt").value.trim();
  const result = document.getElementById("imageResult");

  if (!prompt) {
    result.textContent = "Please describe your image first.";
    return;
  }

  result.textContent =
    "Image Prompt Saved!\n\nYour description: " + prompt +
    "\n\nThis is a demo preview. Real image generation is not connected.";
});

// Video demo
document.getElementById("videoBtn").addEventListener("click", () => {
  const prompt = document.getElementById("videoPrompt").value.trim();
  const result = document.getElementById("videoResult");

  if (!prompt) {
    result.textContent = "Please describe your video first.";
    return;
  }

  result.textContent =
    "Video Project Created!\n\nYour idea: " + prompt +
    "\n\nThis is a demo project. Real video generation is not connected.";
});

// Writer demo
document.getElementById("writerBtn").addEventListener("click", () => {
  const prompt = document.getElementById("writerPrompt").value.trim();
  const result = document.getElementById("writerResult");

  if (!prompt) {
    result.textContent = "Please enter a writing topic.";
    return;
  }

  result.textContent =
    "Writing Demo\n\nTopic: " + prompt +
    "\n\nWelcome to AIvora AI! This is your sample writing draft. Connect an AI model for original AI-generated writing.";
});

// Code demo
document.getElementById("codeBtn").addEventListener("click", () => {
  const prompt = document.getElementById("codePrompt").value.trim();
  const result = document.getElementById("codeResult");

  if (!prompt) {
    result.textContent = "Please describe your coding task.";
    return;
  }

  result.textContent =
    "Code Assistant Demo\n\nYour task: " + prompt +
    "\n\nExample HTML:\n<button>Click Me</button>\n\nThis is a sample, not AI-generated code.";
});

console.log("AIvora AI Dashboard Loaded Successfully!");
                                                     

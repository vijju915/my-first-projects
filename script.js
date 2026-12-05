const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll("#navLinks a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

document.getElementById("year").textContent = new Date().getFullYear();

const copyButton = document.getElementById("copyEmail");
const toast = document.getElementById("toast");

copyButton.addEventListener("click", async () => {
  const email = copyButton.dataset.email;
  if (email.includes("YOUR_EMAIL")) {
    toast.textContent = "Add your email in index.html first";
  } else {
    try {
      await navigator.clipboard.writeText(email);
      toast.textContent = "Email copied to clipboard";
    } catch {
      toast.textContent = "Copy is unavailable in this browser";
    }
  }
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
});

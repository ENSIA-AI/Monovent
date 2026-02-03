document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("resetPasswordForm");
  const btn = form.querySelector(".btn-submit");

  form.addEventListener("submit", () => {
    btn.disabled = true;
    btn.textContent = "Processing...";
  });
});

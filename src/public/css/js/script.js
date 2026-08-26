document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".copy-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      const url = button.dataset.url;

      try {
        await navigator.clipboard.writeText(url);

        const originalText = button.textContent;
        button.textContent = "Copied!";

        setTimeout(() => {
          button.textContent = originalText;
        }, 1500);
      } catch (error) {
        console.error("Failed to copy:", error);
      }
    });
  });
});

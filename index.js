window.onload = function() {
  const popup = document.getElementById("intro-popup");
  const closeBtn = document.getElementById("close-btn");
  const contents = document.getElementById("learning-contents");

  // Close popup
  closeBtn.addEventListener("click", function() {
    popup.style.display = "none";
    document.body.style.overflow = "auto";
    contents.style.display = "block"; 
  });

  document.body.style.overflow = "hidden";
};

// Accordion logic
document.querySelectorAll(".accordion-btn").forEach(button => {
  button.addEventListener("click", () => {
    const panel = button.nextElementSibling;
    panel.classList.toggle("open");
  });
});

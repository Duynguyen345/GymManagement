const scrollBtn = document.getElementById("scrollWork");

scrollBtn.addEventListener("click", () => {
  document.getElementById("work").scrollIntoView({
    behavior: "smooth",
  });
});

// subtle parallax
window.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 10;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;
  document.body.style.backgroundPosition = `${50 + x}% ${y}%`;
});

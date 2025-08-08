// Navigation click effect
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    alert(`You clicked on ${link.textContent}`);
  });
});

// Welcome text animation on page load
window.addEventListener("load", () => {
  const welcome = document.querySelector(".welcome");
  welcome.style.transition = "transform 1s ease, color 1s ease";
  welcome.style.transform = "scale(1.2)";
  welcome.style.color = "darkred";
  
  setTimeout(() => {
    welcome.style.transform = "scale(1)";
    welcome.style.color = "black";
  }, 1000);
});

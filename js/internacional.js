let tarifas = document.querySelectorAll(".imagenTarifa");

for (const img of tarifas) {
    img.style.transition = "transform 0.3s ease";
    img.addEventListener("mouseover", () => {
        img.style.transform = "scale(1.5)";
    });
    img.addEventListener("mouseout", () => {
        img.style.transform = "scale(1)";
    });
}
const imagenes = [
    "1.jpg",
    "2.jpg",
    "3.jpeg",
    "4.jpeg",
    "5.jpeg",
    "6.jpeg"
];

let actual = 0;

function mostrar(index) {
    const img = document.getElementById("img");
    const botones = document.querySelectorAll(".controles button");

    img.style.opacity = 0;
    img.style.transform = "scale(1.05)";

    setTimeout(() => {
        img.src = imagenes[index];
        img.style.opacity = 1;
        img.style.transform = "scale(1)";
    }, 300);

    // quitar activo a todos
    botones.forEach(b => b.classList.remove("activo"));

    // activar el actual
    if (botones[index]) {
        botones[index].classList.add("activo");
    }
}

function ir(index) {
    actual = index;
    mostrar(actual);
}

/* iniciar con la primera imagen activa */
window.onload = () => {
    mostrar(actual);
};
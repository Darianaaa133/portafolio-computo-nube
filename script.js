document.addEventListener("DOMContentLoaded", () => {

    const enlaces = document.querySelectorAll(".nav-links a");
    const secciones = document.querySelectorAll("section[id]");

    window.addEventListener("scroll", () => {

        let actual = "";

        secciones.forEach(seccion => {
            const posicion = seccion.offsetTop - 120;

            if (window.scrollY >= posicion) {
                actual = seccion.id;
            }
        });

        enlaces.forEach(enlace => {
            enlace.classList.remove("activo");

            const destino = enlace.getAttribute("href").substring(1);

            if (destino === actual) {
                enlace.classList.add("activo");
            }
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(enlace => {

        enlace.addEventListener("click", function(event) {

            const destino = document.querySelector(this.getAttribute("href"));

            if (destino) {
                event.preventDefault();

                destino.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });

    });

});
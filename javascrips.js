const generos = {

    Reggaeton:{
        anio:"1990",
        origen:"Puerto Rico",
        descripcion:"El reggaetón combina reggae, dancehall y hip hop con ritmos latinos. Es uno de los géneros más populares del mundo.",
        imagen:"https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=80",
        artistas:["Daddy Yankee","Bad Bunny","Karol G","Don Omar","J Balvin"],
        caracteristicas:["Dem Bow","Ritmos bailables","Producción digital","Gran alcance internacional"]
    },

    Champeta:{
        anio:"1970",
        origen:"Colombia",
        descripcion:"La champeta nació en la costa Caribe colombiana y tiene fuertes raíces africanas.",
        imagen:"https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80",
        artistas:["Mr Black","Kevin Flórez","Twister El Rey"],
        caracteristicas:["Percusión africana","Energía festiva","Identidad caribeña"]
    },

    Dancehall:{
        anio:"1970",
        origen:"Jamaica",
        descripcion:"Género derivado del reggae con ritmos rápidos y modernos.",
        imagen:"https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80",
        artistas:["Sean Paul","Vybz Kartel","Shabba Ranks"],
        caracteristicas:["Ritmos rápidos","Influencia urbana","Ambiente festivo"]
    },

    Afrobeat:{
        anio:"1960",
        origen:"Nigeria",
        descripcion:"Combina música africana tradicional, jazz y funk.",
        imagen:"https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80",
        artistas:["Fela Kuti","Burna Boy","Wizkid"],
        caracteristicas:["Percusión compleja","Bajos profundos","Fusión cultural"]
    },

    Reggae:{
        anio:"1960",
        origen:"Jamaica",
        descripcion:"Género conocido por sus mensajes de paz y justicia social.",
        imagen:"https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=1200&q=80",
        artistas:["Bob Marley","Peter Tosh","Jimmy Cliff"],
        caracteristicas:["Ritmo relajado","Mensajes sociales","Influencia mundial"]
    },

    Rap:{
        anio:"1970",
        origen:"Estados Unidos",
        descripcion:"Expresión artística basada en rimas y narrativas urbanas.",
        imagen:"https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=1200&q=80",
        artistas:["Eminem","Tupac","Kendrick Lamar","Drake"],
        caracteristicas:["Flow","Freestyle","Rimas complejas"]
    },

    Trap:{
        anio:"1990",
        origen:"Atlanta, Estados Unidos",
        descripcion:"Subgénero moderno del hip hop con sonidos electrónicos y bajos potentes.",
        imagen:"https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80",
        artistas:["Travis Scott","Future","Anuel AA"],
        caracteristicas:["808 fuertes","Hi-hats rápidos","Producción moderna"]
    },

    Pop:{
        anio:"1950",
        origen:"Estados Unidos",
        descripcion:"Género musical con melodías pegadizas y alcance global.",
        imagen:"https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=1200&q=80",
        artistas:["Michael Jackson","Taylor Swift","Dua Lipa"],
        caracteristicas:["Éxitos comerciales","Melodías memorables","Gran diversidad"]
    }

};
const modal = document.getElementById("modalGenero");
const modalImg = document.getElementById("modalImg");
const modalTitulo = document.getElementById("modalTitulo");
const modalDescripcion = document.getElementById("modalDescripcion");
const cerrarModal = document.querySelector(".cerrar-modal");

document.querySelectorAll(".genero-item").forEach(item => {

    item.addEventListener("click", () => {

        const nombreGenero = item.dataset.genero;
        const data = generos[nombreGenero];

        if (!data) return;

        modalImg.src = data.imagen;

        modalTitulo.textContent = nombreGenero;

        modalDescripcion.innerHTML = `
        <div class="genero-info">

            <p><strong> Año de origen:</strong> ${data.anio}</p>

            <p><strong> Lugar de origen:</strong> ${data.origen}</p>

            <p><strong> Historia:</strong> ${data.descripcion}</p>

            <p><strong> Características:</strong> ${data.caracteristicas.join(", ")}</p>

        </div>
        `;

        modal.classList.add("activo");

    });

});

cerrarModal.addEventListener("click", () => {
    modal.classList.remove("activo");
});

modal.addEventListener("click", (e) => {

    if (e.target === modal) {
        modal.classList.remove("activo");
    }

});

const elementos = document.querySelectorAll(
    ".card, .artista-card, .stat-card, .grid-valores div"
);

const observador = new IntersectionObserver(
    (entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("visible");

            }

        });

    },
    {
        threshold: 0.2
    }
);

elementos.forEach((elemento) => {
    observador.observe(elemento);
});


const secciones = document.querySelectorAll("section");
const enlaces = document.querySelectorAll(".menu a");

window.addEventListener("scroll", () => {

    let actual = "";

    secciones.forEach((seccion) => {

        const top = seccion.offsetTop - 150;
        const altura = seccion.offsetHeight;

        if (window.scrollY >= top &&
            window.scrollY < top + altura) {

            actual = seccion.getAttribute("id");

        }

    });

    enlaces.forEach((link) => {

        link.classList.remove("activo");

        if (
            link.getAttribute("href") === `#${actual}`
        ) {

            link.classList.add("activo");

        }

    });

});



const btnTop = document.createElement("button");

btnTop.innerHTML = "↑";

btnTop.className = "btn-top";

document.body.appendChild(btnTop);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        btnTop.style.opacity = "1";
        btnTop.style.visibility = "visible";

    } else {

        btnTop.style.opacity = "0";
        btnTop.style.visibility = "hidden";

    }

});

btnTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

console.log("G Records Studio cargado correctamente.");
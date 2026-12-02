
const sorpresas = [
    { icono: "💌", titulo: "Una carta para ti", texto: "Iris, quería que mi primer regalito fuera recordarte lo feliz que me hace tenerte en mi vida. No sé si logre sorprenderte todos los días, pero sí quiero que sepas que detrás de cada detalle hay alguien que te quiere muchísimo y que disfruta tenerte en su vida. Bienvenida a nuestro pequeño mundo navideño. ♡" },
    { icono: "🌹", titulo: "Un jardín para ti", texto: "Si pudiera regalarte todas las flores del mundo, todavía me faltarían para expresar lo bonita que eres." },
    { icono: "📸", titulo: "Nuestro recuerdo", texto: "Es increible como alguien que conociste de la manera mas random, terminara siendo alguien tan espacial en tu vida, estoy muy feliz de haberte encontrado en esta vida, no se que vaya a ser de nosotras en el futuro pero si estoy segura que queiro pasar compartiendo mi vida por muchisimo tiempo más contigo ♡" },
    { icono: "🎵", titulo: "Una canción", texto: "Heaven de Bryan Adamsque, es lo que yo siento por ti, y estoy feliz de que seas tu la que me haga sentir todo esto, porque como va la canción, yo encontre tu amor tan profundo y completo que estar juntas se siente como estar en el paraíso, y eres la unica que puedo escucharla pensandote" },
    { icono: "🎀", titulo: "Un pequeño deseo", texto: "Deseo que siempre tengamos motivos para sonreír juntas, que ni la distancia, ni los problemas puedan separarnos y seamos tan felices juntas ." },
    { icono: "🧸", titulo: "Un abrazo", texto: "Te regalo un abrazo enorme, de esos que hacen que el mundo se sienta un poquito más bonito, sea el lugar de venezuela que estes espero que mi amor te llegue todos los dias, que te sientas muy querida por mi y nunca pienses que no te adoro, porque lo hago y lo hago como no te lo puedas imaginar." },
    { icono: "💗", titulo: "Una razón", texto: "A veces me detengo a pensar en todo lo que somos y me doy cuenta de que amarte no es algo que simplemente me pasa, sino la mejor decisión que tomo cada mañana al abrir los ojos. Elegirte todos los días no significa que todo sea siempre perfecto ni que no existan momentos difíciles, sino que, incluso en los días grises, en el cansancio o en medio de la rutina, sigues siendo el único lugar al que quiero volver." },
    { icono: "⭐", titulo: "Mi estrellita", texto: "Si pudiera pedir un deseo esta Navidad, sería seguir compartiendo mi vida contigo, a pesar de no conocernos en persona, lo eres todo para mi." },
    { icono: "💌", titulo: "Otra cartita", texto: "Eres mi razón para elegirte a diario porque contigo todo tiene más sentido. Me encanta la forma en que iluminas los momentos simples, cómo tu risa logra calmar cualquier tormenta en mi cabeza y la paz que siento cuando escucho tu voz, no necesito buscar nada afuera porque en ti encontré mi hogar, mi refugio y esa sensación de plenitud que se parece tanto a estar en el cielo, tu eres mi cielo. " },
    { icono: "📷", titulo: "Un regalo imaginario", texto: "Había una vez una chica que encontró un pequeño libro en medio de un invierno lleno de nieve, cuando lo abrió, descubrió que sus páginas estaban vacías. Así que decidió llenarlas con historias, canciones, y personas que todavía no conocía. En una de sus páginas escribió un nombre: Iris. Y desde entonces, aquella historia comenzó a convertirse en una de sus favoritas." },
    { icono: "🎶", titulo: "Nuestra melodía", texto: "Thinking Out Loud de Ed Sheeran, esta es nuestra porque me imagino seguirte amando hasta la vejez" },
    { icono: "🎁", titulo: "Una sorpresa", texto: "Hoy tienes una misión: sonreír y recordar cuánto te quiero, a cada instante, sin importas donde estes o que estes haciendo." },
    { icono: "🌷", titulo: "Un ramo de flores", texto: "Cada flor representa un detalle bonito que encuentro en ti. Cada una guarda un significado distinto, pero todas apuntan hacia ti. Al final, tú reúnes en una sola persona todo lo bueno, lo bonito y lo especial que existe, convirtiéndote en el jardín más hermoso en el que podría elegir quedarme para siempre." },
    { icono: "💝", titulo: "Un regalo sincero", texto: "Gracias por dejarme conocer tu mundo y formar parte de él, conocerlo, tus gustos, tus silencios, tu forma de ver la vida y todo lo que va contigo, ha sido el regalo más grande que me has dado. Gracias por confiar en mí, por hacerme sentir bienvenida en tu historia y por dejarme caminar a tu lado mientras seguimos construyendo un mundo juntas." },
    { icono: "🌙", titulo: "Una noche bonita", texto: "Ojalá pudiera regalarte una noche llena de estrellas, porque siento que ni el cielo más despejado alcanzaría para igualar la luz que tú traes a mi vida. Quisiera poder bajar cada una de ellas para recordarte lo brillante, especial e irrepetible que eres para mí, y para que nunca olvides que incluso en los momentos más oscuros, tu presencia ilumina todo mi camino." },
    { icono: "📸", titulo: "Mi parte favorita", texto: "Mi parte favorita de nuestra historia no son solo los grandes momentos, sino los detalles pequeños que nadie más ve: nuestras pláticas eternas, las sonrisas inesperadas y esa forma tan única en la que encajamos, me emociona pensar que apenas estamos escribiendo las mejores páginas, y saber que, sin importar cuántas hojas queden por delante, mi lugar favorito siempre será justo en la línea donde estás tú." },
    { icono: "❤️", titulo: "Para los dias dificiles", texto: "Y si algún día llegan las tormentas, el cansancio o esos momentos en los que sientes que el mundo pesa demasiado, quiero que leas esto y recuerdes que nunca tienes que cargar con todo tú sola. En los días difíciles, cuando te falten las ganas, aquí estoy yo para sostenerte, para escucharte y quedarme contigo sin importar que, hasta que todo pase.." },
    { icono: "🎵", titulo: "Una dedicatoria", texto: "Una canción más, Ed Sheeran - Perfect, porque nuestra historia empezó de la manera más natural, sin prisa pero con esa certeza silenciosa de haber encontrado a la persona indicada." },
    { icono: "🦋", titulo: "Mariposas", texto: "Y lo más increíble de todo es que, sin importar cuánto tiempo pase ni qué tan bien nos conozcamos, sigues provocando en mí exactamente los mismos nervios bonitos del primer día. Todavía siento ese vuelco en el estómago cuando veo tu nombre en la pantalla, cuando me dices algo bonito o cuando escucho tu voz que me desarma por completo.." },
    { icono: "💌", titulo: "Lo que siento", texto: "Quiero seguir descubriéndote así, sin prisa, disfrutando cada paso como si tuviéramos todo el tiempo del mundo, no tengo ningún apuro por llegar a ninguna meta, porque lo que más me enamora es el camino, ir conociendo poco a poco tus nuevas manías, tus sueños por cumplir, las historias que aún no me has contado y cada detalle que te hace ser tú." },
    { icono: "✨", titulo: "Un poquito de magia", texto: "No sé cómo explicarlo con lógica, pero desde que llegaste, todo tiene un brillo distinto. Es esa magia silenciosa de entendernos sin decir una sola palabra, de coincidir en el momento exacto y de sentir que el universo entero conspiró para juntar nuestros caminos. Tú eres mi toque de magia favorito en medio de este mundo tan real." },
    { icono: "🎀", titulo: "Una promesa", texto: "Me comprometo a seguir buscando formas de hacerte sonreír, a respetar tus tiempos, a acompañarte en tus sueños y a elegirte incluso en los días en que las cosas se pongan difíciles. No te prometo que seré perfecta, pero sí te prometo que siempre vas a tener mi honestidad, mi lealtad y un corazón dispuesto a amarte mejor cada día y cuidar siempre lo que tenemos." },
    { icono: "🎄", titulo: "Ya casi Navidad", texto: "Espero que este pequeño calendario te haya regalado muchas sonrisas, ya casi es navidad asi que me doy cuenta de que no hay ningún regalo debajo del árbol que pueda compararse con tenerte en mi vida. Esta época siempre trae consigo nostalgia y deseos de compartir con quienes más queremos, y hoy mi único deseo ya está cumplido porque te tengo a ti en mi vida." },
    { icono: "❤️", titulo: "Feliz Navidad, Iris", texto: "Mi Iris, llegamos al último regalito. Preparé estas 24 puertas pensando en ti, en nosotras y en lo bonito que es tenerte en mi vida, el calendario termina aquí, pero todavía nos quedan muchísimas páginas por escribir. Feliz Navidad mi amor, que esta noche y todos los días que vienen estén llenos de paz, de alegría y de momentos que te hagan sonreír tanto como tú me haces sonreír a mí, gracias por llenar este año de luz, de cariño y de recuerdos que voy a guardar para siempre en el corazón. ♡" }
];

const entrada = document.getElementById("entrada");
const calendario = document.getElementById("calendario");
const puerta = document.getElementById("abrirPuerta");
const rejilla = document.getElementById("regalos");
const modal = document.getElementById("modal");

const clave = "iris-regalos-abiertos-2026";

function abrirEntrada() {
    puerta.classList.add("abriendo");

    setTimeout(() => {
        entrada.classList.add("oculto");
        calendario.classList.remove("oculto");
        window.scrollTo(0, 0);
        crearRegalos();
    }, 650);
}

puerta.addEventListener("click", abrirEntrada);

document.getElementById("volver").addEventListener("click", () => {
    calendario.classList.add("oculto");
    entrada.classList.remove("oculto");
    window.scrollTo(0, 0);
});

function diaDisponible() {
    const ahora = new Date();

    if (ahora.getFullYear() < 2026) return 0;
    if (ahora.getFullYear() > 2026) return 24;
    if (ahora.getMonth() < 11) return 0;
    if (ahora.getMonth() > 11) return 24;

    return ahora.getDate();
}

function regalosGuardados() {
    try {
        return JSON.parse(localStorage.getItem(clave)) || [];
    } catch {
        return [];
    }
}

function crearRegalos() {
    rejilla.innerHTML = "";

    const disponibles = diaDisponible();
    const abiertos = regalosGuardados();

    sorpresas.forEach((sorpresa, indice) => {
        const numero = indice + 1;
        const desbloqueado = numero <= disponibles;
        const abierto = abiertos.includes(numero);

        const boton = document.createElement("button");
        boton.className = "regalo";
        boton.disabled = !desbloqueado;

        boton.innerHTML = `
            <span class="numero-regalo">${numero}</span>
            <span class="moño">${abierto ? "✨" : desbloqueado ? "🎀" : "🔒"}</span>
            <span class="estado">${abierto ? "ABIERTO" : desbloqueado ? "TU REGALO" : "PRÓXIMAMENTE"}</span>
        `;

        if (desbloqueado) {
            boton.addEventListener("click", () => abrirRegalo(numero));
        }

        rejilla.appendChild(boton);
    });

    const porcentaje = (abiertos.length / 24) * 100;

    document.getElementById("barraProgreso").style.width =
        porcentaje + "%";

    document.getElementById("contador").textContent =
        `${abiertos.length} de 24 regalos descubiertos`;
}

function abrirRegalo(numero) {
    const sorpresa = sorpresas[numero - 1];

    const abiertos = regalosGuardados();

    if (!abiertos.includes(numero)) {
        abiertos.push(numero);
        localStorage.setItem(clave, JSON.stringify(abiertos));
    }

    document.getElementById("animacionRegalo").textContent =
        sorpresa.icono;

    document.getElementById("diaSorpresa").textContent =
        `DICIEMBRE · DÍA ${numero}`;

    document.getElementById("tituloSorpresa").textContent =
        sorpresa.titulo;

    document.getElementById("contenidoSorpresa").textContent =
        sorpresa.texto;

    modal.classList.remove("oculto");

    crearRegalos();
}

function cerrarRegalo() {
    modal.classList.add("oculto");
}

document.getElementById("cerrar").addEventListener("click", cerrarRegalo);

modal.addEventListener("click", (evento) => {
    if (evento.target === modal) cerrarRegalo();
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") cerrarRegalo();
});

// NIEVE ANIMADA

function iniciarNieve() {
    const simbolos = ["❄", "❅", "✧", "•"];

    setInterval(() => {
        const copo = document.createElement("span");

        copo.className = "copo";
        copo.textContent = simbolos[
            Math.floor(Math.random() * simbolos.length)
        ];

        copo.style.left = Math.random() * 100 + "vw";
        copo.style.fontSize = (10 + Math.random() * 18) + "px";

        const duracion = 5 + Math.random() * 7;
        copo.style.animationDuration = duracion + "s";

        document.getElementById("nieve").appendChild(copo);

        setTimeout(() => copo.remove(), duracion * 1000);

    }, 250);
}

iniciarNieve();

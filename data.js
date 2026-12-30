// =========================================================================
// MASTER INVICTUS — BASE DE DATOS OFICIAL v60 (data.js)
// =========================================================================
// ¿GANARON UN NUEVO TÍTULO?
// Solo agrega UNA línea al principio de `palmares` (justo debajo de [):
//   {"torneo": "NOMBRE DEL TORNEO", "fed": "FEDERACIÓN", "fecha": "DD/MM/AAAA", "anio": 2027, "era": "eFootball"},
// Guarda en GitHub y toda la web (contadores, banner de último título,
// multicampeonatos, gráficos y vitrina) se actualizará automáticamente.
//
// ¿QUIERES AGREGAR LA FOTO DE OTRO JUGADOR?
// Sube su foto a `assets/players/nombre.jpg` y agrega `"foto": "assets/players/nombre.jpg"`
// dentro de su ficha en `plantilla`. Para Salón de la Fama usa `"salonFama": "leyenda" | "idolo" | "historico" | "referente"`.
//
// ¿QUIERES CARGAR UN HISTORIAL VS (G/E/P)?
// En `rivalidades`, cambia `g`, `e`, `p` de `null` a los números reales (ej. "g": 12, "e": 2, "p": 4)
// y la web calcula automáticamente partidos jugados, balance, barra de dominio y efectividad.
// =========================================================================

window.MI_DATA = {
  club: {
    "nombre": "MASTER INVICTUS",
    "sigla": "『M.I』",
    "fundacion": 2018,
    "lema": "MÁS QUE UN CLUB · FÚTBOL TOTAL DESDE 2018",
    "instagram": "https://www.instagram.com/master_invictus/",
    "instagramHandle": "@master_invictus",
    "pruebasWhatsapp": "https://chat.whatsapp.com/B50N2rDhhNf4JfbL1N4b9z"
  },

  playlist: [
    {
      "nro": 1,
      "titulo": "Himno UEFA Champions League",
      "artista": "UEFA",
      "bloque": "Entrada al Estadio",
      "src": "assets/music/01-himno-champions.mp3"
    },
    {
      "nro": 2,
      "titulo": "Sirius",
      "artista": "The Alan Parsons Project",
      "bloque": "Entrada al Estadio",
      "src": "assets/music/02-sirius.mp3"
    },
    {
      "nro": 3,
      "titulo": "Viva La Vida",
      "artista": "Coldplay",
      "bloque": "Entrada al Estadio",
      "src": "assets/music/03-viva-la-vida.mp3"
    },
    {
      "nro": 4,
      "titulo": "We Will Rock You",
      "artista": "Queen",
      "bloque": "Entrada al Estadio",
      "src": "assets/music/04-we-will-rock-you.mp3"
    },
    {
      "nro": 5,
      "titulo": "Seven Nation Army",
      "artista": "The White Stripes",
      "bloque": "Entrada al Estadio",
      "src": "assets/music/05-seven-nation-army.mp3"
    },
    {
      "nro": 6,
      "titulo": "They Don't Care About Us",
      "artista": "Michael Jackson",
      "bloque": "Entrada al Estadio",
      "src": "assets/music/06-they-dont-care-about-us.mp3"
    },
    {
      "nro": 7,
      "titulo": "Bitter Sweet Symphony",
      "artista": "The Verve",
      "bloque": "Entrada al Estadio",
      "src": "assets/music/07-bitter-sweet-symphony.mp3"
    },
    {
      "nro": 8,
      "titulo": "Main Menu Theme",
      "artista": "PES 6",
      "bloque": "Nostalgia PES & FIFA",
      "src": "assets/music/08-pes6-main-menu.mp3"
    },
    {
      "nro": 9,
      "titulo": "Main Menu (Spiral 2005)",
      "artista": "PES 5",
      "bloque": "Nostalgia PES & FIFA",
      "src": "assets/music/09-pes5-main-menu.mp3"
    },
    {
      "nro": 10,
      "titulo": "Edit Funk Jam",
      "artista": "PES 5, 6 & 2008",
      "bloque": "Nostalgia PES & FIFA",
      "src": "assets/music/10-pes-edit-funk-jam.mp3"
    },
    {
      "nro": 11,
      "titulo": "Song 2",
      "artista": "Blur",
      "bloque": "Nostalgia PES & FIFA",
      "src": "assets/music/11-song-2.mp3"
    },
    {
      "nro": 12,
      "titulo": "Ruby",
      "artista": "Kaiser Chiefs",
      "bloque": "Nostalgia PES & FIFA",
      "src": "assets/music/12-ruby.mp3"
    },
    {
      "nro": 13,
      "titulo": "Pompeii",
      "artista": "Bastille",
      "bloque": "Nostalgia PES & FIFA",
      "src": "assets/music/13-pompeii.mp3"
    },
    {
      "nro": 14,
      "titulo": "On Top Of The World",
      "artista": "Imagine Dragons",
      "bloque": "Nostalgia PES & FIFA",
      "src": "assets/music/14-on-top-of-the-world.mp3"
    },
    {
      "nro": 15,
      "titulo": "Wake Me Up",
      "artista": "Avicii",
      "bloque": "Nostalgia PES & FIFA",
      "src": "assets/music/15-wake-me-up.mp3"
    },
    {
      "nro": 16,
      "titulo": "Symphony",
      "artista": "Clean Bandit ft. Zara Larsson",
      "bloque": "Nostalgia PES & FIFA",
      "src": "assets/music/16-symphony.mp3"
    },
    {
      "nro": 17,
      "titulo": "La Copa de la Vida",
      "artista": "Ricky Martin",
      "bloque": "Mundiales y Fiesta Latina",
      "src": "assets/music/17-la-copa-de-la-vida.mp3"
    },
    {
      "nro": 18,
      "titulo": "Waka Waka (Esto es África)",
      "artista": "Shakira",
      "bloque": "Mundiales y Fiesta Latina",
      "src": "assets/music/18-waka-waka.mp3"
    },
    {
      "nro": 19,
      "titulo": "Wavin' Flag",
      "artista": "K'naan & David Bisbal",
      "bloque": "Mundiales y Fiesta Latina",
      "src": "assets/music/19-wavin-flag.mp3"
    },
    {
      "nro": 20,
      "titulo": "Santa Maradona",
      "artista": "Mano Negra",
      "bloque": "Mundiales y Fiesta Latina",
      "src": "assets/music/20-santa-maradona.mp3"
    },
    {
      "nro": 21,
      "titulo": "La Mano de Dios",
      "artista": "Rodrigo",
      "bloque": "Mundiales y Fiesta Latina",
      "src": "assets/music/21-la-mano-de-dios.mp3"
    },
    {
      "nro": 22,
      "titulo": "Joga Bonito (Mas Que Nada)",
      "artista": "Sérgio Mendes",
      "bloque": "Mundiales y Fiesta Latina",
      "src": "assets/music/22-joga-bonito.mp3"
    },
    {
      "nro": 23,
      "titulo": "Magalenha",
      "artista": "Sérgio Mendes",
      "bloque": "Mundiales y Fiesta Latina",
      "src": "assets/music/23-magalenha.mp3"
    },
    {
      "nro": 24,
      "titulo": "La Cumbia de los Trapos",
      "artista": "Yerba Brava",
      "bloque": "Mundiales y Fiesta Latina",
      "src": "assets/music/24-la-cumbia-de-los-trapos.mp3"
    },
    {
      "nro": 25,
      "titulo": "Danza Kuduro",
      "artista": "Don Omar",
      "bloque": "Mundiales y Fiesta Latina",
      "src": "assets/music/25-danza-kuduro.mp3"
    },
    {
      "nro": 26,
      "titulo": "Ai Se Eu Te Pego",
      "artista": "Michel Teló",
      "bloque": "Mundiales y Fiesta Latina",
      "src": "assets/music/26-ai-se-eu-te-pego.mp3"
    },
    {
      "nro": 27,
      "titulo": "Tu Pai",
      "artista": "Vakero",
      "bloque": "Mundiales y Fiesta Latina",
      "src": "assets/music/27-tu-pai.mp3"
    },
    {
      "nro": 28,
      "titulo": "Sweet Child O' Mine",
      "artista": "Guns N' Roses",
      "bloque": "Rock de Estadio",
      "src": "assets/music/28-sweet-child-o-mine.mp3"
    },
    {
      "nro": 29,
      "titulo": "Smells Like Teen Spirit",
      "artista": "Nirvana",
      "bloque": "Rock de Estadio",
      "src": "assets/music/29-smells-like-teen-spirit.mp3"
    },
    {
      "nro": 30,
      "titulo": "Can't Stop",
      "artista": "Red Hot Chili Peppers",
      "bloque": "Rock de Estadio",
      "src": "assets/music/30-cant-stop.mp3"
    },
    {
      "nro": 31,
      "titulo": "Dirty Little Secret",
      "artista": "The All-American Rejects",
      "bloque": "Rock de Estadio",
      "src": "assets/music/31-dirty-little-secret.mp3"
    },
    {
      "nro": 32,
      "titulo": "Reptilia",
      "artista": "The Strokes",
      "bloque": "Rock de Estadio",
      "src": "assets/music/32-reptilia.mp3"
    },
    {
      "nro": 33,
      "titulo": "Even Flow",
      "artista": "Pearl Jam",
      "bloque": "Rock de Estadio",
      "src": "assets/music/33-even-flow.mp3"
    },
    {
      "nro": 34,
      "titulo": "Under Pressure",
      "artista": "Queen & David Bowie",
      "bloque": "Rock de Estadio",
      "src": "assets/music/34-under-pressure.mp3"
    },
    {
      "nro": 35,
      "titulo": "Pride (In the Name of Love)",
      "artista": "U2",
      "bloque": "Rock de Estadio",
      "src": "assets/music/35-pride.mp3"
    },
    {
      "nro": 36,
      "titulo": "Boulevard of Broken Dreams",
      "artista": "Green Day",
      "bloque": "Rock de Estadio",
      "src": "assets/music/36-boulevard-of-broken-dreams.mp3"
    },
    {
      "nro": 37,
      "titulo": "Wonderwall",
      "artista": "Oasis",
      "bloque": "Rock de Estadio",
      "src": "assets/music/37-wonderwall.mp3"
    },
    {
      "nro": 38,
      "titulo": "De Música Ligera",
      "artista": "Soda Stereo",
      "bloque": "Clásicos en Español",
      "src": "assets/music/38-de-musica-ligera.mp3"
    },
    {
      "nro": 39,
      "titulo": "Matador",
      "artista": "Los Fabulosos Cadillacs",
      "bloque": "Clásicos en Español",
      "src": "assets/music/39-matador.mp3"
    },
    {
      "nro": 40,
      "titulo": "No Voy en Tren",
      "artista": "Charly García",
      "bloque": "Clásicos en Español",
      "src": "assets/music/40-no-voy-en-tren.mp3"
    },
    {
      "nro": 41,
      "titulo": "Tren al Sur",
      "artista": "Los Prisioneros",
      "bloque": "Clásicos en Español",
      "src": "assets/music/41-tren-al-sur.mp3"
    },
    {
      "nro": 42,
      "titulo": "ARRANCARMELO",
      "artista": "WOS",
      "bloque": "Clásicos en Español",
      "src": "assets/music/42-arrancarmelo.mp3"
    },
    {
      "nro": 43,
      "titulo": "1977",
      "artista": "Ana Tijoux",
      "bloque": "Clásicos en Español",
      "src": "assets/music/43-1977.mp3"
    },
    {
      "nro": 44,
      "titulo": "Best Day Of My Life",
      "artista": "American Authors",
      "bloque": "Groove & Flow de Menú",
      "src": "assets/music/44-best-day-of-my-life.mp3"
    },
    {
      "nro": 45,
      "titulo": "Rather Be",
      "artista": "Clean Bandit ft. Jess Glynne",
      "bloque": "Groove & Flow de Menú",
      "src": "assets/music/45-rather-be.mp3"
    },
    {
      "nro": 46,
      "titulo": "24K Magic",
      "artista": "Bruno Mars",
      "bloque": "Groove & Flow de Menú",
      "src": "assets/music/46-24k-magic.mp3"
    },
    {
      "nro": 47,
      "titulo": "My Type",
      "artista": "Saint Motel",
      "bloque": "Groove & Flow de Menú",
      "src": "assets/music/47-my-type.mp3"
    },
    {
      "nro": 48,
      "titulo": "Dreamers",
      "artista": "Savoir Adore",
      "bloque": "Groove & Flow de Menú",
      "src": "assets/music/48-dreamers.mp3"
    },
    {
      "nro": 49,
      "titulo": "Still Want UUU",
      "artista": "Zak Abel",
      "bloque": "Groove & Flow de Menú",
      "src": "assets/music/49-still-want-uuu.mp3"
    },
    {
      "nro": 50,
      "titulo": "you should see me in a crown",
      "artista": "Billie Eilish",
      "bloque": "Groove & Flow de Menú",
      "src": "assets/music/50-you-should-see-me-in-a-crown.mp3"
    }
  ],

  directiva: {
    "presidente": {
      "nombre": "FelipeMj",
      "cargo": "Presidente & Director Técnico",
      "pais": "🇨🇱"
    },
    "cuerpoTecnico": [
      {
        "cargo": "Director Técnico",
        "miembros": [
          "FelipeMj"
        ]
      },
      {
        "cargo": "Ayudantes Técnicos",
        "miembros": [
          "Sayan",
          "JAMG"
        ]
      },
      {
        "cargo": "Scouting y Fichajes",
        "miembros": [
          "Exe",
          "Angel"
        ]
      },
      {
        "cargo": "Analistas Tácticos",
        "miembros": [
          "David Osorio",
          "Diego K"
        ]
      },
      {
        "cargo": "Diseño Gráfico",
        "miembros": [
          "Joel Ac"
        ]
      }
    ],
    "juntaDirectiva": [
      "Josue V",
      "David Osorio",
      "Joel Ac",
      "Luccas",
      "Diego K",
      "Exe",
      "Valentino",
      "Sayan",
      "JAMG",
      "Angel"
    ]
  },

  hazanas: [
    {
      "id": "trofeo-36",
      "trophyNro": 36,
      "era": "PES",
      "miLogo": "assets/escudo-mi-pes.jpg",
      "badge": "TROFEO #36 · ERA PES CLÁSICO",
      "torneo": "TORNEO ÁGUILAS AZTECAS",
      "instancia": "GRAN FINAL",
      "federacion": "Guerra de Clanes · Era PES",
      "fecha": "22/09/2020",
      "rival": "OLYMPUS",
      "rivalLogo": "assets/rival-olympus.jpg",
      "marcadorMI": 6,
      "marcadorRival": 0,
      "notaMarcador": "INVICTO EN 7 TABLEROS (1 EMPATE) · ERA PES CLÁSICO",
      "desempate": null,
      "camino": null,
      "banner": "assets/banner-36.jpg",
      "captura": "assets/captura-36.jpg",
      "protagonista": {
        "nombre": "Brayan C",
        "rol": "Pionero & Figura de la Final · Victoria contundente 3-1 ante Cristian en su prime PES",
        "foto": "assets/players/brayan-c.jpg",
        "fotoFull": "assets/players/brayan-c-full.jpg"
      },
      "resumen": "El primer gran choque que sembró la semilla de uno de los clásicos más intensos de nuestra historia. En pleno septiembre de 2020, un naciente Olympus —el germen del clan que más adelante pasaría a llamarse Ragnarok— alcanzaba sus primeras finales decidido a desafiar al gigante que dominaba la era PES Mobile: Master Invictus en su prime arrollador. En la Gran Final de la Guerra de Clanes Águilas Aztecas (12vs12), la jerarquía de la franja roja no dio margen a sorpresas. Mientras Aldair sostuvo el invicto con un sólido 1-1, el equipo desató una ráfaga implacable de seis victorias al hilo: Brayan C (3-1), FelipeMj (2-0), Josué (2-0), Ayman (4-2), Alejo (3-2) y Orlando (2-0) sentenciaron un categórico 6-0 sin derrotas, coronando el Trofeo #36 con cinco tableros aún sin necesidad de disputarse y reafirmando la hegemonía absoluta del campeón de época.",
      "datoCurioso": "Master Invictus liquidó la final 12vs12 de manera invicta (6G · 1E · 0P) con 17 goles a favor y solo 6 en contra en los 7 cruces disputados, antes de que David O, Quintero, Sebastian P, Penayo y Obando siquiera necesitaran jugar sus duelos. Aquella corona ante Olympus inauguró un historial que luego se haría legendario bajo el nombre de Ragnarok.",
      "duelos": [
        {
          "nro": 1,
          "mi": "David O",
          "gMI": null,
          "gRival": null,
          "rival": "Eduar",
          "res": "NJ"
        },
        {
          "nro": 2,
          "mi": "Quintero",
          "gMI": null,
          "gRival": null,
          "rival": "Valdez",
          "res": "NJ"
        },
        {
          "nro": 3,
          "mi": "Aldair",
          "gMI": 1,
          "gRival": 1,
          "rival": "Gusgri",
          "res": "D"
        },
        {
          "nro": 4,
          "mi": "Brayan C",
          "gMI": 3,
          "gRival": 1,
          "rival": "Cristian",
          "res": "W"
        },
        {
          "nro": 5,
          "mi": "FelipeMj",
          "gMI": 2,
          "gRival": 0,
          "rival": "Alex",
          "res": "W"
        },
        {
          "nro": 6,
          "mi": "Sebastian P",
          "gMI": null,
          "gRival": null,
          "rival": "Luis Toralva",
          "res": "NJ"
        },
        {
          "nro": 7,
          "mi": "Josué",
          "gMI": 2,
          "gRival": 0,
          "rival": "Juan David",
          "res": "W"
        },
        {
          "nro": 8,
          "mi": "Penayo",
          "gMI": null,
          "gRival": null,
          "rival": "Paolo",
          "res": "NJ"
        },
        {
          "nro": 9,
          "mi": "Ayman",
          "gMI": 4,
          "gRival": 2,
          "rival": "Neo",
          "res": "W"
        },
        {
          "nro": 10,
          "mi": "Alejo",
          "gMI": 3,
          "gRival": 2,
          "rival": "Carlos Amoros",
          "res": "W"
        },
        {
          "nro": 11,
          "mi": "Orlando",
          "gMI": 2,
          "gRival": 0,
          "rival": "Cristian Parra",
          "res": "W"
        },
        {
          "nro": 12,
          "mi": "Obando",
          "gMI": null,
          "gRival": null,
          "rival": "Gabriel",
          "res": "NJ"
        }
      ]
    },
    {
      "id": "trofeo-70",
      "trophyNro": 70,
      "era": "PES",
      "miLogo": "assets/escudo-mi-pes.jpg",
      "badge": "TROFEO #70 · ERA PES CLÁSICO",
      "torneo": "SEGUNDA DIVISIÓN",
      "instancia": "FINAL",
      "federacion": "ASO-PES",
      "fecha": "11/01/2022",
      "rival": "LCDP",
      "rivalLogo": "assets/rival-lcdp.jpg",
      "marcadorMI": 6,
      "marcadorRival": 2,
      "notaMarcador": "SERIE DEFINIDA EN 8 TABLEROS · ERA PES CLÁSICO",
      "desempate": null,
      "camino": null,
      "banner": "assets/banner-70.jpg",
      "captura": "assets/captura-70.jpg",
      "protagonista": {
        "nombre": "Stronda",
        "rol": "Leyenda Era PES · Goleada imparable 4-0 ante Jhonny en su prime total",
        "foto": "assets/players/stronda.jpg",
        "fotoFull": "assets/players/stronda-full.jpg"
      },
      "resumen": "Uno de los capítulos de revancha más gloriosos de nuestra era PES Clásico. Durante casi un año, Master Invictus sufrió el veto impuesto por la administración de ASO-PES (encabezada por Anthony), que nos impidió disputar la Primera División —el torneo más importante de la historia de PES Mobile— y frenó temporalmente una hegemonía que ya era incontestable. Cuando finalmente nos permitieron regresar, el clan respondió en la cancha de la forma más contundente posible: conquistó al instante Tercera, Segunda y Primera División en campeonatos maratónicos de meses y más de 20 fechas contra los clanes en su mejor nivel. Esta Gran Final de Segunda División frente a LCDP (La Crew Del Pes) —uno de los gigantes más fuertes y ganadores de finales de aquella época— se definió con autoridad por 6-2 cuando aún quedaban tres tableros sin jugar, comandados por los dos mejores jugadores del mundo en ese momento en su prime total: Stronda (4-0) y FelipeMj (3-2).",
      "datoCurioso": "La victoria 6-2 sobre LCDP se cerró con 23 goles a favor en los 8 tableros resueltos, con Stronda elegido figura oficial de la final tras su contundente 4-0 y con triunfos clave de Josué V., Joel Ac, Max, FelipeMj y Byron antes de que Alejo, Juanma C y David O. siquiera necesitaran disputar sus cruces.",
      "duelos": [
        {
          "nro": 1,
          "mi": "Josué V.",
          "gMI": 4,
          "gRival": 2,
          "rival": "David N",
          "res": "W"
        },
        {
          "nro": 2,
          "mi": "Renato",
          "gMI": 2,
          "gRival": 3,
          "rival": "Sebas G.",
          "res": "L"
        },
        {
          "nro": 3,
          "mi": "Stronda",
          "gMI": 4,
          "gRival": 0,
          "rival": "Jhonny",
          "res": "W"
        },
        {
          "nro": 4,
          "mi": "Joel Ac",
          "gMI": 2,
          "gRival": 1,
          "rival": "Daniel C.",
          "res": "W"
        },
        {
          "nro": 5,
          "mi": "Alejo",
          "gMI": null,
          "gRival": null,
          "rival": "Villanueva",
          "res": "NJ"
        },
        {
          "nro": 6,
          "mi": "Juanma C",
          "gMI": null,
          "gRival": null,
          "rival": "Jean Carlos",
          "res": "NJ"
        },
        {
          "nro": 7,
          "mi": "David O.",
          "gMI": null,
          "gRival": null,
          "rival": "Franco21",
          "res": "NJ"
        },
        {
          "nro": 8,
          "mi": "Max",
          "gMI": 2,
          "gRival": 1,
          "rival": "Steban",
          "res": "W"
        },
        {
          "nro": 9,
          "mi": "FelipeMj",
          "gMI": 3,
          "gRival": 2,
          "rival": "Dereck",
          "res": "W"
        },
        {
          "nro": 10,
          "mi": "Byron",
          "gMI": 4,
          "gRival": 3,
          "rival": "Cristhian R",
          "res": "W"
        },
        {
          "nro": 11,
          "mi": "LV7",
          "gMI": 2,
          "gRival": 3,
          "rival": "Waan",
          "res": "L"
        }
      ]
    },
    {
      "id": "trofeo-100",
      "trophyNro": 100,
      "badge": "TROFEO #100 · CENTENARIO",
      "torneo": "OLYMPUS CUP",
      "instancia": "FINAL",
      "federacion": "Torneo Oficial eFootball",
      "fecha": "13/12/2023",
      "rival": "RAGNAROK",
      "rivalLogo": "assets/rival-ragnarok.jpg",
      "marcadorMI": 6,
      "marcadorRival": 4,
      "notaMarcador": null,
      "desempate": null,
      "camino": null,
      "banner": "assets/banner-100.jpg",
      "captura": "assets/captura-100.jpg",
      "protagonista": {
        "nombre": "FelipeMj",
        "rol": "Presidente & DT · Autor de un punto clave (2-1 vs Sánchez)",
        "foto": "assets/players/felipemj.jpg",
        "fotoFull": "assets/players/felipemj-full.jpg"
      },
      "resumen": "El título que coronó el año de reconstrucción y metió para siempre a Master Invictus en el club de los tres dígitos. En una serie durísima a 11 tableros frente al clásico rival Ragnarok, cuando la presión apretaba y el cruce estaba al límite, emergió la figura del presidente y líder eterno: FelipeMj. Aunque ya se encontraba semi-retirado y sabía que sus mejores años de plenitud habían quedado atrás, nunca le escapó a las etapas decisivas; allí donde a muchos les pesaba el escenario o sentían miedo, él tenía la convicción intacta de que todavía podía marcar diferencias. Y frente a Ragnarok siempre encontraba ese porcentaje extra que separa a los buenos jugadores de los ídolos eternos. Su victoria crucial encendió el cierre perfecto del equipo —rematado luego por Karlos S y Alan A con tres triunfos consecutivos— para sellar el 6-4 definitivo y levantar la inolvidable copa #100.",
      "datoCurioso": "Joyita histórica del vestuario: aquella noche Luccas y Diego K defendían a Ragnarok; tiempo después ficharían por Master Invictus para convertirse en referentes, Junta Directiva y protagonistas de la era dorada.",
      "duelos": [
        {
          "nro": 1,
          "mi": "Victor Allan",
          "gMI": 5,
          "gRival": 3,
          "rival": "Caliel",
          "res": "W"
        },
        {
          "nro": 2,
          "mi": "Gabriel",
          "gMI": 0,
          "gRival": 2,
          "rival": "Juninho",
          "res": "L"
        },
        {
          "nro": 3,
          "mi": "Eraldinho",
          "gMI": 5,
          "gRival": 2,
          "rival": "Poncinho",
          "res": "W"
        },
        {
          "nro": 4,
          "mi": "LV7",
          "gMI": 2,
          "gRival": 2,
          "rival": "Cariel",
          "res": "D"
        },
        {
          "nro": 5,
          "mi": "Josue V",
          "gMI": 2,
          "gRival": 0,
          "rival": "Medrado",
          "res": "W"
        },
        {
          "nro": 6,
          "mi": "Diego F",
          "gMI": 3,
          "gRival": 5,
          "rival": "Luccas",
          "res": "L"
        },
        {
          "nro": 7,
          "mi": "Bruninho",
          "gMI": 0,
          "gRival": 1,
          "rival": "Alexandre",
          "res": "L"
        },
        {
          "nro": 8,
          "mi": "Sebas N",
          "gMI": 0,
          "gRival": 1,
          "rival": "Pedro",
          "res": "L"
        },
        {
          "nro": 9,
          "mi": "FelipeMj",
          "gMI": 2,
          "gRival": 1,
          "rival": "Sánchez",
          "res": "W"
        },
        {
          "nro": 10,
          "mi": "Karlos S",
          "gMI": 3,
          "gRival": 1,
          "rival": "Diego K",
          "res": "W"
        },
        {
          "nro": 11,
          "mi": "Alan A",
          "gMI": 2,
          "gRival": 1,
          "rival": "Nicolás",
          "res": "W"
        }
      ]
    },
    {
      "id": "trofeo-118",
      "trophyNro": 118,
      "badge": "TROFEO #118 · REMONTADA HISTÓRICA",
      "torneo": "COPA KRYPTON",
      "instancia": "GRAN FINAL (IDA Y VUELTA)",
      "federacion": "FIEM",
      "fecha": "15/07/2024",
      "rival": "RAGNAROK",
      "rivalLogo": "assets/rival-ragnarok.jpg",
      "marcadorMI": 6,
      "marcadorRival": 5,
      "notaMarcador": "IDA 1-3 · VUELTA 5-2 · 5 TRIUNFOS AL HILO",
      "desempate": null,
      "camino": null,
      "banner": "assets/banner-118.jpg",
      "captura": "assets/captura-118.jpg",
      "protagonista": {
        "nombre": "Belman",
        "rol": "Héroe de la Remontada · Selló el 3-1 ante Alexandre en el último duelo para el 6-5 global",
        "foto": "assets/players/belman.jpg",
        "fotoFull": "assets/players/belman-full.jpg"
      },
      "resumen": "David venció a Goliat en la remontada más épica de nuestra era eFootball. Ragnarok llegaba en su punto más alto y en su torneo fetiche: había conquistado 6 de las últimas 7 ediciones de la Copa Krypton de FIEM, aunque nunca se había cruzado con Master Invictus en una final. El proyecto encabezado por Lplace —administrador del poderoso esports brasileño AKT— reunía mediante presupuestos astronómicos a las máximas figuras de Brasil junto a los dos mejores chilenos del momento (Luccas y Diego K). En la serie 8vs8, Ragnarok impuso su poderío ganando la Ida 3-1 y arrancando la Vuelta 2-0 arriba para ponerse 5-1 en el global con apenas unos cruces por disputar. Contra todo pronóstico, un Master Invictus renovado —que había apostado por jóvenes promesas como Eraldinho y Pedrinho antes de consolidarse en la élite mundial, respaldados por Nik (el mejor peruano de eFootball) y Belman (uno de los mejores mexicanos de la historia)— sacó mística pura e hiló cinco victorias consecutivas inolvidables: TioSam (2-1), Nik (4-0), Pedrinho (4-0), Eraldinho (4-3) y el golpe final de Belman (3-1 ante Alexandre) en el último VS del cruce para dar vuelta la serie 6-5 y quebrar para siempre la hegemonía rival.",
      "datoCurioso": "Estando 1-5 abajo en el global y a un solo punto de perder la final, Master Invictus ganó los últimos 5 duelos de manera consecutiva con un parcial demoledor de 17 goles a favor y apenas 5 en contra, poniendo fin al reinado de Ragnarok en la Copa Krypton (6 de las últimas 7 ediciones).",
      "duelos": [
        {
          "nro": 1,
          "mi": "Velhinho",
          "gMI": 0,
          "gRival": 0,
          "rival": "Oigrespro",
          "res": "D"
        },
        {
          "nro": 2,
          "mi": "TioSam",
          "gMI": 0,
          "gRival": 0,
          "rival": "Juninho",
          "res": "D"
        },
        {
          "nro": 3,
          "mi": "Yester",
          "gMI": 0,
          "gRival": 1,
          "rival": "Luccas",
          "res": "L"
        },
        {
          "nro": 4,
          "mi": "Belman",
          "gMI": 2,
          "gRival": 2,
          "rival": "Alexandre",
          "res": "D"
        },
        {
          "nro": 5,
          "mi": "Nik",
          "gMI": 1,
          "gRival": 1,
          "rival": "Diego K",
          "res": "D"
        },
        {
          "nro": 6,
          "mi": "Josué",
          "gMI": 0,
          "gRival": 4,
          "rival": "Shem",
          "res": "L"
        },
        {
          "nro": 7,
          "mi": "Poder",
          "gMI": 1,
          "gRival": 0,
          "rival": "Nicolas H",
          "res": "W"
        },
        {
          "nro": 8,
          "mi": "Pedrinho",
          "gMI": 0,
          "gRival": 1,
          "rival": "Vitor",
          "res": "L"
        },
        {
          "nro": 1,
          "mi": "Velhinho",
          "gMI": 1,
          "gRival": 1,
          "rival": "Oigrespro",
          "res": "D"
        },
        {
          "nro": 2,
          "mi": "TioSam",
          "gMI": 2,
          "gRival": 1,
          "rival": "Juninho",
          "res": "W"
        },
        {
          "nro": 3,
          "mi": "Luis David",
          "gMI": 1,
          "gRival": 3,
          "rival": "Luccas",
          "res": "L"
        },
        {
          "nro": 4,
          "mi": "Belman",
          "gMI": 3,
          "gRival": 1,
          "rival": "Alexandre",
          "res": "W"
        },
        {
          "nro": 5,
          "mi": "Nik",
          "gMI": 4,
          "gRival": 0,
          "rival": "Diego K",
          "res": "W"
        },
        {
          "nro": 6,
          "mi": "Josué",
          "gMI": 0,
          "gRival": 1,
          "rival": "Shem",
          "res": "L"
        },
        {
          "nro": 7,
          "mi": "Pedrinho",
          "gMI": 4,
          "gRival": 0,
          "rival": "Vitor",
          "res": "W"
        },
        {
          "nro": 8,
          "mi": "Eraldinho",
          "gMI": 4,
          "gRival": 3,
          "rival": "Rayo",
          "res": "W"
        }
      ],
      "fasesActa": [
        {
          "titulo": "FINAL · IDA (8vs8)",
          "marcador": "M.I 1 - 3 RAGNAROK",
          "duelos": [
            {
              "nro": 1,
              "mi": "Velhinho",
              "gMI": 0,
              "gRival": 0,
              "rival": "Oigrespro",
              "res": "D"
            },
            {
              "nro": 2,
              "mi": "TioSam",
              "gMI": 0,
              "gRival": 0,
              "rival": "Juninho",
              "res": "D"
            },
            {
              "nro": 3,
              "mi": "Yester",
              "gMI": 0,
              "gRival": 1,
              "rival": "Luccas",
              "res": "L"
            },
            {
              "nro": 4,
              "mi": "Belman",
              "gMI": 2,
              "gRival": 2,
              "rival": "Alexandre",
              "res": "D"
            },
            {
              "nro": 5,
              "mi": "Nik",
              "gMI": 1,
              "gRival": 1,
              "rival": "Diego K",
              "res": "D"
            },
            {
              "nro": 6,
              "mi": "Josué",
              "gMI": 0,
              "gRival": 4,
              "rival": "Shem",
              "res": "L"
            },
            {
              "nro": 7,
              "mi": "Poder",
              "gMI": 1,
              "gRival": 0,
              "rival": "Nicolas H",
              "res": "W"
            },
            {
              "nro": 8,
              "mi": "Pedrinho",
              "gMI": 0,
              "gRival": 1,
              "rival": "Vitor",
              "res": "L"
            }
          ]
        },
        {
          "titulo": "FINAL · VUELTA (8vs8 · REMONTADA)",
          "marcador": "M.I 5 - 2 RAGNAROK",
          "duelos": [
            {
              "nro": 1,
              "mi": "Velhinho",
              "gMI": 1,
              "gRival": 1,
              "rival": "Oigrespro",
              "res": "D"
            },
            {
              "nro": 2,
              "mi": "TioSam",
              "gMI": 2,
              "gRival": 1,
              "rival": "Juninho",
              "res": "W"
            },
            {
              "nro": 3,
              "mi": "Luis David",
              "gMI": 1,
              "gRival": 3,
              "rival": "Luccas",
              "res": "L"
            },
            {
              "nro": 4,
              "mi": "Belman",
              "gMI": 3,
              "gRival": 1,
              "rival": "Alexandre",
              "res": "W"
            },
            {
              "nro": 5,
              "mi": "Nik",
              "gMI": 4,
              "gRival": 0,
              "rival": "Diego K",
              "res": "W"
            },
            {
              "nro": 6,
              "mi": "Josué",
              "gMI": 0,
              "gRival": 1,
              "rival": "Shem",
              "res": "L"
            },
            {
              "nro": 7,
              "mi": "Pedrinho",
              "gMI": 4,
              "gRival": 0,
              "rival": "Vitor",
              "res": "W"
            },
            {
              "nro": 8,
              "mi": "Eraldinho",
              "gMI": 4,
              "gRival": 3,
              "rival": "Rayo",
              "res": "W"
            }
          ]
        }
      ]
    },
    {
      "id": "trofeo-150",
      "trophyNro": 150,
      "badge": "TROFEO #150 · HISTÓRICO",
      "torneo": "COPA DA LIGA",
      "instancia": "GRAN FINAL",
      "federacion": "MERCOSUL",
      "fecha": "16/11/2024",
      "rival": "ORION E-SPORTS",
      "rivalLogo": "assets/rival-orion.jpg",
      "marcadorMI": 6,
      "marcadorRival": 1,
      "notaMarcador": "SERIE DEFINIDA EN 7 TABLEROS · CAMPEÓN",
      "desempate": null,
      "camino": null,
      "banner": "assets/banner-150.jpg",
      "captura": "assets/captura-150.jpg",
      "protagonista": {
        "nombre": "Karlos S",
        "rol": "Tiki-Taka Chileno · Victoria clave (2-1 vs Daniel) en la goleada global",
        "foto": "assets/players/karlos-s.jpg",
        "fotoFull": "assets/players/karlos-s-full.jpg"
      },
      "resumen": "El símbolo del gran resurgir de 2024 —un año bisagra de 56 títulos que devolvió al club a lo más alto— llevó el sello inconfundible de Karlos S. En plena etapa de reconstrucción y alza competitiva, el chileno firmó uno de los primes individuales más impresionantes que se hayan visto jamás en la escena: fue el jugador más decisivo de Master Invictus durante toda la temporada, superando la barrera de las 100 victorias en el año y entregando hasta la última gota de fútbol por la franja roja. En esta Gran Final de la Copa da Liga de Mercosul frente a Orion E-Sports, el equipo impuso una superioridad aplastante desde el arranque: victorias contundentes de FelipeMj, Dhiego N, Luis David, GB7, el propio Karlos S y Fernando sellaron un 6-1 inapelable cuando aún quedaban cuatro tableros sin necesidad de disputarse, coronando la gesta de un referente que cargó con el renacimiento del clan.",
      "datoCurioso": "Fue una de las finales más dominantes de un hito redondo del club: 6 victorias en los primeros 7 tableros resueltos, con goleadas 3-0 de Dhiego N y Luis David y cierre categórico sin darle respiro a Orion.",
      "duelos": [
        {
          "nro": 1,
          "mi": "Pedrinho",
          "gMI": null,
          "gRival": null,
          "rival": "Murcia",
          "res": "NJ"
        },
        {
          "nro": 2,
          "mi": "FelipeMj",
          "gMI": 1,
          "gRival": 0,
          "rival": "Shaggy",
          "res": "W"
        },
        {
          "nro": 3,
          "mi": "Rique",
          "gMI": 1,
          "gRival": 3,
          "rival": "Nicolás",
          "res": "L"
        },
        {
          "nro": 4,
          "mi": "Dhiego N",
          "gMI": 3,
          "gRival": 0,
          "rival": "Diego A",
          "res": "W"
        },
        {
          "nro": 5,
          "mi": "Luis David",
          "gMI": 3,
          "gRival": 0,
          "rival": "Dudu",
          "res": "W"
        },
        {
          "nro": 6,
          "mi": "Jairo C",
          "gMI": null,
          "gRival": null,
          "rival": "Titinho",
          "res": "NJ"
        },
        {
          "nro": 7,
          "mi": "GB7",
          "gMI": 1,
          "gRival": 0,
          "rival": "Yonatan",
          "res": "W"
        },
        {
          "nro": 8,
          "mi": "Karlos S",
          "gMI": 2,
          "gRival": 1,
          "rival": "Daniel",
          "res": "W"
        },
        {
          "nro": 9,
          "mi": "Blackwhite",
          "gMI": null,
          "gRival": null,
          "rival": "Liu",
          "res": "NJ"
        },
        {
          "nro": 10,
          "mi": "Fernando",
          "gMI": 2,
          "gRival": 1,
          "rival": "Emmanuel",
          "res": "W"
        },
        {
          "nro": 11,
          "mi": "Paltozo",
          "gMI": null,
          "gRival": null,
          "rival": "Diego F",
          "res": "NJ"
        }
      ]
    },
    {
      "id": "trofeo-174",
      "trophyNro": 174,
      "badge": "TROFEO #174 · HISTÓRICO",
      "torneo": "CAMPEONATO SULAMERICANO",
      "instancia": "GRAN FINAL",
      "federacion": "OBQ",
      "fecha": "29/04/2025",
      "rival": "DARKNESS SPARTANS",
      "rivalLogo": "assets/rival-darkness-spartans.jpg",
      "marcadorMI": 2,
      "marcadorRival": 1,
      "notaMarcador": "2 EMPATES · CAMPEÓN · 29/04/2025",
      "desempate": null,
      "camino": null,
      "banner": "assets/banner-174.jpg",
      "captura": "assets/captura-174.jpg",
      "protagonista": {
        "nombre": "Diego K",
        "rol": "Analista & Figura de la Final · Victoria clave 3-1 ante Navas para inclinar la serie",
        "foto": "assets/players/diego-k.jpg",
        "fotoFull": "assets/players/diego-k-full.jpg"
      },
      "resumen": "En plena temporada récord de 2025 —el año más prolífico y arrollador de nuestra historia, con 102 títulos oficiales—, Master Invictus construyó una racha memorable frente a Darkness Spartans (DAS), uno de los rivales más duros y con mayor respaldo económico del circuito. En esta Gran Final del Campeonato Sulamericano de la federación OBQ, el equipo respondió con templanza y oficio en una serie cerradísima a cinco tableros: tras ceder el primer punto, Exe igualó el cruce venciendo 2-1 a Juanca, mientras Nik (2-2) y Luccas (2-2) sostuvieron el pulso en duelos de máxima tensión. Todo quedó servido para Diego K, ya consagrado como uno de los mejores latinoamericanos de la historia y uno de los mayores dominadores de Neymar in-game. Titular inamovible durante un 2025 consagratorio, Diego se lució en el momento cumbre y superó con autoridad 3-1 a Navas para sellar el 2-1 definitivo y levantar otra corona continental.",
      "datoCurioso": "En una final de margen mínimo (2-1 con dos empates 2-2 de Nik y Luccas), los tres goles de Diego K frente a Navas inclinaron definitivamente la serie y consolidaron el dominio de Master Invictus sobre DAS en pleno 2025 histórico.",
      "duelos": [
        {
          "nro": 1,
          "mi": "Alan A",
          "gMI": 0,
          "gRival": 2,
          "rival": "Juan",
          "res": "L"
        },
        {
          "nro": 2,
          "mi": "Exe",
          "gMI": 2,
          "gRival": 1,
          "rival": "Juanca",
          "res": "W"
        },
        {
          "nro": 3,
          "mi": "Nik",
          "gMI": 2,
          "gRival": 2,
          "rival": "Jason",
          "res": "D"
        },
        {
          "nro": 4,
          "mi": "Diego K",
          "gMI": 3,
          "gRival": 1,
          "rival": "Navas",
          "res": "W"
        },
        {
          "nro": 5,
          "mi": "Luccas",
          "gMI": 2,
          "gRival": 2,
          "rival": "Theylor",
          "res": "D"
        }
      ]
    },
    {
      "id": "trofeo-193",
      "trophyNro": 193,
      "badge": "TROFEO #193 · HISTÓRICO",
      "torneo": "CUP SERIES",
      "instancia": "GRAN FINAL",
      "federacion": "FED BEST EFOOTBALL",
      "fecha": "14/06/2025",
      "rival": "SHELBY",
      "rivalLogo": "assets/rival-shelby.jpg",
      "marcadorMI": 3,
      "marcadorRival": 2,
      "notaMarcador": "CAMPEÓN · 14/06/2025",
      "desempate": null,
      "camino": null,
      "banner": "assets/banner-193.jpg",
      "captura": "assets/captura-193.jpg",
      "protagonista": {
        "nombre": "Joel Ac",
        "rol": "MVP de la Final · El ecuatoriano más ganador de la historia · Selló el 2-1 clave ante Picado",
        "foto": "assets/players/joel-ac.jpg",
        "fotoFull": "assets/players/joel-ac-full.jpg"
      },
      "resumen": "Dicen que lo más difícil es empezar, pero a Joel Ac nunca le tembló el pulso. En una Gran Final de máxima tensión frente al clásico rival Shelby por la Cup Series de FED BEST EFOOTBALL, Master Invictus impuso oficio y camiseta para sellar el 3-2 definitivo en plena temporada récord de 102 títulos. Tras el vibrante 4-3 de César ante Alberto y el triunfo quirúrgico 1-0 de Nik frente a Vadio, apareció la magia y el tiki-taka inconfundible de Joel Ac para doblegar 2-1 a Picado y asegurar la copa. El mejor ecuatoriano en la historia de PES y eFootball —figura en Black Leyends durante la era PES y baluarte de nuestra franja roja desde 2023— acumula más de seis años ininterrumpidos en la élite: muchas veces infravalorado frente a compatriotas con mayor paso por Brasil o su selección, pero sin rival en calidad, juego asociativo ni vitrina como el ecuatoriano más ganador de todos los tiempos.",
      "datoCurioso": "En una serie 5vs5 cerradísima ante Shelby —donde las dos caídas de Master Invictus fueron apenas por un gol—, la victoria 2-1 de Joel Ac sobre Picado inclinó definitivamente la final y sumó otra noche gloriosa al historial del clásico.",
      "duelos": [
        {
          "nro": 1,
          "mi": "Cesar",
          "gMI": 4,
          "gRival": 3,
          "rival": "Alberto",
          "res": "W"
        },
        {
          "nro": 2,
          "mi": "Nik",
          "gMI": 1,
          "gRival": 0,
          "rival": "Vadio",
          "res": "W"
        },
        {
          "nro": 3,
          "mi": "Luccas",
          "gMI": 1,
          "gRival": 2,
          "rival": "Tismey",
          "res": "L"
        },
        {
          "nro": 4,
          "mi": "Joel Ac",
          "gMI": 2,
          "gRival": 1,
          "rival": "Picado",
          "res": "W"
        },
        {
          "nro": 5,
          "mi": "Pastrana",
          "gMI": 0,
          "gRival": 1,
          "rival": "Andrés G",
          "res": "L"
        }
      ]
    },
    {
      "id": "trofeo-200",
      "trophyNro": 200,
      "badge": "TROFEO #200 · BICENTENARIO",
      "torneo": "THE MESSI EXPERIENCE",
      "instancia": "GRAN FINAL",
      "federacion": "FEDELATAM",
      "fecha": "02/07/2025",
      "rival": "SPACE FEAR",
      "rivalLogo": "assets/rival-space-fear.jpg",
      "marcadorMI": 3,
      "marcadorRival": 2,
      "notaMarcador": "2 EMPATES · CAMPEÓN · 02/07/2025",
      "desempate": null,
      "camino": null,
      "banner": "assets/banner-200.jpg",
      "captura": "assets/captura-200.jpg",
      "protagonista": {
        "nombre": "Luiz Nub",
        "rol": "Leyenda & Figura de la Final · Contundente 4-2 ante Darbok para encaminar el título #200",
        "foto": "assets/players/luiz-nub.jpg",
        "fotoFull": "assets/players/luiz-nub.jpg"
      },
      "resumen": "El hito inolvidable que metió a Master Invictus en la barrera histórica de las doscientas coronas oficiales. En pleno 2025 récord de 102 títulos, la Gran Final de The Messi Experience de FEDELATAM enfrentó a la franja roja contra Space Fear en una serie cerradísima a siete tableros que se resolvió por detalles. Tras el empate inicial de Jessinho (2-2 ante Mago) y una dura caída en el segundo cruce, emergió la jerarquía descomunal de Luiz Nub: leyenda viva del juego que se despachó con un contundente 4-2 frente a Darbok para cambiar la inercia del partido. Joel Ac sumó un triunfo clave 3-2 ante Rico, Exe sostuvo el pulso con un 1-1 frente a Antony y, en el séptimo y decisivo tablero, Luccas impuso su sangre fría habitual venciendo 1-0 a Cesar para sellar el 3-2 definitivo y levantar el histórico Trofeo #200.",
      "datoCurioso": "La victoria bicentenaria se resolvió por margen mínimo (3-2 con dos empates): los cuatro goles de Luiz Nub frente a Darbok fueron la mayor anotación de Master Invictus en la final, mientras que Luccas cerró la serie en el tablero #7 con un quirúrgico 1-0.",
      "duelos": [
        {
          "nro": 1,
          "mi": "Jessinho",
          "gMI": 2,
          "gRival": 2,
          "rival": "Mago",
          "res": "D"
        },
        {
          "nro": 2,
          "mi": "Cardona",
          "gMI": 1,
          "gRival": 4,
          "rival": "Nik",
          "res": "L"
        },
        {
          "nro": 3,
          "mi": "Luiz Nub",
          "gMI": 4,
          "gRival": 2,
          "rival": "Darbok",
          "res": "W"
        },
        {
          "nro": 4,
          "mi": "Joel Ac",
          "gMI": 3,
          "gRival": 2,
          "rival": "Rico",
          "res": "W"
        },
        {
          "nro": 5,
          "mi": "Exe",
          "gMI": 1,
          "gRival": 1,
          "rival": "Antony",
          "res": "D"
        },
        {
          "nro": 6,
          "mi": "Diego K",
          "gMI": 0,
          "gRival": 3,
          "rival": "Kgol",
          "res": "L"
        },
        {
          "nro": 7,
          "mi": "Luccas",
          "gMI": 1,
          "gRival": 0,
          "rival": "Cesar",
          "res": "W"
        }
      ]
    },
    {
      "id": "trofeo-201",
      "trophyNro": 201,
      "badge": "TROFEO #201 · HISTÓRICO",
      "torneo": "XTETRME SOCCER",
      "instancia": "GRAN FINAL",
      "federacion": "FED BEST EFOOTBALL",
      "fecha": "05/07/2025",
      "rival": "DEATH ATTACK",
      "rivalLogo": "assets/rival-death-attack.jpg",
      "marcadorMI": 3,
      "marcadorRival": 3,
      "notaMarcador": null,
      "desempate": {
        "mi": "Luccas",
        "gMI": 1,
        "gRival": 0,
        "rival": "Sotto"
      },
      "camino": {
        "mi": [
          {
            "fase": "Cuartos de Final",
            "rival": "COBE"
          },
          {
            "fase": "Semifinal",
            "rival": "Tutty FC"
          }
        ],
        "rival": [
          {
            "fase": "Cuartos de Final",
            "rival": "Ragnarok"
          },
          {
            "fase": "Semifinal",
            "rival": "Annihilators"
          }
        ]
      },
      "banner": "assets/banner-201.jpg",
      "captura": "assets/captura-201.jpg",
      "protagonista": {
        "nombre": "Luccas",
        "rol": "Héroe de la Final · Derrotó a Kaio (2-0) y ganó el desempate decisivo (1-0 vs Sotto)",
        "foto": "assets/players/luccas.jpg",
        "fotoFull": "assets/players/luccas-full.jpg"
      },
      "resumen": "En pleno 2025 récord (102 títulos en un año), Master Invictus superó a COBE en cuartos y a Tutty FC en semifinales para citarse en una Gran Final de infarto ante un Death Attack que llegaba encendido tras eliminar a Ragnarok y Annihilators. Era una noche hecha a la medida de Luccas: considerado por muchos el mejor o segundo mejor chileno de todos los tiempos, demostró en cada balón por qué es una de las piezas más cotizadas de la escena mundial y brasileña. Dueño de una de las mayores regularidades vistas en toda la era eFootball —capaz de volver normal lo anormal semana tras semana—, dio el golpe inicial venciendo 2-0 a Kaio, la máxima figura rival. Luego, Joel Ac y VP sumaron puntos clave para igualar 3-3 el global, y en el desempate a partido único Luccas impuso toda su jerarquía para derrotar 1-0 a Sotto y sellar la inolvidable copa #201.",
      "datoCurioso": "El destino cerró el círculo perfecto: Luccas, quien había estado en la vereda rival en la final del Trofeo #100, venció al mejor jugador de Death Attack (Kaio) y luego definió el desempate con la franja roja para darle a Master Invictus su histórico Trofeo #201.",
      "duelos": [
        {
          "nro": 1,
          "mi": "Luccas",
          "gMI": 2,
          "gRival": 0,
          "rival": "Kaio",
          "res": "W"
        },
        {
          "nro": 2,
          "mi": "Joel Ac",
          "gMI": 2,
          "gRival": 1,
          "rival": "Patukzn",
          "res": "W"
        },
        {
          "nro": 3,
          "mi": "Exe",
          "gMI": 0,
          "gRival": 5,
          "rival": "Mendonca",
          "res": "L"
        },
        {
          "nro": 4,
          "mi": "Abdiel",
          "gMI": 1,
          "gRival": 2,
          "rival": "Sotto",
          "res": "L"
        },
        {
          "nro": 5,
          "mi": "Luiz Nub",
          "gMI": 1,
          "gRival": 1,
          "rival": "Stiven Restrepo",
          "res": "D"
        },
        {
          "nro": 6,
          "mi": "Cardona",
          "gMI": 1,
          "gRival": 3,
          "rival": "Titinho",
          "res": "L"
        },
        {
          "nro": 7,
          "mi": "VP",
          "gMI": 1,
          "gRival": 0,
          "rival": "Boyka",
          "res": "W"
        }
      ]
    },
    {
      "id": "trofeo-232",
      "trophyNro": 232,
      "badge": "TROFEO #232 · HISTÓRICO",
      "torneo": "THE MESSI EXPERIENCE",
      "instancia": "GRAN FINAL",
      "federacion": "FEDELATAM",
      "fecha": "26/08/2025",
      "rival": "TM FORZE",
      "rivalLogo": "assets/rival-forze.jpg",
      "marcadorMI": 5,
      "marcadorRival": 4,
      "notaMarcador": "1 EMPATE · CAMPEÓN · 26/08/2025",
      "desempate": null,
      "camino": null,
      "banner": "assets/banner-232.jpg",
      "captura": "assets/captura-232.jpg",
      "protagonista": {
        "nombre": "Exe",
        "rol": "Figura Decisiva · Venció 1-0 a Kayyoum en el último VS para sellar el título #232",
        "foto": "assets/players/exe.jpg",
        "fotoFull": "assets/players/exe-full.jpg"
      },
      "resumen": "TM Forze era el clan del momento: un proyecto armado a base de fuerte inversión económica y reforzado con nombres de peso como Coringa, Eugenio (nuestro querido Velhinho, quien había vestido la franja antes de partir) y cracks internacionales como Kayyoum y Tubako. Enfrente, Master Invictus salió con equipo de casa, solidez y camiseta. Pese a sufrir las duras derrotas de sus dos estrellas del momento —César (2-3) y Nik (1-3)—, el plantel sacó la serie adelante a pura garra: Pastrana rescató un empate clave, Cardona, Nico y Luccas golpearon con autoridad, y un FelipeMj en el tramo final de su carrera dio una lección de oficio goleando 3-0 a Tubako. Todo se definió en el último tablero, donde un joven Exe —que apenas comenzaba a foguearse en la élite y a tallar su nombre en el plano internacional— irrumpió como un Messi de 18 años en su noche de consagración: venció 1-0 a Kayyoum para firmar el 5-4 definitivo, cruzando para siempre el umbral que separa a la promesa de la realidad. Aquella noche, la historia venció a la chequera.",
      "datoCurioso": "Dos de los golpes más recordados de la final llegaron justamente frente a los fichajes internacionales del otro lado del mundo: el 3-0 a puro oficio de FelipeMj sobre Tubako y el 1-0 decisivo de Exe ante Kayyoum en el último encuentro de la serie. En la vereda rival también estuvo Eugenio (Velhinho), recordado exjugador de Master Invictus.",
      "duelos": [
        {
          "nro": 1,
          "mi": "Joel Ac",
          "gMI": 1,
          "gRival": 2,
          "rival": "Calcina",
          "res": "L"
        },
        {
          "nro": 2,
          "mi": "Cesar",
          "gMI": 2,
          "gRival": 3,
          "rival": "Coringa",
          "res": "L"
        },
        {
          "nro": 3,
          "mi": "Nik",
          "gMI": 1,
          "gRival": 3,
          "rival": "Eugenio",
          "res": "L"
        },
        {
          "nro": 4,
          "mi": "Pastrana",
          "gMI": 2,
          "gRival": 2,
          "rival": "Gabriel",
          "res": "D"
        },
        {
          "nro": 5,
          "mi": "Cardona",
          "gMI": 1,
          "gRival": 0,
          "rival": "Merynho",
          "res": "W"
        },
        {
          "nro": 6,
          "mi": "Rique",
          "gMI": 1,
          "gRival": 2,
          "rival": "Israel",
          "res": "L"
        },
        {
          "nro": 7,
          "mi": "Exe",
          "gMI": 1,
          "gRival": 0,
          "rival": "Kayyoum",
          "res": "W"
        },
        {
          "nro": 8,
          "mi": "FelipeMj",
          "gMI": 3,
          "gRival": 0,
          "rival": "Tubako",
          "res": "W"
        },
        {
          "nro": 9,
          "mi": "Nico",
          "gMI": 2,
          "gRival": 0,
          "rival": "Javier Fierro",
          "res": "W"
        },
        {
          "nro": 10,
          "mi": "Luccas",
          "gMI": 3,
          "gRival": 0,
          "rival": "Andy",
          "res": "W"
        }
      ]
    },
    {
      "id": "trofeo-250",
      "trophyNro": 250,
      "badge": "TROFEO #250 · LEYENDA",
      "torneo": "SUPER CUP",
      "instancia": "GRAN FINAL",
      "federacion": "VIKINGS LEAGUE",
      "fecha": "14/11/2025",
      "rival": "FENIX",
      "rivalLogo": "assets/rival-fenix.jpg",
      "marcadorMI": 3,
      "marcadorRival": 2,
      "notaMarcador": null,
      "desempate": {
        "mi": "Luccas",
        "gMI": 2,
        "gRival": 0,
        "rival": "Quick"
      },
      "camino": null,
      "banner": "assets/banner-250.jpg",
      "captura": "assets/captura-250.jpg",
      "protagonista": {
        "nombre": "Luccas",
        "rol": "Héroe del #250 · Goleó 6-1 en su serie y liquidó 2-0 a Quick en el desempate definitivo",
        "foto": "assets/players/luccas.jpg",
        "fotoFull": "assets/players/luccas-full.jpg"
      },
      "resumen": "Llegar a la cifra legendaria de los 250 títulos oficiales exigió carácter contra todo y contra todos. En la Gran Final de la Super Cup de Vikings League frente a Fenix, la serie arrancó envuelta en una fuerte polémica externa: una decisión arbitral injusta adjudicó un W.O. en el primer tablero de Exe, regalando ventaja de escritorio al rival y obligando a Master Invictus a remar cuesta arriba. Tras el empate luchado de Samuel (1-1 ante Carlos) y la caída ajustada de Nico (2-3 frente a Quick), el equipo sacó la mística de los grandes: Joel Ac sumó un triunfo clave 2-1 y Luccas desató una exhibición demoledora con un contundente 6-1 para emparejar la serie y forzar el desempate. En el cruce decisivo a muerte súbita, Luccas volvió a hacerse gigante bajo máxima presión y doblegó con autoridad 2-0 a Quick —el verdugo rival de la serie— para sellar el 3-2 global y conquistar la histórica copa #250 en la cancha.",
      "datoCurioso": "El punto inicial de Fenix llegó por un polémico W.O. externo en el tablero #1 (no computable como derrota en cancha para Exe). Aun con el viento en contra, Luccas firmó un parcial implacable de 8 goles a favor y apenas 1 en contra entre su goleada 6-1 y el desempate 2-0 ante Quick para asegurar la corona #250.",
      "duelos": [
        {
          "nro": 1,
          "mi": "Exe",
          "gMI": 0,
          "gRival": 1,
          "rival": "Tucu",
          "res": "WO",
          "nota": "W.O. externo"
        },
        {
          "nro": 2,
          "mi": "Samuel",
          "gMI": 1,
          "gRival": 1,
          "rival": "Carlos",
          "res": "D"
        },
        {
          "nro": 3,
          "mi": "Nico",
          "gMI": 2,
          "gRival": 3,
          "rival": "Quick",
          "res": "L"
        },
        {
          "nro": 4,
          "mi": "Luccas",
          "gMI": 6,
          "gRival": 1,
          "rival": "Fenix",
          "res": "W"
        },
        {
          "nro": 5,
          "mi": "Joel Ac",
          "gMI": 2,
          "gRival": 1,
          "rival": "Fenix",
          "res": "W"
        }
      ]
    },
    {
      "id": "trofeo-251",
      "trophyNro": 251,
      "badge": "TROFEO #251 · LEYENDA",
      "torneo": "PRIMERA DIVISIÓN",
      "instancia": "GRAN FINAL",
      "federacion": "FIEM",
      "fecha": "18/11/2025",
      "rival": "PURESKILL",
      "rivalLogo": "assets/rival-pureskill.jpg",
      "marcadorMI": 2,
      "marcadorRival": 1,
      "notaMarcador": "3 EMPATES · CAMPEÓN · 18/11/2025",
      "desempate": null,
      "camino": null,
      "banner": "assets/banner-251.jpg",
      "captura": "assets/captura-251.jpg",
      "protagonista": {
        "nombre": "Nik",
        "rol": "El mejor peruano de la era eFootball · Triunfo decisivo 3-2 ante Matías J. en la final #251",
        "foto": "assets/players/nik.jpg",
        "fotoFull": "assets/players/nik-full.jpg"
      },
      "resumen": "A dos meses de cerrar el año más bestial de nuestra historia —un 2025 irrepetible de 102 títulos oficiales—, Master Invictus superó la barrera legendaria de los 250 campeonatos (Trofeo #251) conquistando la Primera División de FIEM frente a PureSkill. En una serie cerradísima a seis tableros donde cada gol valía oro, Cardona (2-2), Diego K (1-1) y Jean Franco (2-2) sostuvieron el pulso en duelos de máxima tensión y Nico sumó un triunfo vital (2-1 ante Gabi) para mantener vivo el cruce. Pero la noche llevó la firma indiscutible de Nik: considerado el mejor jugador peruano de todos los tiempos en la era eFootball, demostró en el momento más caliente por qué su nombre está grabado en la élite continental. En un partidazo electrizante, doblegó 3-2 a Matías J. para inclinar la balanza 2-1 y desatar otra vuelta olímpica inmortal para la franja roja.",
      "datoCurioso": "Aunque hoy ya no integra la plantilla activa, Nik dejó su nombre grabado para siempre en el museo de Master Invictus con aquella victoria 3-2 que aseguró la histórica corona #251.",
      "duelos": [
        {
          "nro": 1,
          "mi": "Nico",
          "gMI": 2,
          "gRival": 1,
          "rival": "Gabi",
          "res": "W"
        },
        {
          "nro": 2,
          "mi": "Cardona",
          "gMI": 2,
          "gRival": 2,
          "rival": "JV",
          "res": "D"
        },
        {
          "nro": 3,
          "mi": "Nik",
          "gMI": 3,
          "gRival": 2,
          "rival": "Matías J.",
          "res": "W"
        },
        {
          "nro": 4,
          "mi": "Exe",
          "gMI": 0,
          "gRival": 4,
          "rival": "Twelve",
          "res": "L"
        },
        {
          "nro": 5,
          "mi": "Diego K",
          "gMI": 1,
          "gRival": 1,
          "rival": "Pepe",
          "res": "D"
        },
        {
          "nro": 6,
          "mi": "Jean Franco",
          "gMI": 2,
          "gRival": 2,
          "rival": "Gustavo",
          "res": "D"
        }
      ]
    }
  ],

  // Historial VS y Clásicos
  rivalidades: [
    {
        "id": "black-leyends",
        "nombre": "BLACK LEYENDS",
        "sigla": "BKL",
        "logo": "assets/rival-black-leyends.jpg",
        "categoria": "Clásico Histórico",
        "etiquetaEspecial": "#1 · LA MÁXIMA RIVALIDAD",
        "era": "PES & eFootball",
        "g": 71,
        "e": 15,
        "p": 62,
        "finales": {
            "mi": 21,
            "rival": 14
        },
        "resumen": "La máxima rivalidad en la historia de PES y eFootball. 148 enfrentamientos oficiales y 35 finales disputadas frente a frente entre los dos grandes colosos del circuito, con historial favorable para Master Invictus tanto en el balance general (71G · 15E · 62P) como en finales directas por el título (21–14).",
        "duelosClave": [],
        "figurasMI": [
            "David Osorio",
            "Quintero",
            "Sebastian N.",
            "FelipeMj",
            "Joel Ac",
            "Ayman",
            "Luis David",
            "Josue V"
        ],
        "figurasRival": [
            "Arellano",
            "Paltozo",
            "Samuel",
            "Dary Werner",
            "Brian A",
            "Juan Jimenez",
            "Kelly",
            "Guiguiba"
        ],
        "dobleCamiseta": [],
        "desglose": {
            "pes": {
                "ser": 91,
                "g": 44,
                "e": 7,
                "p": 40,
                "pct": 50.9,
                "finMI": null,
                "finRiv": null
            },
            "ef": {
                "ser": 31,
                "g": 19,
                "e": 2,
                "p": 10,
                "pct": 63.4,
                "vsg": 111,
                "vse": 57,
                "vsp": 89,
                "gf": 394,
                "gc": 368,
                "dif": 26,
                "finMI": 2,
                "finRiv": 0
            }
        },
        "figurasEF": [
            {
                "n": "Josue V",
                "pj": 10,
                "pg": 7,
                "pe": 1,
                "pp": 2,
                "pct": 73.3
            },
            {
                "n": "Paltozo",
                "pj": 4,
                "pg": 4,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Exe",
                "pj": 4,
                "pg": 4,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Luis David",
                "pj": 7,
                "pg": 4,
                "pe": 2,
                "pp": 1,
                "pct": 66.7
            },
            {
                "n": "Nik",
                "pj": 3,
                "pg": 3,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Eraldinho",
                "pj": 7,
                "pg": 4,
                "pe": 1,
                "pp": 2,
                "pct": 61.9
            },
            {
                "n": "Marcos Vasquez",
                "pj": 4,
                "pg": 3,
                "pe": 1,
                "pp": 0,
                "pct": 83.3
            },
            {
                "n": "Luccas",
                "pj": 4,
                "pg": 3,
                "pe": 1,
                "pp": 0,
                "pct": 83.3
            }
        ],
        "figurasRivalEF": [
            {
                "n": "Paltozo",
                "pj": 7,
                "pg": 6,
                "pe": 0,
                "pp": 1,
                "pct": 85.7
            },
            {
                "n": "Yvl",
                "pj": 13,
                "pg": 6,
                "pe": 3,
                "pp": 4,
                "pct": 53.8
            },
            {
                "n": "Fabian C",
                "pj": 5,
                "pg": 4,
                "pe": 0,
                "pp": 1,
                "pct": 80.0
            },
            {
                "n": "Dary",
                "pj": 3,
                "pg": 3,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Aczino",
                "pj": 4,
                "pg": 3,
                "pe": 1,
                "pp": 0,
                "pct": 83.3
            },
            {
                "n": "Valmir",
                "pj": 4,
                "pg": 3,
                "pe": 0,
                "pp": 1,
                "pct": 75.0
            }
        ]
    },
    {
        "id": "ragnarok",
        "nombre": "RAGNAROK",
        "sigla": "RGK",
        "logo": "assets/rival-ragnarok.jpg",
        "categoria": "Clásico Histórico",
        "era": "PES & eFootball",
        "g": 67,
        "e": 9,
        "p": 56,
        "finales": {
            "mi": 15,
            "rival": 12
        },
        "resumen": "Uno de los clásicos más electrizantes y exigentes desde la era dorada del PES Mobile hasta eFootball: 132 enfrentamientos oficiales con ventaja para Master Invictus tanto en el historial global (67G · 9E · 56P, contabilizando los cruces previos ante Olympus, antiguo nombre de Ragnarok) como en finales directas por el título (15–12). Desde sus primeros duelos decisivos en 2020 hasta el gigante impulsado por Lplace (AKT) y fichajes estelares de Brasil y Chile, este clásico dejó tres noches inmortales en nuestro museo: el Trofeo #36 en el Torneo Águilas Aztecas (6-0 invicto ante Olympus), el Trofeo #100 en la Olympus Cup (6-4) y la remontada imposible del Trofeo #118 en la Copa Krypton FIEM (de 1-5 abajo a 6-5 global).",
        "duelosClave": [
            {
                "torneo": "Copa Krypton FIEM · Gran Final Ida y Vuelta (Trofeo #118)",
                "fecha": "15/07/2024",
                "marcador": "6 - 5 (Ida 1-3 · Vta 5-2)",
                "res": "W",
                "hazanaNro": 118
            },
            {
                "torneo": "Olympus Cup · Final (Trofeo #100)",
                "fecha": "13/12/2023",
                "marcador": "6 - 4",
                "res": "W",
                "hazanaNro": 100
            },
            {
                "torneo": "Torneo Águilas Aztecas · Gran Final vs Olympus (Trofeo #36)",
                "fecha": "22/09/2020",
                "marcador": "6 - 0",
                "res": "W",
                "hazanaNro": 36
            }
        ],
        "figurasMI": [
            "Jhonatan Cardona",
            "FelipeMj",
            "Quintero",
            "Blackwhite",
            "Eraldinho",
            "Pedrinho",
            "Belman",
            "Joel Ac",
            "Brayan C"
        ],
        "figurasRival": [
            "Juninho",
            "Oigres",
            "Medrado",
            "Alexandre",
            "Liu",
            "Jairo C",
            "Nicolas H",
            "Pedro"
        ],
        "dobleCamiseta": [
            "Luccas",
            "Diego K",
            "Shem",
            "Carlinhos"
        ],
        "desglose": {
            "pes": {
                "ser": 48,
                "g": 28,
                "e": 4,
                "p": 16,
                "pct": 61.1,
                "finMI": 8,
                "finRiv": 2
            },
            "ef": {
                "ser": 81,
                "g": 35,
                "e": 4,
                "p": 42,
                "pct": 44.9,
                "vsg": 190,
                "vse": 105,
                "vsp": 228,
                "gf": 714,
                "gc": 770,
                "dif": -56,
                "finMI": 4,
                "finRiv": 11
            }
        },
        "figurasEF": [
            {
                "n": "Brayan C",
                "pj": 7,
                "pg": 6,
                "pe": 0,
                "pp": 1,
                "pct": 85.7
            },
            {
                "n": "Belman",
                "pj": 13,
                "pg": 7,
                "pe": 2,
                "pp": 4,
                "pct": 59.0
            },
            {
                "n": "Jessinho",
                "pj": 3,
                "pg": 3,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Arthur",
                "pj": 4,
                "pg": 3,
                "pe": 0,
                "pp": 1,
                "pct": 75.0
            },
            {
                "n": "JV",
                "pj": 4,
                "pg": 3,
                "pe": 0,
                "pp": 1,
                "pct": 75.0
            },
            {
                "n": "Gustavo D",
                "pj": 3,
                "pg": 2,
                "pe": 0,
                "pp": 1,
                "pct": 66.7
            },
            {
                "n": "Gu1",
                "pj": 4,
                "pg": 2,
                "pe": 1,
                "pp": 1,
                "pct": 58.3
            }
        ],
        "figurasRivalEF": [
            {
                "n": "Juninho",
                "pj": 40,
                "pg": 28,
                "pe": 7,
                "pp": 5,
                "pct": 75.8
            },
            {
                "n": "Alexandre",
                "pj": 42,
                "pg": 24,
                "pe": 10,
                "pp": 8,
                "pct": 65.1
            },
            {
                "n": "Diego A",
                "pj": 22,
                "pg": 18,
                "pe": 3,
                "pp": 1,
                "pct": 86.4
            },
            {
                "n": "Shem",
                "pj": 23,
                "pg": 18,
                "pe": 1,
                "pp": 4,
                "pct": 79.7
            },
            {
                "n": "Khevin",
                "pj": 17,
                "pg": 13,
                "pe": 2,
                "pp": 2,
                "pct": 80.4
            },
            {
                "n": "Pedro",
                "pj": 12,
                "pg": 9,
                "pe": 1,
                "pp": 2,
                "pct": 77.8
            }
        ]
    },
    {
        "id": "darkness-spartans",
        "nombre": "DARKNESS SPARTANS",
        "sigla": "DAS",
        "logo": "assets/rival-darkness-spartans.jpg",
        "categoria": "Choque de Titanes",
        "era": "Era eFootball",
        "g": 54,
        "e": 11,
        "p": 40,
        "finales": {
            "mi": 15,
            "rival": 13
        },
        "resumen": "Nacido en 2023 y convertido rápidamente en uno de los gigantes de la era eFootball, Darkness Spartans (DAS) se consolidó como uno de nuestros mayores rivales modernos: 105 series oficiales con saldo favorable para Master Invictus (54G · 11E · 40P · 264 VS ganados y +56 en diferencia de gol). Frente a un proyecto con gran respaldo económico, la camiseta y el vestuario se impusieron también en las finales directas (15–13).",
        "duelosClave": [
            {
                "torneo": "Campeonato Sulamericano OBQ · Gran Final (Trofeo #174)",
                "fecha": "29/04/2025",
                "marcador": "2 - 1",
                "res": "W",
                "hazanaNro": 174
            }
        ],
        "figurasMI": [
            "Exe",
            "Luccas",
            "Diego K",
            "Edson",
            "Jean Franco",
            "Alan Amarilla",
            "Jhonatan Cardona",
            "Joel Ac"
        ],
        "figurasRival": [
            "Juan",
            "Nicocavs",
            "Luckz",
            "Navas",
            "Kaio",
            "Patukzn",
            "Jeffry",
            "Theylor"
        ],
        "dobleCamiseta": [],
        "desglose": {
            "pes": null,
            "ef": {
                "ser": 105,
                "g": 54,
                "e": 11,
                "p": 40,
                "pct": 54.9,
                "vsg": 264,
                "vse": 125,
                "vsp": 257,
                "gf": 1161,
                "gc": 1105,
                "dif": 56,
                "finMI": 12,
                "finRiv": 13
            }
        },
        "figurasEF": [
            {
                "n": "Luccas",
                "pj": 34,
                "pg": 18,
                "pe": 7,
                "pp": 9,
                "pct": 59.8
            },
            {
                "n": "Joel Ac",
                "pj": 24,
                "pg": 13,
                "pe": 3,
                "pp": 8,
                "pct": 58.3
            },
            {
                "n": "Jhonatan Cardona",
                "pj": 14,
                "pg": 7,
                "pe": 3,
                "pp": 4,
                "pct": 57.1
            },
            {
                "n": "Abdiel",
                "pj": 5,
                "pg": 5,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Eraldinho",
                "pj": 10,
                "pg": 5,
                "pe": 5,
                "pp": 0,
                "pct": 66.7
            },
            {
                "n": "Belman",
                "pj": 9,
                "pg": 5,
                "pe": 2,
                "pp": 2,
                "pct": 63.0
            },
            {
                "n": "Pedrinho",
                "pj": 6,
                "pg": 4,
                "pe": 1,
                "pp": 1,
                "pct": 72.2
            },
            {
                "n": "Andres",
                "pj": 6,
                "pg": 4,
                "pe": 1,
                "pp": 1,
                "pct": 72.2
            }
        ],
        "figurasRivalEF": [
            {
                "n": "Juan",
                "pj": 37,
                "pg": 24,
                "pe": 4,
                "pp": 9,
                "pct": 68.5
            },
            {
                "n": "Jason",
                "pj": 21,
                "pg": 12,
                "pe": 6,
                "pp": 3,
                "pct": 66.7
            },
            {
                "n": "Kaio",
                "pj": 19,
                "pg": 12,
                "pe": 2,
                "pp": 5,
                "pct": 66.7
            },
            {
                "n": "Will",
                "pj": 14,
                "pg": 7,
                "pe": 4,
                "pp": 3,
                "pct": 59.5
            },
            {
                "n": "Nicocavs",
                "pj": 5,
                "pg": 5,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Nico",
                "pj": 7,
                "pg": 5,
                "pe": 1,
                "pp": 1,
                "pct": 76.2
            }
        ]
    },
    {
        "id": "shelby",
        "nombre": "SHELBY",
        "sigla": "SHB",
        "logo": "assets/rival-shelby.jpg",
        "categoria": "Clásico Histórico",
        "era": "PES & eFootball",
        "g": 49,
        "e": 7,
        "p": 37,
        "finales": {
            "mi": 4,
            "rival": 5
        },
        "resumen": "Nacido en el cierre de la era PES y vigente hasta hoy en eFootball, Shelby se consolidó como uno de los clásicos más tensos y exigentes de nuestra historia (93 series oficiales). Master Invictus domina el historial global (49G · 7E · 37P: 18G–3E–8P en PES y 31G–4E–29P en eFootball), mientras que Shelby sostuvo una mínima ventaja en finales directas (4–5). Entre sus capítulos más recordados destaca la Gran Final de la Cup Series 2025 (3–2 · Trofeo #193) con Joel Ac como figura.",
        "duelosClave": [
            {
                "torneo": "Cup Series (FED BEST EFOOTBALL) · Gran Final (Trofeo #193)",
                "fecha": "14/06/2025",
                "marcador": "3 - 2",
                "res": "W",
                "hazanaNro": 193
            }
        ],
        "figurasMI": [
            "Karlos S",
            "Obando",
            "Luis David",
            "FelipeMj",
            "Blackwhite",
            "David Osorio",
            "Exe",
            "Bruninho"
        ],
        "figurasRival": [
            "Mago",
            "Diego Muniz",
            "Roney",
            "One",
            "Leo",
            "Mayorquin",
            "Andrés G",
            "Luckz"
        ],
        "dobleCamiseta": [
            "Roney"
        ],
        "desglose": {
            "pes": {
                "ser": 29,
                "g": 18,
                "e": 3,
                "p": 8,
                "pct": 65.5,
                "finMI": 1,
                "finRiv": 3
            },
            "ef": {
                "ser": 64,
                "g": 31,
                "e": 4,
                "p": 29,
                "pct": 50.5,
                "vsg": 188,
                "vse": 80,
                "vsp": 181,
                "gf": 689,
                "gc": 662,
                "dif": 27,
                "finMI": 3,
                "finRiv": 3
            }
        },
        "figurasEF": [
            {
                "n": "Luccas",
                "pj": 17,
                "pg": 10,
                "pe": 1,
                "pp": 6,
                "pct": 60.8
            },
            {
                "n": "Joel Ac",
                "pj": 13,
                "pg": 8,
                "pe": 3,
                "pp": 2,
                "pct": 69.2
            },
            {
                "n": "FelipeMj",
                "pj": 13,
                "pg": 8,
                "pe": 2,
                "pp": 3,
                "pct": 66.7
            },
            {
                "n": "Jairo C",
                "pj": 6,
                "pg": 6,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Seat",
                "pj": 9,
                "pg": 6,
                "pe": 1,
                "pp": 2,
                "pct": 70.4
            },
            {
                "n": "Luis David",
                "pj": 9,
                "pg": 6,
                "pe": 0,
                "pp": 3,
                "pct": 66.7
            },
            {
                "n": "Gu1",
                "pj": 10,
                "pg": 6,
                "pe": 1,
                "pp": 3,
                "pct": 63.3
            },
            {
                "n": "Nico",
                "pj": 5,
                "pg": 4,
                "pe": 0,
                "pp": 1,
                "pct": 80.0
            }
        ],
        "figurasRivalEF": [
            {
                "n": "Luckz",
                "pj": 13,
                "pg": 10,
                "pe": 0,
                "pp": 3,
                "pct": 76.9
            },
            {
                "n": "Diego",
                "pj": 10,
                "pg": 7,
                "pe": 1,
                "pp": 2,
                "pct": 73.3
            },
            {
                "n": "Pietrø",
                "pj": 4,
                "pg": 4,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Leo",
                "pj": 5,
                "pg": 4,
                "pe": 0,
                "pp": 1,
                "pct": 80.0
            },
            {
                "n": "One",
                "pj": 5,
                "pg": 4,
                "pe": 0,
                "pp": 1,
                "pct": 80.0
            },
            {
                "n": "Criss",
                "pj": 12,
                "pg": 5,
                "pe": 3,
                "pp": 4,
                "pct": 50.0
            }
        ]
    },
    {
        "id": "pureskill",
        "nombre": "PURESKILL",
        "sigla": "PSK",
        "logo": "assets/rival-pureskill.jpg",
        "categoria": "Rival de Élite",
        "era": "PES & eFootball",
        "g": 46,
        "e": 10,
        "p": 13,
        "resumen": "Uno de los rivales más enfrentados en nuestra historia (69 cruces oficiales), donde Master Invictus impuso una amplia paternidad tanto en el historial global (46G · 10E · 13P: 21G–2E–5P en PES y 25G–8E–8P en eFootball) como en finales directas por el título (7–3). Destaca la cerradísima Gran Final de Primera División de FIEM que nos consolidó sobre los 250 títulos (Trofeo #251 · 2–1).",
        "duelosClave": [
            {
                "torneo": "Primera División FIEM · Gran Final (Trofeo #251)",
                "fecha": "18/11/2025",
                "marcador": "2 - 1",
                "res": "W",
                "hazanaNro": 251
            }
        ],
        "figurasMI": [
            "FelipeMj",
            "Sebastian N.",
            "Diego Fabian",
            "Fernando",
            "Josue V",
            "Nico",
            "Quintero",
            "Nik"
        ],
        "figurasRival": [
            "Ilians",
            "Mathias",
            "Dionisio",
            "Biel",
            "Gabriel"
        ],
        "dobleCamiseta": [],
        "finales": {
            "mi": 7,
            "rival": 3
        },
        "desglose": {
            "pes": {
                "ser": 28,
                "g": 21,
                "e": 2,
                "p": 5,
                "pct": 77.4,
                "finMI": null,
                "finRiv": null
            },
            "ef": {
                "ser": 41,
                "g": 25,
                "e": 8,
                "p": 8,
                "pct": 67.5,
                "vsg": 145,
                "vse": 49,
                "vsp": 100,
                "gf": 542,
                "gc": 466,
                "dif": 76,
                "finMI": 3,
                "finRiv": 2
            }
        },
        "figurasEF": [
            {
                "n": "Luccas",
                "pj": 11,
                "pg": 9,
                "pe": 2,
                "pp": 0,
                "pct": 87.9
            },
            {
                "n": "Nico",
                "pj": 7,
                "pg": 6,
                "pe": 0,
                "pp": 1,
                "pct": 85.7
            },
            {
                "n": "FelipeMj",
                "pj": 5,
                "pg": 5,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Edson",
                "pj": 7,
                "pg": 5,
                "pe": 1,
                "pp": 1,
                "pct": 76.2
            },
            {
                "n": "Joel Ac",
                "pj": 9,
                "pg": 5,
                "pe": 1,
                "pp": 3,
                "pct": 59.3
            },
            {
                "n": "Gabriel Souza",
                "pj": 6,
                "pg": 4,
                "pe": 1,
                "pp": 1,
                "pct": 72.2
            },
            {
                "n": "Seat",
                "pj": 6,
                "pg": 4,
                "pe": 1,
                "pp": 1,
                "pct": 72.2
            },
            {
                "n": "Anderson B",
                "pj": 3,
                "pg": 3,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            }
        ],
        "figurasRivalEF": [
            {
                "n": "Gustavo",
                "pj": 10,
                "pg": 6,
                "pe": 1,
                "pp": 3,
                "pct": 63.3
            },
            {
                "n": "Gabriel",
                "pj": 12,
                "pg": 6,
                "pe": 0,
                "pp": 6,
                "pct": 50.0
            },
            {
                "n": "Ilians",
                "pj": 10,
                "pg": 5,
                "pe": 1,
                "pp": 4,
                "pct": 53.3
            },
            {
                "n": "Erick N",
                "pj": 11,
                "pg": 5,
                "pe": 2,
                "pp": 4,
                "pct": 51.5
            },
            {
                "n": "Rick",
                "pj": 3,
                "pg": 3,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Sebastian",
                "pj": 7,
                "pg": 4,
                "pe": 1,
                "pp": 2,
                "pct": 61.9
            }
        ]
    },
    {
        "id": "lcdp",
        "nombre": "LCDP",
        "sigla": "LCDP",
        "logo": "assets/rival-lcdp.jpg",
        "miLogo": "assets/escudo-mi-pes.jpg",
        "categoria": "Clásico Histórico",
        "era": "PES & eFootball",
        "g": 37,
        "e": 4,
        "p": 24,
        "finales": {
            "mi": 7,
            "rival": 5
        },
        "resumen": "La Crew Del Pes fue uno de los clanes más grandes y peligrosos de la época dorada de PES Mobile. Pese a la exigencia de sus planteles, Master Invictus marcó superioridad en el historial global (37G · 4E · 24P: 32G–2E–23P en PES Clásico y 5G–2E–1P en eFootball) y en finales directas (7–5), incluyendo el inolvidable 6-2 del Trofeo #70 en nuestro regreso a ASO-PES.",
        "duelosClave": [
            {
                "torneo": "Segunda División ASO-PES · Final (Trofeo #70)",
                "fecha": "11/01/2022",
                "marcador": "6 - 2",
                "res": "W",
                "hazanaNro": 70
            }
        ],
        "figurasMI": [
            "Gabriel Souza",
            "Obando",
            "Luis David",
            "Belman",
            "Karlos S",
            "Josue V",
            "Joel Ac",
            "FelipeMj"
        ],
        "figurasRival": [
            "Andrespg",
            "Jhonny",
            "Edu",
            "Diegby",
            "Criss",
            "Stiven R",
            "David N",
            "Yester"
        ],
        "dobleCamiseta": [],
        "desglose": {
            "pes": {
                "ser": 57,
                "g": 32,
                "e": 2,
                "p": 23,
                "pct": 57.3,
                "finMI": null,
                "finRiv": null
            },
            "ef": {
                "ser": 8,
                "g": 5,
                "e": 2,
                "p": 1,
                "pct": 70.8,
                "vsg": 36,
                "vse": 16,
                "vsp": 22,
                "gf": 88,
                "gc": 72,
                "dif": 16,
                "finMI": 0,
                "finRiv": 0
            }
        },
        "figurasEF": [
            {
                "n": "Karlos S",
                "pj": 5,
                "pg": 4,
                "pe": 0,
                "pp": 1,
                "pct": 80.0
            },
            {
                "n": "Diego Fabian",
                "pj": 3,
                "pg": 3,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Sergio David",
                "pj": 3,
                "pg": 3,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Luis David",
                "pj": 5,
                "pg": 3,
                "pe": 1,
                "pp": 1,
                "pct": 66.7
            },
            {
                "n": "Renato",
                "pj": 2,
                "pg": 2,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Camilo B",
                "pj": 3,
                "pg": 2,
                "pe": 1,
                "pp": 0,
                "pct": 77.8
            }
        ],
        "figurasRivalEF": [
            {
                "n": "Barbosa",
                "pj": 4,
                "pg": 4,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Steward",
                "pj": 4,
                "pg": 3,
                "pe": 0,
                "pp": 1,
                "pct": 75.0
            },
            {
                "n": "Edu",
                "pj": 7,
                "pg": 3,
                "pe": 3,
                "pp": 1,
                "pct": 57.1
            },
            {
                "n": "Jhonny",
                "pj": 2,
                "pg": 2,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            }
        ]
    },
    {
        "id": "tm-forze",
        "nombre": "TM FORZE",
        "sigla": "FRZ",
        "logo": "assets/rival-forze.jpg",
        "categoria": "Choque de Titanes",
        "era": "Era eFootball",
        "g": 13,
        "e": 0,
        "p": 13,
        "resumen": "La historia contra la chequera: el proyecto de mayor inversión económica de la era eFootball frente a la garra y solidez de Master Invictus. Un pulso parejísimo en el archivo oficial (13G · 0E · 13P) y favorable para la franja roja en finales directas (2–1), inmortalizado en la épica victoria 5–4 de The Messi Experience (Trofeo #232).",
        "duelosClave": [
            {
                "torneo": "The Messi Experience · Gran Final (Trofeo #232)",
                "fecha": "26/08/2025",
                "marcador": "5 - 4",
                "res": "W",
                "hazanaNro": 232
            }
        ],
        "figurasMI": [
            "Luccas",
            "Joel Ac",
            "Pedrinho",
            "Cesar",
            "Pastrana",
            "Abdiel"
        ],
        "figurasRival": [
            "Calcina",
            "Meriño",
            "Mago",
            "Akon",
            "Coringa",
            "Eugenio"
        ],
        "dobleCamiseta": [
            "Luccas",
            "Exe",
            "Eugenio (Velhinho)"
        ],
        "finales": {
            "mi": 2,
            "rival": 1
        },
        "desglose": {
            "pes": null,
            "ef": {
                "ser": 26,
                "g": 13,
                "e": 0,
                "p": 13,
                "pct": 50.0,
                "vsg": 64,
                "vse": 19,
                "vsp": 68,
                "gf": 279,
                "gc": 281,
                "dif": -2,
                "finMI": 2,
                "finRiv": 1
            }
        },
        "figurasEF": [
            {
                "n": "Luccas",
                "pj": 15,
                "pg": 9,
                "pe": 2,
                "pp": 4,
                "pct": 64.4
            },
            {
                "n": "FelipeMj",
                "pj": 4,
                "pg": 4,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Cesar",
                "pj": 9,
                "pg": 5,
                "pe": 1,
                "pp": 3,
                "pct": 59.3
            },
            {
                "n": "Pastrana",
                "pj": 6,
                "pg": 4,
                "pe": 1,
                "pp": 1,
                "pct": 72.2
            },
            {
                "n": "Luiz Nub",
                "pj": 2,
                "pg": 2,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Nico",
                "pj": 2,
                "pg": 2,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Pedrinho",
                "pj": 3,
                "pg": 2,
                "pe": 0,
                "pp": 1,
                "pct": 66.7
            }
        ],
        "figurasRivalEF": [
            {
                "n": "Calcina",
                "pj": 14,
                "pg": 11,
                "pe": 0,
                "pp": 3,
                "pct": 78.6
            },
            {
                "n": "Coringa",
                "pj": 9,
                "pg": 6,
                "pe": 2,
                "pp": 1,
                "pct": 74.1
            },
            {
                "n": "Eugênio",
                "pj": 5,
                "pg": 5,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "William",
                "pj": 5,
                "pg": 5,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Israel",
                "pj": 8,
                "pg": 5,
                "pe": 1,
                "pp": 2,
                "pct": 66.7
            }
        ]
    },
    {
        "id": "death-attack",
        "nombre": "DEATH ATTACK",
        "sigla": "DA",
        "logo": "assets/rival-death-attack.jpg",
        "categoria": "Rival de Élite",
        "era": "Era eFootball",
        "g": 12,
        "e": 2,
        "p": 2,
        "resumen": "Rival de élite de la era eFootball ante el cual Master Invictus sostiene una ventaja categórica (12G · 2E · 2P · 79,2% de efectividad) y eficacia perfecta en finales directas (1–0), protagonizando una de las noches más vibrantes de 2025: la Gran Final de Xtetrme Soccer definida en desempate 1–0 por Luccas para conquistar el Trofeo #201.",
        "duelosClave": [
            {
                "torneo": "Xtetrme Soccer · Gran Final (Trofeo #201)",
                "fecha": "05/07/2025",
                "marcador": "3 - 3 (1-0 Des.)",
                "res": "W",
                "hazanaNro": 201
            }
        ],
        "figurasMI": [
            "Luccas",
            "Joel Ac",
            "VP",
            "Luiz Nub",
            "Criss Castro",
            "Ariel N"
        ],
        "figurasRival": [
            "Kaio",
            "Sotto",
            "Mendonca",
            "Titinho",
            "Gabriel P",
            "Will"
        ],
        "dobleCamiseta": [],
        "finales": {
            "mi": 1,
            "rival": 0
        },
        "desglose": {
            "pes": null,
            "ef": {
                "ser": 16,
                "g": 12,
                "e": 2,
                "p": 2,
                "pct": 79.2,
                "vsg": 49,
                "vse": 5,
                "vsp": 22,
                "gf": 151,
                "gc": 107,
                "dif": 44,
                "finMI": 1,
                "finRiv": 0
            }
        },
        "figurasEF": [
            {
                "n": "Dhiego N",
                "pj": 4,
                "pg": 4,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Luccas",
                "pj": 3,
                "pg": 3,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Cesar",
                "pj": 3,
                "pg": 3,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Pastrana",
                "pj": 3,
                "pg": 3,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Rique",
                "pj": 4,
                "pg": 3,
                "pe": 0,
                "pp": 1,
                "pct": 75.0
            },
            {
                "n": "Diego Fabian",
                "pj": 5,
                "pg": 3,
                "pe": 1,
                "pp": 1,
                "pct": 66.7
            },
            {
                "n": "Alan Amarilla",
                "pj": 5,
                "pg": 3,
                "pe": 1,
                "pp": 1,
                "pct": 66.7
            }
        ],
        "figurasRivalEF": [
            {
                "n": "Alejandro",
                "pj": 2,
                "pg": 2,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Akir",
                "pj": 2,
                "pg": 2,
                "pe": 0,
                "pp": 0,
                "pct": 100.0
            },
            {
                "n": "Gabriel",
                "pj": 3,
                "pg": 2,
                "pe": 0,
                "pp": 1,
                "pct": 66.7
            },
            {
                "n": "Mendonca",
                "pj": 3,
                "pg": 2,
                "pe": 0,
                "pp": 1,
                "pct": 66.7
            },
            {
                "n": "Will",
                "pj": 4,
                "pg": 2,
                "pe": 1,
                "pp": 1,
                "pct": 58.3
            }
        ]
    },
    {
        "id": "fenix",
        "nombre": "FENIX",
        "sigla": "FNX",
        "logo": "assets/rival-fenix.jpg",
        "categoria": "Rival de Élite",
        "era": "Era eFootball",
        "g": 6,
        "e": 1,
        "p": 1,
        "finales": {
            "mi": 1,
            "rival": 0
        },
        "resumen": "Rival de la era eFootball ante el cual Master Invictus sostiene una clara superioridad en el historial global (6G · 1E · 1P), marcada por la épica Gran Final de la Super Cup de Vikings League que significó el histórico Trofeo #250: pese a un polémico W.O. externo en el primer tablero, Luccas brilló con un 6-1 y liquidó el desempate 2-0 ante Quick para levantar la copa en la cancha.",
        "duelosClave": [
            {
                "torneo": "Super Cup (Vikings League) · Gran Final (Trofeo #250)",
                "fecha": "14/11/2025",
                "marcador": "3 - 2 (2-0 Des.)",
                "res": "W",
                "hazanaNro": 250
            }
        ],
        "figurasMI": [
            "Luccas",
            "Joel Ac",
            "Samuel"
        ],
        "figurasRival": [
            "Quick",
            "Carlos",
            "Tucu"
        ],
        "dobleCamiseta": []
    },
    {
        "id": "orion-esports",
        "nombre": "ORION E-SPORTS",
        "sigla": "ORN",
        "logo": "assets/rival-orion.jpg",
        "categoria": "Rival de Élite",
        "era": "Era eFootball",
        "g": 1,
        "e": 1,
        "p": 1,
        "resumen": "Historial corto e igualado en el global (1G · 1E · 1P), pero inclinado a favor de Master Invictus en el partido más importante (1–0 en finales directas): la contundente goleada 6–1 en la Gran Final de la Copa da Liga Mercosul que marcó nuestro histórico Trofeo #150.",
        "duelosClave": [
            {
                "torneo": "Copa da Liga Mercosul · Gran Final (Trofeo #150)",
                "fecha": "16/11/2024",
                "marcador": "6 - 1",
                "res": "W",
                "hazanaNro": 150
            }
        ],
        "figurasMI": [
            "Dhiego N",
            "Fernando",
            "Luis David",
            "Karlos S"
        ],
        "figurasRival": [
            "Kevin Ríos",
            "Emmanuel",
            "Nicolás"
        ],
        "dobleCamiseta": [],
        "finales": {
            "mi": 1,
            "rival": 0
        }
    }

  ],

  plantilla: [
    {
      "num": 1,
      "nombre": "FelipeMj",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": [
        "Presidente",
        "Director Técnico"
      ],
      "foto": "assets/players/felipemj.jpg",
      "fotoFull": "assets/players/felipemj-full.jpg",
      "salonFama": "leyenda",
      "perfil": {
        "estado": "DT Activo - Retirado",
        "etapa": "2020 – Presente (Líder desde 2023)",
        "apodo": "Top one, MJ",
        "estilo": "Posesión Asfixiante",
        "formacion": "4-2-2-2",
        "fetiche": "Johan Cruyff",
        "rolVS": "Seguro de Vida",
        "prime": {
          "ATQ": 94,
          "PAS": 99,
          "REG": 93,
          "DEF": 97,
          "TAC": 98,
          "CLU": 97
        },
        "actual": {
          "ATQ": 88,
          "PAS": 91,
          "REG": 87,
          "DEF": 87,
          "TAC": 90,
          "CLU": 86
        },
        "habilidades": [
          "🧊 Posesión Asfixiante",
          "👟 Especialista en Pase de la Muerte",
          "🌪️ Gambeta en Baldosa",
          "⏱️ Enfriador de Partidos",
          "⚔️ Cazador de Clásicos",
          "📈 Regularidad de Hierro",
          "👑 Líder de Era",
          "🔴 Camiseta y Oficio"
        ],
        "clanes": "Avengers → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Considerado el mejor chileno en la historia de PES y parte del top 3 mundial de aquella era dorada, llevó su grandeza de la cancha a la pizarra. Campeón en PES Clásico y eFootball, asumió el mando en 2023 para comandar la etapa más laureada de Master Invictus, defendiendo siempre el Fútbol Total y marcando diferencias en las noches más calientes."
      }
    },
    {
      "num": 2,
      "nombre": "Josue V",
      "code": "PE",
      "pais": "Perú",
      "flag": "🇵🇪",
      "roles": [
        "Junta Directiva"
      ],
      "foto": "assets/players/josue.jpg",
      "fotoFull": "assets/players/josue-full.jpg",
      "salonFama": "leyenda",
      "perfil": {
        "estado": "Semi-retirado",
        "etapa": "2019 – Presente",
        "apodo": "Godsue, Cholo",
        "estilo": "Fútbol Rock & Roll",
        "formacion": "4-2-2-2",
        "fetiche": "Adriano",
        "rolVS": "Cazagigantes",
        "prime": {
          "ATQ": 96,
          "PAS": 92,
          "REG": 90,
          "DEF": 94,
          "TAC": 91,
          "CLU": 92
        },
        "actual": {
          "ATQ": 88,
          "PAS": 88,
          "REG": 88,
          "DEF": 84,
          "TAC": 82,
          "CLU": 86
        },
        "habilidades": [
          "🏹 Centrador Quirúrgico",
          "🧤 Control Manual de Arquero",
          "⚡ Improvisación Pura",
          "🔄 Camaleón de Sub-Táctica",
          "🔄 Espíritu de Remontada",
          "👑 Líder de Era",
          "🏆 Bicampeón de Eras",
          "🎲 Factor Caos"
        ],
        "clanes": "Infeimus Blood → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Rescatado de un clan al borde de desaparecer, nadie imaginó hasta dónde llegaría aquel peruano que arrancó sin focos ni etiquetas de crack. Sin ser el más estético, a pura garra, fútbol de barrio, improvisación y corazón gigante se ganó un nombre propio en la comunidad con triunfos inolvidables y condujo desde la capitanía al clan más grande de todos los tiempos."
      }
    },
    {
      "num": 3,
      "nombre": "David Osorio",
      "code": "CO",
      "pais": "Colombia",
      "flag": "🇨🇴",
      "roles": [
        "Junta Directiva",
        "Analista"
      ],
      "foto": "assets/players/osorio.jpg",
      "fotoFull": "assets/players/osorio-full.jpg",
      "salonFama": "leyenda",
      "perfil": {
        "estado": "Semi-retirado",
        "etapa": "2019 – Presente",
        "apodo": "Godsorio, Pantoja",
        "estilo": "Posesión Total (Tiki-Taka)",
        "formacion": "4-1-2-3",
        "fetiche": "Cruyff",
        "rolVS": "Estratega en Cancha",
        "prime": {
          "ATQ": 99,
          "PAS": 97,
          "REG": 91,
          "DEF": 93,
          "TAC": 93,
          "CLU": 94
        },
        "actual": {
          "ATQ": 88,
          "PAS": 89,
          "REG": 82,
          "DEF": 83,
          "TAC": 85,
          "CLU": 80
        },
        "habilidades": [
          "🪄 ADN Fútbol Total",
          "🧭 Salida Limpia desde el Fondo",
          "✂️ Cazador de Líneas de Pase",
          "⚔️ Cazador de Clásicos",
          "📈 Regularidad de Hierro",
          "👑 Líder de Era",
          "🤝 Pilar de Vestuario",
          "🦚 Ego de Galáctico"
        ],
        "clanes": "Winning Eleven → Master Invictus → Elite Jkz → Toronto → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Polémico como pocos y dueño del ego más grande de la comunidad —con justa razón—, fue el mejor colombiano de la historia de PES y máximo exponente de la posesión cafetera. Aunque en eFootball no repitió esa cumbre, sus meses invicto y finales definidas lo hicieron inmortal: lo amas o lo odias, pero en Master Invictus tiene sitial eterno."
      }
    },
    {
      "num": 4,
      "nombre": "Joel Ac",
      "code": "EC",
      "pais": "Ecuador",
      "flag": "🇪🇨",
      "roles": [
        "Junta Directiva",
        "Diseño Gráfico"
      ],
      "foto": "assets/players/joel-ac.jpg",
      "fotoFull": "assets/players/joel-ac-full.jpg",
      "salonFama": "leyenda",
      "perfil": {
        "estado": "Semi-retirado",
        "etapa": "2023 – Presente",
        "estilo": "Posesión Total (Tiki-Taka)",
        "formacion": "4-2-2-2",
        "fetiche": "Zico",
        "rolVS": "Todoterreno",
        "prime": {
          "ATQ": 95,
          "PAS": 99,
          "REG": 94,
          "DEF": 93,
          "TAC": 95,
          "CLU": 94
        },
        "actual": {
          "ATQ": 88,
          "PAS": 93,
          "REG": 89,
          "DEF": 85,
          "TAC": 85,
          "CLU": 86
        },
        "habilidades": [
          "🪄 ADN Fútbol Total",
          "🎼 Director de Orquesta",
          "🧭 Salida Limpia desde el Fondo",
          "🕺 Maestro del Doble Toque",
          "🌪️ Gambeta en Baldosa",
          "⏱️ Enfriador de Partidos",
          "🔄 Espíritu de Remontada",
          "🏆 Bicampeón de Eras"
        ],
        "clanes": "Avengers → Black Leyends → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Considerado por los entendidos como el mejor ecuatoriano de todos los tiempos, brilló con un nivel excelso tanto en la era PES como en eFootball. Con más de tres años defendiendo la franja roja, es sinónimo de fútbol champagne, tiki-taka puro y noches de gloria que engrandecieron la vitrina de Master Invictus."
      }
    },
    {
      "num": 5,
      "nombre": "Luccas",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": [
        "Junta Directiva"
      ],
      "foto": "assets/players/luccas.jpg",
      "fotoFull": "assets/players/luccas-full.jpg",
      "salonFama": "leyenda",
      "perfil": {
        "estado": "Activo",
        "etapa": "2023 – Presente",
        "apodo": "LM",
        "estilo": "Posesión Total (Tiki-Taka)",
        "formacion": "4-2-2-2",
        "fetiche": "Cruyff",
        "rolVS": "Cerrador / Desempates",
        "prime": {
          "ATQ": 96,
          "PAS": 98,
          "REG": 94,
          "DEF": 94,
          "TAC": 96,
          "CLU": 99
        },
        "actual": {
          "ATQ": 92,
          "PAS": 94,
          "REG": 94,
          "DEF": 87,
          "TAC": 90,
          "CLU": 92
        },
        "habilidades": [
          "🪄 ADN Fútbol Total",
          "🎼 Director de Orquesta",
          "🧊 Posesión Asfixiante",
          "🕺 Maestro del Doble Toque",
          "🎮 Domador del Super-Cancel",
          "⏱️ Enfriador de Partidos",
          "⚡ Especialista en Desempates",
          "📈 Regularidad de Hierro"
        ],
        "clanes": "Ragnarok → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Iniciado en el cierre de la era PES, se consagró como el mejor jugador chileno de eFootball tras brillar en Ragnarok y llevar su jerarquía a la cima en Master Invictus. Dueño de un fútbol reconocible, pulcro y ganador —con más de cuatro años en la élite absoluta—, LM es la constancia hecha jugador."
      }
    },
    {
      "num": 6,
      "nombre": "Diego K",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": [
        "Junta Directiva",
        "Analista"
      ],
      "foto": "assets/players/diego-k.jpg",
      "fotoFull": "assets/players/diego-k-full.jpg",
      "salonFama": "idolo",
      "perfil": {
        "estado": "Activo",
        "etapa": "2024 – Presente",
        "apodo": "DK, Koren",
        "estilo": "Posesión Asfixiante",
        "formacion": "4-2-2-2",
        "fetiche": "Neymar",
        "rolVS": "Especialista en Ida y Vuelta",
        "prime": {
          "ATQ": 96,
          "PAS": 99,
          "REG": 97,
          "DEF": 93,
          "TAC": 96,
          "CLU": 94
        },
        "actual": {
          "ATQ": 90,
          "PAS": 95,
          "REG": 94,
          "DEF": 85,
          "TAC": 90,
          "CLU": 87
        },
        "habilidades": [
          "🪄 ADN Fútbol Total",
          "🎼 Director de Orquesta",
          "🧊 Posesión Asfixiante",
          "🧭 Salida Limpia desde el Fondo",
          "🕺 Maestro del Doble Toque",
          "✨ Dominio de Neymar",
          "⏱️ Enfriador de Partidos",
          "⚔️ Cazador de Clásicos"
        ],
        "clanes": "TLM → Shelby → Ragnarok → Master Invictus",
        "eras": "eFootball",
        "resena": "El mejor jugador chileno del bienio 2023–2024. Explotó su máximo potencial en los albores de eFootball de la mano de Neymar y un doble toque demoledor, dejando huella en tres de los clanes más grandes de la comunidad. Desde mediados de 2024 amplía su legado mundial en Master Invictus como uno de los mayores especialistas del fútbol cruyffista."
      }
    },
    {
      "num": 7,
      "nombre": "Exe",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": [
        "Junta Directiva",
        "Scouting y Fichajes"
      ],
      "foto": "assets/players/exe.jpg",
      "fotoFull": "assets/players/exe-full.jpg",
      "salonFama": "leyenda",
      "perfil": {
        "estado": "Activo",
        "etapa": "2024 – Presente",
        "apodo": "Exeren",
        "estilo": "Contraataque Rápido",
        "formacion": "4-2-2-2",
        "fetiche": "Gullit",
        "rolVS": "Todoterreno",
        "prime": {
          "ATQ": 96,
          "PAS": 93,
          "REG": 94,
          "DEF": 94,
          "TAC": 91,
          "CLU": 93
        },
        "actual": {
          "ATQ": 94,
          "PAS": 92,
          "REG": 92,
          "DEF": 93,
          "TAC": 89,
          "CLU": 90
        },
        "habilidades": [
          "🔥 Gegenpressing Asfixiante",
          "✂️ Cazador de Líneas de Pase",
          "✨ Dominio de Gullit",
          "💥 Bombardero (Disparo Impresionante)",
          "⚡ Contragolpe Relámpago",
          "🦅 Salto a la Élite",
          "📋 Experto en Instrucciones"
        ],
        "clanes": "The Crushers → Master Invictus → Forze → Red Devils → Vicious X → Darkness Spartans → Master Invictus",
        "eras": "eFootball",
        "resena": "Forjado en el cierre de la era PES y consolidado en eFootball junto a The Crushers, dio el salto a Master Invictus para explotar como uno de los jugadores más temibles de la comunidad. Tras sumar rodaje en distintas instituciones de élite y aún con un margen de mejora enorme, hoy es un pilar fundamental del presente y futuro de la franja roja."
      }
    },
    {
      "num": 8,
      "nombre": "Valentino",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": [
        "Junta Directiva"
      ],
      "foto": "assets/players/valentino.jpg",
      "fotoFull": "assets/players/valentino-full.jpg",
      "salonFama": "historico",
      "perfil": {
        "estado": "Semi-retirado",
        "etapa": "2022 – Presente",
        "apodo": "Monito",
        "estilo": "Posesión Vertical",
        "formacion": "4-3-1-2",
        "fetiche": "Gullit",
        "rolVS": "Cazagigantes",
        "prime": {
          "ATQ": 90,
          "PAS": 84,
          "REG": 76,
          "DEF": 92,
          "TAC": 85,
          "CLU": 92
        },
        "actual": {
          "ATQ": 88,
          "PAS": 86,
          "REG": 77,
          "DEF": 89,
          "TAC": 87,
          "CLU": 89
        },
        "habilidades": [
          "🔒 Secador de Cracks",
          "💎 Antifrágil",
          "🤝 Pilar de Vestuario",
          "📶 Domador del Lag",
          "🧱 Antifútbol Letal",
          "🕵️ Arquitecto en las Sombras"
        ],
        "clanes": "Instinct Soccer → TDA → Templarios → Avengers → TLM → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Nunca necesitó reflectores ni el cartel de estrella para hacerse gigante en la cancha. Conocido como el Matagigantes, a base de garra, oficio y un fútbol rústico sin complejos rescataba puntos y tumbaba a los máximos referentes rivales. Con los años pulió su estilo hasta forjar un juego híbrido —estético y combativo— que lo consagró como pilar del vestuario."
      }
    },
    {
      "num": 9,
      "nombre": "Andres",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": [],
      "foto": "assets/players/andres.jpg",
      "fotoFull": "assets/players/andres-full.jpg",
      "salonFama": "historico",
      "perfil": {
        "estado": "Semi-retirado",
        "etapa": "2024 – Presente",
        "estilo": "Contraataque Rápido",
        "formacion": "4-3-3",
        "fetiche": "Mbappé",
        "rolVS": "Especialista en Relámpagos",
        "prime": {
          "ATQ": 90,
          "PAS": 91,
          "REG": 88,
          "DEF": 89,
          "TAC": 87,
          "CLU": 87
        },
        "actual": {
          "ATQ": 88,
          "PAS": 87,
          "REG": 83,
          "DEF": 86,
          "TAC": 87,
          "CLU": 85
        },
        "habilidades": [
          "⚡ Ping-Pong al Primer Toque",
          "🔥 Gegenpressing Asfixiante",
          "⚡ Contragolpe Relámpago",
          "🦅 Salto a la Élite",
          "🧱 Antifútbol Letal",
          "⚡ Síndrome del 1-0 Abajo"
        ],
        "clanes": "The Crushers → Master Invictus",
        "eras": "eFootball",
        "resena": "Representante puro del eFootball moderno, dio sus primeros pasos en The Crushers antes de pegar el gran salto de su carrera a Master Invictus. Fiel a la escuela Klopp —vertical, intenso y asfixiante—, tiene una idea clara y un techo enorme: el circuito mundial aún no está preparado para cuando desate todo su potencial con la franja roja."
      }
    },
    {
      "num": 10,
      "nombre": "Sayan",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": [
        "Junta Directiva",
        "Ayudante Técnico"
      ],
      "foto": "assets/players/sayan.jpg",
      "salonFama": "referente"
    },
    {
      "num": 11,
      "nombre": "Richard",
      "code": "PE",
      "pais": "Perú",
      "flag": "🇵🇪",
      "roles": [],
      "salonFama": "historico",
      "perfil": {
        "estado": "Activo",
        "etapa": "2024 – Presente",
        "estilo": "Equilibrado / Control Total",
        "formacion": "4-3-3",
        "fetiche": "Vieira",
        "rolVS": "Seguro de Vida",
        "prime": {
          "ATQ": 92,
          "PAS": 93,
          "REG": 89,
          "DEF": 90,
          "TAC": 91,
          "CLU": 90
        },
        "actual": {
          "ATQ": 89,
          "PAS": 90,
          "REG": 90,
          "DEF": 88,
          "TAC": 85,
          "CLU": 86
        },
        "habilidades": [
          "↩️ Recorte hacia Adentro",
          "✂️ Cazador de Líneas de Pase",
          "🌀 Especialista en Rosca",
          "🤝 Pilar de Vestuario"
        ],
        "clanes": "Elite Pes → Elite Jkz → Ragnarok → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Histórico peruano injustamente infravalorado tanto por su juego como por su liderazgo. Siempre cumplidor y dueño de un nivel competitivo a toda prueba, hoy pelea palmo a palmo la titularidad en los VS más exigentes del club. Un seguro de vida cuya experiencia engrandece a Master Invictus."
      }
    },
    {
      "num": 12,
      "nombre": "JAMG",
      "code": "MX",
      "pais": "México",
      "flag": "🇲🇽",
      "roles": [
        "Junta Directiva",
        "Ayudante Técnico"
      ],
      "foto": "assets/players/jamg.jpg",
      "fotoFull": "assets/players/jamg-full.jpg",
      "salonFama": "historico",
      "perfil": {
        "estado": "Retirado",
        "etapa": "2023 – Presente",
        "apodo": "Gudin",
        "estilo": "Equilibrado / Control Total",
        "formacion": "4-3-1-2",
        "fetiche": "Cristiano Ronaldo",
        "rolVS": "As Bajo la Manga",
        "prime": {
          "ATQ": 92,
          "PAS": 94,
          "REG": 88,
          "DEF": 91,
          "TAC": 90,
          "CLU": 90
        },
        "actual": {
          "ATQ": 78,
          "PAS": 85,
          "REG": 80,
          "DEF": 78,
          "TAC": 81,
          "CLU": 80
        },
        "habilidades": [
          "🧱 Bloque Compacto",
          "👑 Líder de Era",
          "🏆 Bicampeón de Eras",
          "📶 Domador del Lag"
        ],
        "clanes": "Avengers → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Fundador de Avengers, uno de los clanes más temidos de la era PES. Tras cerrar aquel ciclo, dio el salto natural hacia la institución que mejor encarnaba el fútbol cruyffista: Master Invictus. Aunque hoy su huella pesa más desde la dirigencia que dentro del campo, nada borra su estatus como uno de los mejores mexicanos en la historia de PES."
      }
    },
    {
      "num": 13,
      "nombre": "Angel",
      "code": "HN",
      "pais": "Honduras",
      "flag": "🇭🇳",
      "roles": [
        "Junta Directiva",
        "Scouting y Fichajes"
      ],
      "salonFama": "referente"
    },
    {
      "num": 14,
      "nombre": "Jessinho",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": [],
      "foto": "assets/players/jessinho.jpg",
      "fotoFull": "assets/players/jessinho-full.jpg",
      "salonFama": "referente",
      "perfil": {
        "estado": "Semi-retirado",
        "etapa": "2025 – Presente",
        "estilo": "Bloque Medio y Transición Directa",
        "formacion": "4-3-1-2",
        "fetiche": "Mbappé",
        "rolVS": "Abridor de Serie",
        "prime": {
          "ATQ": 93,
          "PAS": 90,
          "REG": 89,
          "DEF": 95,
          "TAC": 91,
          "CLU": 93
        },
        "actual": {
          "ATQ": 84,
          "PAS": 85,
          "REG": 88,
          "DEF": 83,
          "TAC": 83,
          "CLU": 85
        },
        "habilidades": [
          "🚨 Antídoto Anti-Saque",
          "🎯 Definición Letal",
          "⚡ Contragolpe Relámpago",
          "🦅 Olfato de Área",
          "❄️ Efecto Bola de Nieve",
          "🔋 Maestro de los Revulsivos",
          "🧱 Antifútbol Letal"
        ],
        "clanes": "Elite Jkz → Master Invictus",
        "eras": "eFootball",
        "resena": "Forjó un prime arrollador en los albores de eFootball, brillando entre los mejores del continente dentro de la cancha y liderando con carácter su antigua institución. Tras consagrarse en importantes torneos individuales, desembarcó en Master Invictus decidido a despertar aquella versión temible y escribir su propia historia defendiendo la franja roja."
      }
    },
    {
      "num": 15,
      "nombre": "Alan Amarilla",
      "code": "PY",
      "pais": "Paraguay",
      "flag": "🇵🇾",
      "roles": [],
      "foto": "assets/players/alan-a.jpg",
      "fotoFull": "assets/players/alan-a-full.jpg",
      "salonFama": "leyenda",
      "perfil": {
        "estado": "Retirado",
        "etapa": "2018 – Presente",
        "apodo": "Naranjilla",
        "estilo": "Ping-Pong Vertical",
        "formacion": "4-3-1-2",
        "fetiche": "Messi",
        "rolVS": "Abridor de Serie",
        "prime": {
          "ATQ": 95,
          "PAS": 94,
          "REG": 92,
          "DEF": 94,
          "TAC": 92,
          "CLU": 95
        },
        "actual": {
          "ATQ": 85,
          "PAS": 82,
          "REG": 77,
          "DEF": 82,
          "TAC": 83,
          "CLU": 82
        },
        "habilidades": [
          "📡 Maestro del Pase Largo",
          "⚡ Ping-Pong al Primer Toque",
          "🔥 Gegenpressing Asfixiante",
          "⚡ Improvisación Pura",
          "⚡ Contragolpe Relámpago",
          "💎 Antifrágil",
          "🏆 Bicampeón de Eras",
          "🌋 Modo Berserker"
        ],
        "clanes": "Fucking Master → Master Invictus → Ragnarok → Niupi → Necronix → Shelby → Indestructibles → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Pionero y fundador de Master Invictus. Aunque recorrió grandes clanes, ni sumando todas esas etapas iguala la huella que dejó con la franja roja. Sinónimo absoluto de fútbol champagne —no intentes entenderlo, solo disfrútalo—, alcanzó un prime demoledor en PES y eFootball para coronarse, sin debate posible, como el mejor paraguayo de todos los tiempos."
      }
    },
    {
      "num": 16,
      "nombre": "Edson",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": [],
      "foto": "assets/players/edson.jpg",
      "fotoFull": "assets/players/edson-full.jpg",
      "salonFama": "idolo",
      "perfil": {
        "estado": "Activo",
        "etapa": "2023 – Presente",
        "estilo": "Posesión Vertical",
        "formacion": "3-4-2-1",
        "fetiche": "Neymar",
        "rolVS": "Abridor de Serie",
        "prime": {
          "ATQ": 95,
          "PAS": 94,
          "REG": 93,
          "DEF": 92,
          "TAC": 91,
          "CLU": 93
        },
        "actual": {
          "ATQ": 93,
          "PAS": 92,
          "REG": 92,
          "DEF": 90,
          "TAC": 89,
          "CLU": 91
        },
        "habilidades": [
          "📐 Pase Puñalada",
          "✂️ Cazador de Líneas de Pase",
          "🕺 Maestro del Doble Toque",
          "🌀 Especialista en Rosca",
          "🦅 Salto a la Élite",
          "🧊 Inmune al Tilt"
        ],
        "clanes": "Master Invictus",
        "eras": "eFootball",
        "resena": "Auténtico One Club Man de Master Invictus e infravalorado como pocos en la comunidad. Lejos de los focos, lleva más de tres años regalando fútbol de alto vuelo y consistencia silenciosa por la franja roja. Un talento reservado para los verdaderos conocedores del buen juego, que dicta cátedra semana tras semana defendiendo un solo escudo."
      }
    },
    {
      "num": 17,
      "nombre": "Obando",
      "code": "CR",
      "pais": "Costa Rica",
      "flag": "🇨🇷",
      "roles": [],
      "foto": "assets/players/obando.jpg",
      "fotoFull": "assets/players/obando-full.jpg",
      "salonFama": "idolo",
      "perfil": {
        "estado": "Semi-retirado",
        "etapa": "2020 – Presente",
        "apodo": "Obangod",
        "estilo": "Posesión Vertical",
        "formacion": "4-2-2-2",
        "fetiche": "Campbell",
        "rolVS": "Cazagigantes",
        "prime": {
          "ATQ": 93,
          "PAS": 94,
          "REG": 90,
          "DEF": 95,
          "TAC": 96,
          "CLU": 93
        },
        "actual": {
          "ATQ": 86,
          "PAS": 88,
          "REG": 85,
          "DEF": 88,
          "TAC": 89,
          "CLU": 87
        },
        "habilidades": [
          "🎼 Director de Orquesta",
          "🏹 Centrador Quirúrgico",
          "🛡️ Muralla en Marca Manual",
          "🛑 Destructor de Contras",
          "✨ Dominio de Campbell",
          "🧠 Lectura de Entretiempo",
          "🔄 Espíritu de Remontada",
          "🏆 Bicampeón de Eras"
        ],
        "clanes": "Master Invictus → LCDP → Black Leyends → Ragnarok → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "El mejor costarricense en la historia de PES y uno de los grandes referentes de eFootball. Titular inamovible y top 5 del plantel durante la era dorada 2020–2021 —cuando los torneos duraban meses ante los rivales más feroces—, Obangod es leyenda viva de Master Invictus, recordado por su fútbol inteligente y ganador."
      }
    },
    {
      "num": 18,
      "nombre": "Pineda",
      "code": "MX",
      "pais": "México",
      "flag": "🇲🇽",
      "roles": [],
      "foto": "assets/players/pineda.jpg",
      "fotoFull": "assets/players/pineda-full.jpg",
      "salonFama": "historico",
      "perfil": {
        "estado": "Semi-retirado",
        "etapa": "2019 – Presente",
        "estilo": "Catenaccio Moderno",
        "formacion": "4-3-1-2",
        "fetiche": "Messi",
        "rolVS": "Seguro de Vida",
        "prime": {
          "ATQ": 92,
          "PAS": 92,
          "REG": 89,
          "DEF": 95,
          "TAC": 91,
          "CLU": 92
        },
        "actual": {
          "ATQ": 86,
          "PAS": 84,
          "REG": 90,
          "DEF": 88,
          "TAC": 86,
          "CLU": 83
        },
        "habilidades": [
          "🛑 Destructor de Contras",
          "🎯 Definición Letal",
          "⚡ Contragolpe Relámpago",
          "🦅 Olfato de Área",
          "🍀 Factor Konami",
          "📶 Domador del Lag",
          "🧱 Antifútbol Letal",
          "🎰 Victoria Fea"
        ],
        "clanes": "Diabolos → Fucking Master → Master Invictus → Predator → LCDP → Avengers → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Rey indiscutido del fútbol antiestético y uno de los mejores mexicanos de la era PES. Infravalorado por las formas, pero irrefutable en los números: en su prime 2019–2020 era capaz de derribar a cualquiera. Enfrentarlo en un VS era sinónimo de sufrir de principio a fin; en todo campeón alguien debe meter la pierna fuerte, y Pineda convirtió ese oficio en leyenda."
      }
    },
    {
      "num": 19,
      "nombre": "Belman",
      "code": "MX",
      "pais": "México",
      "flag": "🇲🇽",
      "roles": [],
      "foto": "assets/players/belman.jpg",
      "fotoFull": "assets/players/belman-full.jpg",
      "salonFama": "idolo",
      "perfil": {
        "estado": "Semi-retirado",
        "etapa": "2023 – Presente",
        "estilo": "Posesión Vertical",
        "formacion": "4-2-2-2",
        "fetiche": "Rummenigge",
        "rolVS": "Rompe-Rachas",
        "prime": {
          "ATQ": 94,
          "PAS": 95,
          "REG": 93,
          "DEF": 94,
          "TAC": 96,
          "CLU": 95
        },
        "actual": {
          "ATQ": 89,
          "PAS": 91,
          "REG": 91,
          "DEF": 89,
          "TAC": 88,
          "CLU": 87
        },
        "habilidades": [
          "📡 Maestro del Pase Largo",
          "⚡ Ping-Pong al Primer Toque",
          "🧱 Bloque Compacto",
          "🕺 Maestro del Doble Toque",
          "🧠 Lectura de Entretiempo",
          "❄️ Sangre Fría en Finales",
          "💎 Antifrágil",
          "🔴 Camiseta y Oficio"
        ],
        "clanes": "Master Invictus → Nameless → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Con más de tres temporadas defendiendo la franja roja, es sin discusión el mejor mexicano que ha pasado por Master Invictus. Dueño de un fútbol vertical, inteligente y lleno de jerarquía, brilló en finales y eliminatorias decisivas —inmortalizado en la remontada #118—, perfilándose como el mejor mexicano en la historia de eFootball mientras sigue agrandando su legado."
      }
    },
    {
      "num": 20,
      "nombre": "Karlos S",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": [],
      "foto": "assets/players/karlos-s.jpg",
      "fotoFull": "assets/players/karlos-s-full.jpg",
      "salonFama": "leyenda",
      "perfil": {
        "estado": "Semi-retirado",
        "etapa": "2023 – Presente",
        "apodo": "Karlanga",
        "estilo": "Posesión Vertical",
        "formacion": "4-3-1-2",
        "fetiche": "Messi",
        "rolVS": "Abridor de Serie",
        "prime": {
          "ATQ": 92,
          "PAS": 93,
          "REG": 88,
          "DEF": 93,
          "TAC": 92,
          "CLU": 94
        },
        "actual": {
          "ATQ": 84,
          "PAS": 83,
          "REG": 79,
          "DEF": 84,
          "TAC": 86,
          "CLU": 79
        },
        "habilidades": [
          "⚡ Ping-Pong al Primer Toque",
          "🛡️ Muralla en Marca Manual",
          "✂️ Cazador de Líneas de Pase",
          "❄️ Efecto Bola de Nieve",
          "🏆 Bicampeón de Eras",
          "🤝 Pilar de Vestuario"
        ],
        "clanes": "Nemesis → TLM → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Forjó su prime histórico en la transición entre PES y eFootball hasta alcanzar su punto más alto defendiendo la franja roja. A base de esfuerzo, constancia y disciplina inquebrantable, se consagró como el mejor jugador de Master Invictus en 2024 y dejó una huella imborrable en una de las épocas más gloriosas de la institución."
      }
    },
    {
      "num": 21,
      "nombre": "Luis Fernando",
      "code": "CO",
      "pais": "Colombia",
      "flag": "🇨🇴",
      "roles": [],
      "foto": "assets/players/luis-fernando.jpg",
      "fotoFull": "assets/players/luis-fernando-full.jpg",
      "salonFama": "historico",
      "perfil": {
        "estado": "Activo",
        "etapa": "2024 – Presente",
        "estilo": "Posesión Vertical",
        "formacion": "4-2-2-2",
        "fetiche": "Kaká",
        "rolVS": "Especialista en Ida y Vuelta",
        "prime": {
          "ATQ": 89,
          "PAS": 93,
          "REG": 90,
          "DEF": 86,
          "TAC": 91,
          "CLU": 92
        },
        "actual": {
          "ATQ": 88,
          "PAS": 92,
          "REG": 90,
          "DEF": 85,
          "TAC": 90,
          "CLU": 91
        },
        "habilidades": [
          "⚡ Ping-Pong al Primer Toque",
          "❄️ Efecto Bola de Nieve",
          "🔋 Maestro de los Revulsivos",
          "🔄 Espíritu de Remontada"
        ],
        "clanes": "Infeimus Blood → Olympus → Ragnarok → Niupi → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Forjado desde los albores de PES en 2018, dejó huella en algunos de los clanes más fuertes del circuito antes de desembarcar en Master Invictus. Con un fútbol maduro, pensante y táctico, vive hoy su prime absoluto defendiendo la franja roja y se consagra como una auténtica leyenda colombiana de época."
      }
    },
    {
      "num": 22,
      "nombre": "Kev",
      "code": "CO",
      "pais": "Colombia",
      "flag": "🇨🇴",
      "roles": []
    },
    {
      "num": 23,
      "nombre": "Panda",
      "code": "PE",
      "pais": "Perú",
      "flag": "🇵🇪",
      "roles": [],
      "salonFama": "referente"
    },
    {
      "num": 24,
      "nombre": "Lalo",
      "code": "MX",
      "pais": "México",
      "flag": "🇲🇽",
      "roles": [],
      "foto": "assets/players/lalo.jpg",
      "salonFama": "referente"
    },
    {
      "num": 25,
      "nombre": "Carlinhos",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": [],
      "foto": "assets/players/carlinhos-br.jpg",
      "fotoFull": "assets/players/carlinhos-br-full.jpg",
      "salonFama": "historico",
      "perfil": {
        "estado": "Activo",
        "etapa": "2020 – Presente",
        "estilo": "Por las Bandas (Desborde y Centro)",
        "formacion": "4-3-3",
        "fetiche": "Eto'o",
        "rolVS": "Especialista en Relámpagos",
        "prime": {
          "ATQ": 97,
          "PAS": 96,
          "REG": 93,
          "DEF": 96,
          "TAC": 95,
          "CLU": 94
        },
        "actual": {
          "ATQ": 92,
          "PAS": 90,
          "REG": 93,
          "DEF": 91,
          "TAC": 90,
          "CLU": 90
        },
        "habilidades": [
          "📐 Pase Puñalada",
          "🎯 Maestro del Pase Impresionante",
          "🌊 Maestro de las Bandas",
          "🛡️ Muralla en Marca Manual",
          "🕺 Maestro del Doble Toque",
          "🎯 Definición Letal",
          "⚡ Contragolpe Relámpago",
          "🏆 Bicampeón de Eras"
        ],
        "clanes": "Master Invictus → Múltiples clanes → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Hablar de Carlinhos es hablar de una regularidad histórica casi sin precedentes. Brilló entre la élite absoluta de PES y, cuando muchos colgaron los botines al llegar eFootball, se reinventó para volver a reinar en la nueva era. Leyenda viva en Brasil y en la escena mundial, y sin discusión uno de los mejores jugadores que jamás hayan vestido la franja roja."
      }
    },
    {
      "num": 26,
      "nombre": "Braigton",
      "code": "EC",
      "pais": "Ecuador",
      "flag": "🇪🇨",
      "roles": [],
      "salonFama": "referente"
    },
    {
      "num": 27,
      "nombre": "Wilson Reyes",
      "code": "CO",
      "pais": "Colombia",
      "flag": "🇨🇴",
      "roles": [],
      "foto": "assets/players/wilson-reyes.jpg",
      "fotoFull": "assets/players/wilson-reyes-full.jpg",
      "salonFama": "referente"
    },
    {
      "num": 28,
      "nombre": "Alejo",
      "code": "CO",
      "pais": "Colombia",
      "flag": "🇨🇴",
      "roles": [],
      "salonFama": "historico"
    },
    {
      "num": 29,
      "nombre": "Camilo B",
      "code": "CO",
      "pais": "Colombia",
      "flag": "🇨🇴",
      "roles": [],
      "salonFama": "historico"
    },
    {
      "num": 30,
      "nombre": "Nelson",
      "code": "PE",
      "pais": "Perú",
      "flag": "🇵🇪",
      "roles": []
    },
    {
      "num": 31,
      "nombre": "Villa",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": [],
      "salonFama": "referente"
    },
    {
      "num": 32,
      "nombre": "Orlando",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": []
    },
    {
      "num": 33,
      "nombre": "Axel",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": [],
      "salonFama": "referente"
    },
    {
      "num": 34,
      "nombre": "Joao Guilherme",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": []
    },
    {
      "num": 35,
      "nombre": "Caio",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": []
    },
    {
      "num": 36,
      "nombre": "Vinizinn",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": []
    },
    {
      "num": 37,
      "nombre": "D.Saloto",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": []
    },
    {
      "num": 38,
      "nombre": "Mike",
      "code": "CO",
      "pais": "Colombia",
      "flag": "🇨🇴",
      "roles": []
    },
    {
      "num": 39,
      "nombre": "Ronald",
      "code": "PE",
      "pais": "Perú",
      "flag": "🇵🇪",
      "roles": []
    },
    {
      "num": 40,
      "nombre": "Choutinho",
      "code": "HT",
      "pais": "Haití",
      "flag": "🇭🇹",
      "roles": []
    },
    {
      "num": 41,
      "nombre": "Andres Tm",
      "code": "EC",
      "pais": "Ecuador",
      "flag": "🇪🇨",
      "roles": []
    },
    {
      "num": 42,
      "nombre": "René",
      "code": "EC",
      "pais": "Ecuador",
      "flag": "🇪🇨",
      "roles": []
    },
    {
      "num": 43,
      "nombre": "Saxofonista",
      "code": "DO",
      "pais": "Rep. Dominicana",
      "flag": "🇩🇴",
      "roles": []
    },
    {
      "num": 44,
      "nombre": "Enos",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": []
    },
    {
      "num": 45,
      "nombre": "SV Kratos",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": []
    },
    {
      "num": 46,
      "nombre": "Farrell Dias",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": []
    },
    {
      "num": 47,
      "nombre": "Jfc",
      "code": "HN",
      "pais": "Honduras",
      "flag": "🇭🇳",
      "roles": []
    },
    {
      "num": 48,
      "nombre": "Gustavo",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": [],
      "foto": "assets/players/gustavo.jpg"
    },
    {
      "num": 49,
      "nombre": "Leonardo",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": []
    },
    {
      "num": 50,
      "nombre": "Gabriel Souza",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": [],
      "salonFama": "historico",
      "perfil": {
        "estado": "Semi-retirado",
        "etapa": "2021 – 2026",
        "estilo": "Equilibrado / Control Total",
        "formacion": "4-2-2-2",
        "fetiche": "Messi",
        "rolVS": "Comodín de Emergencia",
        "prime": {
          "ATQ": 92,
          "PAS": 95,
          "REG": 93,
          "DEF": 92,
          "TAC": 94,
          "CLU": 92
        },
        "actual": {
          "ATQ": 85,
          "PAS": 88,
          "REG": 89,
          "DEF": 83,
          "TAC": 85,
          "CLU": 79
        },
        "habilidades": [
          "⚡ Ping-Pong al Primer Toque",
          "🎼 Director de Orquesta",
          "🔥 Gegenpressing Asfixiante",
          "🕺 Maestro del Doble Toque",
          "🎪 Definición de Lujo",
          "🏆 Bicampeón de Eras",
          "🎪 Magia de Potrero",
          "🎭 Rey del Teatro"
        ],
        "clanes": "Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Uno de los brasileños más longevos en la historia de Master Invictus y leyenda viva de la comunidad. Compitiendo al más alto nivel desde PES 2021 hasta eFootball 2026, siempre respondió cuando el club lo necesitó: un crack de magia inagotable que marcó una época dorada defendiendo la franja roja."
      }
    },
    {
      "num": 51,
      "nombre": "Barbara",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": [],
      "salonFama": "referente"
    },
    {
      "num": 52,
      "nombre": "Charles Arturo",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": []
    },
    {
      "num": 53,
      "nombre": "Mateo",
      "code": "MX",
      "pais": "México",
      "flag": "🇲🇽",
      "roles": []
    },
    {
      "num": 54,
      "nombre": "Roney",
      "code": "CR",
      "pais": "Costa Rica",
      "flag": "🇨🇷",
      "roles": [],
      "foto": "assets/players/roney.jpg",
      "fotoFull": "assets/players/roney-full.jpg",
      "salonFama": "referente",
      "perfil": {
        "estado": "Activo",
        "etapa": "2026 – Presente",
        "estilo": "Camaleónico (Sub-Táctica)",
        "formacion": "4-2-2-2",
        "fetiche": "Haaland",
        "rolVS": "Seguro de Vida",
        "prime": {
          "ATQ": 93,
          "PAS": 94,
          "REG": 92,
          "DEF": 94,
          "TAC": 95,
          "CLU": 93
        },
        "actual": {
          "ATQ": 90,
          "PAS": 92,
          "REG": 89,
          "DEF": 92,
          "TAC": 93,
          "CLU": 90
        },
        "habilidades": [
          "🎼 Director de Orquesta",
          "👟 Especialista en Pase de la Muerte",
          "🛡️ Muralla en Marca Manual",
          "🤼 Protección de Balón",
          "♟️ Ajedrecista en Cancha",
          "⏱️ Enfriador de Partidos",
          "💎 Antifrágil",
          "🎭 Rey del Teatro"
        ],
        "clanes": "Shelby → Ragnarok → Indestructibles → Black Leyends → Master Invictus",
        "eras": "PES Clásico & eFootball",
        "resena": "Considerado uno de los mejores costarricenses en la historia del juego y uno de los competidores más versátiles de su generación. Dueño de un palmarés sólido forjado en grandes clanes de la comunidad, llegó a Master Invictus para aportar su jerarquía, sumar nuevos títulos y dejar su sello con la franja roja."
      }
    }
  ],

  // Fichas de perfil y radar para iconos históricos
  perfilesHistoricos: {
    "Stronda": {
        "nombre": "Stronda",
        "code": "BR",
        "pais": "Brasil",
        "flag": "🇧🇷",
        "foto": "assets/players/stronda.jpg",
        "fotoFull": "assets/players/stronda-full.jpg",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2020 – 2022",
            "apodo": "Strondapro",
            "estilo": "Contraataque Rápido (Gegenpressing)",
            "formacion": "4-3-1-2",
            "fetiche": "Rummenigge",
            "rolVS": "Cerrador / Desempates",
            "prime": {
                "ATQ": 99,
                "PAS": 94,
                "REG": 95,
                "DEF": 96,
                "TAC": 96,
                "CLU": 99
            },
            "habilidades": [
                "📐 Pase Puñalada",
                "✂️ Cazador de Líneas de Pase",
                "🎭 Amague Letal",
                "🎯 Definición Letal",
                "⚡ Contragolpe Relámpago",
                "🔋 Maestro de los Revulsivos",
                "❄️ Sangre Fría en Finales",
                "📈 Regularidad de Hierro"
            ],
            "clanes": "Master Invictus",
            "eras": "PES Clásico",
            "resena": "Desembarcó en Master Invictus en la cumbre de su carrera, reconocido en el top 3 mundial y como el jugador más ganador a nivel individual. Sus dos temporadas con la franja roja dejaron incontables triunfos, decenas de títulos y una jerarquía pocas veces vista: para muchos el mejor del mundo en la era PES y el brasileño más ganador de su época."
        }
    },
    "Bruninho": {
        "nombre": "Bruninho",
        "code": "BR",
        "pais": "Brasil",
        "flag": "🇧🇷",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2020 – 2023",
            "estilo": "Posesión por Bandas y Bloque Ordenado",
            "formacion": "4-2-2-2",
            "fetiche": "Nedved",
            "rolVS": "Seguro de Vida",
            "prime": {
                "ATQ": 95,
                "PAS": 97,
                "REG": 95,
                "DEF": 93,
                "TAC": 97,
                "CLU": 95
            },
            "habilidades": [
                "🎼 Director de Orquesta",
                "🧊 Posesión Asfixiante",
                "🧭 Salida Limpia desde el Fondo",
                "👟 Especialista en Pase de la Muerte",
                "🌪️ Gambeta en Baldosa",
                "❄️ Efecto Bola de Nieve",
                "🧠 Lectura de Entretiempo",
                "🧊 Inmune al Tilt"
            ],
            "clanes": "Master Invictus",
            "eras": "PES Clásico & eFootball",
            "resena": "Cuando preguntan por el brasileño más elegante que haya pisado PES, un solo nombre viene a la mente: Bruninho. Quizás no el más mediático ni el más laureado, pero sí el talento más fino y quien mejor encarnó el ADN de Master Invictus dentro de la cancha. Su huella futbolística lo consagró para siempre como ídolo eterno de la institución."
        }
    },
    "Nik": {
        "nombre": "Nik",
        "code": "PE",
        "pais": "Perú",
        "flag": "🇵🇪",
        "foto": "assets/players/nik.jpg",
        "fotoFull": "assets/players/nik-full.jpg",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2022 – 2025",
            "estilo": "Contraataque Rápido (Gegenpressing)",
            "formacion": "4-3-1-2",
            "fetiche": "Rummenigge",
            "rolVS": "Seguro de Vida",
            "prime": {
                "ATQ": 97,
                "PAS": 95,
                "REG": 94,
                "DEF": 96,
                "TAC": 96,
                "CLU": 97
            },
            "habilidades": [
                "🔥 Gegenpressing Asfixiante",
                "🛡️ Muralla en Marca Manual",
                "🕺 Maestro del Doble Toque",
                "❄️ Efecto Bola de Nieve",
                "📋 Experto en Instrucciones",
                "🦚 Ego de Galáctico",
                "🎭 Rey del Teatro",
                "🎲 Factor Caos"
            ],
            "clanes": "Master Invictus y varios clanes",
            "eras": "eFootball",
            "resena": "Considerado el mejor peruano de la era eFootball y uno de los jugadores más temibles del mundo en su prime. Aunque defendió la franja roja en ciclos intermitentes, siempre entregó su versión más letal: múltiples victorias, finales decisivas y trofeos llevan su firma, dejando claro que fue en Master Invictus donde mejor rindió y más ganó."
        }
    },
    "Blackwhite": {
        "nombre": "Blackwhite",
        "code": "PE",
        "pais": "Perú",
        "flag": "🇵🇪",
        "salonFama": "leyenda",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2020 – 2026",
            "nombreReal": "Jorge",
            "estilo": "Contraataque Largo",
            "formacion": "4-3-1-2",
            "fetiche": "Rummenigge",
            "rolVS": "Abridor de Serie",
            "prime": {
                "ATQ": 97,
                "PAS": 93,
                "REG": 92,
                "DEF": 97,
                "TAC": 92,
                "CLU": 95
            },
            "habilidades": [
                "🕺 Maestro del Doble Toque",
                "✨ Dominio de Rummenigge",
                "🎯 Definición Letal",
                "⚡ Contragolpe Relámpago",
                "🦅 Olfato de Área",
                "🏆 Bicampeón de Eras",
                "🍀 Factor Konami",
                "🧱 Antifútbol Letal"
            ],
            "clanes": "Master Invictus",
            "eras": "PES Clásico & eFootball",
            "resena": "Sinónimo absoluto de regularidad peruana entre la era PES y eFootball. Llegó a Master Invictus en 2020 tras imponerse en su VS en una final contra nosotros, y el resto fue historia: prime demoledor en ambas eras, vitrina multicampeona y un ganador nato que, sin necesitar fútbol vistoso, convertía cada partido en victoria."
        }
    },
    "Jhonatan Cardona": {
        "nombre": "Jhonatan Cardona",
        "code": "CO",
        "pais": "Colombia",
        "flag": "🇨🇴",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2022 – 2026",
            "nombreReal": "Jhonatan",
            "estilo": "Posesión Total (Tiki-Taka)",
            "formacion": "4-2-2-2",
            "fetiche": "Messi",
            "rolVS": "Todoterreno",
            "prime": {
                "ATQ": 94,
                "PAS": 97,
                "REG": 93,
                "DEF": 93,
                "TAC": 94,
                "CLU": 95
            },
            "habilidades": [
                "🪄 ADN Fútbol Total",
                "🎼 Director de Orquesta",
                "🕺 Maestro del Doble Toque",
                "🌪️ Gambeta en Baldosa",
                "♟️ Ajedrecista en Cancha",
                "⚔️ Cazador de Clásicos",
                "👑 Líder de Era",
                "⚡ Síndrome del 1-0 Abajo"
            ],
            "clanes": "Master Invictus → Joga Bonito",
            "eras": "PES Clásico & eFootball",
            "resena": "Uno de los colombianos con más fútbol cruyffista en las venas, dueño de un nivel que llegó a consolidarlo como el mejor de Colombia en la comunidad. Su huella trascendió la cancha: asumió el liderazgo en una etapa difícil, resistió en las buenas y en las malas y quedó grabado para siempre como ídolo multicampeón de Master Invictus."
        }
    },
    "Brayan C": {
        "nombre": "Brayan C",
        "code": "CO",
        "pais": "Colombia",
        "flag": "🇨🇴",
        "foto": "assets/players/brayan-c.jpg",
        "fotoFull": "assets/players/brayan-c-full.jpg",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2018 – 2025",
            "apodo": "Brayan Ronaldo",
            "estilo": "Posesión Asfixiante",
            "formacion": "4-2-2-2",
            "fetiche": "Batistuta",
            "rolVS": "Estratega en Cancha",
            "prime": {
                "ATQ": 94,
                "PAS": 98,
                "REG": 93,
                "DEF": 95,
                "TAC": 97,
                "CLU": 91
            },
            "habilidades": [
                "🪄 ADN Fútbol Total",
                "🎼 Director de Orquesta",
                "🧊 Posesión Asfixiante",
                "✈️ Rey del Juego Aéreo",
                "🌪️ Gambeta en Baldosa",
                "🤼 Protección de Balón",
                "🦚 Ego de Galáctico",
                "🎭 Rey del Teatro"
            ],
            "clanes": "Fucking Master → Master Invictus → Avengers → Master Invictus → Joga Bonito",
            "eras": "PES Clásico & eFootball",
            "resena": "Pionero y fundador de Master Invictus, reinó sin discusión como el mejor colombiano de PES 2018, 2019 y la primera mitad de 2020. En su prime absoluto era sinónimo de derrota asegurada para cualquier rival de la comunidad: uno de los talentos más descomunales que dio el juego y piedra angular de nuestra historia."
        }
    },
    "Pedrinho": {
        "nombre": "Pedrinho",
        "code": "BR",
        "pais": "Brasil",
        "flag": "🇧🇷",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2024 – 2025",
            "apodo": "Pedrintakaa",
            "estilo": "Posesión por Bandas y Bloque Ordenado",
            "formacion": "4-2-2-2",
            "fetiche": "Lahm",
            "rolVS": "Cerrador / Desempates",
            "prime": {
                "ATQ": 94,
                "PAS": 94,
                "REG": 94,
                "DEF": 93,
                "TAC": 92,
                "CLU": 93
            },
            "habilidades": [
                "↩️ Recorte hacia Adentro",
                "🛡️ Muralla en Marca Manual",
                "🕺 Maestro del Doble Toque",
                "🎮 Domador del Super-Cancel",
                "⚡ Especialista en Desempates",
                "📈 Regularidad de Hierro",
                "🦅 Salto a la Élite",
                "🌋 Modo Berserker"
            ],
            "clanes": "Master Invictus",
            "eras": "eFootball",
            "resena": "Llegó desde un club de media tabla en la exigente LBE brasileña y en Master Invictus terminó de pulir su inmenso potencial hasta alcanzar su prime absoluto. Durante meses fue el estandarte en cancha del equipo: dueño de las instancias decisivas y los desempates, se proyectó con la franja roja a la élite intercontinental."
        }
    },
    "Luis David": {
        "nombre": "Luis David",
        "code": "PE",
        "pais": "Perú",
        "flag": "🇵🇪",
        "salonFama": "leyenda",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2021 – 2025",
            "apodo": "ReadyForIt",
            "estilo": "Contraataque Rápido (Gegenpressing)",
            "formacion": "4-2-2-2",
            "fetiche": "Kaká",
            "rolVS": "Todoterreno",
            "prime": {
                "ATQ": 95,
                "PAS": 94,
                "REG": 93,
                "DEF": 94,
                "TAC": 92,
                "CLU": 94
            },
            "habilidades": [
                "⚡ Ping-Pong al Primer Toque",
                "🛡️ Muralla en Marca Manual",
                "🕺 Maestro del Doble Toque",
                "💎 Antifrágil",
                "🏆 Bicampeón de Eras",
                "🤝 Pilar de Vestuario",
                "⚡ Síndrome del 1-0 Abajo"
            ],
            "clanes": "Master Invictus",
            "eras": "PES Clásico & eFootball",
            "resena": "Inició su cosecha ganadora en el cierre de PES, pero alcanzó su cumbre en eFootball defendiendo la franja roja durante los inolvidables 2024 y 2025. Pilar de la era dorada —ya sea cumpliendo en silencio o definiendo series calientes—, Luis David se ganó un lugar entre los mejores peruanos de todos los tiempos."
        }
    },
    "Ayman": {
        "nombre": "Ayman",
        "code": "EC",
        "pais": "Ecuador",
        "flag": "🇪🇨",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2020 – 2023",
            "estilo": "Camaleónico (Sub-Táctica)",
            "formacion": "4-3-1-2",
            "fetiche": "Rashford",
            "rolVS": "Todoterreno",
            "prime": {
                "ATQ": 95,
                "PAS": 89,
                "REG": 89,
                "DEF": 95,
                "TAC": 93,
                "CLU": 99
            },
            "habilidades": [
                "📐 Pase Puñalada",
                "⚡ Improvisación Pura",
                "⚡ Contragolpe Relámpago",
                "❄️ Sangre Fría en Finales",
                "🍀 Factor Konami",
                "📶 Domador del Lag",
                "🧱 Antifútbol Letal",
                "🎰 Victoria Fea"
            ],
            "clanes": "Master Invictus → Avengers → Master Invictus",
            "eras": "PES Clásico & eFootball",
            "resena": "Considerado por muchos el mejor ecuatoriano de la era PES. Sin necesidad de lujos ni juego vistoso, hizo del pragmatismo un arma letal y selló uno de los récords más salvajes de la historia: más de 30 finales disputadas por Master Invictus sin perder una sola. Titular indiscutido de nuestra era dorada y ganador eterno."
        }
    },
    "Armando": {
        "nombre": "Armando",
        "code": "VE",
        "pais": "Venezuela",
        "flag": "🇻🇪",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2020 – 2023",
            "apodo": "Veneco",
            "estilo": "Fútbol Rock & Roll (Ida y Vuelta)",
            "formacion": "4-3-1-2",
            "fetiche": "Cristiano Ronaldo",
            "rolVS": "Comodín de Emergencia",
            "prime": {
                "ATQ": 85,
                "PAS": 82,
                "REG": 78,
                "DEF": 83,
                "TAC": 88,
                "CLU": 82
            },
            "habilidades": [
                "🎯 Amo de la Pelota Parada",
                "🏆 Bicampeón de Eras",
                "🤝 Pilar de Vestuario",
                "🎲 Factor Caos",
                "🕵️ Arquitecto en las Sombras"
            ],
            "clanes": "Master Invictus",
            "eras": "PES Clásico",
            "resena": "Pieza vital de la era dorada en PES: cumplidor en cancha e insuperable como director deportivo desde las sombras. Bajo su ojo clínico llegaron figuras como Stronda y Bruninho, combinando la retención de la cantera con leyendas consagradas y jóvenes promesas. Un legado silencioso, eterno e inolvidable para el verdadero hincha."
        }
    },
    "Eraldinho": {
        "nombre": "Eraldinho",
        "code": "BR",
        "pais": "Brasil",
        "flag": "🇧🇷",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2023 – 2025",
            "estilo": "Posesión Total (Tiki-Taka)",
            "formacion": "4-2-1-3",
            "fetiche": "Cruyff",
            "rolVS": "Abridor de Serie",
            "prime": {
                "ATQ": 93,
                "PAS": 95,
                "REG": 94,
                "DEF": 93,
                "TAC": 93,
                "CLU": 92
            },
            "habilidades": [
                "🧭 Salida Limpia desde el Fondo",
                "🌊 Maestro de las Bandas",
                "✂️ Cazador de Líneas de Pase",
                "🕺 Maestro del Doble Toque",
                "🎭 Amague Letal",
                "🌀 Especialista en Rosca",
                "🤝 Pilar de Vestuario",
                "🧊 Inmune al Tilt"
            ],
            "clanes": "Master Invictus",
            "eras": "eFootball",
            "resena": "Llegó como una promesa desde Brasil y pulverizó cualquier expectativa, tanto en la cancha como por su calidad humana. Sin egos y siempre dispuesto desde la titularidad o el banco, en su prime comandó al club hacia múltiples títulos a puro fútbol cruyffista, inteligente y elegante, dejando copas y un recuerdo imborrable."
        }
    },
    "Velhinho": {
        "nombre": "Velhinho",
        "code": "BR",
        "pais": "Brasil",
        "flag": "🇧🇷",
        "salonFama": "historico",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2023 – 2024",
            "nombreReal": "Eugenio",
            "estilo": "Posesión Asfixiante",
            "formacion": "4-2-2-2",
            "fetiche": "Messi",
            "rolVS": "Seguro de Vida",
            "prime": {
                "ATQ": 90,
                "PAS": 96,
                "REG": 92,
                "DEF": 94,
                "TAC": 97,
                "CLU": 92
            },
            "habilidades": [
                "🎼 Director de Orquesta",
                "🧊 Posesión Asfixiante",
                "🧭 Salida Limpia desde el Fondo",
                "👟 Especialista en Pase de la Muerte",
                "🧱 Bloque Compacto",
                "🌪️ Gambeta en Baldosa",
                "⏱️ Enfriador de Partidos",
                "🤝 Pilar de Vestuario"
            ],
            "clanes": "Master Invictus → TM Forze → HPF",
            "eras": "eFootball",
            "resena": "Velhinho veía el fútbol como muy pocos: con inteligencia, pausa, toque y cálculo quirúrgico. Profesional, regular y humilde a pesar de llegar desde la élite brasileña, se adaptó de inmediato para responder frente a los rivales más exigentes. Un jugador de época al que la hinchada recuerda con cariño y la sensación de que su techo aún daba para más."
        }
    },
    "Fernando": {
        "nombre": "Fernando",
        "code": "PE",
        "pais": "Perú",
        "flag": "🇵🇪",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2020 – 2025",
            "apodo": "Fernandito",
            "estilo": "Posesión Total (Tiki-Taka)",
            "formacion": "4-2-2-2",
            "fetiche": "Messi",
            "rolVS": "Especialista en Ida y Vuelta",
            "prime": {
                "ATQ": 93,
                "PAS": 95,
                "REG": 93,
                "DEF": 93,
                "TAC": 92,
                "CLU": 94
            },
            "habilidades": [
                "🧭 Salida Limpia desde el Fondo",
                "🎪 Definición de Lujo",
                "🔋 Maestro de los Revulsivos",
                "💎 Antifrágil",
                "🏆 Bicampeón de Eras",
                "🦅 Salto a la Élite",
                "⚡ Síndrome del 1-0 Abajo"
            ],
            "clanes": "Master Invictus",
            "eras": "PES Clásico & eFootball",
            "resena": "Uno de los jugadores más queridos que han pasado por Master Invictus. Dueño de un carisma enorme dentro y fuera de la cancha que contagiaba al vestuario, dio el salto de la cantera al mundo para mostrar en su mejor versión un fútbol vistoso, cruyffista y ganador. Campeón de dos eras con sitial eterno en nuestro museo."
        }
    },
    "Luiz Nub": {
        "nombre": "Luiz Nub",
        "code": "BR",
        "pais": "Brasil",
        "flag": "🇧🇷",
        "foto": "assets/players/luiz-nub.jpg",
        "fotoFull": "assets/players/luiz-nub.jpg",
        "salonFama": "historico",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2022 – Presente",
            "estilo": "Posesión Total (Tiki-Taka)",
            "formacion": "4-2-2-2",
            "fetiche": "Matthäus",
            "rolVS": "Cerrador / Desempates",
            "prime": {
                "ATQ": 98,
                "PAS": 97,
                "REG": 95,
                "DEF": 96,
                "TAC": 97,
                "CLU": 96
            },
            "habilidades": [
                "🎼 Director de Orquesta",
                "🧭 Salida Limpia desde el Fondo",
                "👟 Especialista en Pase de la Muerte",
                "🛡️ Muralla en Marca Manual",
                "🌪️ Gambeta en Baldosa",
                "❄️ Efecto Bola de Nieve",
                "🧠 Lectura de Entretiempo",
                "📈 Regularidad de Hierro"
            ],
            "clanes": "Master Invictus y múltiples clanes",
            "eras": "PES Clásico & eFootball",
            "resena": "Describir a Luiz Nub sería limitarlo: leyenda viva y uno de los mejores jugadores en la historia del juego. Aunque sus ciclos en PES y eFootball fueron breves y quizá no mostró aquí su techo absoluto, vestir la franja roja con su jerarquía fue un honor: le bastó su clase para dejar magia, campañas memorables y copas eternas."
        }
    },
    "Juanca": {
        "nombre": "Juanca",
        "code": "EC",
        "pais": "Ecuador",
        "flag": "🇪🇨",
        "salonFama": "referente",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2021 – 2022",
            "estilo": "Posesión Vertical",
            "formacion": "4-2-2-2",
            "fetiche": "Messi",
            "rolVS": "Especialista en Relámpagos",
            "prime": {
                "ATQ": 92,
                "PAS": 94,
                "REG": 91,
                "DEF": 95,
                "TAC": 95,
                "CLU": 93
            },
            "habilidades": [
                "🎼 Director de Orquesta",
                "🧱 Bloque Compacto",
                "🎭 Amague Letal",
                "⚡ Improvisación Pura",
                "🔋 Maestro de los Revulsivos",
                "📋 Experto en Instrucciones",
                "🎲 Factor Caos"
            ],
            "clanes": "Master Invictus → Ragnarok → Nameless y varios más",
            "eras": "PES Clásico & eFootball",
            "resena": "Uno de los mejores ecuatorianos entre PES y eFootball. Se consolidó en Master Invictus levantando títulos importantes de la era PES y, desde entonces, forjó una carrera exitosa sostenida por una regularidad envidiable que lo mantuvo compitiendo en la élite por más de cuatro años."
        }
    },
    "WL": {
        "nombre": "WL",
        "code": "BR",
        "pais": "Brasil",
        "flag": "🇧🇷",
        "salonFama": "referente",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2025 – 2026",
            "estilo": "Contraataque Rápido (Gegenpressing)",
            "formacion": "4-2-2-2",
            "fetiche": "Gullit",
            "rolVS": "Comodín de Emergencia",
            "prime": {
                "ATQ": 92,
                "PAS": 90,
                "REG": 89,
                "DEF": 90,
                "TAC": 91,
                "CLU": 92
            },
            "habilidades": [
                "⚡ Ping-Pong al Primer Toque",
                "🔥 Gegenpressing Asfixiante",
                "💥 Bombardero (Disparo Impresionante)",
                "🔄 Espíritu de Remontada",
                "🤝 Pilar de Vestuario"
            ],
            "clanes": "Master Invictus → Darkness Spartans",
            "eras": "eFootball",
            "resena": "Carisma, entrega y oficio al servicio de la franja roja. Aunque alternó la titularidad durante su etapa en el club, cada vez que alcanzó su mejor versión respondió con victorias decisivas. Su paso fue breve, pero tan ganador y comprometido que se ganó para siempre el respeto de toda la afición."
        }
    },
    "Brayan S": {
        "nombre": "Brayan S",
        "code": "UY",
        "pais": "Uruguay",
        "flag": "🇺🇾",
        "salonFama": "historico",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2022 – 2024",
            "apodo": "Brayan Uruguasho",
            "estilo": "Posesión Total (Tiki-Taka)",
            "formacion": "4-3-1-2",
            "fetiche": "Cruyff",
            "rolVS": "Abridor de Serie",
            "prime": {
                "ATQ": 94,
                "PAS": 95,
                "REG": 95,
                "DEF": 93,
                "TAC": 96,
                "CLU": 94
            },
            "habilidades": [
                "🪄 ADN Fútbol Total",
                "🛑 Destructor de Contras",
                "🕺 Maestro del Doble Toque",
                "🎭 Amague Letal",
                "🎪 Definición de Lujo",
                "🧠 Lectura de Entretiempo",
                "📈 Regularidad de Hierro",
                "🎪 Magia de Potrero"
            ],
            "clanes": "Black Leyends → Master Invictus",
            "eras": "PES Clásico & eFootball",
            "resena": "Considerado casi sin discusión el mejor jugador uruguayo de todos los tiempos. Aunque su cúspide nació en Black Leyends, Master Invictus supo disfrutar el último tramo de su prime con grandes alegrías y fútbol de alto vuelo: un lujo reservado a los clubes más grandes, el orgullo de haber tenido en nuestras filas al máximo referente histórico de Uruguay."
        }
    },
    "David N": {
        "nombre": "David N",
        "code": "CR",
        "pais": "Costa Rica",
        "flag": "🇨🇷",
        "salonFama": "referente",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2022 – 2024",
            "apodo": "Navarro",
            "estilo": "Camaleónico (Sub-Táctica)",
            "formacion": "4-2-2-2",
            "fetiche": "Rummenigge",
            "rolVS": "Seguro de Vida",
            "prime": {
                "ATQ": 93,
                "PAS": 93,
                "REG": 90,
                "DEF": 95,
                "TAC": 95,
                "CLU": 93
            },
            "habilidades": [
                "📐 Pase Puñalada",
                "👟 Especialista en Pase de la Muerte",
                "🧱 Bloque Compacto",
                "🔒 Secador de Cracks",
                "🌪️ Gambeta en Baldosa",
                "❄️ Efecto Bola de Nieve",
                "♟️ Ajedrecista en Cancha",
                "💎 Antifrágil"
            ],
            "clanes": "LCDP → Master Invictus",
            "eras": "PES Clásico & eFootball",
            "resena": "Sumando PES y eFootball, integra sin discusión el top 3 histórico de Costa Rica y la élite de toda la comunidad. Tras vivir su prime en LCDP, desembarcó en Master Invictus para ganarse la titularidad a pura jerarquía, oficio y experiencia, conquistando múltiples títulos en épocas difíciles —justo allí donde se miden los verdaderos cracks."
        }
    },
    "Quintero": {
        "nombre": "Quintero",
        "code": "CO",
        "pais": "Colombia",
        "flag": "🇨🇴",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2020 – 2023",
            "estilo": "Contraataque Rápido (Gegenpressing)",
            "formacion": "4-3-1-2",
            "fetiche": "Rashford",
            "rolVS": "Cerrador / Desempates",
            "prime": {
                "ATQ": 98,
                "PAS": 94,
                "REG": 93,
                "DEF": 94,
                "TAC": 90,
                "CLU": 98
            },
            "habilidades": [
                "📐 Pase Puñalada",
                "⚡ Ping-Pong al Primer Toque",
                "🔥 Gegenpressing Asfixiante",
                "🎯 Definición Letal",
                "⚡ Contragolpe Relámpago",
                "❄️ Efecto Bola de Nieve",
                "❄️ Sangre Fría en Finales",
                "🧱 Antifútbol Letal"
            ],
            "clanes": "Master Invictus",
            "eras": "PES Clásico",
            "resena": "Quizá no haya sido el colombiano de carrera más extensa, pero pocos discuten que firmó el prime más demoledor en la historia de su país. Entre 2020 y 2022, Quintero fue una bestia temida por toda la comunidad: cuando un duelo definía el título, aparecía él y traía la copa a casa. Hecho para las noches más calientes —como esas estrellas que brillan con más fuerza antes de apagarse—, la hinchada lo consagró para siempre como ídolo eterno."
        }
    },
    "Sebastian N.": {
        "nombre": "Sebastian N.",
        "code": "PE",
        "pais": "Perú",
        "flag": "🇵🇪",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2020 – 2024",
            "estilo": "Contraataque Largo",
            "formacion": "4-3-1-2",
            "fetiche": "Kaká",
            "rolVS": "Todoterreno",
            "prime": {
                "ATQ": 96,
                "PAS": 94,
                "REG": 92,
                "DEF": 94,
                "TAC": 92,
                "CLU": 97
            },
            "habilidades": [
                "⚡ Ping-Pong al Primer Toque",
                "🔒 Secador de Cracks",
                "🎯 Definición Letal",
                "🦅 Olfato de Área",
                "🔋 Maestro de los Revulsivos",
                "📈 Regularidad de Hierro",
                "🤝 Pilar de Vestuario",
                "🎰 Victoria Fea"
            ],
            "clanes": "Master Invictus",
            "eras": "PES Clásico & eFootball",
            "resena": "Sin discusión dentro del top 3 de peruanos de toda la era PES —y para muchos dueño del prime más imponente de todos—, faltan palabras para dimensionar lo que fue en su apogeo. Títulos, victorias memorables y cátedra de fútbol lo instalaron entre los grandes nombres de la historia de PES; tras sostener un nivel competitivo en los inicios de eFootball, se ganó un sitial eterno en el Salón de la Fama de Master Invictus."
        }
    },
    "Penayo": {
        "nombre": "Penayo",
        "code": "PY",
        "pais": "Paraguay",
        "flag": "🇵🇾",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2020 – 2022",
            "nombreReal": "Jorge Penayo",
            "estilo": "Contraataque Largo",
            "formacion": "4-3-1-2",
            "fetiche": "Mbappé",
            "rolVS": "Especialista en Ida y Vuelta",
            "prime": {
                "ATQ": 92,
                "PAS": 94,
                "REG": 88,
                "DEF": 95,
                "TAC": 93,
                "CLU": 93
            },
            "habilidades": [
                "✈️ Rey del Juego Aéreo",
                "🚨 Antídoto Anti-Saque",
                "⚡ Contragolpe Relámpago",
                "🔋 Maestro de los Revulsivos",
                "🔄 Espíritu de Remontada",
                "🤝 Pilar de Vestuario",
                "🎰 Victoria Fea"
            ],
            "clanes": "Master Invictus",
            "eras": "PES Clásico",
            "resena": "Uno de los futbolistas más infravalorados de la era PES y de los mejores paraguayos que dejó aquella generación. Sin buscar reflectores, a base de regularidad incansable, solidez defensiva y un contragolpe práctico que desarmaba a cualquiera, se adueñó de la titularidad en los años más exigentes del club y firmó 188 batallas oficiales que lo consagraron para siempre en la historia de Master Invictus."
        }
    },
    "Diego Fabian": {
        "nombre": "Diego Fabian",
        "code": "PE",
        "pais": "Perú",
        "flag": "🇵🇪",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2022 – 2026",
            "apodo": "Jerarquía F",
            "estilo": "Contraataque Rápido",
            "formacion": "4-2-2-2",
            "fetiche": "Rummenigge",
            "rolVS": "Comodín de Emergencia",
            "prime": {
                "ATQ": 93,
                "PAS": 91,
                "REG": 89,
                "DEF": 90,
                "TAC": 93,
                "CLU": 88
            },
            "habilidades": [
                "⚡ Ping-Pong al Primer Toque",
                "👟 Especialista en Pase de la Muerte",
                "🦅 Olfato de Área",
                "🤝 Pilar de Vestuario",
                "⚡ Síndrome del 1-0 Abajo"
            ],
            "clanes": "Ragnarok → Master Invictus",
            "eras": "eFootball",
            "resena": "Uno de los jugadores más carismáticos y queridos que ha dado Perú. Fiel al escudo sin una sola queja —desde la titularidad o esperando su turno en el banco—, entregó sus mejores años a Master Invictus tanto en tiempos de reconstrucción como en el prime histórico del clan. Con casi 400 partidos oficiales y un aporte inmenso dentro y fuera de la cancha, Jerarquía F es sin discusión un jugador de época."
        }
    },
    "Dhiego N": {
        "nombre": "Dhiego N",
        "code": "BR",
        "pais": "Brasil",
        "flag": "🇧🇷",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2024 – 2025",
            "apodo": "Auuuu",
            "estilo": "Fútbol Rock & Roll (Ida y Vuelta)",
            "formacion": "5-3-2",
            "fetiche": "Gullit",
            "rolVS": "Abridor de Serie",
            "prime": {
                "ATQ": 95,
                "PAS": 92,
                "REG": 93,
                "DEF": 93,
                "TAC": 91,
                "CLU": 96
            },
            "habilidades": [
                "📐 Pase Puñalada",
                "🔥 Gegenpressing Asfixiante",
                "🎯 Definición Letal",
                "⚡ Contragolpe Relámpago",
                "❄️ Efecto Bola de Nieve",
                "❄️ Sangre Fría en Finales",
                "🍀 Factor Konami",
                "🧱 Antifútbol Letal"
            ],
            "clanes": "Master Invictus",
            "eras": "eFootball",
            "resena": "Uno de los fichajes más electrizantes de la era eFootball. Llegó como joven promesa y jamás le pesó la camiseta: explotó de inmediato hasta firmar uno de los primes más demoledores de 2024 y consagrarse como jugador revelación del club. Su contraataque feroz, práctico e intenso convertía cada cruce en una pesadilla y dejaba huella en cada final que disputó."
        }
    },
    "Jairo C": {
        "nombre": "Jairo C",
        "code": "PE",
        "pais": "Perú",
        "flag": "🇵🇪",
        "salonFama": "idolo",
        "perfil": {
            "estado": "Icono Honorífico",
            "etapa": "2023 – 2026",
            "estilo": "Posesión Asfixiante",
            "formacion": "4-2-2-2",
            "fetiche": "Messi",
            "rolVS": "Seguro de Vida",
            "prime": {
                "ATQ": 93,
                "PAS": 96,
                "REG": 91,
                "DEF": 95,
                "TAC": 94,
                "CLU": 95
            },
            "habilidades": [
                "🪄 ADN Fútbol Total",
                "🎼 Director de Orquesta",
                "👟 Especialista en Pase de la Muerte",
                "🕺 Maestro del Doble Toque",
                "♟️ Ajedrecista en Cancha",
                "📈 Regularidad de Hierro",
                "🔄 Espíritu de Remontada",
                "🎭 Rey del Teatro"
            ],
            "clanes": "Muito Jogo → Ragnarok → Master Invictus",
            "eras": "eFootball",
            "resena": "En su prime de PES fue un verdugo al que nos tocó sufrir demasiadas veces en la vereda contraria, pero cuando vistió la franja roja demostró de qué están hechos los grandes. Sin reclamar focos mediáticos ni vivir del pasado, nos entregó una versión sobresaliente en eFootball durante más de tres años consecutivos y 320 partidos oficiales, abriéndose camino con clase y dignidad para grabar su nombre para siempre en el mejor clan de la historia."
        }
    }

  },

  // 11 Ideal: XI Histórico 3-1-3-3 + 9 Temporadas (PES 2018–2022 & eFootball 2023–2026)
  onceIdeal: [
    {
      "id": "historico-all-time",
      "anio": null,
      "titulo": "XI Histórico (2018–2026)",
      "era": "Historico",
      "formacion": "3-1-3-3",
      "dt": [
        "FelipeMj",
        "Josue V"
      ],
      "nota": "El Dream Team Cruyffista de todos los tiempos (291 títulos · 11 Titulares + 12 Suplentes).",
      "premios": {
        "mvp": [
          {
            "tag": "Global",
            "nombre": "FelipeMj"
          },
          {
            "tag": "Era PES",
            "nombre": "David Osorio"
          },
          {
            "tag": "Era eFootball",
            "nombre": "Luccas"
          }
        ],
        "goleador": [
          {
            "tag": "Global · 1.310 GF",
            "nombre": "FelipeMj"
          },
          {
            "tag": "Era PES · 662 GF",
            "nombre": "David Osorio"
          },
          {
            "tag": "Era eFootball · 1.027 GF",
            "nombre": "Joel Ac"
          }
        ],
        "revelacion": [
          {
            "tag": "1.°",
            "nombre": "Exe"
          },
          {
            "tag": "2.°",
            "nombre": "Blackwhite"
          },
          {
            "tag": "3.°",
            "nombre": "Edson"
          }
        ],
        "clutch": [
          {
            "tag": "1.°",
            "nombre": "Luccas"
          },
          {
            "tag": "2.°",
            "nombre": "Quintero"
          },
          {
            "tag": "3.°",
            "nombre": "Nik"
          }
        ]
      },
      "titulares": [
        {
          "pos": "EI",
          "nombre": "Exe"
        },
        {
          "pos": "DC",
          "nombre": "David Osorio"
        },
        {
          "pos": "ED",
          "nombre": "Quintero"
        },
        {
          "pos": "MC",
          "nombre": "Joel Ac"
        },
        {
          "pos": "MP",
          "nombre": "Luccas"
        },
        {
          "pos": "MC",
          "nombre": "Nik"
        },
        {
          "pos": "MCD",
          "nombre": "FelipeMj"
        },
        {
          "pos": "DFC",
          "nombre": "Alan Amarilla"
        },
        {
          "pos": "DFC",
          "nombre": "Blackwhite"
        },
        {
          "pos": "DFC",
          "nombre": "Luis David"
        },
        {
          "pos": "POR",
          "nombre": "Josue V"
        }
      ],
      "tieneSuplentes": true,
      "suplentes": [
        "Edson",
        "Pedrinho",
        "Eraldinho",
        "Karlos S",
        "Ayman",
        "Belman",
        "Diego K",
        "Jhonatan Cardona",
        "Fernando",
        "Stronda",
        "Sebastian N.",
        "Obando"
      ]
    },
    {
      "id": "pes-2018",
      "anio": 2018,
      "titulo": "PES 2018",
      "era": "PES",
      "formacion": "4-3-1-2",
      "dt": null,
      "nota": "Temporada fundacional (9 títulos) — Alineación oficial en preparación.",
      "premios": {
        "mvp": null,
        "goleador": null,
        "revelacion": null,
        "clutch": null
      },
      "titulares": [
        {
          "pos": "DC",
          "nombre": null
        },
        {
          "pos": "DC",
          "nombre": null
        },
        {
          "pos": "MP",
          "nombre": null
        },
        {
          "pos": "MC",
          "nombre": null
        },
        {
          "pos": "MCD",
          "nombre": null
        },
        {
          "pos": "MC",
          "nombre": null
        },
        {
          "pos": "LI",
          "nombre": null
        },
        {
          "pos": "DFC",
          "nombre": null
        },
        {
          "pos": "DFC",
          "nombre": null
        },
        {
          "pos": "LD",
          "nombre": null
        },
        {
          "pos": "POR",
          "nombre": null
        }
      ],
      "tieneSuplentes": false,
      "suplentes": []
    },
    {
      "id": "pes-2019",
      "anio": 2019,
      "titulo": "PES 2019",
      "era": "PES",
      "formacion": "4-3-1-2",
      "dt": null,
      "nota": "Consolidación inicial (17 títulos) — Alineación oficial en preparación.",
      "premios": {
        "mvp": null,
        "goleador": null,
        "revelacion": null,
        "clutch": null
      },
      "titulares": [
        {
          "pos": "DC",
          "nombre": null
        },
        {
          "pos": "DC",
          "nombre": null
        },
        {
          "pos": "MP",
          "nombre": null
        },
        {
          "pos": "MC",
          "nombre": null
        },
        {
          "pos": "MCD",
          "nombre": null
        },
        {
          "pos": "MC",
          "nombre": null
        },
        {
          "pos": "LI",
          "nombre": null
        },
        {
          "pos": "DFC",
          "nombre": null
        },
        {
          "pos": "DFC",
          "nombre": null
        },
        {
          "pos": "LD",
          "nombre": null
        },
        {
          "pos": "POR",
          "nombre": null
        }
      ],
      "tieneSuplentes": false,
      "suplentes": []
    },
    {
      "id": "pes-2020",
      "anio": 2020,
      "titulo": "PES 2020",
      "era": "PES",
      "formacion": "4-3-1-2",
      "dt": "Josue V",
      "nota": "Inicio de la Era de Oro PES Mobile (16 títulos) · Trofeo #36 invicto ante Olympus.",
      "premios": {
        "mvp": "FelipeMj",
        "goleador": "David Osorio",
        "revelacion": "Ayman",
        "clutch": "Quintero"
      },
      "titulares": [
        {
          "pos": "DC",
          "nombre": "David Osorio"
        },
        {
          "pos": "DC",
          "nombre": "Quintero"
        },
        {
          "pos": "MP",
          "nombre": "Ayman"
        },
        {
          "pos": "MC",
          "nombre": "Brayan C"
        },
        {
          "pos": "MCD",
          "nombre": "FelipeMj"
        },
        {
          "pos": "MC",
          "nombre": "Josue V"
        },
        {
          "pos": "LI",
          "nombre": "Jesus Espejo"
        },
        {
          "pos": "DFC",
          "nombre": "Obando"
        },
        {
          "pos": "DFC",
          "nombre": "Alejo"
        },
        {
          "pos": "LD",
          "nombre": "Steven E"
        },
        {
          "pos": "POR",
          "nombre": "Penayo"
        }
      ],
      "tieneSuplentes": true,
      "suplentes": [
        "Max",
        "Sebastian God",
        "Sebastian P",
        "Frank",
        "Byron"
      ]
    },
    {
      "id": "pes-2021",
      "anio": 2021,
      "titulo": "PES 2021",
      "era": "PES",
      "formacion": "4-2-1-3",
      "dt": "Josue V",
      "nota": "Cúspide de la Era PES Clásico (27 títulos) · Superada la barrera del Trofeo #50.",
      "premios": {
        "mvp": "David Osorio",
        "goleador": "David Osorio",
        "revelacion": "Luis David",
        "clutch": "Stronda"
      },
      "titulares": [
        {
          "pos": "EI",
          "nombre": "Bruninho"
        },
        {
          "pos": "DC",
          "nombre": "Stronda"
        },
        {
          "pos": "ED",
          "nombre": "David Osorio"
        },
        {
          "pos": "MP",
          "nombre": "Ayman"
        },
        {
          "pos": "MC",
          "nombre": "FelipeMj"
        },
        {
          "pos": "MCD",
          "nombre": "Obando"
        },
        {
          "pos": "LI",
          "nombre": "Luis David"
        },
        {
          "pos": "DFC",
          "nombre": "Blackwhite"
        },
        {
          "pos": "DFC",
          "nombre": "Penayo"
        },
        {
          "pos": "LD",
          "nombre": "Andryck"
        },
        {
          "pos": "POR",
          "nombre": "Jhon Alex"
        }
      ],
      "tieneSuplentes": true,
      "suplentes": [
        "Josue V",
        "Quintero",
        "Byron",
        "Alejo",
        "Juanma"
      ]
    },
    {
      "id": "pes-2022",
      "anio": 2022,
      "titulo": "PES 2022",
      "era": "PES",
      "formacion": "4-1-2-3",
      "dt": "Armando",
      "nota": "Cierre de la Era PES Clásico (15 títulos) · Revancha en ASO-PES (Trofeo #70 vs LCDP).",
      "premios": {
        "mvp": "Sebastian N.",
        "goleador": "Brayan S",
        "revelacion": "Jhonatan Cardona",
        "clutch": "Stronda"
      },
      "titulares": [
        {
          "pos": "EI",
          "nombre": "Brayan S"
        },
        {
          "pos": "DC",
          "nombre": "Alan Amarilla"
        },
        {
          "pos": "ED",
          "nombre": "David Osorio"
        },
        {
          "pos": "MP",
          "nombre": "Joel Ac"
        },
        {
          "pos": "MP",
          "nombre": "Jhonatan Cardona"
        },
        {
          "pos": "MCD",
          "nombre": "FelipeMj"
        },
        {
          "pos": "LI",
          "nombre": "Andryck"
        },
        {
          "pos": "DFC",
          "nombre": "Luis David"
        },
        {
          "pos": "DFC",
          "nombre": "Nico"
        },
        {
          "pos": "LD",
          "nombre": "Yoseh Flores"
        },
        {
          "pos": "POR",
          "nombre": "Sebastian N."
        }
      ],
      "tieneSuplentes": true,
      "suplentes": [
        "Stronda",
        "Josue V",
        "Byron",
        "Max",
        "Emanuel"
      ]
    },
    {
      "id": "ef-2023",
      "anio": 2023,
      "titulo": "eFootball 2023",
      "era": "eFootball",
      "formacion": "4-2-2-2 (MP)",
      "dt": "FelipeMj",
      "nota": "Reconstrucción, recambio y Centenario (16 títulos) · Trofeo #100 ante Ragnarok.",
      "premios": {
        "mvp": "FelipeMj",
        "goleador": "Karlos S",
        "revelacion": "Camilo B",
        "clutch": "FelipeMj"
      },
      "titulares": [
        {
          "pos": "DC",
          "nombre": "Karlos S"
        },
        {
          "pos": "DC",
          "nombre": "Luis David"
        },
        {
          "pos": "MP",
          "nombre": "Belman"
        },
        {
          "pos": "MP",
          "nombre": "FelipeMj"
        },
        {
          "pos": "MC",
          "nombre": "Gabriel Souza"
        },
        {
          "pos": "MCD",
          "nombre": "Diego Fabian"
        },
        {
          "pos": "LI",
          "nombre": "Sebastian N."
        },
        {
          "pos": "DFC",
          "nombre": "Camilo B"
        },
        {
          "pos": "DFC",
          "nombre": "Jairo C"
        },
        {
          "pos": "LD",
          "nombre": "LV7"
        },
        {
          "pos": "POR",
          "nombre": "Josue V"
        }
      ],
      "tieneSuplentes": true,
      "suplentes": [
        "Alan Amarilla",
        "Eraldinho",
        "David N",
        "Renato",
        "Alvaro"
      ]
    },
    {
      "id": "ef-2024",
      "anio": 2024,
      "titulo": "eFootball 2024",
      "era": "eFootball",
      "formacion": "4-3-3 Estrecho",
      "dt": "FelipeMj",
      "nota": "El gran resurgir en eFootball (56 títulos) · Remontada #118 y goleada #150.",
      "premios": {
        "mvp": "Nik",
        "goleador": "Pedrinho",
        "revelacion": "Dhiego N",
        "clutch": "Pedrinho"
      },
      "titulares": [
        {
          "pos": "DC",
          "nombre": "Dhiego N"
        },
        {
          "pos": "SD",
          "nombre": "Nik"
        },
        {
          "pos": "DC",
          "nombre": "Luis David"
        },
        {
          "pos": "MC",
          "nombre": "Pedrinho"
        },
        {
          "pos": "MCD",
          "nombre": "FelipeMj"
        },
        {
          "pos": "MC",
          "nombre": "Eraldinho"
        },
        {
          "pos": "LI",
          "nombre": "Abdiel"
        },
        {
          "pos": "DFC",
          "nombre": "Blackwhite"
        },
        {
          "pos": "DFC",
          "nombre": "Belman"
        },
        {
          "pos": "LD",
          "nombre": "TioSam"
        },
        {
          "pos": "POR",
          "nombre": "Velhinho"
        }
      ],
      "tieneSuplentes": true,
      "suplentes": [
        "Marcos Vasquez",
        "Karlos S",
        "Yester",
        "Gustavo D",
        "Fernando"
      ]
    },
    {
      "id": "ef-2025",
      "anio": 2025,
      "titulo": "eFootball 2025",
      "era": "eFootball",
      "formacion": "4-2-2-2 (Int.)",
      "dt": "FelipeMj",
      "nota": "Temporada récord histórica (102 títulos) · Hitos #200, #201, #232, #250 y #251.",
      "premios": {
        "mvp": "Luccas",
        "goleador": "Exe",
        "revelacion": "Exe",
        "clutch": "Luccas"
      },
      "titulares": [
        {
          "pos": "DC",
          "nombre": "Exe"
        },
        {
          "pos": "DC",
          "nombre": "Nik"
        },
        {
          "pos": "MI",
          "nombre": "Cesar"
        },
        {
          "pos": "MD",
          "nombre": "Luccas"
        },
        {
          "pos": "MC",
          "nombre": "Joel Ac"
        },
        {
          "pos": "MCD",
          "nombre": "FelipeMj"
        },
        {
          "pos": "LI",
          "nombre": "Jhonatan Cardona"
        },
        {
          "pos": "DFC",
          "nombre": "Blackwhite"
        },
        {
          "pos": "DFC",
          "nombre": "Alan Amarilla"
        },
        {
          "pos": "LD",
          "nombre": "Gu1"
        },
        {
          "pos": "POR",
          "nombre": "Luiz Nub"
        }
      ],
      "tieneSuplentes": true,
      "suplentes": [
        "Rique",
        "William",
        "Andres",
        "Diego K",
        "Fernando"
      ]
    },
    {
      "id": "ef-2026",
      "anio": 2026,
      "titulo": "eFootball 2026",
      "era": "eFootball",
      "formacion": "4-3-3 Clásico",
      "dt": "FelipeMj",
      "nota": "Temporada vigente (33 títulos) · Dominio sostenido rumbo a las 300 copas.",
      "premios": {
        "mvp": "Edson",
        "goleador": "Edson",
        "revelacion": "Edson",
        "clutch": "Exe"
      },
      "titulares": [
        {
          "pos": "EI",
          "nombre": "WL"
        },
        {
          "pos": "DC",
          "nombre": "Edson"
        },
        {
          "pos": "ED",
          "nombre": "Exe"
        },
        {
          "pos": "MC",
          "nombre": "Diego K"
        },
        {
          "pos": "MCD",
          "nombre": "Luccas"
        },
        {
          "pos": "MC",
          "nombre": "Joel Ac"
        },
        {
          "pos": "LI",
          "nombre": "Jhonatan Cardona"
        },
        {
          "pos": "DFC",
          "nombre": "Alan Amarilla"
        },
        {
          "pos": "DFC",
          "nombre": "Panda"
        },
        {
          "pos": "LD",
          "nombre": "Andres"
        },
        {
          "pos": "POR",
          "nombre": "Richard"
        }
      ],
      "tieneSuplentes": true,
      "suplentes": [
        "Pato",
        "Robinson",
        "Luis Fernando",
        "Blackwhite",
        "Jean Franco"
      ]
    }
  ],

  // Estadísticas Históricas Oficiales de Jugadores (2020–2026)
  estadisticasHistoricas: [
    {"r":1,"n":"FelipeMj","e":"PES + eF","pjPes":207,"pjEf":502,"pj":709,"pg":434,"pe":141,"pp":134,"gf":1310,"gc":670,"dif":640,"pts":1443,"pct":67.8,"ind":80.38,"pes":{"pj":207,"pg":140,"pe":39,"pp":28,"gf":503,"gc":216,"dif":287,"pts":459,"pct":73.9,"ind":82.26},"ef":{"pj":502,"pg":294,"pe":102,"pp":106,"gf":807,"gc":454,"dif":353,"pts":984,"pct":65.3,"ind":70.45,"m":30},"anios":{"2023":{"pj":200,"pg":109,"pe":52,"pp":39,"gf":289,"gc":165,"dif":124,"pts":379,"pct":63.2,"ind":74.01},"2024":{"pj":215,"pg":130,"pe":35,"pp":50,"gf":372,"gc":194,"dif":178,"pts":425,"pct":65.9,"ind":71.14},"2025":{"pj":85,"pg":55,"pe":14,"pp":16,"gf":143,"gc":91,"dif":52,"pts":179,"pct":70.2,"ind":53.27},"2026":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":3,"gc":4,"dif":-1,"pts":1,"pct":16.7,"ind":10.48}}},
    {"r":2,"n":"Luccas","e":"Solo eF","pjPes":0,"pjEf":456,"pj":456,"pg":277,"pe":54,"pp":125,"gf":917,"gc":585,"dif":332,"pts":885,"pct":64.7,"ind":77.58,"ef":{"pj":456,"pg":277,"pe":54,"pp":125,"gf":917,"gc":585,"dif":332,"pts":885,"pct":64.7,"ind":74.56,"m":24},"anios":{"2024":{"pj":40,"pg":27,"pe":6,"pp":7,"gf":83,"gc":45,"dif":38,"pts":87,"pct":72.5,"ind":48.59},"2025":{"pj":303,"pg":183,"pe":35,"pp":85,"gf":610,"gc":387,"dif":223,"pts":584,"pct":64.2,"ind":75.95},"2026":{"pj":113,"pg":67,"pe":13,"pp":33,"gf":224,"gc":153,"dif":71,"pts":214,"pct":63.1,"ind":64.39}}},
    {"r":3,"n":"Exe","e":"Solo eF","pjPes":0,"pjEf":471,"pj":471,"pg":283,"pe":50,"pp":138,"gf":1001,"gc":651,"dif":350,"pts":899,"pct":63.6,"ind":76.51,"ef":{"pj":471,"pg":283,"pe":50,"pp":138,"gf":1001,"gc":651,"dif":350,"pts":899,"pct":63.6,"ind":69.46,"m":23},"anios":{"2024":{"pj":19,"pg":11,"pe":3,"pp":5,"gf":30,"gc":22,"dif":8,"pts":36,"pct":63.2,"ind":33.71},"2025":{"pj":334,"pg":190,"pe":38,"pp":106,"gf":694,"gc":472,"dif":222,"pts":608,"pct":60.7,"ind":70.21},"2026":{"pj":118,"pg":82,"pe":9,"pp":27,"gf":277,"gc":157,"dif":120,"pts":255,"pct":72.0,"ind":71.46}}},
    {"r":4,"n":"Nik","e":"Solo eF","pjPes":0,"pjEf":332,"pj":332,"pg":211,"pe":34,"pp":87,"gf":695,"gc":403,"dif":292,"pts":667,"pct":67.0,"ind":75.19,"ef":{"pj":332,"pg":211,"pe":34,"pp":87,"gf":695,"gc":403,"dif":292,"pts":667,"pct":67.0,"ind":68.66,"m":18},"anios":{"2023":{"pj":9,"pg":9,"pe":0,"pp":0,"gf":9,"gc":4,"dif":5,"pts":27,"pct":100.0,"ind":66.78},"2024":{"pj":173,"pg":115,"pe":20,"pp":38,"gf":359,"gc":170,"dif":189,"pts":365,"pct":70.3,"ind":75.74},"2025":{"pj":150,"pg":87,"pe":14,"pp":49,"gf":327,"gc":229,"dif":98,"pts":275,"pct":61.1,"ind":60.56}}},
    {"r":5,"n":"Joel Ac","e":"PES + eF","pjPes":19,"pjEf":579,"pj":598,"pg":297,"pe":98,"pp":203,"gf":1062,"gc":858,"dif":204,"pts":989,"pct":55.1,"ind":74.91,"pes":{"pj":19,"pg":11,"pe":5,"pp":3,"gf":35,"gc":23,"dif":12,"pts":38,"pct":66.7,"ind":47.48},"ef":{"pj":579,"pg":286,"pe":93,"pp":200,"gf":1027,"gc":835,"dif":192,"pts":951,"pct":54.7,"ind":66.48,"m":42},"anios":{"2023":{"pj":63,"pg":24,"pe":19,"pp":20,"gf":94,"gc":79,"dif":15,"pts":91,"pct":48.1,"ind":43.78},"2024":{"pj":144,"pg":69,"pe":16,"pp":59,"gf":229,"gc":200,"dif":29,"pts":223,"pct":51.6,"ind":40.37},"2025":{"pj":267,"pg":143,"pe":35,"pp":89,"gf":490,"gc":380,"dif":110,"pts":464,"pct":57.9,"ind":65.41},"2026":{"pj":105,"pg":50,"pe":23,"pp":32,"gf":214,"gc":176,"dif":38,"pts":173,"pct":54.9,"ind":50.7}}},
    {"r":6,"n":"Alan Amarilla","e":"PES + eF","pjPes":81,"pjEf":343,"pj":424,"pg":240,"pe":57,"pp":127,"gf":780,"gc":542,"dif":238,"pts":777,"pct":61.1,"ind":74.76,"pes":{"pj":81,"pg":44,"pe":14,"pp":23,"gf":143,"gc":97,"dif":46,"pts":146,"pct":60.1,"ind":57.86},"ef":{"pj":343,"pg":196,"pe":43,"pp":104,"gf":637,"gc":445,"dif":192,"pts":631,"pct":61.3,"ind":59.04,"m":18},"anios":{"2023":{"pj":34,"pg":24,"pe":2,"pp":8,"gf":72,"gc":47,"dif":25,"pts":74,"pct":72.5,"ind":52.7},"2024":{"pj":16,"pg":9,"pe":2,"pp":5,"gf":36,"gc":29,"dif":7,"pts":29,"pct":60.4,"ind":39.14},"2025":{"pj":240,"pg":131,"pe":35,"pp":74,"gf":423,"gc":308,"dif":115,"pts":428,"pct":59.4,"ind":60.63},"2026":{"pj":53,"pg":32,"pe":4,"pp":17,"gf":106,"gc":61,"dif":45,"pts":100,"pct":62.9,"ind":48.21}}},
    {"r":7,"n":"Luis David","e":"PES + eF","pjPes":90,"pjEf":364,"pj":454,"pg":255,"pe":51,"pp":148,"gf":899,"gc":593,"dif":306,"pts":816,"pct":59.9,"ind":73.78,"pes":{"pj":90,"pg":50,"pe":10,"pp":30,"gf":197,"gc":147,"dif":50,"pts":160,"pct":59.3,"ind":59.3},"ef":{"pj":364,"pg":205,"pe":41,"pp":118,"gf":702,"gc":446,"dif":256,"pts":656,"pct":60.1,"ind":58.05,"m":17},"anios":{"2023":{"pj":115,"pg":64,"pe":15,"pp":36,"gf":212,"gc":122,"dif":90,"pts":207,"pct":60.0,"ind":54.38},"2024":{"pj":211,"pg":120,"pe":25,"pp":66,"gf":412,"gc":273,"dif":139,"pts":385,"pct":60.8,"ind":65.62},"2025":{"pj":36,"pg":20,"pe":1,"pp":15,"gf":77,"gc":49,"dif":28,"pts":61,"pct":56.5,"ind":37.62},"2026":{"pj":2,"pg":1,"pe":0,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":3,"pct":50.0,"ind":15.2}}},
    {"r":8,"n":"Edson","e":"Solo eF","pjPes":0,"pjEf":200,"pj":200,"pg":140,"pe":14,"pp":46,"gf":554,"gc":312,"dif":242,"pts":434,"pct":72.3,"ind":71.63,"ef":{"pj":200,"pg":140,"pe":14,"pp":46,"gf":554,"gc":312,"dif":242,"pts":434,"pct":72.3,"ind":59.66,"m":14},"anios":{"2025":{"pj":22,"pg":17,"pe":0,"pp":5,"gf":58,"gc":28,"dif":30,"pts":51,"pct":77.3,"ind":51.07},"2026":{"pj":178,"pg":123,"pe":14,"pp":41,"gf":496,"gc":284,"dif":212,"pts":383,"pct":71.7,"ind":78.8}}},
    {"r":9,"n":"Josue V","e":"PES + eF","pjPes":181,"pjEf":299,"pj":480,"pg":255,"pe":87,"pp":138,"gf":850,"gc":665,"dif":185,"pts":852,"pct":59.2,"ind":70.97,"pes":{"pj":181,"pg":106,"pe":28,"pp":47,"gf":459,"gc":315,"dif":144,"pts":346,"pct":63.7,"ind":74.65},"ef":{"pj":299,"pg":149,"pe":59,"pp":91,"gf":391,"gc":350,"dif":41,"pts":506,"pct":56.4,"ind":51.33,"m":30},"anios":{"2023":{"pj":139,"pg":84,"pe":28,"pp":27,"gf":149,"gc":102,"dif":47,"pts":280,"pct":67.1,"ind":69.68},"2024":{"pj":113,"pg":47,"pe":25,"pp":41,"gf":175,"gc":164,"dif":11,"pts":166,"pct":49.0,"ind":40.69},"2025":{"pj":32,"pg":13,"pe":5,"pp":14,"gf":45,"gc":52,"dif":-7,"pts":44,"pct":45.8,"ind":30.81},"2026":{"pj":15,"pg":5,"pe":1,"pp":9,"gf":22,"gc":32,"dif":-10,"pts":16,"pct":35.6,"ind":25.33}}},
    {"r":10,"n":"Pedrinho","e":"Solo eF","pjPes":0,"pjEf":338,"pj":338,"pg":184,"pe":48,"pp":106,"gf":586,"gc":452,"dif":134,"pts":600,"pct":59.2,"ind":70.58,"ef":{"pj":338,"pg":184,"pe":48,"pp":106,"gf":586,"gc":452,"dif":134,"pts":600,"pct":59.2,"ind":57.36,"m":14},"anios":{"2024":{"pj":241,"pg":140,"pe":36,"pp":65,"gf":433,"gc":293,"dif":140,"pts":456,"pct":63.1,"ind":76.83},"2025":{"pj":97,"pg":44,"pe":12,"pp":41,"gf":153,"gc":159,"dif":-6,"pts":144,"pct":49.5,"ind":32.92}}},
    {"r":11,"n":"Blackwhite","e":"PES + eF","pjPes":64,"pjEf":476,"pj":540,"pg":305,"pe":62,"pp":173,"gf":992,"gc":700,"dif":292,"pts":977,"pct":60.3,"ind":70.24,"pes":{"pj":64,"pg":37,"pe":10,"pp":17,"gf":156,"gc":100,"dif":56,"pts":121,"pct":63.0,"ind":55.74},"ef":{"pj":476,"pg":268,"pe":52,"pp":156,"gf":836,"gc":600,"dif":236,"pts":856,"pct":59.9,"ind":61.85,"m":23},"anios":{"2023":{"pj":3,"pg":2,"pe":1,"pp":0,"gf":9,"gc":5,"dif":4,"pts":7,"pct":77.8,"ind":35.46},"2024":{"pj":224,"pg":132,"pe":23,"pp":69,"gf":391,"gc":266,"dif":125,"pts":419,"pct":62.4,"ind":69.92},"2025":{"pj":187,"pg":103,"pe":25,"pp":59,"gf":323,"gc":219,"dif":104,"pts":334,"pct":59.5,"ind":52.62},"2026":{"pj":62,"pg":31,"pe":3,"pp":28,"gf":113,"gc":110,"dif":3,"pts":96,"pct":51.6,"ind":34.46}}},
    {"r":12,"n":"Quintero","e":"Solo PES","pjPes":153,"pjEf":0,"pj":153,"pg":98,"pe":27,"pp":28,"gf":443,"gc":239,"dif":204,"pts":321,"pct":69.9,"ind":69.33,"pes":{"pj":153,"pg":98,"pe":27,"pp":28,"gf":443,"gc":239,"dif":204,"pts":321,"pct":69.9,"ind":80.34}},
    {"r":13,"n":"Eraldinho","e":"Solo eF","pjPes":0,"pjEf":292,"pj":292,"pg":163,"pe":45,"pp":84,"gf":566,"gc":357,"dif":209,"pts":534,"pct":61.0,"ind":68.64,"ef":{"pj":292,"pg":163,"pe":45,"pp":84,"gf":566,"gc":357,"dif":209,"pts":534,"pct":61.0,"ind":54.8,"m":20},"anios":{"2023":{"pj":36,"pg":20,"pe":6,"pp":10,"gf":74,"gc":43,"dif":31,"pts":66,"pct":61.1,"ind":50.71},"2024":{"pj":185,"pg":101,"pe":30,"pp":54,"gf":349,"gc":219,"dif":130,"pts":333,"pct":60.0,"ind":59.07},"2025":{"pj":71,"pg":42,"pe":9,"pp":20,"gf":143,"gc":95,"dif":48,"pts":135,"pct":63.4,"ind":46.97}}},
    {"r":14,"n":"Karlos S","e":"PES + eF","pjPes":12,"pjEf":370,"pj":382,"pg":206,"pe":26,"pp":150,"gf":699,"gc":536,"dif":163,"pts":644,"pct":56.2,"ind":68.28,"pes":{"pj":12,"pg":6,"pe":2,"pp":4,"gf":22,"gc":17,"dif":5,"pts":20,"pct":55.6,"ind":39.86},"ef":{"pj":370,"pg":200,"pe":24,"pp":146,"gf":677,"gc":519,"dif":158,"pts":624,"pct":56.2,"ind":53.69,"m":24},"anios":{"2023":{"pj":192,"pg":110,"pe":14,"pp":68,"gf":355,"gc":229,"dif":126,"pts":344,"pct":59.7,"ind":70.93},"2024":{"pj":115,"pg":63,"pe":10,"pp":42,"gf":210,"gc":159,"dif":51,"pts":199,"pct":57.7,"ind":42.5},"2025":{"pj":56,"pg":26,"pe":0,"pp":30,"gf":106,"gc":109,"dif":-3,"pts":78,"pct":46.4,"ind":34.21},"2026":{"pj":7,"pg":1,"pe":0,"pp":6,"gf":6,"gc":22,"dif":-16,"pts":3,"pct":14.3,"ind":21.23}}},
    {"r":15,"n":"Ayman","e":"PES + eF","pjPes":164,"pjEf":25,"pj":189,"pg":112,"pe":23,"pp":54,"gf":498,"gc":351,"dif":147,"pts":359,"pct":63.3,"ind":67.06,"pes":{"pj":164,"pg":108,"pe":19,"pp":37,"gf":475,"gc":293,"dif":182,"pts":343,"pct":69.7,"ind":80.3},"ef":{"pj":25,"pg":4,"pe":4,"pp":17,"gf":23,"gc":58,"dif":-35,"pts":16,"pct":21.3,"ind":6.32,"m":5},"anios":{"2024":{"pj":25,"pg":4,"pe":4,"pp":17,"gf":23,"gc":58,"dif":-35,"pts":16,"pct":21.3,"ind":5.71}}},
    {"r":16,"n":"Belman","e":"Solo eF","pjPes":0,"pjEf":316,"pj":316,"pg":169,"pe":45,"pp":102,"gf":530,"gc":392,"dif":138,"pts":552,"pct":58.2,"ind":66.54,"ef":{"pj":316,"pg":169,"pe":45,"pp":102,"gf":530,"gc":392,"dif":138,"pts":552,"pct":58.2,"ind":53.06,"m":23},"anios":{"2023":{"pj":92,"pg":50,"pe":14,"pp":28,"gf":157,"gc":127,"dif":30,"pts":164,"pct":59.4,"ind":48.16},"2024":{"pj":186,"pg":101,"pe":26,"pp":59,"gf":304,"gc":208,"dif":96,"pts":329,"pct":59.0,"ind":61.28},"2026":{"pj":38,"pg":18,"pe":5,"pp":15,"gf":69,"gc":57,"dif":12,"pts":59,"pct":51.8,"ind":35.49}}},
    {"r":17,"n":"Diego K","e":"Solo eF","pjPes":0,"pjEf":265,"pj":265,"pg":137,"pe":42,"pp":86,"gf":529,"gc":424,"dif":105,"pts":453,"pct":57.0,"ind":66.05,"ef":{"pj":265,"pg":137,"pe":42,"pp":86,"gf":529,"gc":424,"dif":105,"pts":453,"pct":57.0,"ind":50.5,"m":26},"anios":{"2024":{"pj":19,"pg":8,"pe":4,"pp":7,"gf":32,"gc":34,"dif":-2,"pts":28,"pct":49.1,"ind":28.75},"2025":{"pj":105,"pg":49,"pe":16,"pp":40,"gf":175,"gc":154,"dif":21,"pts":163,"pct":51.7,"ind":41.63},"2026":{"pj":141,"pg":80,"pe":22,"pp":39,"gf":322,"gc":236,"dif":86,"pts":262,"pct":61.9,"ind":62.1}}},
    {"r":18,"n":"Jhonatan Cardona","e":"PES + eF","pjPes":16,"pjEf":289,"pj":305,"pg":180,"pe":33,"pp":92,"gf":560,"gc":403,"dif":157,"pts":573,"pct":62.6,"ind":64.07,"pes":{"pj":16,"pg":12,"pe":2,"pp":2,"gf":35,"gc":16,"dif":19,"pts":38,"pct":79.2,"ind":47.27},"ef":{"pj":289,"pg":168,"pe":31,"pp":90,"gf":525,"gc":387,"dif":138,"pts":535,"pct":61.7,"ind":53.97,"m":18},"anios":{"2023":{"pj":16,"pg":11,"pe":0,"pp":5,"gf":8,"gc":5,"dif":3,"pts":33,"pct":68.8,"ind":46.14},"2024":{"pj":63,"pg":37,"pe":6,"pp":20,"gf":105,"gc":78,"dif":27,"pts":117,"pct":61.9,"ind":45.29},"2025":{"pj":189,"pg":105,"pe":23,"pp":61,"gf":352,"gc":277,"dif":75,"pts":338,"pct":59.6,"ind":49.15},"2026":{"pj":21,"pg":15,"pe":2,"pp":4,"gf":60,"gc":27,"dif":33,"pts":47,"pct":74.6,"ind":57.27}}},
    {"r":19,"n":"Fernando","e":"PES + eF","pjPes":12,"pjEf":244,"pj":256,"pg":141,"pe":41,"pp":74,"gf":469,"gc":339,"dif":130,"pts":464,"pct":60.4,"ind":64.0,"pes":{"pj":12,"pg":7,"pe":2,"pp":3,"gf":26,"gc":18,"dif":8,"pts":23,"pct":63.9,"ind":41.05},"ef":{"pj":244,"pg":134,"pe":39,"pp":71,"gf":443,"gc":321,"dif":122,"pts":441,"pct":60.2,"ind":50.28,"m":29},"anios":{"2023":{"pj":57,"pg":30,"pe":7,"pp":20,"gf":95,"gc":63,"dif":32,"pts":97,"pct":56.7,"ind":38.7},"2024":{"pj":72,"pg":39,"pe":14,"pp":19,"gf":122,"gc":88,"dif":34,"pts":131,"pct":60.6,"ind":41.68},"2025":{"pj":92,"pg":51,"pe":15,"pp":26,"gf":178,"gc":134,"dif":44,"pts":168,"pct":60.9,"ind":47.43},"2026":{"pj":23,"pg":14,"pe":3,"pp":6,"gf":48,"gc":36,"dif":12,"pts":45,"pct":65.2,"ind":38.09}}},
    {"r":20,"n":"Dhiego N","e":"Solo eF","pjPes":0,"pjEf":185,"pj":185,"pg":114,"pe":26,"pp":45,"gf":419,"gc":246,"dif":173,"pts":368,"pct":66.3,"ind":63.68,"ef":{"pj":185,"pg":114,"pe":26,"pp":45,"gf":419,"gc":246,"dif":173,"pts":368,"pct":66.3,"ind":53.48,"m":14},"anios":{"2024":{"pj":141,"pg":89,"pe":17,"pp":35,"gf":341,"gc":190,"dif":151,"pts":284,"pct":67.1,"ind":59.88},"2025":{"pj":44,"pg":25,"pe":9,"pp":10,"gf":78,"gc":56,"dif":22,"pts":84,"pct":63.6,"ind":41.99}}},
    {"r":21,"n":"David Osorio","e":"PES + eF","pjPes":210,"pjEf":374,"pj":584,"pg":304,"pe":79,"pp":201,"gf":1262,"gc":988,"dif":274,"pts":991,"pct":56.6,"ind":62.64,"pes":{"pj":210,"pg":145,"pe":36,"pp":29,"gf":662,"gc":306,"dif":356,"pts":471,"pct":74.8,"ind":83.83},"ef":{"pj":374,"pg":159,"pe":43,"pp":172,"gf":600,"gc":682,"dif":-82,"pts":520,"pct":46.3,"ind":41.81,"m":42},"anios":{"2023":{"pj":133,"pg":59,"pe":21,"pp":53,"gf":182,"gc":183,"dif":-1,"pts":198,"pct":49.6,"ind":51.79},"2024":{"pj":88,"pg":33,"pe":7,"pp":48,"gf":141,"gc":177,"dif":-36,"pts":106,"pct":40.2,"ind":21.52},"2025":{"pj":105,"pg":46,"pe":10,"pp":49,"gf":185,"gc":215,"dif":-30,"pts":148,"pct":47.0,"ind":31.18},"2026":{"pj":48,"pg":21,"pe":5,"pp":22,"gf":92,"gc":107,"dif":-15,"pts":68,"pct":47.2,"ind":35.85}}},
    {"r":22,"n":"Abdiel","e":"Solo eF","pjPes":0,"pjEf":198,"pj":198,"pg":108,"pe":27,"pp":63,"gf":436,"gc":301,"dif":135,"pts":351,"pct":59.1,"ind":61.89,"ef":{"pj":198,"pg":108,"pe":27,"pp":63,"gf":436,"gc":301,"dif":135,"pts":351,"pct":59.1,"ind":48.29,"m":10},"anios":{"2024":{"pj":100,"pg":60,"pe":12,"pp":28,"gf":237,"gc":157,"dif":80,"pts":192,"pct":64.0,"ind":49.69},"2025":{"pj":98,"pg":48,"pe":15,"pp":35,"gf":199,"gc":144,"dif":55,"pts":159,"pct":54.1,"ind":39.47}}},
    {"r":23,"n":"Penayo","e":"Solo PES","pjPes":188,"pjEf":0,"pj":188,"pg":97,"pe":42,"pp":49,"gf":364,"gc":251,"dif":113,"pts":333,"pct":59.0,"ind":61.49,"pes":{"pj":188,"pg":97,"pe":42,"pp":49,"gf":364,"gc":251,"dif":113,"pts":333,"pct":59.0,"ind":70.72}},
    {"r":24,"n":"Rique","e":"Solo eF","pjPes":0,"pjEf":183,"pj":183,"pg":108,"pe":26,"pp":49,"gf":342,"gc":200,"dif":142,"pts":350,"pct":63.8,"ind":61.25,"ef":{"pj":183,"pg":108,"pe":26,"pp":49,"gf":342,"gc":200,"dif":142,"pts":350,"pct":63.8,"ind":49.71,"m":18},"anios":{"2024":{"pj":79,"pg":43,"pe":11,"pp":25,"gf":119,"gc":77,"dif":42,"pts":140,"pct":59.1,"ind":40.8},"2025":{"pj":104,"pg":65,"pe":15,"pp":24,"gf":223,"gc":123,"dif":100,"pts":210,"pct":67.3,"ind":51.67}}},
    {"r":25,"n":"Cesar","e":"Solo eF","pjPes":0,"pjEf":72,"pj":72,"pg":53,"pe":4,"pp":15,"gf":201,"gc":82,"dif":119,"pts":163,"pct":75.5,"ind":60.11,"ef":{"pj":72,"pg":53,"pe":4,"pp":15,"gf":201,"gc":82,"dif":119,"pts":163,"pct":75.5,"ind":55.36,"m":4},"anios":{"2025":{"pj":72,"pg":53,"pe":4,"pp":15,"gf":201,"gc":82,"dif":119,"pts":163,"pct":75.5,"ind":59.26}}},
    {"r":26,"n":"Stronda","e":"Solo PES","pjPes":42,"pjEf":0,"pj":42,"pg":31,"pe":4,"pp":7,"gf":103,"gc":45,"dif":58,"pts":97,"pct":77.0,"ind":59.96,"pes":{"pj":42,"pg":31,"pe":4,"pp":7,"gf":103,"gc":45,"dif":58,"pts":97,"pct":77.0,"ind":58.2}},
    {"r":27,"n":"Diego Fabian","e":"Solo eF","pjPes":0,"pjEf":378,"pj":378,"pg":202,"pe":41,"pp":135,"gf":640,"gc":540,"dif":100,"pts":647,"pct":57.1,"ind":59.33,"ef":{"pj":378,"pg":202,"pe":41,"pp":135,"gf":640,"gc":540,"dif":100,"pts":647,"pct":57.1,"ind":50.81,"m":31},"anios":{"2023":{"pj":182,"pg":97,"pe":20,"pp":65,"gf":249,"gc":232,"dif":17,"pts":311,"pct":57.0,"ind":58.38},"2024":{"pj":73,"pg":35,"pe":12,"pp":26,"gf":137,"gc":107,"dif":30,"pts":117,"pct":53.4,"ind":33.44},"2025":{"pj":106,"pg":64,"pe":4,"pp":38,"gf":234,"gc":174,"dif":60,"pts":196,"pct":61.6,"ind":44.93},"2026":{"pj":17,"pg":6,"pe":5,"pp":6,"gf":20,"gc":27,"dif":-7,"pts":23,"pct":45.1,"ind":22.56}}},
    {"r":28,"n":"Jesus Espejo","e":"Solo PES","pjPes":108,"pjEf":0,"pj":108,"pg":60,"pe":26,"pp":22,"gf":266,"gc":182,"dif":84,"pts":206,"pct":63.6,"ind":59.14,"pes":{"pj":108,"pg":60,"pe":26,"pp":22,"gf":266,"gc":182,"dif":84,"pts":206,"pct":63.6,"ind":64.62}},
    {"r":29,"n":"Jairo C","e":"Solo eF","pjPes":0,"pjEf":320,"pj":320,"pg":172,"pe":46,"pp":102,"gf":498,"gc":374,"dif":124,"pts":562,"pct":58.5,"ind":58.93,"ef":{"pj":320,"pg":172,"pe":46,"pp":102,"gf":498,"gc":374,"dif":124,"pts":562,"pct":58.5,"ind":50.48,"m":34},"anios":{"2023":{"pj":117,"pg":67,"pe":16,"pp":34,"gf":153,"gc":120,"dif":33,"pts":217,"pct":61.8,"ind":49.9},"2024":{"pj":94,"pg":44,"pe":18,"pp":32,"gf":147,"gc":118,"dif":29,"pts":150,"pct":53.2,"ind":40.27},"2025":{"pj":102,"pg":59,"pe":12,"pp":31,"gf":190,"gc":124,"dif":66,"pts":189,"pct":61.8,"ind":45.26},"2026":{"pj":7,"pg":2,"pe":0,"pp":5,"gf":8,"gc":12,"dif":-4,"pts":6,"pct":28.6,"ind":8.25}}},
    {"r":30,"n":"Sebastian N.","e":"PES + eF","pjPes":37,"pjEf":117,"pj":154,"pg":90,"pe":19,"pp":45,"gf":243,"gc":174,"dif":69,"pts":289,"pct":62.6,"ind":58.71,"pes":{"pj":37,"pg":27,"pe":7,"pp":3,"gf":41,"gc":11,"dif":30,"pts":88,"pct":79.3,"ind":61.7},"ef":{"pj":117,"pg":63,"pe":12,"pp":42,"gf":202,"gc":163,"dif":39,"pts":201,"pct":57.3,"ind":37.95,"m":10},"anios":{"2023":{"pj":92,"pg":51,"pe":7,"pp":34,"gf":152,"gc":121,"dif":31,"pts":160,"pct":58.0,"ind":45.9},"2024":{"pj":25,"pg":12,"pe":5,"pp":8,"gf":50,"gc":42,"dif":8,"pts":41,"pct":54.7,"ind":28.87}}},
    {"r":31,"n":"Andryck","e":"PES + eF","pjPes":82,"pjEf":84,"pj":166,"pg":91,"pe":27,"pp":48,"gf":348,"gc":244,"dif":104,"pts":300,"pct":60.2,"ind":58.32,"pes":{"pj":82,"pg":50,"pe":12,"pp":20,"gf":190,"gc":118,"dif":72,"pts":162,"pct":65.9,"ind":61.32},"ef":{"pj":84,"pg":41,"pe":15,"pp":28,"gf":158,"gc":126,"dif":32,"pts":138,"pct":54.8,"ind":37.64,"m":10},"anios":{"2023":{"pj":30,"pg":16,"pe":3,"pp":11,"gf":59,"gc":46,"dif":13,"pts":51,"pct":56.7,"ind":42.81},"2024":{"pj":19,"pg":6,"pe":3,"pp":10,"gf":31,"gc":34,"dif":-3,"pts":21,"pct":36.8,"ind":17.71},"2025":{"pj":35,"pg":19,"pe":9,"pp":7,"gf":68,"gc":46,"dif":22,"pts":66,"pct":62.9,"ind":37.79}}},
    {"r":32,"n":"Andres","e":"Solo eF","pjPes":0,"pjEf":188,"pj":188,"pg":98,"pe":31,"pp":59,"gf":391,"gc":250,"dif":141,"pts":325,"pct":57.6,"ind":57.88,"ef":{"pj":188,"pg":98,"pe":31,"pp":59,"gf":391,"gc":250,"dif":141,"pts":325,"pct":57.6,"ind":47.47,"m":18},"anios":{"2024":{"pj":4,"pg":2,"pe":0,"pp":2,"gf":9,"gc":4,"dif":5,"pts":6,"pct":50.0,"ind":15.33},"2025":{"pj":132,"pg":71,"pe":19,"pp":42,"gf":274,"gc":168,"dif":106,"pts":232,"pct":58.6,"ind":47.93},"2026":{"pj":52,"pg":25,"pe":12,"pp":15,"gf":108,"gc":78,"dif":30,"pts":87,"pct":55.8,"ind":47.19}}},
    {"r":33,"n":"Camilo B","e":"Solo eF","pjPes":0,"pjEf":268,"pj":268,"pg":139,"pe":47,"pp":82,"gf":441,"gc":333,"dif":108,"pts":464,"pct":57.7,"ind":57.8,"ef":{"pj":268,"pg":139,"pe":47,"pp":82,"gf":441,"gc":333,"dif":108,"pts":464,"pct":57.7,"ind":47.07,"m":29},"anios":{"2023":{"pj":137,"pg":76,"pe":20,"pp":41,"gf":195,"gc":135,"dif":60,"pts":248,"pct":60.3,"ind":53.93},"2024":{"pj":84,"pg":41,"pe":13,"pp":30,"gf":147,"gc":117,"dif":30,"pts":136,"pct":54.0,"ind":37.5},"2025":{"pj":38,"pg":19,"pe":10,"pp":9,"gf":83,"gc":68,"dif":15,"pts":67,"pct":58.8,"ind":39.93},"2026":{"pj":9,"pg":3,"pe":4,"pp":2,"gf":16,"gc":13,"dif":3,"pts":13,"pct":48.1,"ind":26.69}}},
    {"r":34,"n":"Luiz Nub","e":"Solo eF","pjPes":0,"pjEf":57,"pj":57,"pg":40,"pe":8,"pp":9,"gf":147,"gc":61,"dif":86,"pts":128,"pct":74.9,"ind":57.71,"ef":{"pj":57,"pg":40,"pe":8,"pp":9,"gf":147,"gc":61,"dif":86,"pts":128,"pct":74.9,"ind":54.19,"m":2},"anios":{"2025":{"pj":57,"pg":40,"pe":8,"pp":9,"gf":147,"gc":61,"dif":86,"pts":128,"pct":74.9,"ind":57.75}}},
    {"r":35,"n":"Gu1","e":"Solo eF","pjPes":0,"pjEf":171,"pj":171,"pg":100,"pe":13,"pp":58,"gf":333,"gc":245,"dif":88,"pts":313,"pct":61.0,"ind":57.33,"ef":{"pj":171,"pg":100,"pe":13,"pp":58,"gf":333,"gc":245,"dif":88,"pts":313,"pct":61.0,"ind":46.46,"m":12},"anios":{"2025":{"pj":138,"pg":84,"pe":9,"pp":45,"gf":275,"gc":187,"dif":88,"pts":261,"pct":63.0,"ind":51.27},"2026":{"pj":33,"pg":16,"pe":4,"pp":13,"gf":58,"gc":58,"dif":0,"pts":52,"pct":52.5,"ind":32.08}}},
    {"r":36,"n":"Brayan S","e":"PES + eF","pjPes":35,"pjEf":12,"pj":47,"pg":34,"pe":5,"pp":8,"gf":99,"gc":57,"dif":42,"pts":107,"pct":75.9,"ind":56.25,"pes":{"pj":35,"pg":27,"pe":5,"pp":3,"gf":86,"gc":35,"dif":51,"pts":86,"pct":81.9,"ind":56.21},"ef":{"pj":12,"pg":7,"pe":0,"pp":5,"gf":13,"gc":22,"dif":-9,"pts":21,"pct":58.3,"ind":41.37,"m":4},"anios":{"2023":{"pj":12,"pg":7,"pe":0,"pp":5,"gf":13,"gc":22,"dif":-9,"pts":21,"pct":58.3,"ind":42.22}}},
    {"r":37,"n":"WL","e":"Solo eF","pjPes":0,"pjEf":77,"pj":77,"pg":49,"pe":10,"pp":18,"gf":211,"gc":123,"dif":88,"pts":157,"pct":68.0,"ind":56.13,"ef":{"pj":77,"pg":49,"pe":10,"pp":18,"gf":211,"gc":123,"dif":88,"pts":157,"pct":68.0,"ind":49.18,"m":5},"anios":{"2025":{"pj":1,"pg":1,"pe":0,"pp":0,"gf":1,"gc":0,"dif":1,"pts":3,"pct":100.0,"ind":65.12},"2026":{"pj":76,"pg":48,"pe":10,"pp":18,"gf":210,"gc":123,"dif":87,"pts":154,"pct":67.5,"ind":58.51}}},
    {"r":38,"n":"Orlando","e":"Solo PES","pjPes":98,"pjEf":0,"pj":98,"pg":50,"pe":22,"pp":26,"gf":185,"gc":117,"dif":68,"pts":172,"pct":58.5,"ind":55.36,"pes":{"pj":98,"pg":50,"pe":22,"pp":26,"gf":185,"gc":117,"dif":68,"pts":172,"pct":58.5,"ind":59.54}},
    {"r":39,"n":"Alejo","e":"PES + eF","pjPes":124,"pjEf":48,"pj":172,"pg":85,"pe":29,"pp":58,"gf":314,"gc":234,"dif":80,"pts":284,"pct":55.0,"ind":54.65,"pes":{"pj":124,"pg":69,"pe":21,"pp":34,"gf":258,"gc":151,"dif":107,"pts":228,"pct":61.3,"ind":67.61},"ef":{"pj":48,"pg":16,"pe":8,"pp":24,"gf":56,"gc":83,"dif":-27,"pts":56,"pct":38.9,"ind":24.53,"m":15},"anios":{"2023":{"pj":10,"pg":3,"pe":2,"pp":5,"gf":8,"gc":13,"dif":-5,"pts":11,"pct":36.7,"ind":11.43},"2024":{"pj":27,"pg":10,"pe":2,"pp":15,"gf":33,"gc":50,"dif":-17,"pts":32,"pct":39.5,"ind":12.71},"2025":{"pj":11,"pg":3,"pe":4,"pp":4,"gf":15,"gc":20,"dif":-5,"pts":13,"pct":39.4,"ind":47.54}}},
    {"r":40,"n":"Pato","e":"Solo eF","pjPes":0,"pjEf":293,"pj":293,"pg":164,"pe":32,"pp":97,"gf":609,"gc":473,"dif":136,"pts":524,"pct":59.6,"ind":54.64,"ef":{"pj":293,"pg":164,"pe":32,"pp":97,"gf":609,"gc":473,"dif":136,"pts":524,"pct":59.6,"ind":48.05,"m":25},"anios":{"2023":{"pj":47,"pg":26,"pe":3,"pp":18,"gf":90,"gc":67,"dif":23,"pts":81,"pct":57.4,"ind":35.17},"2024":{"pj":126,"pg":63,"pe":17,"pp":46,"gf":225,"gc":193,"dif":32,"pts":206,"pct":54.5,"ind":35.86},"2025":{"pj":16,"pg":9,"pe":2,"pp":5,"gf":32,"gc":32,"dif":0,"pts":29,"pct":60.4,"ind":34.87},"2026":{"pj":104,"pg":66,"pe":10,"pp":28,"gf":262,"gc":181,"dif":81,"pts":208,"pct":66.7,"ind":53.73}}},
    {"r":41,"n":"Aldair","e":"Solo PES","pjPes":31,"pjEf":0,"pj":31,"pg":22,"pe":4,"pp":5,"gf":75,"gc":31,"dif":44,"pts":70,"pct":75.3,"ind":54.57,"pes":{"pj":31,"pg":22,"pe":4,"pp":5,"gf":75,"gc":31,"dif":44,"pts":70,"pct":75.3,"ind":51.95}},
    {"r":42,"n":"Obando","e":"PES + eF","pjPes":98,"pjEf":77,"pj":175,"pg":92,"pe":27,"pp":56,"gf":337,"gc":262,"dif":75,"pts":303,"pct":57.7,"ind":54.55,"pes":{"pj":98,"pg":56,"pe":16,"pp":26,"gf":215,"gc":159,"dif":56,"pts":184,"pct":62.6,"ind":63.92},"ef":{"pj":77,"pg":36,"pe":11,"pp":30,"gf":122,"gc":103,"dif":19,"pts":119,"pct":51.5,"ind":34.81,"m":13},"anios":{"2023":{"pj":32,"pg":15,"pe":7,"pp":10,"gf":35,"gc":29,"dif":6,"pts":52,"pct":54.2,"ind":41.51},"2024":{"pj":11,"pg":4,"pe":2,"pp":5,"gf":10,"gc":17,"dif":-7,"pts":14,"pct":42.4,"ind":21.41},"2025":{"pj":34,"pg":17,"pe":2,"pp":15,"gf":77,"gc":57,"dif":20,"pts":53,"pct":52.0,"ind":32.42}}},
    {"r":43,"n":"Steven E","e":"Solo PES","pjPes":87,"pjEf":0,"pj":87,"pg":45,"pe":18,"pp":24,"gf":194,"gc":154,"dif":40,"pts":153,"pct":58.6,"ind":54.52,"pes":{"pj":87,"pg":45,"pe":18,"pp":24,"gf":194,"gc":154,"dif":40,"pts":153,"pct":58.6,"ind":57.31}},
    {"r":44,"n":"Marcos Vasquez","e":"Solo eF","pjPes":0,"pjEf":265,"pj":265,"pg":129,"pe":43,"pp":93,"gf":420,"gc":337,"dif":83,"pts":430,"pct":54.1,"ind":54.47,"ef":{"pj":265,"pg":129,"pe":43,"pp":93,"gf":420,"gc":337,"dif":83,"pts":430,"pct":54.1,"ind":44.89,"m":29},"anios":{"2023":{"pj":59,"pg":27,"pe":10,"pp":22,"gf":90,"gc":78,"dif":12,"pts":91,"pct":51.4,"ind":30.97},"2024":{"pj":158,"pg":83,"pe":26,"pp":49,"gf":265,"gc":180,"dif":85,"pts":275,"pct":58.0,"ind":51.24},"2025":{"pj":48,"pg":19,"pe":7,"pp":22,"gf":65,"gc":79,"dif":-14,"pts":64,"pct":44.4,"ind":27.18}}},
    {"r":45,"n":"William","e":"Solo eF","pjPes":0,"pjEf":126,"pj":126,"pg":74,"pe":14,"pp":38,"gf":269,"gc":177,"dif":92,"pts":236,"pct":62.4,"ind":54.31,"ef":{"pj":126,"pg":74,"pe":14,"pp":38,"gf":269,"gc":177,"dif":92,"pts":236,"pct":62.4,"ind":44.9,"m":7},"anios":{"2025":{"pj":126,"pg":74,"pe":14,"pp":38,"gf":269,"gc":177,"dif":92,"pts":236,"pct":62.4,"ind":48.97}}},
    {"r":46,"n":"Shem","e":"Solo PES","pjPes":27,"pjEf":0,"pj":27,"pg":19,"pe":5,"pp":3,"gf":67,"gc":24,"dif":43,"pts":62,"pct":76.5,"ind":53.9,"pes":{"pj":27,"pg":19,"pe":5,"pp":3,"gf":67,"gc":24,"dif":43,"pts":62,"pct":76.5,"ind":51.07}},
    {"r":47,"n":"Velhinho","e":"Solo eF","pjPes":0,"pjEf":101,"pj":101,"pg":52,"pe":23,"pp":26,"gf":122,"gc":79,"dif":43,"pts":179,"pct":59.1,"ind":53.72,"ef":{"pj":101,"pg":52,"pe":23,"pp":26,"gf":122,"gc":79,"dif":43,"pts":179,"pct":59.1,"ind":43.83,"m":7},"anios":{"2024":{"pj":101,"pg":52,"pe":23,"pp":26,"gf":122,"gc":79,"dif":43,"pts":179,"pct":59.1,"ind":48.04}}},
    {"r":48,"n":"TioSam","e":"Solo eF","pjPes":0,"pjEf":104,"pj":104,"pg":59,"pe":12,"pp":33,"gf":178,"gc":136,"dif":42,"pts":189,"pct":60.6,"ind":53.31,"ef":{"pj":104,"pg":59,"pe":12,"pp":33,"gf":178,"gc":136,"dif":42,"pts":189,"pct":60.6,"ind":42.5,"m":7},"anios":{"2024":{"pj":104,"pg":59,"pe":12,"pp":33,"gf":178,"gc":136,"dif":42,"pts":189,"pct":60.6,"ind":47.68}}},
    {"r":49,"n":"Lautaro","e":"Solo PES","pjPes":27,"pjEf":0,"pj":27,"pg":19,"pe":1,"pp":7,"gf":68,"gc":31,"dif":37,"pts":58,"pct":71.6,"ind":53.05,"pes":{"pj":27,"pg":19,"pe":1,"pp":7,"gf":68,"gc":31,"dif":37,"pts":58,"pct":71.6,"ind":50.09}},
    {"r":50,"n":"Frank","e":"Solo PES","pjPes":60,"pjEf":0,"pj":60,"pg":33,"pe":10,"pp":17,"gf":134,"gc":79,"dif":55,"pts":109,"pct":60.6,"ind":52.88,"pes":{"pj":60,"pg":33,"pe":10,"pp":17,"gf":134,"gc":79,"dif":55,"pts":109,"pct":60.6,"ind":52.54}},
    {"r":51,"n":"Max","e":"PES + eF","pjPes":88,"pjEf":5,"pj":93,"pg":47,"pe":21,"pp":25,"gf":191,"gc":128,"dif":63,"pts":162,"pct":58.1,"ind":52.61,"pes":{"pj":88,"pg":46,"pe":21,"pp":21,"gf":187,"gc":122,"dif":65,"pts":159,"pct":60.2,"ind":59.43},"ef":{"pj":5,"pg":1,"pe":0,"pp":4,"gf":4,"gc":6,"dif":-2,"pts":3,"pct":20.0,"ind":5.9,"m":2},"anios":{"2024":{"pj":5,"pg":1,"pe":0,"pp":4,"gf":4,"gc":6,"dif":-2,"pts":3,"pct":20.0,"ind":5.45}}},
    {"r":52,"n":"Jhon Alex","e":"Solo PES","pjPes":33,"pjEf":0,"pj":33,"pg":19,"pe":11,"pp":3,"gf":80,"gc":33,"dif":47,"pts":68,"pct":68.7,"ind":52.4,"pes":{"pj":33,"pg":19,"pe":11,"pp":3,"gf":80,"gc":33,"dif":47,"pts":68,"pct":68.7,"ind":49.74}},
    {"r":53,"n":"Axel","e":"Solo eF","pjPes":0,"pjEf":113,"pj":113,"pg":67,"pe":9,"pp":37,"gf":218,"gc":162,"dif":56,"pts":210,"pct":61.9,"ind":52.24,"ef":{"pj":113,"pg":67,"pe":9,"pp":37,"gf":218,"gc":162,"dif":56,"pts":210,"pct":61.9,"ind":44.86,"m":17},"anios":{"2024":{"pj":53,"pg":28,"pe":5,"pp":20,"gf":86,"gc":69,"dif":17,"pts":89,"pct":56.0,"ind":35.89},"2025":{"pj":52,"pg":35,"pe":4,"pp":13,"gf":118,"gc":77,"dif":41,"pts":109,"pct":69.9,"ind":48.74},"2026":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":14,"gc":16,"dif":-2,"pts":12,"pct":50.0,"ind":27.18}}},
    {"r":54,"n":"Lalo","e":"PES + eF","pjPes":53,"pjEf":2,"pj":55,"pg":30,"pe":9,"pp":16,"gf":151,"gc":96,"dif":55,"pts":99,"pct":60.0,"ind":51.96,"pes":{"pj":53,"pg":30,"pe":8,"pp":15,"gf":150,"gc":94,"dif":56,"pts":98,"pct":61.6,"ind":51.51},"ef":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":1,"pct":16.7,"ind":4.99,"m":2},"anios":{"2026":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":1,"pct":16.7,"ind":4.92}}},
    {"r":55,"n":"Edgar M","e":"Solo PES","pjPes":24,"pjEf":0,"pj":24,"pg":16,"pe":5,"pp":3,"gf":46,"gc":24,"dif":22,"pts":53,"pct":73.6,"ind":51.89,"pes":{"pj":24,"pg":16,"pe":5,"pp":3,"gf":46,"gc":24,"dif":22,"pts":53,"pct":73.6,"ind":48.82}},
    {"r":56,"n":"Julinho","e":"Solo PES","pjPes":57,"pjEf":0,"pj":57,"pg":30,"pe":11,"pp":16,"gf":128,"gc":90,"dif":38,"pts":101,"pct":59.1,"ind":51.78,"pes":{"pj":57,"pg":30,"pe":11,"pp":16,"gf":128,"gc":90,"dif":38,"pts":101,"pct":59.1,"ind":51.1}},
    {"r":57,"n":"Byron","e":"PES + eF","pjPes":88,"pjEf":34,"pj":122,"pg":60,"pe":24,"pp":38,"gf":259,"gc":188,"dif":71,"pts":204,"pct":55.7,"ind":51.76,"pes":{"pj":88,"pg":47,"pe":19,"pp":22,"gf":217,"gc":137,"dif":80,"pts":160,"pct":60.6,"ind":59.65},"ef":{"pj":34,"pg":13,"pe":5,"pp":16,"gf":42,"gc":51,"dif":-9,"pts":44,"pct":43.1,"ind":27.49,"m":9},"anios":{"2023":{"pj":21,"pg":8,"pe":4,"pp":9,"gf":29,"gc":30,"dif":-1,"pts":28,"pct":44.4,"ind":23.83},"2024":{"pj":13,"pg":5,"pe":1,"pp":7,"gf":13,"gc":21,"dif":-8,"pts":16,"pct":41.0,"ind":37.88}}},
    {"r":58,"n":"Sebastian God","e":"Solo PES","pjPes":69,"pjEf":0,"pj":69,"pg":31,"pe":24,"pp":14,"gf":130,"gc":83,"dif":47,"pts":117,"pct":56.5,"ind":51.72,"pes":{"pj":69,"pg":31,"pe":24,"pp":14,"gf":130,"gc":83,"dif":47,"pts":117,"pct":56.5,"ind":52.34}},
    {"r":59,"n":"Diegby","e":"Solo PES","pjPes":22,"pjEf":0,"pj":22,"pg":15,"pe":4,"pp":3,"gf":46,"gc":27,"dif":19,"pts":49,"pct":74.2,"ind":51.44,"pes":{"pj":22,"pg":15,"pe":4,"pp":3,"gf":46,"gc":27,"dif":19,"pts":49,"pct":74.2,"ind":48.29}},
    {"r":60,"n":"Pastrana","e":"Solo eF","pjPes":0,"pjEf":57,"pj":57,"pg":35,"pe":8,"pp":14,"gf":141,"gc":74,"dif":67,"pts":113,"pct":66.1,"ind":51.3,"ef":{"pj":57,"pg":35,"pe":8,"pp":14,"gf":141,"gc":74,"dif":67,"pts":113,"pct":66.1,"ind":45.17,"m":3},"anios":{"2025":{"pj":57,"pg":35,"pe":8,"pp":14,"gf":141,"gc":74,"dif":67,"pts":113,"pct":66.1,"ind":47.68}}},
    {"r":61,"n":"Sebastian P","e":"PES + eF","pjPes":110,"pjEf":56,"pj":166,"pg":77,"pe":30,"pp":59,"gf":288,"gc":289,"dif":-1,"pts":261,"pct":52.4,"ind":51.29,"pes":{"pj":110,"pg":55,"pe":17,"pp":38,"gf":211,"gc":204,"dif":7,"pts":182,"pct":55.2,"ind":61.05},"ef":{"pj":56,"pg":22,"pe":13,"pp":21,"gf":77,"gc":85,"dif":-8,"pts":79,"pct":47.0,"ind":15.85,"m":13},"anios":{"2024":{"pj":39,"pg":14,"pe":12,"pp":13,"gf":51,"gc":60,"dif":-9,"pts":54,"pct":46.2,"ind":16.27},"2025":{"pj":11,"pg":7,"pe":0,"pp":4,"gf":20,"gc":15,"dif":5,"pts":21,"pct":63.6,"ind":19.95},"2026":{"pj":6,"pg":1,"pe":1,"pp":4,"gf":6,"gc":10,"dif":-4,"pts":4,"pct":22.2,"ind":5.94}}},
    {"r":62,"n":"GB7","e":"Solo eF","pjPes":0,"pjEf":60,"pj":60,"pg":35,"pe":6,"pp":19,"gf":120,"gc":84,"dif":36,"pts":111,"pct":61.7,"ind":51.16,"ef":{"pj":60,"pg":35,"pe":6,"pp":19,"gf":120,"gc":84,"dif":36,"pts":111,"pct":61.7,"ind":43.05,"m":8},"anios":{"2023":{"pj":9,"pg":7,"pe":0,"pp":2,"gf":20,"gc":11,"dif":9,"pts":21,"pct":77.8,"ind":52.64},"2024":{"pj":51,"pg":28,"pe":6,"pp":17,"gf":100,"gc":73,"dif":27,"pts":90,"pct":58.8,"ind":42.11}}},
    {"r":63,"n":"Juan Murcia","e":"Solo PES","pjPes":25,"pjEf":0,"pj":25,"pg":17,"pe":2,"pp":6,"gf":61,"gc":36,"dif":25,"pts":53,"pct":70.7,"ind":51.15,"pes":{"pj":25,"pg":17,"pe":2,"pp":6,"gf":61,"gc":36,"dif":25,"pts":53,"pct":70.7,"ind":48.04}},
    {"r":64,"n":"Nico","e":"PES + eF","pjPes":15,"pjEf":151,"pj":166,"pg":87,"pe":20,"pp":59,"gf":317,"gc":246,"dif":71,"pts":281,"pct":56.4,"ind":51.09,"pes":{"pj":15,"pg":8,"pe":4,"pp":3,"gf":30,"gc":16,"dif":14,"pts":28,"pct":62.2,"ind":41.67},"ef":{"pj":151,"pg":79,"pe":16,"pp":56,"gf":287,"gc":230,"dif":57,"pts":253,"pct":55.8,"ind":41.08,"m":9},"anios":{"2023":{"pj":54,"pg":31,"pe":7,"pp":16,"gf":83,"gc":58,"dif":25,"pts":100,"pct":61.7,"ind":43.2},"2025":{"pj":85,"pg":44,"pe":8,"pp":33,"gf":191,"gc":156,"dif":35,"pts":140,"pct":54.9,"ind":40.55},"2026":{"pj":12,"pg":4,"pe":1,"pp":7,"gf":13,"gc":16,"dif":-3,"pts":13,"pct":36.1,"ind":22.37}}},
    {"r":65,"n":"JV","e":"Solo eF","pjPes":0,"pjEf":119,"pj":119,"pg":60,"pe":20,"pp":39,"gf":213,"gc":162,"dif":51,"pts":200,"pct":56.0,"ind":51.06,"ef":{"pj":119,"pg":60,"pe":20,"pp":39,"gf":213,"gc":162,"dif":51,"pts":200,"pct":56.0,"ind":43.01,"m":12},"anios":{"2024":{"pj":57,"pg":26,"pe":10,"pp":21,"gf":94,"gc":83,"dif":11,"pts":88,"pct":51.5,"ind":34.8},"2025":{"pj":62,"pg":34,"pe":10,"pp":18,"gf":119,"gc":79,"dif":40,"pts":112,"pct":60.2,"ind":44.31}}},
    {"r":66,"n":"Maykol","e":"Solo eF","pjPes":0,"pjEf":154,"pj":154,"pg":75,"pe":27,"pp":52,"gf":266,"gc":212,"dif":54,"pts":252,"pct":54.5,"ind":51.02,"ef":{"pj":154,"pg":75,"pe":27,"pp":52,"gf":266,"gc":212,"dif":54,"pts":252,"pct":54.5,"ind":40.55,"m":16},"anios":{"2023":{"pj":32,"pg":20,"pe":7,"pp":5,"gf":65,"gc":34,"dif":31,"pts":67,"pct":69.8,"ind":48.38},"2024":{"pj":121,"pg":55,"pe":20,"pp":46,"gf":200,"gc":175,"dif":25,"pts":185,"pct":51.0,"ind":38.35},"2025":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":3,"dif":-2,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":67,"n":"Renzo","e":"Solo PES","pjPes":60,"pjEf":0,"pj":60,"pg":31,"pe":9,"pp":20,"gf":104,"gc":85,"dif":19,"pts":102,"pct":56.7,"ind":50.89,"pes":{"pj":60,"pg":31,"pe":9,"pp":20,"gf":104,"gc":85,"dif":19,"pts":102,"pct":56.7,"ind":50.5}},
    {"r":68,"n":"Jessinho","e":"Solo eF","pjPes":0,"pjEf":108,"pj":108,"pg":56,"pe":15,"pp":37,"gf":180,"gc":145,"dif":35,"pts":183,"pct":56.5,"ind":50.73,"ef":{"pj":108,"pg":56,"pe":15,"pp":37,"gf":180,"gc":145,"dif":35,"pts":183,"pct":56.5,"ind":41.25,"m":12},"anios":{"2024":{"pj":18,"pg":12,"pe":3,"pp":3,"gf":37,"gc":22,"dif":15,"pts":39,"pct":72.2,"ind":43.57},"2025":{"pj":83,"pg":42,"pe":11,"pp":30,"gf":132,"gc":106,"dif":26,"pts":137,"pct":55.0,"ind":40.32},"2026":{"pj":7,"pg":2,"pe":1,"pp":4,"gf":11,"gc":17,"dif":-6,"pts":7,"pct":33.3,"ind":13.51}}},
    {"r":69,"n":"Esteban M","e":"Solo PES","pjPes":19,"pjEf":0,"pj":19,"pg":14,"pe":1,"pp":4,"gf":44,"gc":24,"dif":20,"pts":43,"pct":75.4,"ind":50.72,"pes":{"pj":19,"pg":14,"pe":1,"pp":4,"gf":44,"gc":24,"dif":20,"pts":43,"pct":75.4,"ind":47.48}},
    {"r":70,"n":"JoseAT","e":"Solo eF","pjPes":0,"pjEf":89,"pj":89,"pg":52,"pe":13,"pp":24,"gf":168,"gc":116,"dif":52,"pts":169,"pct":63.3,"ind":50.62,"ef":{"pj":89,"pg":52,"pe":13,"pp":24,"gf":168,"gc":116,"dif":52,"pts":169,"pct":63.3,"ind":42.85,"m":8},"anios":{"2025":{"pj":89,"pg":52,"pe":13,"pp":24,"gf":168,"gc":116,"dif":52,"pts":169,"pct":63.3,"ind":45.71}}},
    {"r":71,"n":"Armando","e":"Solo PES","pjPes":16,"pjEf":0,"pj":16,"pg":12,"pe":2,"pp":2,"gf":50,"gc":18,"dif":32,"pts":38,"pct":79.2,"ind":50.5,"pes":{"pj":16,"pg":12,"pe":2,"pp":2,"gf":50,"gc":18,"dif":32,"pts":38,"pct":79.2,"ind":47.27}},
    {"r":72,"n":"Yester","e":"Solo eF","pjPes":0,"pjEf":101,"pj":101,"pg":52,"pe":16,"pp":33,"gf":161,"gc":112,"dif":49,"pts":172,"pct":56.8,"ind":50.24,"ef":{"pj":101,"pg":52,"pe":16,"pp":33,"gf":161,"gc":112,"dif":49,"pts":172,"pct":56.8,"ind":41.12,"m":16},"anios":{"2024":{"pj":79,"pg":44,"pe":11,"pp":24,"gf":132,"gc":79,"dif":53,"pts":143,"pct":60.3,"ind":44.33},"2025":{"pj":20,"pg":8,"pe":5,"pp":7,"gf":26,"gc":28,"dif":-2,"pts":29,"pct":48.3,"ind":28.28},"2026":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":3,"gc":5,"dif":-2,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":73,"n":"Franco21","e":"Solo PES","pjPes":17,"pjEf":0,"pj":17,"pg":12,"pe":3,"pp":2,"gf":36,"gc":23,"dif":13,"pts":39,"pct":76.5,"ind":50.2,"pes":{"pj":17,"pg":12,"pe":3,"pp":2,"gf":36,"gc":23,"dif":13,"pts":39,"pct":76.5,"ind":46.91}},
    {"r":74,"n":"Gabriel Souza","e":"Solo eF","pjPes":0,"pjEf":215,"pj":215,"pg":104,"pe":43,"pp":68,"gf":359,"gc":301,"dif":58,"pts":355,"pct":55.0,"ind":49.96,"ef":{"pj":215,"pg":104,"pe":43,"pp":68,"gf":359,"gc":301,"dif":58,"pts":355,"pct":55.0,"ind":42.58,"m":22},"anios":{"2023":{"pj":85,"pg":45,"pe":11,"pp":29,"gf":144,"gc":116,"dif":28,"pts":146,"pct":57.3,"ind":46.32},"2024":{"pj":10,"pg":2,"pe":3,"pp":5,"gf":9,"gc":14,"dif":-5,"pts":9,"pct":30.0,"ind":12.94},"2025":{"pj":120,"pg":57,"pe":29,"pp":34,"gf":206,"gc":171,"dif":35,"pts":200,"pct":55.6,"ind":39.61}}},
    {"r":75,"n":"Nestor","e":"Solo PES","pjPes":36,"pjEf":0,"pj":36,"pg":20,"pe":6,"pp":10,"gf":74,"gc":53,"dif":21,"pts":66,"pct":61.1,"ind":49.82,"pes":{"pj":36,"pg":20,"pe":6,"pp":10,"gf":74,"gc":53,"dif":21,"pts":66,"pct":61.1,"ind":47.2}},
    {"r":76,"n":"Brayan C","e":"PES + eF","pjPes":46,"pjEf":152,"pj":198,"pg":99,"pe":38,"pp":61,"gf":287,"gc":221,"dif":66,"pts":335,"pct":56.4,"ind":49.79,"pes":{"pj":46,"pg":28,"pe":8,"pp":10,"gf":99,"gc":60,"dif":39,"pts":92,"pct":66.7,"ind":55.33},"ef":{"pj":152,"pg":71,"pe":30,"pp":51,"gf":188,"gc":161,"dif":27,"pts":243,"pct":53.3,"ind":36.19,"m":15},"anios":{"2023":{"pj":47,"pg":23,"pe":15,"pp":9,"gf":29,"gc":24,"dif":5,"pts":84,"pct":59.6,"ind":42.41},"2024":{"pj":95,"pg":46,"pe":13,"pp":36,"gf":148,"gc":117,"dif":31,"pts":151,"pct":53.0,"ind":31.33},"2025":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":3,"dif":-2,"pts":0,"pct":0.0,"ind":0.0},"2026":{"pj":9,"pg":2,"pe":2,"pp":5,"gf":10,"gc":17,"dif":-7,"pts":8,"pct":29.6,"ind":11.3}}},
    {"r":77,"n":"Jean Franco","e":"Solo eF","pjPes":0,"pjEf":74,"pj":74,"pg":40,"pe":16,"pp":18,"gf":124,"gc":80,"dif":44,"pts":136,"pct":61.3,"ind":49.66,"ef":{"pj":74,"pg":40,"pe":16,"pp":18,"gf":124,"gc":80,"dif":44,"pts":136,"pct":61.3,"ind":41.71,"m":13},"anios":{"2024":{"pj":7,"pg":4,"pe":0,"pp":3,"gf":6,"gc":5,"dif":1,"pts":12,"pct":57.1,"ind":30.3},"2025":{"pj":38,"pg":21,"pe":10,"pp":7,"gf":83,"gc":51,"dif":32,"pts":73,"pct":64.0,"ind":44.16},"2026":{"pj":29,"pg":15,"pe":6,"pp":8,"gf":35,"gc":24,"dif":11,"pts":51,"pct":58.6,"ind":38.73}}},
    {"r":78,"n":"Baki","e":"Solo PES","pjPes":13,"pjEf":0,"pj":13,"pg":10,"pe":2,"pp":1,"gf":39,"gc":16,"dif":23,"pts":32,"pct":82.1,"ind":49.66,"pes":{"pj":13,"pg":10,"pe":2,"pp":1,"gf":39,"gc":16,"dif":23,"pts":32,"pct":82.1,"ind":46.44}},
    {"r":79,"n":"Sechi","e":"Solo eF","pjPes":0,"pjEf":77,"pj":77,"pg":44,"pe":12,"pp":21,"gf":154,"gc":93,"dif":61,"pts":144,"pct":62.3,"ind":49.48,"ef":{"pj":77,"pg":44,"pe":12,"pp":21,"gf":154,"gc":93,"dif":61,"pts":144,"pct":62.3,"ind":42.74,"m":5},"anios":{"2024":{"pj":77,"pg":44,"pe":12,"pp":21,"gf":154,"gc":93,"dif":61,"pts":144,"pct":62.3,"ind":43.63}}},
    {"r":80,"n":"Luis Fernando","e":"Solo eF","pjPes":0,"pjEf":130,"pj":130,"pg":63,"pe":21,"pp":46,"gf":175,"gc":148,"dif":27,"pts":210,"pct":53.8,"ind":49.45,"ef":{"pj":130,"pg":63,"pe":21,"pp":46,"gf":175,"gc":148,"dif":27,"pts":210,"pct":53.8,"ind":40.41,"m":16},"anios":{"2023":{"pj":35,"pg":16,"pe":4,"pp":15,"gf":23,"gc":38,"dif":-15,"pts":52,"pct":49.5,"ind":49.62},"2024":{"pj":48,"pg":23,"pe":7,"pp":18,"gf":57,"gc":49,"dif":8,"pts":76,"pct":52.8,"ind":32.57},"2026":{"pj":47,"pg":24,"pe":10,"pp":13,"gf":95,"gc":61,"dif":34,"pts":82,"pct":58.2,"ind":39.38}}},
    {"r":81,"n":"Anderson B","e":"Solo eF","pjPes":0,"pjEf":91,"pj":91,"pg":50,"pe":18,"pp":23,"gf":172,"gc":116,"dif":56,"pts":168,"pct":61.5,"ind":49.34,"ef":{"pj":91,"pg":50,"pe":18,"pp":23,"gf":172,"gc":116,"dif":56,"pts":168,"pct":61.5,"ind":41.7,"m":11},"anios":{"2025":{"pj":91,"pg":50,"pe":18,"pp":23,"gf":172,"gc":116,"dif":56,"pts":168,"pct":61.5,"ind":44.48}}},
    {"r":82,"n":"LV7","e":"PES + eF","pjPes":1,"pjEf":81,"pj":82,"pg":43,"pe":14,"pp":25,"gf":144,"gc":106,"dif":38,"pts":143,"pct":58.1,"ind":49.32,"pes":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":2,"gc":3,"dif":-1,"pts":0,"pct":0.0,"ind":28.53},"ef":{"pj":81,"pg":43,"pe":14,"pp":24,"gf":142,"gc":103,"dif":39,"pts":143,"pct":58.8,"ind":40.73,"m":5},"anios":{"2023":{"pj":58,"pg":32,"pe":10,"pp":16,"gf":107,"gc":75,"dif":32,"pts":106,"pct":60.9,"ind":52.78},"2024":{"pj":23,"pg":11,"pe":4,"pp":8,"gf":35,"gc":28,"dif":7,"pts":37,"pct":53.6,"ind":25.36}}},
    {"r":83,"n":"Lord Ali","e":"Solo PES","pjPes":27,"pjEf":0,"pj":27,"pg":16,"pe":4,"pp":7,"gf":57,"gc":28,"dif":29,"pts":52,"pct":64.2,"ind":49.29,"pes":{"pj":27,"pg":16,"pe":4,"pp":7,"gf":57,"gc":28,"dif":29,"pts":52,"pct":64.2,"ind":46.11}},
    {"r":84,"n":"Yoseh Flores","e":"PES + eF","pjPes":45,"pjEf":46,"pj":91,"pg":50,"pe":18,"pp":23,"gf":190,"gc":139,"dif":51,"pts":168,"pct":61.5,"ind":49.25,"pes":{"pj":45,"pg":29,"pe":8,"pp":8,"gf":105,"gc":57,"dif":48,"pts":95,"pct":70.4,"ind":53.87},"ef":{"pj":46,"pg":21,"pe":10,"pp":15,"gf":85,"gc":82,"dif":3,"pts":73,"pct":52.9,"ind":17.66,"m":9},"anios":{"2023":{"pj":17,"pg":10,"pe":5,"pp":2,"gf":41,"gc":27,"dif":14,"pts":35,"pct":68.6,"ind":22.9},"2024":{"pj":29,"pg":11,"pe":5,"pp":13,"gf":44,"gc":55,"dif":-11,"pts":38,"pct":43.7,"ind":15.2}}},
    {"r":85,"n":"Eduardo","e":"Solo PES","pjPes":31,"pjEf":0,"pj":31,"pg":16,"pe":9,"pp":6,"gf":53,"gc":31,"dif":22,"pts":57,"pct":61.3,"ind":49.0,"pes":{"pj":31,"pg":16,"pe":9,"pp":6,"gf":53,"gc":31,"dif":22,"pts":57,"pct":61.3,"ind":46.0}},
    {"r":86,"n":"Bruninho","e":"PES + eF","pjPes":34,"pjEf":1,"pj":35,"pg":22,"pe":6,"pp":7,"gf":92,"gc":49,"dif":43,"pts":72,"pct":68.6,"ind":48.77,"pes":{"pj":34,"pg":22,"pe":6,"pp":6,"gf":92,"gc":48,"dif":44,"pts":72,"pct":70.6,"ind":50.87},"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2023":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":87,"n":"Joao","e":"Solo PES","pjPes":58,"pjEf":0,"pj":58,"pg":26,"pe":14,"pp":18,"gf":111,"gc":85,"dif":26,"pts":92,"pct":52.9,"ind":48.76,"pes":{"pj":58,"pg":26,"pe":14,"pp":18,"gf":111,"gc":85,"dif":26,"pts":92,"pct":52.9,"ind":48.1}},
    {"r":88,"n":"Andres N","e":"Solo PES","pjPes":16,"pjEf":0,"pj":16,"pg":11,"pe":2,"pp":3,"gf":32,"gc":14,"dif":18,"pts":35,"pct":72.9,"ind":48.76,"pes":{"pj":16,"pg":11,"pe":2,"pp":3,"gf":32,"gc":14,"dif":18,"pts":35,"pct":72.9,"ind":45.33}},
    {"r":89,"n":"Zarza","e":"PES + eF","pjPes":55,"pjEf":7,"pj":62,"pg":34,"pe":8,"pp":20,"gf":137,"gc":102,"dif":35,"pts":110,"pct":59.1,"ind":48.65,"pes":{"pj":55,"pg":31,"pe":8,"pp":16,"gf":129,"gc":95,"dif":34,"pts":101,"pct":61.2,"ind":51.76},"ef":{"pj":7,"pg":3,"pe":0,"pp":4,"gf":8,"gc":7,"dif":1,"pts":9,"pct":42.9,"ind":12.91,"m":2},"anios":{"2024":{"pj":7,"pg":3,"pe":0,"pp":4,"gf":8,"gc":7,"dif":1,"pts":9,"pct":42.9,"ind":12.67}}},
    {"r":90,"n":"Paltozo","e":"Solo eF","pjPes":0,"pjEf":166,"pj":166,"pg":79,"pe":16,"pp":71,"gf":274,"gc":261,"dif":13,"pts":253,"pct":50.8,"ind":48.53,"ef":{"pj":166,"pg":79,"pe":16,"pp":71,"gf":274,"gc":261,"dif":13,"pts":253,"pct":50.8,"ind":38.95,"m":16},"anios":{"2024":{"pj":63,"pg":33,"pe":7,"pp":23,"gf":105,"gc":86,"dif":19,"pts":106,"pct":56.1,"ind":39.36},"2025":{"pj":100,"pg":44,"pe":9,"pp":47,"gf":164,"gc":172,"dif":-8,"pts":141,"pct":47.0,"ind":28.71},"2026":{"pj":3,"pg":2,"pe":0,"pp":1,"gf":5,"gc":3,"dif":2,"pts":6,"pct":66.7,"ind":55.39}}},
    {"r":91,"n":"Rafael","e":"PES + eF","pjPes":23,"pjEf":12,"pj":35,"pg":20,"pe":10,"pp":5,"gf":89,"gc":58,"dif":31,"pts":70,"pct":66.7,"ind":48.38,"pes":{"pj":23,"pg":10,"pe":10,"pp":3,"gf":56,"gc":38,"dif":18,"pts":40,"pct":58.0,"ind":42.58},"ef":{"pj":12,"pg":10,"pe":0,"pp":2,"gf":33,"gc":20,"dif":13,"pts":30,"pct":83.3,"ind":49.2,"m":2},"anios":{"2025":{"pj":12,"pg":10,"pe":0,"pp":2,"gf":33,"gc":20,"dif":13,"pts":30,"pct":83.3,"ind":49.74}}},
    {"r":92,"n":"Seat","e":"Solo eF","pjPes":0,"pjEf":150,"pj":150,"pg":75,"pe":20,"pp":55,"gf":329,"gc":282,"dif":47,"pts":245,"pct":54.4,"ind":48.27,"ef":{"pj":150,"pg":75,"pe":20,"pp":55,"gf":329,"gc":282,"dif":47,"pts":245,"pct":54.4,"ind":40.24,"m":9},"anios":{"2025":{"pj":70,"pg":38,"pe":9,"pp":23,"gf":163,"gc":133,"dif":30,"pts":123,"pct":58.6,"ind":40.55},"2026":{"pj":80,"pg":37,"pe":11,"pp":32,"gf":166,"gc":149,"dif":17,"pts":122,"pct":50.8,"ind":39.28}}},
    {"r":93,"n":"Vergara","e":"Solo eF","pjPes":0,"pjEf":35,"pj":35,"pg":24,"pe":2,"pp":9,"gf":90,"gc":51,"dif":39,"pts":74,"pct":70.5,"ind":48.2,"ef":{"pj":35,"pg":24,"pe":2,"pp":9,"gf":90,"gc":51,"dif":39,"pts":74,"pct":70.5,"ind":50.15,"m":3},"anios":{"2024":{"pj":35,"pg":24,"pe":2,"pp":9,"gf":90,"gc":51,"dif":39,"pts":74,"pct":70.5,"ind":46.93}}},
    {"r":94,"n":"Mago","e":"Solo PES","pjPes":16,"pjEf":0,"pj":16,"pg":11,"pe":1,"pp":4,"gf":46,"gc":26,"dif":20,"pts":34,"pct":70.8,"ind":48.17,"pes":{"pj":16,"pg":11,"pe":1,"pp":4,"gf":46,"gc":26,"dif":20,"pts":34,"pct":70.8,"ind":44.68}},
    {"r":95,"n":"Raffles","e":"PES + eF","pjPes":32,"pjEf":6,"pj":38,"pg":19,"pe":12,"pp":7,"gf":84,"gc":50,"dif":34,"pts":69,"pct":60.5,"ind":48.04,"pes":{"pj":32,"pg":14,"pe":12,"pp":6,"gf":73,"gc":42,"dif":31,"pts":54,"pct":56.2,"ind":44.09},"ef":{"pj":6,"pg":5,"pe":0,"pp":1,"gf":11,"gc":8,"dif":3,"pts":15,"pct":83.3,"ind":25.38,"m":3},"anios":{"2023":{"pj":5,"pg":5,"pe":0,"pp":0,"gf":9,"gc":4,"dif":5,"pts":15,"pct":100.0,"ind":30.99},"2024":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":2,"gc":4,"dif":-2,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":96,"n":"Gustavo D","e":"Solo eF","pjPes":0,"pjEf":127,"pj":127,"pg":63,"pe":23,"pp":41,"gf":225,"gc":156,"dif":69,"pts":212,"pct":55.6,"ind":47.98,"ef":{"pj":127,"pg":63,"pe":23,"pp":41,"gf":225,"gc":156,"dif":69,"pts":212,"pct":55.6,"ind":42.72,"m":12},"anios":{"2023":{"pj":8,"pg":4,"pe":1,"pp":3,"gf":10,"gc":8,"dif":2,"pts":13,"pct":54.2,"ind":17.11},"2024":{"pj":119,"pg":59,"pe":22,"pp":38,"gf":215,"gc":148,"dif":67,"pts":199,"pct":55.7,"ind":44.93}}},
    {"r":97,"n":"CS","e":"Solo eF","pjPes":0,"pjEf":179,"pj":179,"pg":82,"pe":42,"pp":55,"gf":255,"gc":202,"dif":53,"pts":288,"pct":53.6,"ind":47.77,"ef":{"pj":179,"pg":82,"pe":42,"pp":55,"gf":255,"gc":202,"dif":53,"pts":288,"pct":53.6,"ind":41.28,"m":19},"anios":{"2023":{"pj":96,"pg":46,"pe":20,"pp":30,"gf":138,"gc":107,"dif":31,"pts":158,"pct":54.9,"ind":45.89},"2024":{"pj":79,"pg":36,"pe":20,"pp":23,"gf":114,"gc":89,"dif":25,"pts":128,"pct":54.0,"ind":36.82},"2025":{"pj":4,"pg":0,"pe":2,"pp":2,"gf":3,"gc":6,"dif":-3,"pts":2,"pct":16.7,"ind":4.78}}},
    {"r":98,"n":"Martinez","e":"PES + eF","pjPes":35,"pjEf":8,"pj":43,"pg":25,"pe":4,"pp":14,"gf":132,"gc":90,"dif":42,"pts":79,"pct":61.2,"ind":47.62,"pes":{"pj":35,"pg":21,"pe":4,"pp":10,"gf":117,"gc":75,"dif":42,"pts":67,"pct":63.8,"ind":49.15},"ef":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":15,"gc":15,"dif":0,"pts":12,"pct":50.0,"ind":15.24,"m":1},"anios":{"2024":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":15,"gc":15,"dif":0,"pts":12,"pct":50.0,"ind":15.58}}},
    {"r":99,"n":"Gerson","e":"Solo eF","pjPes":0,"pjEf":115,"pj":115,"pg":62,"pe":22,"pp":31,"gf":176,"gc":124,"dif":52,"pts":208,"pct":60.3,"ind":47.25,"ef":{"pj":115,"pg":62,"pe":22,"pp":31,"gf":176,"gc":124,"dif":52,"pts":208,"pct":60.3,"ind":42.86,"m":8},"anios":{"2024":{"pj":87,"pg":50,"pe":13,"pp":24,"gf":135,"gc":100,"dif":35,"pts":163,"pct":62.5,"ind":42.68},"2025":{"pj":28,"pg":12,"pe":9,"pp":7,"gf":41,"gc":24,"dif":17,"pts":45,"pct":53.6,"ind":32.51}}},
    {"r":100,"n":"Carlos Josue","e":"Solo PES","pjPes":38,"pjEf":0,"pj":38,"pg":17,"pe":11,"pp":10,"gf":86,"gc":82,"dif":4,"pts":62,"pct":54.4,"ind":47.22,"pes":{"pj":38,"pg":17,"pe":11,"pp":10,"gf":86,"gc":82,"dif":4,"pts":62,"pct":54.4,"ind":44.61}},
    {"r":101,"n":"Victor Allan","e":"Solo eF","pjPes":0,"pjEf":41,"pj":41,"pg":21,"pe":11,"pp":9,"gf":68,"gc":50,"dif":18,"pts":74,"pct":60.2,"ind":46.82,"ef":{"pj":41,"pg":21,"pe":11,"pp":9,"gf":68,"gc":50,"dif":18,"pts":74,"pct":60.2,"ind":42.31,"m":4},"anios":{"2023":{"pj":7,"pg":5,"pe":1,"pp":1,"gf":16,"gc":9,"dif":7,"pts":16,"pct":76.2,"ind":55.58},"2024":{"pj":34,"pg":16,"pe":10,"pp":8,"gf":52,"gc":41,"dif":11,"pts":58,"pct":56.9,"ind":35.83}}},
    {"r":102,"n":"Richard","e":"Solo eF","pjPes":0,"pjEf":124,"pj":124,"pg":62,"pe":27,"pp":35,"gf":188,"gc":135,"dif":53,"pts":213,"pct":57.3,"ind":46.78,"ef":{"pj":124,"pg":62,"pe":27,"pp":35,"gf":188,"gc":135,"dif":53,"pts":213,"pct":57.3,"ind":42.26,"m":18},"anios":{"2025":{"pj":56,"pg":26,"pe":14,"pp":16,"gf":89,"gc":68,"dif":21,"pts":92,"pct":54.8,"ind":38.61},"2026":{"pj":68,"pg":36,"pe":13,"pp":19,"gf":99,"gc":67,"dif":32,"pts":121,"pct":59.3,"ind":45.19}}},
    {"r":103,"n":"Pineda","e":"PES + eF","pjPes":7,"pjEf":161,"pj":168,"pg":67,"pe":45,"pp":56,"gf":238,"gc":241,"dif":-3,"pts":246,"pct":48.8,"ind":46.58,"pes":{"pj":7,"pg":1,"pe":5,"pp":1,"gf":12,"gc":14,"dif":-2,"pts":8,"pct":38.1,"ind":36.24},"ef":{"pj":161,"pg":66,"pe":40,"pp":55,"gf":226,"gc":227,"dif":-1,"pts":238,"pct":49.3,"ind":32.5,"m":25},"anios":{"2024":{"pj":73,"pg":28,"pe":21,"pp":24,"gf":107,"gc":103,"dif":4,"pts":105,"pct":47.9,"ind":26.59},"2025":{"pj":63,"pg":28,"pe":13,"pp":22,"gf":88,"gc":89,"dif":-1,"pts":97,"pct":51.3,"ind":35.72},"2026":{"pj":25,"pg":10,"pe":6,"pp":9,"gf":31,"gc":35,"dif":-4,"pts":36,"pct":48.0,"ind":29.41}}},
    {"r":104,"n":"Artssanc (R2D2)","e":"Solo PES","pjPes":23,"pjEf":0,"pj":23,"pg":12,"pe":4,"pp":7,"gf":38,"gc":27,"dif":11,"pts":40,"pct":58.0,"ind":46.18,"pes":{"pj":23,"pg":12,"pe":4,"pp":7,"gf":38,"gc":27,"dif":11,"pts":40,"pct":58.0,"ind":42.58}},
    {"r":105,"n":"David N","e":"Solo eF","pjPes":0,"pjEf":43,"pj":43,"pg":26,"pe":8,"pp":9,"gf":59,"gc":41,"dif":18,"pts":86,"pct":66.7,"ind":46.01,"ef":{"pj":43,"pg":26,"pe":8,"pp":9,"gf":59,"gc":41,"dif":18,"pts":86,"pct":66.7,"ind":40.28,"m":6},"anios":{"2023":{"pj":43,"pg":26,"pe":8,"pp":9,"gf":59,"gc":41,"dif":18,"pts":86,"pct":66.7,"ind":45.23}}},
    {"r":106,"n":"Jose G","e":"Solo PES","pjPes":5,"pjEf":0,"pj":5,"pg":5,"pe":0,"pp":0,"gf":7,"gc":3,"dif":4,"pts":15,"pct":100.0,"ind":45.88,"pes":{"pj":5,"pg":5,"pe":0,"pp":0,"gf":7,"gc":3,"dif":4,"pts":15,"pct":100.0,"ind":43.0}},
    {"r":107,"n":"YazdCS","e":"Solo eF","pjPes":0,"pjEf":46,"pj":46,"pg":28,"pe":4,"pp":14,"gf":88,"gc":50,"dif":38,"pts":88,"pct":63.8,"ind":45.87,"ef":{"pj":46,"pg":28,"pe":4,"pp":14,"gf":88,"gc":50,"dif":38,"pts":88,"pct":63.8,"ind":43.4,"m":5},"anios":{"2024":{"pj":32,"pg":19,"pe":3,"pp":10,"gf":59,"gc":36,"dif":23,"pts":60,"pct":62.5,"ind":37.14},"2025":{"pj":14,"pg":9,"pe":1,"pp":4,"gf":29,"gc":14,"dif":15,"pts":28,"pct":66.7,"ind":44.48}}},
    {"r":108,"n":"JN Joga Easy","e":"Solo eF","pjPes":0,"pjEf":54,"pj":54,"pg":34,"pe":4,"pp":16,"gf":103,"gc":64,"dif":39,"pts":106,"pct":65.4,"ind":45.76,"ef":{"pj":54,"pg":34,"pe":4,"pp":16,"gf":103,"gc":64,"dif":39,"pts":106,"pct":65.4,"ind":45.46,"m":3},"anios":{"2025":{"pj":34,"pg":22,"pe":3,"pp":9,"gf":58,"gc":38,"dif":20,"pts":69,"pct":67.6,"ind":47.24},"2026":{"pj":20,"pg":12,"pe":1,"pp":7,"gf":45,"gc":26,"dif":19,"pts":37,"pct":61.7,"ind":41.54}}},
    {"r":109,"n":"Ariel N","e":"PES + eF","pjPes":3,"pjEf":93,"pj":96,"pg":55,"pe":15,"pp":26,"gf":180,"gc":108,"dif":72,"pts":180,"pct":62.5,"ind":45.71,"pes":{"pj":3,"pg":1,"pe":2,"pp":0,"gf":3,"gc":2,"dif":1,"pts":5,"pct":55.6,"ind":36.11},"ef":{"pj":93,"pg":54,"pe":13,"pp":26,"gf":177,"gc":106,"dif":71,"pts":175,"pct":62.7,"ind":41.37,"m":12},"anios":{"2024":{"pj":67,"pg":38,"pe":7,"pp":22,"gf":128,"gc":79,"dif":49,"pts":121,"pct":60.2,"ind":37.75},"2025":{"pj":26,"pg":16,"pe":6,"pp":4,"gf":49,"gc":27,"dif":22,"pts":54,"pct":69.2,"ind":43.53}}},
    {"r":110,"n":"RudMax","e":"Solo eF","pjPes":0,"pjEf":58,"pj":58,"pg":30,"pe":12,"pp":16,"gf":76,"gc":59,"dif":17,"pts":102,"pct":58.6,"ind":45.52,"ef":{"pj":58,"pg":30,"pe":12,"pp":16,"gf":76,"gc":59,"dif":17,"pts":102,"pct":58.6,"ind":41.39,"m":7},"anios":{"2023":{"pj":58,"pg":30,"pe":12,"pp":16,"gf":76,"gc":59,"dif":17,"pts":102,"pct":58.6,"ind":46.26}}},
    {"r":111,"n":"Juanca","e":"Solo PES","pjPes":41,"pjEf":0,"pj":41,"pg":18,"pe":7,"pp":16,"gf":68,"gc":60,"dif":8,"pts":61,"pct":49.6,"ind":45.46,"pes":{"pj":41,"pg":18,"pe":7,"pp":16,"gf":68,"gc":60,"dif":8,"pts":61,"pct":49.6,"ind":43.01}},
    {"r":112,"n":"Ricardo","e":"Solo eF","pjPes":0,"pjEf":73,"pj":73,"pg":35,"pe":16,"pp":22,"gf":124,"gc":81,"dif":43,"pts":121,"pct":55.3,"ind":45.45,"ef":{"pj":73,"pg":35,"pe":16,"pp":22,"gf":124,"gc":81,"dif":43,"pts":121,"pct":55.3,"ind":38.66,"m":6},"anios":{"2024":{"pj":65,"pg":34,"pe":13,"pp":18,"gf":117,"gc":67,"dif":50,"pts":115,"pct":59.0,"ind":38.72},"2025":{"pj":8,"pg":1,"pe":3,"pp":4,"gf":7,"gc":14,"dif":-7,"pts":6,"pct":25.0,"ind":7.3}}},
    {"r":113,"n":"Diego S","e":"Solo eF","pjPes":0,"pjEf":100,"pj":100,"pg":44,"pe":20,"pp":36,"gf":110,"gc":116,"dif":-6,"pts":152,"pct":50.7,"ind":45.24,"ef":{"pj":100,"pg":44,"pe":20,"pp":36,"gf":110,"gc":116,"dif":-6,"pts":152,"pct":50.7,"ind":39.48,"m":13},"anios":{"2023":{"pj":66,"pg":28,"pe":12,"pp":26,"gf":63,"gc":77,"dif":-14,"pts":96,"pct":48.5,"ind":36.71},"2024":{"pj":23,"pg":9,"pe":5,"pp":9,"gf":33,"gc":34,"dif":-1,"pts":32,"pct":46.4,"ind":24.0},"2025":{"pj":11,"pg":7,"pe":3,"pp":1,"gf":14,"gc":5,"dif":9,"pts":24,"pct":72.7,"ind":57.81}}},
    {"r":114,"n":"Criss Castro","e":"Solo eF","pjPes":0,"pjEf":104,"pj":104,"pg":58,"pe":10,"pp":36,"gf":195,"gc":147,"dif":48,"pts":184,"pct":59.0,"ind":45.13,"ef":{"pj":104,"pg":58,"pe":10,"pp":36,"gf":195,"gc":147,"dif":48,"pts":184,"pct":59.0,"ind":36.78,"m":12},"anios":{"2024":{"pj":42,"pg":25,"pe":3,"pp":14,"gf":77,"gc":52,"dif":25,"pts":78,"pct":61.9,"ind":40.21},"2025":{"pj":62,"pg":33,"pe":7,"pp":22,"gf":118,"gc":95,"dif":23,"pts":106,"pct":57.0,"ind":31.08}}},
    {"r":115,"n":"Aldo","e":"Solo eF","pjPes":0,"pjEf":100,"pj":100,"pg":52,"pe":13,"pp":35,"gf":168,"gc":153,"dif":15,"pts":169,"pct":56.3,"ind":45.06,"ef":{"pj":100,"pg":52,"pe":13,"pp":35,"gf":168,"gc":153,"dif":15,"pts":169,"pct":56.3,"ind":38.44,"m":8},"anios":{"2025":{"pj":88,"pg":47,"pe":9,"pp":32,"gf":152,"gc":137,"dif":15,"pts":150,"pct":56.8,"ind":42.56},"2026":{"pj":12,"pg":5,"pe":4,"pp":3,"gf":16,"gc":16,"dif":0,"pts":19,"pct":52.8,"ind":16.54}}},
    {"r":116,"n":"Arthur","e":"Solo eF","pjPes":0,"pjEf":77,"pj":77,"pg":43,"pe":15,"pp":19,"gf":135,"gc":100,"dif":35,"pts":144,"pct":62.3,"ind":45.0,"ef":{"pj":77,"pg":43,"pe":15,"pp":19,"gf":135,"gc":100,"dif":35,"pts":144,"pct":62.3,"ind":44.52,"m":9},"anios":{"2024":{"pj":52,"pg":27,"pe":12,"pp":13,"gf":89,"gc":74,"dif":15,"pts":93,"pct":59.6,"ind":37.98},"2025":{"pj":25,"pg":16,"pe":3,"pp":6,"gf":46,"gc":26,"dif":20,"pts":51,"pct":68.0,"ind":48.19}}},
    {"r":117,"n":"Juan Mayta","e":"Solo PES","pjPes":21,"pjEf":0,"pj":21,"pg":9,"pe":8,"pp":4,"gf":46,"gc":29,"dif":17,"pts":35,"pct":55.6,"ind":44.97,"pes":{"pj":21,"pg":9,"pe":8,"pp":4,"gf":46,"gc":29,"dif":17,"pts":35,"pct":55.6,"ind":41.19}},
    {"r":118,"n":"Braulio","e":"Solo PES","pjPes":33,"pjEf":0,"pj":33,"pg":16,"pe":2,"pp":15,"gf":68,"gc":66,"dif":2,"pts":50,"pct":50.5,"ind":44.95,"pes":{"pj":33,"pg":16,"pe":2,"pp":15,"gf":68,"gc":66,"dif":2,"pts":50,"pct":50.5,"ind":41.82}},
    {"r":119,"n":"Tathan","e":"Solo PES","pjPes":31,"pjEf":0,"pj":31,"pg":13,"pe":8,"pp":10,"gf":58,"gc":51,"dif":7,"pts":47,"pct":50.5,"ind":44.71,"pes":{"pj":31,"pg":13,"pe":8,"pp":10,"gf":58,"gc":51,"dif":7,"pts":47,"pct":50.5,"ind":41.43}},
    {"r":120,"n":"Villa","e":"Solo eF","pjPes":0,"pjEf":149,"pj":149,"pg":71,"pe":24,"pp":54,"gf":279,"gc":252,"dif":27,"pts":237,"pct":53.0,"ind":44.61,"ef":{"pj":149,"pg":71,"pe":24,"pp":54,"gf":279,"gc":252,"dif":27,"pts":237,"pct":53.0,"ind":37.17,"m":25},"anios":{"2023":{"pj":32,"pg":14,"pe":8,"pp":10,"gf":62,"gc":52,"dif":10,"pts":50,"pct":52.1,"ind":18.66},"2024":{"pj":82,"pg":42,"pe":11,"pp":29,"gf":145,"gc":124,"dif":21,"pts":137,"pct":55.7,"ind":37.16},"2025":{"pj":33,"pg":15,"pe":5,"pp":13,"gf":70,"gc":68,"dif":2,"pts":50,"pct":50.5,"ind":40.54},"2026":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":8,"dif":-6,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":121,"n":"Kendel","e":"Solo eF","pjPes":0,"pjEf":70,"pj":70,"pg":30,"pe":17,"pp":23,"gf":82,"gc":70,"dif":12,"pts":107,"pct":51.0,"ind":44.53,"ef":{"pj":70,"pg":30,"pe":17,"pp":23,"gf":82,"gc":70,"dif":12,"pts":107,"pct":51.0,"ind":39.61,"m":5},"anios":{"2023":{"pj":70,"pg":30,"pe":17,"pp":23,"gf":82,"gc":70,"dif":12,"pts":107,"pct":51.0,"ind":47.24}}},
    {"r":122,"n":"Alex Alvz","e":"Solo eF","pjPes":0,"pjEf":78,"pj":78,"pg":36,"pe":16,"pp":26,"gf":133,"gc":115,"dif":18,"pts":124,"pct":53.0,"ind":44.18,"ef":{"pj":78,"pg":36,"pe":16,"pp":26,"gf":133,"gc":115,"dif":18,"pts":124,"pct":53.0,"ind":37.71,"m":11},"anios":{"2024":{"pj":24,"pg":12,"pe":7,"pp":5,"gf":35,"gc":25,"dif":10,"pts":43,"pct":59.7,"ind":30.88},"2025":{"pj":54,"pg":24,"pe":9,"pp":21,"gf":98,"gc":90,"dif":8,"pts":81,"pct":50.0,"ind":38.02}}},
    {"r":123,"n":"LIMA","e":"Solo eF","pjPes":0,"pjEf":50,"pj":50,"pg":25,"pe":7,"pp":18,"gf":84,"gc":58,"dif":26,"pts":82,"pct":54.7,"ind":44.07,"ef":{"pj":50,"pg":25,"pe":7,"pp":18,"gf":84,"gc":58,"dif":26,"pts":82,"pct":54.7,"ind":37.78,"m":5},"anios":{"2024":{"pj":50,"pg":25,"pe":7,"pp":18,"gf":84,"gc":58,"dif":26,"pts":82,"pct":54.7,"ind":36.56}}},
    {"r":124,"n":"Bruno F","e":"Solo eF","pjPes":0,"pjEf":34,"pj":34,"pg":20,"pe":1,"pp":13,"gf":69,"gc":57,"dif":12,"pts":61,"pct":59.8,"ind":44.02,"ef":{"pj":34,"pg":20,"pe":1,"pp":13,"gf":69,"gc":57,"dif":12,"pts":61,"pct":59.8,"ind":41.43,"m":3},"anios":{"2025":{"pj":34,"pg":20,"pe":1,"pp":13,"gf":69,"gc":57,"dif":12,"pts":61,"pct":59.8,"ind":42.57}}},
    {"r":125,"n":"VP","e":"Solo eF","pjPes":0,"pjEf":15,"pj":15,"pg":12,"pe":0,"pp":3,"gf":34,"gc":15,"dif":19,"pts":36,"pct":80.0,"ind":43.94,"ef":{"pj":15,"pg":12,"pe":0,"pp":3,"gf":34,"gc":15,"dif":19,"pts":36,"pct":80.0,"ind":51.57,"m":2},"anios":{"2025":{"pj":15,"pg":12,"pe":0,"pp":3,"gf":34,"gc":15,"dif":19,"pts":36,"pct":80.0,"ind":52.41}}},
    {"r":126,"n":"Derek Fallas","e":"Solo PES","pjPes":22,"pjEf":0,"pj":22,"pg":10,"pe":4,"pp":8,"gf":41,"gc":30,"dif":11,"pts":34,"pct":51.5,"ind":43.81,"pes":{"pj":22,"pg":10,"pe":4,"pp":8,"gf":41,"gc":30,"dif":11,"pts":34,"pct":51.5,"ind":39.96}},
    {"r":127,"n":"Jonas R","e":"Solo eF","pjPes":0,"pjEf":29,"pj":29,"pg":17,"pe":4,"pp":8,"gf":55,"gc":38,"dif":17,"pts":55,"pct":63.2,"ind":43.73,"ef":{"pj":29,"pg":17,"pe":4,"pp":8,"gf":55,"gc":38,"dif":17,"pts":55,"pct":63.2,"ind":47.79,"m":5},"anios":{"2025":{"pj":29,"pg":17,"pe":4,"pp":8,"gf":55,"gc":38,"dif":17,"pts":55,"pct":63.2,"ind":48.79}}},
    {"r":128,"n":"Juanma","e":"PES + eF","pjPes":86,"pjEf":57,"pj":143,"pg":60,"pe":24,"pp":59,"gf":228,"gc":206,"dif":22,"pts":204,"pct":47.6,"ind":43.71,"pes":{"pj":86,"pg":44,"pe":19,"pp":23,"gf":175,"gc":121,"dif":54,"pts":151,"pct":58.5,"ind":58.04},"ef":{"pj":57,"pg":16,"pe":5,"pp":36,"gf":53,"gc":85,"dif":-32,"pts":53,"pct":31.0,"ind":9.57,"m":16},"anios":{"2023":{"pj":45,"pg":15,"pe":3,"pp":27,"gf":48,"gc":69,"dif":-21,"pts":48,"pct":35.6,"ind":11.5},"2024":{"pj":8,"pg":1,"pe":2,"pp":5,"gf":5,"gc":13,"dif":-8,"pts":5,"pct":20.8,"ind":6.12},"2025":{"pj":4,"pg":0,"pe":0,"pp":4,"gf":0,"gc":3,"dif":-3,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":129,"n":"Samuel","e":"Solo eF","pjPes":0,"pjEf":70,"pj":70,"pg":39,"pe":11,"pp":20,"gf":136,"gc":94,"dif":42,"pts":128,"pct":61.0,"ind":43.7,"ef":{"pj":70,"pg":39,"pe":11,"pp":20,"gf":136,"gc":94,"dif":42,"pts":128,"pct":61.0,"ind":42.58,"m":6},"anios":{"2024":{"pj":35,"pg":13,"pe":10,"pp":12,"gf":52,"gc":47,"dif":5,"pts":49,"pct":46.7,"ind":21.7},"2025":{"pj":35,"pg":26,"pe":1,"pp":8,"gf":84,"gc":47,"dif":37,"pts":79,"pct":75.2,"ind":53.1}}},
    {"r":130,"n":"MF","e":"Solo eF","pjPes":0,"pjEf":109,"pj":109,"pg":56,"pe":25,"pp":28,"gf":163,"gc":99,"dif":64,"pts":193,"pct":59.0,"ind":43.63,"ef":{"pj":109,"pg":56,"pe":25,"pp":28,"gf":163,"gc":99,"dif":64,"pts":193,"pct":59.0,"ind":40.01,"m":18},"anios":{"2023":{"pj":4,"pg":3,"pe":0,"pp":1,"gf":5,"gc":3,"dif":2,"pts":9,"pct":75.0,"ind":22.83},"2024":{"pj":68,"pg":36,"pe":16,"pp":16,"gf":105,"gc":60,"dif":45,"pts":124,"pct":60.8,"ind":41.38},"2025":{"pj":37,"pg":17,"pe":9,"pp":11,"gf":53,"gc":36,"dif":17,"pts":60,"pct":54.1,"ind":33.18}}},
    {"r":131,"n":"Jes","e":"Solo eF","pjPes":0,"pjEf":88,"pj":88,"pg":47,"pe":18,"pp":23,"gf":168,"gc":116,"dif":52,"pts":159,"pct":60.2,"ind":43.62,"ef":{"pj":88,"pg":47,"pe":18,"pp":23,"gf":168,"gc":116,"dif":52,"pts":159,"pct":60.2,"ind":38.78,"m":9},"anios":{"2025":{"pj":4,"pg":2,"pe":1,"pp":1,"gf":10,"gc":5,"dif":5,"pts":7,"pct":58.3,"ind":23.35},"2026":{"pj":84,"pg":45,"pe":17,"pp":22,"gf":158,"gc":111,"dif":47,"pts":152,"pct":60.3,"ind":42.99}}},
    {"r":132,"n":"Omar","e":"Solo PES","pjPes":31,"pjEf":0,"pj":31,"pg":13,"pe":5,"pp":13,"gf":54,"gc":45,"dif":9,"pts":44,"pct":47.3,"ind":43.43,"pes":{"pj":31,"pg":13,"pe":5,"pp":13,"gf":54,"gc":45,"dif":9,"pts":44,"pct":47.3,"ind":40.06}},
    {"r":133,"n":"Keller Estrada","e":"Solo eF","pjPes":0,"pjEf":37,"pj":37,"pg":19,"pe":8,"pp":10,"gf":64,"gc":45,"dif":19,"pts":65,"pct":58.6,"ind":43.4,"ef":{"pj":37,"pg":19,"pe":8,"pp":10,"gf":64,"gc":45,"dif":19,"pts":65,"pct":58.6,"ind":42.76,"m":6},"anios":{"2023":{"pj":17,"pg":9,"pe":3,"pp":5,"gf":27,"gc":16,"dif":11,"pts":30,"pct":58.8,"ind":49.29},"2024":{"pj":2,"pg":1,"pe":1,"pp":0,"gf":5,"gc":1,"dif":4,"pts":4,"pct":66.7,"ind":20.41},"2026":{"pj":18,"pg":9,"pe":4,"pp":5,"gf":32,"gc":28,"dif":4,"pts":31,"pct":57.4,"ind":38.69}}},
    {"r":134,"n":"Mauro","e":"Solo eF","pjPes":0,"pjEf":106,"pj":106,"pg":54,"pe":18,"pp":34,"gf":191,"gc":126,"dif":65,"pts":180,"pct":56.6,"ind":42.87,"ef":{"pj":106,"pg":54,"pe":18,"pp":34,"gf":191,"gc":126,"dif":65,"pts":180,"pct":56.6,"ind":39.14,"m":11},"anios":{"2024":{"pj":106,"pg":54,"pe":18,"pp":34,"gf":191,"gc":126,"dif":65,"pts":180,"pct":56.6,"ind":40.41}}},
    {"r":135,"n":"Murilo","e":"Solo eF","pjPes":0,"pjEf":22,"pj":22,"pg":13,"pe":2,"pp":7,"gf":48,"gc":33,"dif":15,"pts":41,"pct":62.1,"ind":42.87,"ef":{"pj":22,"pg":13,"pe":2,"pp":7,"gf":48,"gc":33,"dif":15,"pts":41,"pct":62.1,"ind":42.25,"m":1},"anios":{"2025":{"pj":22,"pg":13,"pe":2,"pp":7,"gf":48,"gc":33,"dif":15,"pts":41,"pct":62.1,"ind":43.17}}},
    {"r":136,"n":"Leozinn","e":"Solo eF","pjPes":0,"pjEf":28,"pj":28,"pg":17,"pe":5,"pp":6,"gf":49,"gc":28,"dif":21,"pts":56,"pct":66.7,"ind":42.79,"ef":{"pj":28,"pg":17,"pe":5,"pp":6,"gf":49,"gc":28,"dif":21,"pts":56,"pct":66.7,"ind":40.51,"m":3},"anios":{"2025":{"pj":28,"pg":17,"pe":5,"pp":6,"gf":49,"gc":28,"dif":21,"pts":56,"pct":66.7,"ind":41.39}}},
    {"r":137,"n":"Kevin Fuentes","e":"Solo PES","pjPes":5,"pjEf":0,"pj":5,"pg":3,"pe":2,"pp":0,"gf":7,"gc":0,"dif":7,"pts":11,"pct":73.3,"ind":42.71,"pes":{"pj":5,"pg":3,"pe":2,"pp":0,"gf":7,"gc":0,"dif":7,"pts":11,"pct":73.3,"ind":39.27}},
    {"r":138,"n":"Emanuel","e":"PES + eF","pjPes":27,"pjEf":59,"pj":86,"pg":38,"pe":16,"pp":32,"gf":151,"gc":121,"dif":30,"pts":130,"pct":50.4,"ind":42.66,"pes":{"pj":27,"pg":15,"pe":7,"pp":5,"gf":56,"gc":41,"dif":15,"pts":52,"pct":64.2,"ind":46.11},"ef":{"pj":59,"pg":23,"pe":9,"pp":27,"gf":95,"gc":80,"dif":15,"pts":78,"pct":44.1,"ind":30.54,"m":11},"anios":{"2023":{"pj":47,"pg":21,"pe":7,"pp":19,"gf":71,"gc":49,"dif":22,"pts":70,"pct":49.6,"ind":37.01},"2024":{"pj":12,"pg":2,"pe":2,"pp":8,"gf":24,"gc":31,"dif":-7,"pts":8,"pct":22.2,"ind":5.94}}},
    {"r":139,"n":"Maxi","e":"Solo PES","pjPes":6,"pjEf":0,"pj":6,"pg":4,"pe":0,"pp":2,"gf":16,"gc":14,"dif":2,"pts":12,"pct":66.7,"ind":42.53,"pes":{"pj":6,"pg":4,"pe":0,"pp":2,"gf":16,"gc":14,"dif":2,"pts":12,"pct":66.7,"ind":38.89}},
    {"r":140,"n":"Renato","e":"PES + eF","pjPes":7,"pjEf":61,"pj":68,"pg":38,"pe":10,"pp":20,"gf":120,"gc":82,"dif":38,"pts":124,"pct":60.8,"ind":42.52,"pes":{"pj":7,"pg":3,"pe":1,"pp":3,"gf":11,"gc":13,"dif":-2,"pts":10,"pct":47.6,"ind":35.97},"ef":{"pj":61,"pg":35,"pe":9,"pp":17,"gf":109,"gc":69,"dif":40,"pts":114,"pct":62.3,"ind":40.84,"m":6},"anios":{"2023":{"pj":59,"pg":34,"pe":8,"pp":17,"gf":104,"gc":67,"dif":37,"pts":110,"pct":62.1,"ind":44.59},"2026":{"pj":2,"pg":1,"pe":1,"pp":0,"gf":5,"gc":2,"dif":3,"pts":4,"pct":66.7,"ind":20.26}}},
    {"r":141,"n":"Panda","e":"Solo eF","pjPes":0,"pjEf":52,"pj":52,"pg":31,"pe":10,"pp":11,"gf":85,"gc":56,"dif":29,"pts":103,"pct":66.0,"ind":42.51,"ef":{"pj":52,"pg":31,"pe":10,"pp":11,"gf":85,"gc":56,"dif":29,"pts":103,"pct":66.0,"ind":43.2,"m":7},"anios":{"2026":{"pj":52,"pg":31,"pe":10,"pp":11,"gf":85,"gc":56,"dif":29,"pts":103,"pct":66.0,"ind":46.18}}},
    {"r":142,"n":"José","e":"Solo eF","pjPes":0,"pjEf":20,"pj":20,"pg":12,"pe":6,"pp":2,"gf":43,"gc":23,"dif":20,"pts":42,"pct":70.0,"ind":42.39,"ef":{"pj":20,"pg":12,"pe":6,"pp":2,"gf":43,"gc":23,"dif":20,"pts":42,"pct":70.0,"ind":45.4,"m":2},"anios":{"2024":{"pj":20,"pg":12,"pe":6,"pp":2,"gf":43,"gc":23,"dif":20,"pts":42,"pct":70.0,"ind":40.74}}},
    {"r":143,"n":"Chriss R","e":"Solo eF","pjPes":0,"pjEf":99,"pj":99,"pg":51,"pe":15,"pp":33,"gf":177,"gc":130,"dif":47,"pts":168,"pct":56.6,"ind":42.39,"ef":{"pj":99,"pg":51,"pe":15,"pp":33,"gf":177,"gc":130,"dif":47,"pts":168,"pct":56.6,"ind":39.52,"m":15},"anios":{"2024":{"pj":84,"pg":45,"pe":13,"pp":26,"gf":147,"gc":103,"dif":44,"pts":148,"pct":58.7,"ind":40.6},"2025":{"pj":15,"pg":6,"pe":2,"pp":7,"gf":30,"gc":27,"dif":3,"pts":20,"pct":44.4,"ind":12.94}}},
    {"r":144,"n":"Japa","e":"Solo eF","pjPes":0,"pjEf":66,"pj":66,"pg":28,"pe":13,"pp":25,"gf":97,"gc":88,"dif":9,"pts":97,"pct":49.0,"ind":42.38,"ef":{"pj":66,"pg":28,"pe":13,"pp":25,"gf":97,"gc":88,"dif":9,"pts":97,"pct":49.0,"ind":36.98,"m":5},"anios":{"2023":{"pj":3,"pg":2,"pe":1,"pp":0,"gf":14,"gc":4,"dif":10,"pts":7,"pct":77.8,"ind":23.8},"2024":{"pj":63,"pg":26,"pe":12,"pp":25,"gf":83,"gc":84,"dif":-1,"pts":90,"pct":47.6,"ind":36.48}}},
    {"r":145,"n":"Sergio David","e":"Solo eF","pjPes":0,"pjEf":32,"pj":32,"pg":16,"pe":6,"pp":10,"gf":50,"gc":48,"dif":2,"pts":54,"pct":56.2,"ind":42.2,"ef":{"pj":32,"pg":16,"pe":6,"pp":10,"gf":50,"gc":48,"dif":2,"pts":54,"pct":56.2,"ind":36.15,"m":3},"anios":{"2023":{"pj":32,"pg":16,"pe":6,"pp":10,"gf":50,"gc":48,"dif":2,"pts":54,"pct":56.2,"ind":41.27}}},
    {"r":146,"n":"David","e":"Solo eF","pjPes":0,"pjEf":34,"pj":34,"pg":20,"pe":2,"pp":12,"gf":58,"gc":44,"dif":14,"pts":62,"pct":60.8,"ind":42.18,"ef":{"pj":34,"pg":20,"pe":2,"pp":12,"gf":58,"gc":44,"dif":14,"pts":62,"pct":60.8,"ind":37.02,"m":4},"anios":{"2025":{"pj":31,"pg":19,"pe":2,"pp":10,"gf":51,"gc":36,"dif":15,"pts":59,"pct":63.4,"ind":40.1},"2026":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":7,"gc":8,"dif":-1,"pts":3,"pct":33.3,"ind":21.45}}},
    {"r":147,"n":"Thannyson","e":"Solo eF","pjPes":0,"pjEf":129,"pj":129,"pg":73,"pe":13,"pp":43,"gf":240,"gc":171,"dif":69,"pts":232,"pct":59.9,"ind":42.17,"ef":{"pj":129,"pg":73,"pe":13,"pp":43,"gf":240,"gc":171,"dif":69,"pts":232,"pct":59.9,"ind":39.07,"m":10},"anios":{"2024":{"pj":124,"pg":69,"pe":12,"pp":43,"gf":227,"gc":167,"dif":60,"pts":219,"pct":58.9,"ind":42.2},"2025":{"pj":5,"pg":4,"pe":1,"pp":0,"gf":13,"gc":4,"dif":9,"pts":13,"pct":86.7,"ind":38.2}}},
    {"r":148,"n":"Adams","e":"Solo eF","pjPes":0,"pjEf":43,"pj":43,"pg":22,"pe":7,"pp":14,"gf":70,"gc":41,"dif":29,"pts":73,"pct":56.6,"ind":41.92,"ef":{"pj":43,"pg":22,"pe":7,"pp":14,"gf":70,"gc":41,"dif":29,"pts":73,"pct":56.6,"ind":36.43,"m":12},"anios":{"2024":{"pj":24,"pg":11,"pe":5,"pp":8,"gf":37,"gc":27,"dif":10,"pts":38,"pct":52.8,"ind":35.41},"2025":{"pj":19,"pg":11,"pe":2,"pp":6,"gf":33,"gc":14,"dif":19,"pts":35,"pct":61.4,"ind":19.33}}},
    {"r":149,"n":"Johnnis","e":"Solo eF","pjPes":0,"pjEf":114,"pj":114,"pg":46,"pe":23,"pp":45,"gf":155,"gc":182,"dif":-27,"pts":161,"pct":47.1,"ind":41.76,"ef":{"pj":114,"pg":46,"pe":23,"pp":45,"gf":155,"gc":182,"dif":-27,"pts":161,"pct":47.1,"ind":35.01,"m":12},"anios":{"2023":{"pj":85,"pg":38,"pe":18,"pp":29,"gf":120,"gc":127,"dif":-7,"pts":132,"pct":51.8,"ind":45.33},"2024":{"pj":29,"pg":8,"pe":5,"pp":16,"gf":35,"gc":55,"dif":-20,"pts":29,"pct":33.3,"ind":10.12}}},
    {"r":150,"n":"Renn","e":"Solo eF","pjPes":0,"pjEf":39,"pj":39,"pg":20,"pe":3,"pp":16,"gf":63,"gc":59,"dif":4,"pts":63,"pct":53.8,"ind":41.68,"ef":{"pj":39,"pg":20,"pe":3,"pp":16,"gf":63,"gc":59,"dif":4,"pts":63,"pct":53.8,"ind":40.25,"m":5},"anios":{"2025":{"pj":39,"pg":20,"pe":3,"pp":16,"gf":63,"gc":59,"dif":4,"pts":63,"pct":53.8,"ind":41.24}}},
    {"r":151,"n":"Caique","e":"Solo eF","pjPes":0,"pjEf":60,"pj":60,"pg":26,"pe":15,"pp":19,"gf":76,"gc":74,"dif":2,"pts":93,"pct":51.7,"ind":41.5,"ef":{"pj":60,"pg":26,"pe":15,"pp":19,"gf":76,"gc":74,"dif":2,"pts":93,"pct":51.7,"ind":32.45,"m":15},"anios":{"2023":{"pj":13,"pg":8,"pe":1,"pp":4,"gf":22,"gc":18,"dif":4,"pts":25,"pct":64.1,"ind":20.88},"2024":{"pj":47,"pg":18,"pe":14,"pp":15,"gf":54,"gc":56,"dif":-2,"pts":68,"pct":48.2,"ind":28.81}}},
    {"r":152,"n":"Guiguiba","e":"PES + eF","pjPes":6,"pjEf":6,"pj":12,"pg":8,"pe":1,"pp":3,"gf":20,"gc":14,"dif":6,"pts":25,"pct":69.4,"ind":41.45,"pes":{"pj":6,"pg":2,"pe":1,"pp":3,"gf":9,"gc":10,"dif":-1,"pts":7,"pct":38.9,"ind":29.41},"ef":{"pj":6,"pg":6,"pe":0,"pp":0,"gf":11,"gc":4,"dif":7,"pts":18,"pct":100.0,"ind":65.46,"m":3},"anios":{"2023":{"pj":6,"pg":6,"pe":0,"pp":0,"gf":11,"gc":4,"dif":7,"pts":18,"pct":100.0,"ind":66.19}}},
    {"r":153,"n":"Alvaro","e":"Solo eF","pjPes":0,"pjEf":89,"pj":89,"pg":44,"pe":18,"pp":27,"gf":137,"gc":123,"dif":14,"pts":150,"pct":56.2,"ind":41.42,"ef":{"pj":89,"pg":44,"pe":18,"pp":27,"gf":137,"gc":123,"dif":14,"pts":150,"pct":56.2,"ind":37.79,"m":14},"anios":{"2023":{"pj":55,"pg":34,"pe":9,"pp":12,"gf":94,"gc":64,"dif":30,"pts":111,"pct":67.3,"ind":43.69},"2024":{"pj":34,"pg":10,"pe":9,"pp":15,"gf":43,"gc":59,"dif":-16,"pts":39,"pct":38.2,"ind":21.58}}},
    {"r":154,"n":"Carlo","e":"Solo eF","pjPes":0,"pjEf":32,"pj":32,"pg":18,"pe":5,"pp":9,"gf":67,"gc":40,"dif":27,"pts":59,"pct":61.5,"ind":41.37,"ef":{"pj":32,"pg":18,"pe":5,"pp":9,"gf":67,"gc":40,"dif":27,"pts":59,"pct":61.5,"ind":19.94,"m":7},"anios":{"2024":{"pj":18,"pg":12,"pe":1,"pp":5,"gf":43,"gc":24,"dif":19,"pts":37,"pct":68.5,"ind":22.78},"2025":{"pj":14,"pg":6,"pe":4,"pp":4,"gf":24,"gc":16,"dif":8,"pts":22,"pct":52.4,"ind":16.62}}},
    {"r":155,"n":"Jean C","e":"Solo PES","pjPes":15,"pjEf":0,"pj":15,"pg":6,"pe":3,"pp":6,"gf":25,"gc":29,"dif":-4,"pts":21,"pct":46.7,"ind":41.28,"pes":{"pj":15,"pg":6,"pe":3,"pp":6,"gf":25,"gc":29,"dif":-4,"pts":21,"pct":46.7,"ind":37.0}},
    {"r":156,"n":"ANDRESPG","e":"Solo PES","pjPes":10,"pjEf":0,"pj":10,"pg":4,"pe":3,"pp":3,"gf":23,"gc":9,"dif":14,"pts":15,"pct":50.0,"ind":41.21,"pes":{"pj":10,"pg":4,"pe":3,"pp":3,"gf":23,"gc":9,"dif":14,"pts":15,"pct":50.0,"ind":37.0}},
    {"r":157,"n":"Johny","e":"Solo PES","pjPes":10,"pjEf":0,"pj":10,"pg":4,"pe":3,"pp":3,"gf":20,"gc":21,"dif":-1,"pts":15,"pct":50.0,"ind":41.21,"pes":{"pj":10,"pg":4,"pe":3,"pp":3,"gf":20,"gc":21,"dif":-1,"pts":15,"pct":50.0,"ind":37.0}},
    {"r":158,"n":"Teteu","e":"Solo eF","pjPes":0,"pjEf":68,"pj":68,"pg":35,"pe":12,"pp":21,"gf":126,"gc":84,"dif":42,"pts":117,"pct":57.4,"ind":41.04,"ef":{"pj":68,"pg":35,"pe":12,"pp":21,"gf":126,"gc":84,"dif":42,"pts":117,"pct":57.4,"ind":39.23,"m":7},"anios":{"2024":{"pj":24,"pg":13,"pe":5,"pp":6,"gf":54,"gc":31,"dif":23,"pts":44,"pct":61.1,"ind":32.78},"2025":{"pj":44,"pg":22,"pe":7,"pp":15,"gf":72,"gc":53,"dif":19,"pts":73,"pct":55.3,"ind":38.84}}},
    {"r":159,"n":"Castiel","e":"Solo PES","pjPes":18,"pjEf":0,"pj":18,"pg":6,"pe":6,"pp":6,"gf":34,"gc":32,"dif":2,"pts":24,"pct":44.4,"ind":41.02,"pes":{"pj":18,"pg":6,"pe":6,"pp":6,"gf":34,"gc":32,"dif":2,"pts":24,"pct":44.4,"ind":36.76}},
    {"r":160,"n":"Ruso","e":"Solo eF","pjPes":0,"pjEf":111,"pj":111,"pg":43,"pe":27,"pp":41,"gf":168,"gc":175,"dif":-7,"pts":156,"pct":46.8,"ind":40.99,"ef":{"pj":111,"pg":43,"pe":27,"pp":41,"gf":168,"gc":175,"dif":-7,"pts":156,"pct":46.8,"ind":31.98,"m":12},"anios":{"2024":{"pj":69,"pg":27,"pe":15,"pp":27,"gf":95,"gc":103,"dif":-8,"pts":96,"pct":46.4,"ind":30.09},"2025":{"pj":42,"pg":16,"pe":12,"pp":14,"gf":73,"gc":72,"dif":1,"pts":60,"pct":47.6,"ind":28.15}}},
    {"r":161,"n":"Andres B","e":"Solo eF","pjPes":0,"pjEf":22,"pj":22,"pg":13,"pe":3,"pp":6,"gf":48,"gc":25,"dif":23,"pts":42,"pct":63.6,"ind":40.94,"ef":{"pj":22,"pg":13,"pe":3,"pp":6,"gf":48,"gc":25,"dif":23,"pts":42,"pct":63.6,"ind":38.41,"m":2},"anios":{"2024":{"pj":22,"pg":13,"pe":3,"pp":6,"gf":48,"gc":25,"dif":23,"pts":42,"pct":63.6,"ind":35.38}}},
    {"r":162,"n":"Atom","e":"Solo eF","pjPes":0,"pjEf":18,"pj":18,"pg":10,"pe":5,"pp":3,"gf":31,"gc":22,"dif":9,"pts":35,"pct":64.8,"ind":40.63,"ef":{"pj":18,"pg":10,"pe":5,"pp":3,"gf":31,"gc":22,"dif":9,"pts":35,"pct":64.8,"ind":45.61,"m":2},"anios":{"2025":{"pj":18,"pg":10,"pe":5,"pp":3,"gf":31,"gc":22,"dif":9,"pts":35,"pct":64.8,"ind":46.16}}},
    {"r":163,"n":"Jorge Kauam","e":"Solo PES","pjPes":9,"pjEf":0,"pj":9,"pg":4,"pe":1,"pp":4,"gf":14,"gc":13,"dif":1,"pts":13,"pct":48.1,"ind":40.63,"pes":{"pj":9,"pg":4,"pe":1,"pp":4,"gf":14,"gc":13,"dif":1,"pts":13,"pct":48.1,"ind":36.4}},
    {"r":164,"n":"Ruan","e":"Solo eF","pjPes":0,"pjEf":32,"pj":32,"pg":19,"pe":3,"pp":10,"gf":69,"gc":43,"dif":26,"pts":60,"pct":62.5,"ind":40.59,"ef":{"pj":32,"pg":19,"pe":3,"pp":10,"gf":69,"gc":43,"dif":26,"pts":60,"pct":62.5,"ind":37.57,"m":3},"anios":{"2024":{"pj":17,"pg":9,"pe":2,"pp":6,"gf":35,"gc":21,"dif":14,"pts":29,"pct":56.9,"ind":29.76},"2025":{"pj":15,"pg":10,"pe":1,"pp":4,"gf":34,"gc":22,"dif":12,"pts":31,"pct":68.9,"ind":41.56}}},
    {"r":165,"n":"Dominic","e":"Solo PES","pjPes":10,"pjEf":0,"pj":10,"pg":3,"pe":5,"pp":2,"gf":12,"gc":11,"dif":1,"pts":14,"pct":46.7,"ind":40.52,"pes":{"pj":10,"pg":3,"pe":5,"pp":2,"gf":12,"gc":11,"dif":1,"pts":14,"pct":46.7,"ind":36.22}},
    {"r":166,"n":"Yamil","e":"Solo eF","pjPes":0,"pjEf":56,"pj":56,"pg":22,"pe":15,"pp":19,"gf":79,"gc":72,"dif":7,"pts":81,"pct":48.2,"ind":40.46,"ef":{"pj":56,"pg":22,"pe":15,"pp":19,"gf":79,"gc":72,"dif":7,"pts":81,"pct":48.2,"ind":39.86,"m":14},"anios":{"2024":{"pj":37,"pg":19,"pe":9,"pp":9,"gf":58,"gc":38,"dif":20,"pts":66,"pct":59.5,"ind":22.23},"2025":{"pj":17,"pg":3,"pe":5,"pp":9,"gf":17,"gc":32,"dif":-15,"pts":14,"pct":27.5,"ind":42.91},"2026":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":4,"gc":2,"dif":2,"pts":1,"pct":16.7,"ind":16.58}}},
    {"r":167,"n":"GG","e":"Solo eF","pjPes":0,"pjEf":16,"pj":16,"pg":10,"pe":2,"pp":4,"gf":32,"gc":28,"dif":4,"pts":32,"pct":66.7,"ind":40.45,"ef":{"pj":16,"pg":10,"pe":2,"pp":4,"gf":32,"gc":28,"dif":4,"pts":32,"pct":66.7,"ind":41.07,"m":3},"anios":{"2023":{"pj":1,"pg":0,"pe":1,"pp":0,"gf":1,"gc":1,"dif":0,"pts":1,"pct":33.3,"ind":10.07},"2024":{"pj":15,"pg":10,"pe":1,"pp":4,"gf":31,"gc":27,"dif":4,"pts":31,"pct":68.9,"ind":37.4}}},
    {"r":168,"n":"Beck27","e":"Solo eF","pjPes":0,"pjEf":24,"pj":24,"pg":14,"pe":3,"pp":7,"gf":46,"gc":28,"dif":18,"pts":45,"pct":62.5,"ind":40.43,"ef":{"pj":24,"pg":14,"pe":3,"pp":7,"gf":46,"gc":28,"dif":18,"pts":45,"pct":62.5,"ind":36.23,"m":4},"anios":{"2024":{"pj":24,"pg":14,"pe":3,"pp":7,"gf":46,"gc":28,"dif":18,"pts":45,"pct":62.5,"ind":33.27}}},
    {"r":169,"n":"Robinson","e":"Solo eF","pjPes":0,"pjEf":46,"pj":46,"pg":28,"pe":2,"pp":16,"gf":97,"gc":69,"dif":28,"pts":86,"pct":62.3,"ind":40.42,"ef":{"pj":46,"pg":28,"pe":2,"pp":16,"gf":97,"gc":69,"dif":28,"pts":86,"pct":62.3,"ind":40.64,"m":6},"anios":{"2026":{"pj":46,"pg":28,"pe":2,"pp":16,"gf":97,"gc":69,"dif":28,"pts":86,"pct":62.3,"ind":43.51}}},
    {"r":170,"n":"Yori","e":"Solo eF","pjPes":0,"pjEf":150,"pj":150,"pg":78,"pe":8,"pp":64,"gf":262,"gc":255,"dif":7,"pts":242,"pct":53.8,"ind":40.37,"ef":{"pj":150,"pg":78,"pe":8,"pp":64,"gf":262,"gc":255,"dif":7,"pts":242,"pct":53.8,"ind":36.31,"m":18},"anios":{"2023":{"pj":41,"pg":20,"pe":3,"pp":18,"gf":78,"gc":71,"dif":7,"pts":63,"pct":51.2,"ind":37.02},"2024":{"pj":103,"pg":57,"pe":4,"pp":42,"gf":180,"gc":172,"dif":8,"pts":175,"pct":56.6,"ind":36.67},"2025":{"pj":6,"pg":1,"pe":1,"pp":4,"gf":4,"gc":12,"dif":-8,"pts":4,"pct":22.2,"ind":6.38}}},
    {"r":171,"n":"Felipe A","e":"Solo eF","pjPes":0,"pjEf":11,"pj":11,"pg":8,"pe":1,"pp":2,"gf":24,"gc":12,"dif":12,"pts":25,"pct":75.8,"ind":40.31,"ef":{"pj":11,"pg":8,"pe":1,"pp":2,"gf":24,"gc":12,"dif":12,"pts":25,"pct":75.8,"ind":58.36,"m":2},"anios":{"2024":{"pj":11,"pg":8,"pe":1,"pp":2,"gf":24,"gc":12,"dif":12,"pts":25,"pct":75.8,"ind":49.29}}},
    {"r":172,"n":"Helinho","e":"Solo eF","pjPes":0,"pjEf":61,"pj":61,"pg":30,"pe":14,"pp":17,"gf":105,"gc":69,"dif":36,"pts":104,"pct":56.8,"ind":40.31,"ef":{"pj":61,"pg":30,"pe":14,"pp":17,"gf":105,"gc":69,"dif":36,"pts":104,"pct":56.8,"ind":33.82,"m":7},"anios":{"2024":{"pj":58,"pg":28,"pe":13,"pp":17,"gf":98,"gc":66,"dif":32,"pts":97,"pct":55.7,"ind":33.23},"2025":{"pj":3,"pg":2,"pe":1,"pp":0,"gf":7,"gc":3,"dif":4,"pts":7,"pct":77.8,"ind":23.62}}},
    {"r":173,"n":"Jonathan","e":"Solo PES","pjPes":7,"pjEf":0,"pj":7,"pg":2,"pe":4,"pp":1,"gf":14,"gc":10,"dif":4,"pts":10,"pct":47.6,"ind":40.13,"pes":{"pj":7,"pg":2,"pe":4,"pp":1,"gf":14,"gc":10,"dif":4,"pts":10,"pct":47.6,"ind":35.97}},
    {"r":174,"n":"Andy","e":"Solo eF","pjPes":0,"pjEf":104,"pj":104,"pg":40,"pe":32,"pp":32,"gf":205,"gc":178,"dif":27,"pts":152,"pct":48.7,"ind":40.08,"ef":{"pj":104,"pg":40,"pe":32,"pp":32,"gf":205,"gc":178,"dif":27,"pts":152,"pct":48.7,"ind":31.11,"m":14},"anios":{"2023":{"pj":33,"pg":11,"pe":10,"pp":12,"gf":69,"gc":71,"dif":-2,"pts":43,"pct":43.4,"ind":29.62},"2024":{"pj":67,"pg":28,"pe":21,"pp":18,"gf":126,"gc":94,"dif":32,"pts":105,"pct":52.2,"ind":29.19},"2025":{"pj":4,"pg":1,"pe":1,"pp":2,"gf":10,"gc":13,"dif":-3,"pts":4,"pct":33.3,"ind":10.01}}},
    {"r":175,"n":"David C","e":"Solo PES","pjPes":9,"pjEf":0,"pj":9,"pg":3,"pe":3,"pp":3,"gf":18,"gc":18,"dif":0,"pts":12,"pct":44.4,"ind":39.93,"pes":{"pj":9,"pg":3,"pe":3,"pp":3,"gf":18,"gc":18,"dif":0,"pts":12,"pct":44.4,"ind":35.59}},
    {"r":176,"n":"Kaua","e":"Solo eF","pjPes":0,"pjEf":19,"pj":19,"pg":11,"pe":1,"pp":7,"gf":31,"gc":23,"dif":8,"pts":34,"pct":59.6,"ind":39.92,"ef":{"pj":19,"pg":11,"pe":1,"pp":7,"gf":31,"gc":23,"dif":8,"pts":34,"pct":59.6,"ind":38.08,"m":2},"anios":{"2025":{"pj":19,"pg":11,"pe":1,"pp":7,"gf":31,"gc":23,"dif":8,"pts":34,"pct":59.6,"ind":38.68}}},
    {"r":177,"n":"Anderson","e":"Solo eF","pjPes":0,"pjEf":74,"pj":74,"pg":34,"pe":13,"pp":27,"gf":138,"gc":113,"dif":25,"pts":115,"pct":51.8,"ind":39.86,"ef":{"pj":74,"pg":34,"pe":13,"pp":27,"gf":138,"gc":113,"dif":25,"pts":115,"pct":51.8,"ind":33.88,"m":10},"anios":{"2024":{"pj":59,"pg":28,"pe":10,"pp":21,"gf":116,"gc":88,"dif":28,"pts":94,"pct":53.1,"ind":33.83},"2025":{"pj":15,"pg":6,"pe":3,"pp":6,"gf":22,"gc":25,"dif":-3,"pts":21,"pct":46.7,"ind":14.6}}},
    {"r":178,"n":"Luis Flores","e":"Solo eF","pjPes":0,"pjEf":75,"pj":75,"pg":35,"pe":17,"pp":23,"gf":108,"gc":88,"dif":20,"pts":122,"pct":54.2,"ind":39.82,"ef":{"pj":75,"pg":35,"pe":17,"pp":23,"gf":108,"gc":88,"dif":20,"pts":122,"pct":54.2,"ind":37.44,"m":11},"anios":{"2023":{"pj":45,"pg":21,"pe":12,"pp":12,"gf":63,"gc":46,"dif":17,"pts":75,"pct":55.6,"ind":40.55},"2024":{"pj":30,"pg":14,"pe":5,"pp":11,"gf":45,"gc":42,"dif":3,"pts":47,"pct":52.2,"ind":29.46}}},
    {"r":179,"n":"Issa Ahmed","e":"Solo PES","pjPes":6,"pjEf":0,"pj":6,"pg":2,"pe":2,"pp":2,"gf":8,"gc":10,"dif":-2,"pts":8,"pct":44.4,"ind":39.46,"pes":{"pj":6,"pg":2,"pe":2,"pp":2,"gf":8,"gc":10,"dif":-2,"pts":8,"pct":44.4,"ind":35.3}},
    {"r":180,"n":"Mello","e":"Solo eF","pjPes":0,"pjEf":54,"pj":54,"pg":28,"pe":7,"pp":19,"gf":97,"gc":77,"dif":20,"pts":91,"pct":56.2,"ind":39.42,"ef":{"pj":54,"pg":28,"pe":7,"pp":19,"gf":97,"gc":77,"dif":20,"pts":91,"pct":56.2,"ind":32.96,"m":4},"anios":{"2024":{"pj":7,"pg":4,"pe":1,"pp":2,"gf":17,"gc":11,"dif":6,"pts":13,"pct":61.9,"ind":38.03},"2025":{"pj":47,"pg":24,"pe":6,"pp":17,"gf":80,"gc":66,"dif":14,"pts":78,"pct":55.3,"ind":29.41}}},
    {"r":181,"n":"Cocodrilo","e":"Solo eF","pjPes":0,"pjEf":29,"pj":29,"pg":14,"pe":4,"pp":11,"gf":56,"gc":52,"dif":4,"pts":46,"pct":52.9,"ind":39.27,"ef":{"pj":29,"pg":14,"pe":4,"pp":11,"gf":56,"gc":52,"dif":4,"pts":46,"pct":52.9,"ind":52.03,"m":6},"anios":{"2025":{"pj":29,"pg":14,"pe":4,"pp":11,"gf":56,"gc":52,"dif":4,"pts":46,"pct":52.9,"ind":52.75}}},
    {"r":182,"n":"Felipe Coelho","e":"Solo eF","pjPes":0,"pjEf":41,"pj":41,"pg":17,"pe":9,"pp":15,"gf":52,"gc":35,"dif":17,"pts":60,"pct":48.8,"ind":39.27,"ef":{"pj":41,"pg":17,"pe":9,"pp":15,"gf":52,"gc":35,"dif":17,"pts":60,"pct":48.8,"ind":32.31,"m":7},"anios":{"2024":{"pj":37,"pg":17,"pe":8,"pp":12,"gf":52,"gc":35,"dif":17,"pts":59,"pct":53.2,"ind":32.07},"2025":{"pj":4,"pg":0,"pe":1,"pp":3,"gf":0,"gc":0,"dif":0,"pts":1,"pct":8.3,"ind":1.82}}},
    {"r":183,"n":"Xadnox","e":"Solo eF","pjPes":0,"pjEf":30,"pj":30,"pg":13,"pe":6,"pp":11,"gf":53,"gc":42,"dif":11,"pts":45,"pct":50.0,"ind":39.24,"ef":{"pj":30,"pg":13,"pe":6,"pp":11,"gf":53,"gc":42,"dif":11,"pts":45,"pct":50.0,"ind":36.78,"m":5},"anios":{"2025":{"pj":10,"pg":6,"pe":1,"pp":3,"gf":22,"gc":14,"dif":8,"pts":19,"pct":63.3,"ind":43.11},"2026":{"pj":20,"pg":7,"pe":5,"pp":8,"gf":31,"gc":28,"dif":3,"pts":26,"pct":43.3,"ind":34.38}}},
    {"r":184,"n":"Viny","e":"Solo eF","pjPes":0,"pjEf":15,"pj":15,"pg":10,"pe":0,"pp":5,"gf":11,"gc":6,"dif":5,"pts":30,"pct":66.7,"ind":39.16,"ef":{"pj":15,"pg":10,"pe":0,"pp":5,"gf":11,"gc":6,"dif":5,"pts":30,"pct":66.7,"ind":38.26,"m":3},"anios":{"2023":{"pj":15,"pg":10,"pe":0,"pp":5,"gf":11,"gc":6,"dif":5,"pts":30,"pct":66.7,"ind":39.48}}},
    {"r":185,"n":"Rivaldo","e":"Solo eF","pjPes":0,"pjEf":16,"pj":16,"pg":9,"pe":3,"pp":4,"gf":25,"gc":15,"dif":10,"pts":30,"pct":62.5,"ind":39.11,"ef":{"pj":16,"pg":9,"pe":3,"pp":4,"gf":25,"gc":15,"dif":10,"pts":30,"pct":62.5,"ind":54.51,"m":2},"anios":{"2024":{"pj":16,"pg":9,"pe":3,"pp":4,"gf":25,"gc":15,"dif":10,"pts":30,"pct":62.5,"ind":46.16}}},
    {"r":186,"n":"Alejandro","e":"Solo eF","pjPes":0,"pjEf":28,"pj":28,"pg":13,"pe":3,"pp":12,"gf":44,"gc":35,"dif":9,"pts":42,"pct":50.0,"ind":39.08,"ef":{"pj":28,"pg":13,"pe":3,"pp":12,"gf":44,"gc":35,"dif":9,"pts":42,"pct":50.0,"ind":33.67,"m":2},"anios":{"2025":{"pj":28,"pg":13,"pe":3,"pp":12,"gf":44,"gc":35,"dif":9,"pts":42,"pct":50.0,"ind":34.4}}},
    {"r":187,"n":"chlagou","e":"Solo eF","pjPes":0,"pjEf":31,"pj":31,"pg":16,"pe":8,"pp":7,"gf":43,"gc":28,"dif":15,"pts":56,"pct":60.2,"ind":39.03,"ef":{"pj":31,"pg":16,"pe":8,"pp":7,"gf":43,"gc":28,"dif":15,"pts":56,"pct":60.2,"ind":35.46,"m":3},"anios":{"2025":{"pj":31,"pg":16,"pe":8,"pp":7,"gf":43,"gc":28,"dif":15,"pts":56,"pct":60.2,"ind":36.27}}},
    {"r":188,"n":"Kvara","e":"Solo eF","pjPes":0,"pjEf":14,"pj":14,"pg":9,"pe":1,"pp":4,"gf":32,"gc":25,"dif":7,"pts":28,"pct":66.7,"ind":39.01,"ef":{"pj":14,"pg":9,"pe":1,"pp":4,"gf":32,"gc":25,"dif":7,"pts":28,"pct":66.7,"ind":37.38,"m":3},"anios":{"2025":{"pj":14,"pg":9,"pe":1,"pp":4,"gf":32,"gc":25,"dif":7,"pts":28,"pct":66.7,"ind":37.82}}},
    {"r":189,"n":"Camilo Barrios","e":"Solo PES","pjPes":2,"pjEf":0,"pj":2,"pg":1,"pe":0,"pp":1,"gf":5,"gc":2,"dif":3,"pts":3,"pct":50.0,"ind":38.81,"pes":{"pj":2,"pg":1,"pe":0,"pp":1,"gf":5,"gc":2,"dif":3,"pts":3,"pct":50.0,"ind":35.4}},
    {"r":190,"n":"Lucas Souza","e":"Solo eF","pjPes":0,"pjEf":6,"pj":6,"pg":6,"pe":0,"pp":0,"gf":9,"gc":4,"dif":5,"pts":18,"pct":100.0,"ind":38.8,"ef":{"pj":6,"pg":6,"pe":0,"pp":0,"gf":9,"gc":4,"dif":5,"pts":18,"pct":100.0,"ind":30.46,"m":2},"anios":{"2023":{"pj":6,"pg":6,"pe":0,"pp":0,"gf":9,"gc":4,"dif":5,"pts":18,"pct":100.0,"ind":31.19}}},
    {"r":191,"n":"CL","e":"Solo eF","pjPes":0,"pjEf":16,"pj":16,"pg":8,"pe":5,"pp":3,"gf":7,"gc":5,"dif":2,"pts":29,"pct":60.4,"ind":38.74,"ef":{"pj":16,"pg":8,"pe":5,"pp":3,"gf":7,"gc":5,"dif":2,"pts":29,"pct":60.4,"ind":37.53,"m":2},"anios":{"2023":{"pj":16,"pg":8,"pe":5,"pp":3,"gf":7,"gc":5,"dif":2,"pts":29,"pct":60.4,"ind":38.7}}},
    {"r":192,"n":"Tejotta","e":"Solo eF","pjPes":0,"pjEf":13,"pj":13,"pg":6,"pe":4,"pp":3,"gf":27,"gc":15,"dif":12,"pts":22,"pct":56.4,"ind":38.52,"ef":{"pj":13,"pg":6,"pe":4,"pp":3,"gf":27,"gc":15,"dif":12,"pts":22,"pct":56.4,"ind":38.1,"m":2},"anios":{"2025":{"pj":8,"pg":4,"pe":3,"pp":1,"gf":21,"gc":9,"dif":12,"pts":15,"pct":62.5,"ind":48.87},"2026":{"pj":5,"pg":2,"pe":1,"pp":2,"gf":6,"gc":6,"dif":0,"pts":7,"pct":46.7,"ind":25.86}}},
    {"r":193,"n":"Nicolas","e":"Solo eF","pjPes":0,"pjEf":33,"pj":33,"pg":14,"pe":6,"pp":13,"gf":52,"gc":56,"dif":-4,"pts":48,"pct":48.5,"ind":38.52,"ef":{"pj":33,"pg":14,"pe":6,"pp":13,"gf":52,"gc":56,"dif":-4,"pts":48,"pct":48.5,"ind":32.82,"m":3},"anios":{"2024":{"pj":33,"pg":14,"pe":6,"pp":13,"gf":52,"gc":56,"dif":-4,"pts":48,"pct":48.5,"ind":30.32}}},
    {"r":194,"n":"Largacha","e":"Solo eF","pjPes":0,"pjEf":32,"pj":32,"pg":15,"pe":9,"pp":8,"gf":55,"gc":51,"dif":4,"pts":54,"pct":56.2,"ind":38.5,"ef":{"pj":32,"pg":15,"pe":9,"pp":8,"gf":55,"gc":51,"dif":4,"pts":54,"pct":56.2,"ind":33.44,"m":3},"anios":{"2023":{"pj":32,"pg":15,"pe":9,"pp":8,"gf":55,"gc":51,"dif":4,"pts":54,"pct":56.2,"ind":39.22}}},
    {"r":195,"n":"Patrick","e":"Solo eF","pjPes":0,"pjEf":14,"pj":14,"pg":8,"pe":3,"pp":3,"gf":10,"gc":6,"dif":4,"pts":27,"pct":64.3,"ind":38.43,"ef":{"pj":14,"pg":8,"pe":3,"pp":3,"gf":10,"gc":6,"dif":4,"pts":27,"pct":64.3,"ind":19.97,"m":3},"anios":{"2023":{"pj":14,"pg":8,"pe":3,"pp":3,"gf":10,"gc":6,"dif":4,"pts":27,"pct":64.3,"ind":21.07}}},
    {"r":196,"n":"Carlinhos","e":"Solo eF","pjPes":0,"pjEf":43,"pj":43,"pg":22,"pe":7,"pp":14,"gf":74,"gc":77,"dif":-3,"pts":73,"pct":56.6,"ind":38.38,"ef":{"pj":43,"pg":22,"pe":7,"pp":14,"gf":74,"gc":77,"dif":-3,"pts":73,"pct":56.6,"ind":31.28,"m":8},"anios":{"2023":{"pj":19,"pg":11,"pe":4,"pp":4,"gf":14,"gc":21,"dif":-7,"pts":37,"pct":64.9,"ind":37.47},"2026":{"pj":24,"pg":11,"pe":3,"pp":10,"gf":60,"gc":56,"dif":4,"pts":36,"pct":50.0,"ind":28.07}}},
    {"r":197,"n":"Fernando Alonso","e":"Solo eF","pjPes":0,"pjEf":24,"pj":24,"pg":11,"pe":4,"pp":9,"gf":39,"gc":28,"dif":11,"pts":37,"pct":51.4,"ind":38.3,"ef":{"pj":24,"pg":11,"pe":4,"pp":9,"gf":39,"gc":28,"dif":11,"pts":37,"pct":51.4,"ind":51.36,"m":5},"anios":{"2023":{"pj":24,"pg":11,"pe":4,"pp":9,"gf":39,"gc":28,"dif":11,"pts":37,"pct":51.4,"ind":52.86}}},
    {"r":198,"n":"Jose N","e":"Solo PES","pjPes":16,"pjEf":0,"pj":16,"pg":7,"pe":1,"pp":8,"gf":20,"gc":17,"dif":3,"pts":22,"pct":45.8,"ind":38.19,"pes":{"pj":16,"pg":7,"pe":1,"pp":8,"gf":20,"gc":17,"dif":3,"pts":22,"pct":45.8,"ind":31.9}},
    {"r":199,"n":"Angelo Nicolás","e":"Solo eF","pjPes":0,"pjEf":34,"pj":34,"pg":19,"pe":3,"pp":12,"gf":64,"gc":50,"dif":14,"pts":60,"pct":58.8,"ind":38.19,"ef":{"pj":34,"pg":19,"pe":3,"pp":12,"gf":64,"gc":50,"dif":14,"pts":60,"pct":58.8,"ind":34.94,"m":5},"anios":{"2023":{"pj":10,"pg":8,"pe":0,"pp":2,"gf":22,"gc":13,"dif":9,"pts":24,"pct":80.0,"ind":48.92},"2025":{"pj":24,"pg":11,"pe":3,"pp":10,"gf":42,"gc":37,"dif":5,"pts":36,"pct":50.0,"ind":29.73}}},
    {"r":200,"n":"Braigton","e":"Solo eF","pjPes":0,"pjEf":131,"pj":131,"pg":60,"pe":14,"pp":57,"gf":238,"gc":216,"dif":22,"pts":194,"pct":49.4,"ind":38.16,"ef":{"pj":131,"pg":60,"pe":14,"pp":57,"gf":238,"gc":216,"dif":22,"pts":194,"pct":49.4,"ind":34.5,"m":14},"anios":{"2025":{"pj":73,"pg":38,"pe":5,"pp":30,"gf":148,"gc":118,"dif":30,"pts":119,"pct":54.3,"ind":38.69},"2026":{"pj":58,"pg":22,"pe":9,"pp":27,"gf":90,"gc":98,"dif":-8,"pts":75,"pct":43.1,"ind":29.01}}},
    {"r":201,"n":"Noe","e":"Solo eF","pjPes":0,"pjEf":130,"pj":130,"pg":43,"pe":26,"pp":61,"gf":145,"gc":216,"dif":-71,"pts":155,"pct":39.7,"ind":38.15,"ef":{"pj":130,"pg":43,"pe":26,"pp":61,"gf":145,"gc":216,"dif":-71,"pts":155,"pct":39.7,"ind":30.74,"m":20},"anios":{"2023":{"pj":66,"pg":24,"pe":15,"pp":27,"gf":60,"gc":78,"dif":-18,"pts":87,"pct":43.9,"ind":34.8},"2024":{"pj":64,"pg":19,"pe":11,"pp":34,"gf":85,"gc":138,"dif":-53,"pts":68,"pct":35.4,"ind":20.82}}},
    {"r":202,"n":"SM7","e":"Solo eF","pjPes":0,"pjEf":22,"pj":22,"pg":10,"pe":3,"pp":9,"gf":33,"gc":30,"dif":3,"pts":33,"pct":50.0,"ind":38.14,"ef":{"pj":22,"pg":10,"pe":3,"pp":9,"gf":33,"gc":30,"dif":3,"pts":33,"pct":50.0,"ind":50.84,"m":3},"anios":{"2025":{"pj":22,"pg":10,"pe":3,"pp":9,"gf":33,"gc":30,"dif":3,"pts":33,"pct":50.0,"ind":51.36}}},
    {"r":203,"n":"Carletos","e":"Solo eF","pjPes":0,"pjEf":34,"pj":34,"pg":13,"pe":8,"pp":13,"gf":51,"gc":51,"dif":0,"pts":47,"pct":46.1,"ind":38.05,"ef":{"pj":34,"pg":13,"pe":8,"pp":13,"gf":51,"gc":51,"dif":0,"pts":47,"pct":46.1,"ind":50.02,"m":7},"anios":{"2023":{"pj":8,"pg":3,"pe":0,"pp":5,"gf":14,"gc":17,"dif":-3,"pts":9,"pct":37.5,"ind":46.54},"2024":{"pj":26,"pg":10,"pe":8,"pp":8,"gf":37,"gc":34,"dif":3,"pts":38,"pct":48.7,"ind":17.28}}},
    {"r":204,"n":"Teo","e":"Solo eF","pjPes":0,"pjEf":26,"pj":26,"pg":16,"pe":3,"pp":7,"gf":48,"gc":35,"dif":13,"pts":51,"pct":65.4,"ind":38.03,"ef":{"pj":26,"pg":16,"pe":3,"pp":7,"gf":48,"gc":35,"dif":13,"pts":51,"pct":65.4,"ind":42.41,"m":2},"anios":{"2025":{"pj":26,"pg":16,"pe":3,"pp":7,"gf":48,"gc":35,"dif":13,"pts":51,"pct":65.4,"ind":42.09}}},
    {"r":205,"n":"Iván Rocha","e":"Solo eF","pjPes":0,"pjEf":29,"pj":29,"pg":12,"pe":7,"pp":10,"gf":38,"gc":35,"dif":3,"pts":43,"pct":49.4,"ind":38.02,"ef":{"pj":29,"pg":12,"pe":7,"pp":10,"gf":38,"gc":35,"dif":3,"pts":43,"pct":49.4,"ind":30.5,"m":8},"anios":{"2023":{"pj":24,"pg":12,"pe":5,"pp":7,"gf":36,"gc":29,"dif":7,"pts":41,"pct":56.9,"ind":34.37},"2024":{"pj":5,"pg":0,"pe":2,"pp":3,"gf":2,"gc":6,"dif":-4,"pts":2,"pct":13.3,"ind":3.66}}},
    {"r":206,"n":"Thalyson","e":"Solo eF","pjPes":0,"pjEf":37,"pj":37,"pg":18,"pe":11,"pp":8,"gf":50,"gc":36,"dif":14,"pts":65,"pct":58.6,"ind":38.02,"ef":{"pj":37,"pg":18,"pe":11,"pp":8,"gf":50,"gc":36,"dif":14,"pts":65,"pct":58.6,"ind":30.82,"m":10},"anios":{"2023":{"pj":34,"pg":18,"pe":10,"pp":6,"gf":49,"gc":32,"dif":17,"pts":64,"pct":62.7,"ind":40.55},"2024":{"pj":3,"pg":0,"pe":1,"pp":2,"gf":1,"gc":4,"dif":-3,"pts":1,"pct":11.1,"ind":2.82}}},
    {"r":207,"n":"RDG","e":"Solo eF","pjPes":0,"pjEf":9,"pj":9,"pg":5,"pe":3,"pp":1,"gf":18,"gc":13,"dif":5,"pts":18,"pct":66.7,"ind":38.01,"ef":{"pj":9,"pg":5,"pe":3,"pp":1,"gf":18,"gc":13,"dif":5,"pts":18,"pct":66.7,"ind":41.85,"m":2},"anios":{"2024":{"pj":9,"pg":5,"pe":3,"pp":1,"gf":18,"gc":13,"dif":5,"pts":18,"pct":66.7,"ind":36.26}}},
    {"r":208,"n":"Edson (PES)","e":"Solo PES","pjPes":4,"pjEf":0,"pj":4,"pg":0,"pe":4,"pp":0,"gf":12,"gc":12,"dif":0,"pts":4,"pct":33.3,"ind":37.97,"pes":{"pj":4,"pg":0,"pe":4,"pp":0,"gf":12,"gc":12,"dif":0,"pts":4,"pct":33.3,"ind":33.86}},
    {"r":209,"n":"Joakin","e":"Solo eF","pjPes":0,"pjEf":155,"pj":155,"pg":66,"pe":19,"pp":70,"gf":226,"gc":251,"dif":-25,"pts":217,"pct":46.7,"ind":37.94,"ef":{"pj":155,"pg":66,"pe":19,"pp":70,"gf":226,"gc":251,"dif":-25,"pts":217,"pct":46.7,"ind":35.75,"m":19},"anios":{"2023":{"pj":20,"pg":7,"pe":3,"pp":10,"gf":30,"gc":37,"dif":-7,"pts":24,"pct":40.0,"ind":13.13},"2024":{"pj":113,"pg":52,"pe":13,"pp":48,"gf":171,"gc":178,"dif":-7,"pts":169,"pct":49.9,"ind":39.19},"2025":{"pj":21,"pg":7,"pe":3,"pp":11,"gf":25,"gc":36,"dif":-11,"pts":24,"pct":38.1,"ind":10.8},"2026":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":0,"dif":0,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":210,"n":"Joseph","e":"Solo eF","pjPes":0,"pjEf":28,"pj":28,"pg":16,"pe":5,"pp":7,"gf":24,"gc":13,"dif":11,"pts":53,"pct":63.1,"ind":37.88,"ef":{"pj":28,"pg":16,"pe":5,"pp":7,"gf":24,"gc":13,"dif":11,"pts":53,"pct":63.1,"ind":31.88,"m":4},"anios":{"2023":{"pj":28,"pg":16,"pe":5,"pp":7,"gf":24,"gc":13,"dif":11,"pts":53,"pct":63.1,"ind":33.82}}},
    {"r":211,"n":"Daviz","e":"Solo eF","pjPes":0,"pjEf":72,"pj":72,"pg":31,"pe":9,"pp":32,"gf":98,"gc":122,"dif":-24,"pts":102,"pct":47.2,"ind":37.84,"ef":{"pj":72,"pg":31,"pe":9,"pp":32,"gf":98,"gc":122,"dif":-24,"pts":102,"pct":47.2,"ind":34.22,"m":17},"anios":{"2024":{"pj":57,"pg":26,"pe":9,"pp":22,"gf":79,"gc":73,"dif":6,"pts":87,"pct":50.9,"ind":33.3},"2025":{"pj":15,"pg":5,"pe":0,"pp":10,"gf":19,"gc":49,"dif":-30,"pts":15,"pct":33.3,"ind":9.87}}},
    {"r":212,"n":"Eren","e":"Solo eF","pjPes":0,"pjEf":14,"pj":14,"pg":8,"pe":1,"pp":5,"gf":36,"gc":26,"dif":10,"pts":25,"pct":59.5,"ind":37.81,"ef":{"pj":14,"pg":8,"pe":1,"pp":5,"gf":36,"gc":26,"dif":10,"pts":25,"pct":59.5,"ind":34.83,"m":2},"anios":{"2025":{"pj":14,"pg":8,"pe":1,"pp":5,"gf":36,"gc":26,"dif":10,"pts":25,"pct":59.5,"ind":35.22}}},
    {"r":213,"n":"Wilson Reyes","e":"Solo eF","pjPes":0,"pjEf":159,"pj":159,"pg":65,"pe":38,"pp":56,"gf":286,"gc":250,"dif":36,"pts":233,"pct":48.8,"ind":37.79,"ef":{"pj":159,"pg":65,"pe":38,"pp":56,"gf":286,"gc":250,"dif":36,"pts":233,"pct":48.8,"ind":31.87,"m":26},"anios":{"2024":{"pj":112,"pg":49,"pe":23,"pp":40,"gf":203,"gc":178,"dif":25,"pts":170,"pct":50.6,"ind":36.23},"2025":{"pj":35,"pg":13,"pe":10,"pp":12,"gf":68,"gc":57,"dif":11,"pts":49,"pct":46.7,"ind":16.8},"2026":{"pj":12,"pg":3,"pe":5,"pp":4,"gf":15,"gc":15,"dif":0,"pts":14,"pct":38.9,"ind":23.83}}},
    {"r":214,"n":"The Causha","e":"Solo PES","pjPes":1,"pjEf":0,"pj":1,"pg":0,"pe":1,"pp":0,"gf":2,"gc":2,"dif":0,"pts":1,"pct":33.3,"ind":37.79,"pes":{"pj":1,"pg":0,"pe":1,"pp":0,"gf":2,"gc":2,"dif":0,"pts":1,"pct":33.3,"ind":34.64}},
    {"r":215,"n":"Jaider","e":"Solo eF","pjPes":0,"pjEf":8,"pj":8,"pg":6,"pe":0,"pp":2,"gf":8,"gc":4,"dif":4,"pts":18,"pct":75.0,"ind":37.71,"ef":{"pj":8,"pg":6,"pe":0,"pp":2,"gf":8,"gc":4,"dif":4,"pts":18,"pct":75.0,"ind":22.96,"m":2},"anios":{"2023":{"pj":8,"pg":6,"pe":0,"pp":2,"gf":8,"gc":4,"dif":4,"pts":18,"pct":75.0,"ind":23.69}}},
    {"r":216,"n":"Alison Dybala","e":"Solo eF","pjPes":0,"pjEf":22,"pj":22,"pg":9,"pe":6,"pp":7,"gf":36,"gc":26,"dif":10,"pts":33,"pct":50.0,"ind":37.71,"ef":{"pj":22,"pg":9,"pe":6,"pp":7,"gf":36,"gc":26,"dif":10,"pts":33,"pct":50.0,"ind":31.11,"m":7},"anios":{"2025":{"pj":4,"pg":2,"pe":1,"pp":1,"gf":8,"gc":5,"dif":3,"pts":7,"pct":58.3,"ind":23.35},"2026":{"pj":18,"pg":7,"pe":5,"pp":6,"gf":28,"gc":21,"dif":7,"pts":26,"pct":48.1,"ind":34.02}}},
    {"r":217,"n":"Nacho","e":"Solo eF","pjPes":0,"pjEf":30,"pj":30,"pg":17,"pe":3,"pp":10,"gf":55,"gc":31,"dif":24,"pts":54,"pct":60.0,"ind":37.69,"ef":{"pj":30,"pg":17,"pe":3,"pp":10,"gf":55,"gc":31,"dif":24,"pts":54,"pct":60.0,"ind":32.74,"m":7},"anios":{"2025":{"pj":17,"pg":11,"pe":3,"pp":3,"gf":33,"gc":11,"dif":22,"pts":36,"pct":70.6,"ind":45.99},"2026":{"pj":13,"pg":6,"pe":0,"pp":7,"gf":22,"gc":20,"dif":2,"pts":18,"pct":46.2,"ind":24.69}}},
    {"r":218,"n":"Beto","e":"Solo eF","pjPes":0,"pjEf":40,"pj":40,"pg":18,"pe":7,"pp":15,"gf":88,"gc":85,"dif":3,"pts":61,"pct":50.8,"ind":37.67,"ef":{"pj":40,"pg":18,"pe":7,"pp":15,"gf":88,"gc":85,"dif":3,"pts":61,"pct":50.8,"ind":32.62,"m":6},"anios":{"2023":{"pj":33,"pg":16,"pe":4,"pp":13,"gf":76,"gc":73,"dif":3,"pts":52,"pct":52.5,"ind":36.07},"2024":{"pj":7,"pg":2,"pe":3,"pp":2,"gf":12,"gc":12,"dif":0,"pts":9,"pct":42.9,"ind":13.35}}},
    {"r":219,"n":"Thiago","e":"Solo eF","pjPes":0,"pjEf":41,"pj":41,"pg":19,"pe":8,"pp":14,"gf":66,"gc":69,"dif":-3,"pts":65,"pct":52.8,"ind":37.65,"ef":{"pj":41,"pg":19,"pe":8,"pp":14,"gf":66,"gc":69,"dif":-3,"pts":65,"pct":52.8,"ind":30.91,"m":8},"anios":{"2023":{"pj":35,"pg":17,"pe":6,"pp":12,"gf":61,"gc":62,"dif":-1,"pts":57,"pct":54.3,"ind":37.0},"2024":{"pj":6,"pg":2,"pe":2,"pp":2,"gf":5,"gc":7,"dif":-2,"pts":8,"pct":44.4,"ind":13.51}}},
    {"r":220,"n":"Thallys Xavier","e":"Solo eF","pjPes":0,"pjEf":64,"pj":64,"pg":26,"pe":14,"pp":24,"gf":44,"gc":58,"dif":-14,"pts":92,"pct":47.9,"ind":37.6,"ef":{"pj":64,"pg":26,"pe":14,"pp":24,"gf":44,"gc":58,"dif":-14,"pts":92,"pct":47.9,"ind":27.42,"m":12},"anios":{"2023":{"pj":55,"pg":23,"pe":11,"pp":21,"gf":36,"gc":50,"dif":-14,"pts":80,"pct":48.5,"ind":30.99},"2024":{"pj":9,"pg":3,"pe":3,"pp":3,"gf":8,"gc":8,"dif":0,"pts":12,"pct":44.4,"ind":13.99}}},
    {"r":221,"n":"Sullivan","e":"Solo PES","pjPes":27,"pjEf":0,"pj":27,"pg":8,"pe":9,"pp":10,"gf":46,"gc":43,"dif":3,"pts":33,"pct":40.7,"ind":37.53,"pes":{"pj":27,"pg":8,"pe":9,"pp":10,"gf":46,"gc":43,"dif":3,"pts":33,"pct":40.7,"ind":31.68}},
    {"r":222,"n":"Ronaldo","e":"Solo eF","pjPes":0,"pjEf":61,"pj":61,"pg":29,"pe":8,"pp":24,"gf":94,"gc":82,"dif":12,"pts":95,"pct":51.9,"ind":37.41,"ef":{"pj":61,"pg":29,"pe":8,"pp":24,"gf":94,"gc":82,"dif":12,"pts":95,"pct":51.9,"ind":34.85,"m":10},"anios":{"2024":{"pj":8,"pg":6,"pe":0,"pp":2,"gf":14,"gc":7,"dif":7,"pts":18,"pct":75.0,"ind":48.49},"2025":{"pj":53,"pg":23,"pe":8,"pp":22,"gf":80,"gc":75,"dif":5,"pts":77,"pct":48.4,"ind":30.47}}},
    {"r":223,"n":"Crecco","e":"Solo eF","pjPes":0,"pjEf":7,"pj":7,"pg":5,"pe":0,"pp":2,"gf":20,"gc":13,"dif":7,"pts":15,"pct":71.4,"ind":37.37,"ef":{"pj":7,"pg":5,"pe":0,"pp":2,"gf":20,"gc":13,"dif":7,"pts":15,"pct":71.4,"ind":56.81,"m":1},"anios":{"2024":{"pj":7,"pg":5,"pe":0,"pp":2,"gf":20,"gc":13,"dif":7,"pts":15,"pct":71.4,"ind":47.44}}},
    {"r":224,"n":"PEDRINxxx","e":"Solo eF","pjPes":0,"pjEf":7,"pj":7,"pg":5,"pe":0,"pp":2,"gf":8,"gc":5,"dif":3,"pts":15,"pct":71.4,"ind":37.37,"ef":{"pj":7,"pg":5,"pe":0,"pp":2,"gf":8,"gc":5,"dif":3,"pts":15,"pct":71.4,"ind":56.81,"m":2},"anios":{"2023":{"pj":7,"pg":5,"pe":0,"pp":2,"gf":8,"gc":5,"dif":3,"pts":15,"pct":71.4,"ind":57.42}}},
    {"r":225,"n":"Ganso","e":"Solo eF","pjPes":0,"pjEf":7,"pj":7,"pg":5,"pe":1,"pp":1,"gf":12,"gc":6,"dif":6,"pts":16,"pct":76.2,"ind":37.35,"ef":{"pj":7,"pg":5,"pe":1,"pp":1,"gf":12,"gc":6,"dif":6,"pts":16,"pct":76.2,"ind":34.93,"m":2},"anios":{"2025":{"pj":7,"pg":5,"pe":1,"pp":1,"gf":12,"gc":6,"dif":6,"pts":16,"pct":76.2,"ind":35.18}}},
    {"r":226,"n":"Cris Riquelme","e":"Solo eF","pjPes":0,"pjEf":48,"pj":48,"pg":22,"pe":6,"pp":20,"gf":56,"gc":54,"dif":2,"pts":72,"pct":50.0,"ind":37.26,"ef":{"pj":48,"pg":22,"pe":6,"pp":20,"gf":56,"gc":54,"dif":2,"pts":72,"pct":50.0,"ind":32.12,"m":5},"anios":{"2023":{"pj":35,"pg":16,"pe":3,"pp":16,"gf":40,"gc":41,"dif":-1,"pts":51,"pct":48.6,"ind":35.74},"2024":{"pj":13,"pg":6,"pe":3,"pp":4,"gf":16,"gc":13,"dif":3,"pts":21,"pct":53.8,"ind":21.59}}},
    {"r":227,"n":"Valentino","e":"Solo eF","pjPes":0,"pjEf":192,"pj":192,"pg":57,"pe":32,"pp":103,"gf":277,"gc":433,"dif":-156,"pts":203,"pct":35.2,"ind":37.15,"ef":{"pj":192,"pg":57,"pe":32,"pp":103,"gf":277,"gc":433,"dif":-156,"pts":203,"pct":35.2,"ind":29.04,"m":38},"anios":{"2023":{"pj":31,"pg":8,"pe":1,"pp":22,"gf":33,"gc":75,"dif":-42,"pts":25,"pct":26.9,"ind":38.17},"2024":{"pj":76,"pg":20,"pe":17,"pp":39,"gf":95,"gc":161,"dif":-66,"pts":77,"pct":33.8,"ind":18.02},"2025":{"pj":59,"pg":21,"pe":8,"pp":30,"gf":100,"gc":136,"dif":-36,"pts":71,"pct":40.1,"ind":27.41},"2026":{"pj":26,"pg":8,"pe":6,"pp":12,"gf":49,"gc":61,"dif":-12,"pts":30,"pct":38.5,"ind":26.41}}},
    {"r":228,"n":"El Brabo","e":"Solo eF","pjPes":0,"pjEf":12,"pj":12,"pg":6,"pe":3,"pp":3,"gf":16,"gc":10,"dif":6,"pts":21,"pct":58.3,"ind":37.09,"ef":{"pj":12,"pg":6,"pe":3,"pp":3,"gf":16,"gc":10,"dif":6,"pts":21,"pct":58.3,"ind":35.53,"m":2},"anios":{"2024":{"pj":12,"pg":6,"pe":3,"pp":3,"gf":16,"gc":10,"dif":6,"pts":21,"pct":58.3,"ind":31.54}}},
    {"r":229,"n":"Iuri Campelo","e":"Solo eF","pjPes":0,"pjEf":31,"pj":31,"pg":17,"pe":3,"pp":11,"gf":56,"gc":47,"dif":9,"pts":54,"pct":58.1,"ind":37.06,"ef":{"pj":31,"pg":17,"pe":3,"pp":11,"gf":56,"gc":47,"dif":9,"pts":54,"pct":58.1,"ind":30.36,"m":4},"anios":{"2023":{"pj":31,"pg":17,"pe":3,"pp":11,"gf":56,"gc":47,"dif":9,"pts":54,"pct":58.1,"ind":32.68}}},
    {"r":230,"n":"Kevin Guti","e":"Solo PES","pjPes":16,"pjEf":0,"pj":16,"pg":5,"pe":5,"pp":6,"gf":23,"gc":24,"dif":-1,"pts":20,"pct":41.7,"ind":37.02,"pes":{"pj":16,"pg":5,"pe":5,"pp":6,"gf":23,"gc":24,"dif":-1,"pts":20,"pct":41.7,"ind":30.61}},
    {"r":231,"n":"Day","e":"Solo eF","pjPes":0,"pjEf":12,"pj":12,"pg":6,"pe":1,"pp":5,"gf":25,"gc":17,"dif":8,"pts":19,"pct":52.8,"ind":37.01,"ef":{"pj":12,"pg":6,"pe":1,"pp":5,"gf":25,"gc":17,"dif":8,"pts":19,"pct":52.8,"ind":38.19,"m":1},"anios":{"2025":{"pj":12,"pg":6,"pe":1,"pp":5,"gf":25,"gc":17,"dif":8,"pts":19,"pct":52.8,"ind":38.49}}},
    {"r":232,"n":"James B","e":"Solo eF","pjPes":0,"pjEf":51,"pj":51,"pg":22,"pe":11,"pp":18,"gf":103,"gc":79,"dif":24,"pts":77,"pct":50.3,"ind":37.0,"ef":{"pj":51,"pg":22,"pe":11,"pp":18,"gf":103,"gc":79,"dif":24,"pts":77,"pct":50.3,"ind":28.65,"m":11},"anios":{"2025":{"pj":51,"pg":22,"pe":11,"pp":18,"gf":103,"gc":79,"dif":24,"pts":77,"pct":50.3,"ind":29.66}}},
    {"r":233,"n":"Dudu Ferreira","e":"Solo eF","pjPes":0,"pjEf":19,"pj":19,"pg":12,"pe":3,"pp":4,"gf":47,"gc":22,"dif":25,"pts":39,"pct":68.4,"ind":36.99,"ef":{"pj":19,"pg":12,"pe":3,"pp":4,"gf":47,"gc":22,"dif":25,"pts":39,"pct":68.4,"ind":42.54,"m":4},"anios":{"2024":{"pj":19,"pg":12,"pe":3,"pp":4,"gf":47,"gc":22,"dif":25,"pts":39,"pct":68.4,"ind":37.84}}},
    {"r":234,"n":"Cristian L","e":"Solo eF","pjPes":0,"pjEf":38,"pj":38,"pg":18,"pe":8,"pp":12,"gf":64,"gc":60,"dif":4,"pts":62,"pct":54.4,"ind":36.97,"ef":{"pj":38,"pg":18,"pe":8,"pp":12,"gf":64,"gc":60,"dif":4,"pts":62,"pct":54.4,"ind":29.49,"m":5},"anios":{"2023":{"pj":38,"pg":18,"pe":8,"pp":12,"gf":64,"gc":60,"dif":4,"pts":62,"pct":54.4,"ind":31.81}}},
    {"r":235,"n":"Carlos SP","e":"Solo eF","pjPes":0,"pjEf":71,"pj":71,"pg":26,"pe":25,"pp":20,"gf":107,"gc":94,"dif":13,"pts":103,"pct":48.4,"ind":36.81,"ef":{"pj":71,"pg":26,"pe":25,"pp":20,"gf":107,"gc":94,"dif":13,"pts":103,"pct":48.4,"ind":32.98,"m":14},"anios":{"2023":{"pj":8,"pg":2,"pe":2,"pp":4,"gf":10,"gc":15,"dif":-5,"pts":8,"pct":33.3,"ind":10.23},"2024":{"pj":61,"pg":23,"pe":23,"pp":15,"gf":96,"gc":76,"dif":20,"pts":92,"pct":50.3,"ind":32.18},"2025":{"pj":2,"pg":1,"pe":0,"pp":1,"gf":1,"gc":3,"dif":-2,"pts":3,"pct":50.0,"ind":15.12}}},
    {"r":236,"n":"Deiner","e":"Solo eF","pjPes":0,"pjEf":18,"pj":18,"pg":9,"pe":0,"pp":9,"gf":28,"gc":32,"dif":-4,"pts":27,"pct":50.0,"ind":36.75,"ef":{"pj":18,"pg":9,"pe":0,"pp":9,"gf":28,"gc":32,"dif":-4,"pts":27,"pct":50.0,"ind":15.69,"m":3},"anios":{"2024":{"pj":18,"pg":9,"pe":0,"pp":9,"gf":28,"gc":32,"dif":-4,"pts":27,"pct":50.0,"ind":17.06}}},
    {"r":237,"n":"Criminal","e":"Solo eF","pjPes":0,"pjEf":32,"pj":32,"pg":16,"pe":5,"pp":11,"gf":60,"gc":46,"dif":14,"pts":53,"pct":55.2,"ind":36.61,"ef":{"pj":32,"pg":16,"pe":5,"pp":11,"gf":60,"gc":46,"dif":14,"pts":53,"pct":55.2,"ind":31.45,"m":4},"anios":{"2024":{"pj":14,"pg":8,"pe":2,"pp":4,"gf":29,"gc":21,"dif":8,"pts":26,"pct":61.9,"ind":31.66},"2025":{"pj":18,"pg":8,"pe":3,"pp":7,"gf":31,"gc":25,"dif":6,"pts":27,"pct":50.0,"ind":15.84}}},
    {"r":238,"n":"Bryan Alfaro","e":"Solo eF","pjPes":0,"pjEf":56,"pj":56,"pg":25,"pe":8,"pp":23,"gf":77,"gc":66,"dif":11,"pts":83,"pct":49.4,"ind":36.59,"ef":{"pj":56,"pg":25,"pe":8,"pp":23,"gf":77,"gc":66,"dif":11,"pts":83,"pct":49.4,"ind":26.21,"m":6},"anios":{"2024":{"pj":56,"pg":25,"pe":8,"pp":23,"gf":77,"gc":66,"dif":11,"pts":83,"pct":49.4,"ind":25.89}}},
    {"r":239,"n":"Coluchi","e":"Solo eF","pjPes":0,"pjEf":42,"pj":42,"pg":20,"pe":7,"pp":15,"gf":62,"gc":46,"dif":16,"pts":67,"pct":53.2,"ind":36.58,"ef":{"pj":42,"pg":20,"pe":7,"pp":15,"gf":62,"gc":46,"dif":16,"pts":67,"pct":53.2,"ind":24.52,"m":5},"anios":{"2024":{"pj":42,"pg":20,"pe":7,"pp":15,"gf":62,"gc":46,"dif":16,"pts":67,"pct":53.2,"ind":24.86}}},
    {"r":240,"n":"Criss","e":"Solo eF","pjPes":0,"pjEf":5,"pj":5,"pg":4,"pe":0,"pp":1,"gf":7,"gc":5,"dif":2,"pts":12,"pct":80.0,"ind":36.53,"ef":{"pj":5,"pg":4,"pe":0,"pp":1,"gf":7,"gc":5,"dif":2,"pts":12,"pct":80.0,"ind":24.3,"m":2},"anios":{"2024":{"pj":5,"pg":4,"pe":0,"pp":1,"gf":7,"gc":5,"dif":2,"pts":12,"pct":80.0,"ind":24.66}}},
    {"r":241,"n":"Ilians","e":"Solo eF","pjPes":0,"pjEf":5,"pj":5,"pg":3,"pe":2,"pp":0,"gf":13,"gc":6,"dif":7,"pts":11,"pct":73.3,"ind":36.52,"ef":{"pj":5,"pg":3,"pe":2,"pp":0,"gf":13,"gc":6,"dif":7,"pts":11,"pct":73.3,"ind":45.61,"m":1},"anios":{"2026":{"pj":5,"pg":3,"pe":2,"pp":0,"gf":13,"gc":6,"dif":7,"pts":11,"pct":73.3,"ind":46.05}}},
    {"r":242,"n":"Vinizinn","e":"Solo eF","pjPes":0,"pjEf":5,"pj":5,"pg":3,"pe":1,"pp":1,"gf":5,"gc":3,"dif":2,"pts":10,"pct":66.7,"ind":36.44,"ef":{"pj":5,"pg":3,"pe":1,"pp":1,"gf":5,"gc":3,"dif":2,"pts":10,"pct":66.7,"ind":55.25,"m":2},"anios":{"2026":{"pj":5,"pg":3,"pe":1,"pp":1,"gf":5,"gc":3,"dif":2,"pts":10,"pct":66.7,"ind":55.65}}},
    {"r":243,"n":"Coco","e":"Solo eF","pjPes":0,"pjEf":12,"pj":12,"pg":6,"pe":1,"pp":5,"gf":22,"gc":13,"dif":9,"pts":19,"pct":52.8,"ind":36.36,"ef":{"pj":12,"pg":6,"pe":1,"pp":5,"gf":22,"gc":13,"dif":9,"pts":19,"pct":52.8,"ind":32.65,"m":2},"anios":{"2025":{"pj":12,"pg":6,"pe":1,"pp":5,"gf":22,"gc":13,"dif":9,"pts":19,"pct":52.8,"ind":32.95}}},
    {"r":244,"n":"Street","e":"Solo PES","pjPes":18,"pjEf":0,"pj":18,"pg":5,"pe":6,"pp":7,"gf":25,"gc":27,"dif":-2,"pts":21,"pct":38.9,"ind":36.35,"pes":{"pj":18,"pg":5,"pe":6,"pp":7,"gf":25,"gc":27,"dif":-2,"pts":21,"pct":38.9,"ind":29.92}},
    {"r":245,"n":"Airllon","e":"Solo eF","pjPes":0,"pjEf":8,"pj":8,"pg":4,"pe":0,"pp":4,"gf":14,"gc":10,"dif":4,"pts":12,"pct":50.0,"ind":36.29,"ef":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":14,"gc":10,"dif":4,"pts":12,"pct":50.0,"ind":36.51,"m":2},"anios":{"2023":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":14,"gc":10,"dif":4,"pts":12,"pct":50.0,"ind":38.46}}},
    {"r":246,"n":"Nathan","e":"Solo eF","pjPes":0,"pjEf":13,"pj":13,"pg":5,"pe":4,"pp":4,"gf":17,"gc":8,"dif":9,"pts":19,"pct":48.7,"ind":36.27,"ef":{"pj":13,"pg":5,"pe":4,"pp":4,"gf":17,"gc":8,"dif":9,"pts":19,"pct":48.7,"ind":35.51,"m":4},"anios":{"2024":{"pj":9,"pg":4,"pe":3,"pp":2,"gf":14,"gc":4,"dif":10,"pts":15,"pct":55.6,"ind":32.26},"2025":{"pj":4,"pg":1,"pe":1,"pp":2,"gf":3,"gc":4,"dif":-1,"pts":4,"pct":33.3,"ind":10.01}}},
    {"r":247,"n":"Bryan Rosado","e":"Solo eF","pjPes":0,"pjEf":13,"pj":13,"pg":6,"pe":2,"pp":5,"gf":27,"gc":24,"dif":3,"pts":20,"pct":51.3,"ind":36.26,"ef":{"pj":13,"pg":6,"pe":2,"pp":5,"gf":27,"gc":24,"dif":3,"pts":20,"pct":51.3,"ind":33.39,"m":2},"anios":{"2023":{"pj":13,"pg":6,"pe":2,"pp":5,"gf":27,"gc":24,"dif":3,"pts":20,"pct":51.3,"ind":34.2}}},
    {"r":248,"n":"Base","e":"Solo eF","pjPes":0,"pjEf":98,"pj":98,"pg":44,"pe":18,"pp":36,"gf":142,"gc":115,"dif":27,"pts":150,"pct":51.0,"ind":36.25,"ef":{"pj":98,"pg":44,"pe":18,"pp":36,"gf":142,"gc":115,"dif":27,"pts":150,"pct":51.0,"ind":33.27,"m":11},"anios":{"2024":{"pj":95,"pg":44,"pe":18,"pp":33,"gf":140,"gc":108,"dif":32,"pts":150,"pct":52.6,"ind":36.18},"2025":{"pj":3,"pg":0,"pe":0,"pp":3,"gf":2,"gc":7,"dif":-5,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":249,"n":"Juan Puerta","e":"Solo PES","pjPes":88,"pjEf":0,"pj":88,"pg":24,"pe":11,"pp":53,"gf":120,"gc":203,"dif":-83,"pts":83,"pct":31.4,"ind":36.21,"pes":{"pj":88,"pg":24,"pe":11,"pp":53,"gf":120,"gc":203,"dif":-83,"pts":83,"pct":31.4,"ind":37.01}},
    {"r":250,"n":"Guty Gamer","e":"Solo eF","pjPes":0,"pjEf":35,"pj":35,"pg":16,"pe":7,"pp":12,"gf":53,"gc":45,"dif":8,"pts":55,"pct":52.4,"ind":36.1,"ef":{"pj":35,"pg":16,"pe":7,"pp":12,"gf":53,"gc":45,"dif":8,"pts":55,"pct":52.4,"ind":28.71,"m":6},"anios":{"2023":{"pj":35,"pg":16,"pe":7,"pp":12,"gf":53,"gc":45,"dif":8,"pts":55,"pct":52.4,"ind":30.74}}},
    {"r":251,"n":"Juan","e":"Solo eF","pjPes":0,"pjEf":6,"pj":6,"pg":4,"pe":0,"pp":2,"gf":16,"gc":9,"dif":7,"pts":12,"pct":66.7,"ind":36.03,"ef":{"pj":6,"pg":4,"pe":0,"pp":2,"gf":16,"gc":9,"dif":7,"pts":12,"pct":66.7,"ind":20.3,"m":1},"anios":{"2025":{"pj":6,"pg":4,"pe":0,"pp":2,"gf":16,"gc":9,"dif":7,"pts":12,"pct":66.7,"ind":20.49}}},
    {"r":252,"n":"Mikey","e":"Solo eF","pjPes":0,"pjEf":7,"pj":7,"pg":4,"pe":1,"pp":2,"gf":8,"gc":7,"dif":1,"pts":13,"pct":61.9,"ind":35.99,"ef":{"pj":7,"pg":4,"pe":1,"pp":2,"gf":8,"gc":7,"dif":1,"pts":13,"pct":61.9,"ind":18.9,"m":2},"anios":{"2024":{"pj":7,"pg":4,"pe":1,"pp":2,"gf":8,"gc":7,"dif":1,"pts":13,"pct":61.9,"ind":19.28}}},
    {"r":253,"n":"Kev","e":"Solo eF","pjPes":0,"pjEf":102,"pj":102,"pg":48,"pe":13,"pp":41,"gf":234,"gc":180,"dif":54,"pts":157,"pct":51.3,"ind":35.97,"ef":{"pj":102,"pg":48,"pe":13,"pp":41,"gf":234,"gc":180,"dif":54,"pts":157,"pct":51.3,"ind":32.19,"m":16},"anios":{"2025":{"pj":45,"pg":23,"pe":4,"pp":18,"gf":112,"gc":79,"dif":33,"pts":73,"pct":54.1,"ind":31.33},"2026":{"pj":57,"pg":25,"pe":9,"pp":23,"gf":122,"gc":101,"dif":21,"pts":84,"pct":49.1,"ind":31.61}}},
    {"r":254,"n":"Mateo","e":"Solo eF","pjPes":0,"pjEf":5,"pj":5,"pg":3,"pe":0,"pp":2,"gf":11,"gc":8,"dif":3,"pts":9,"pct":60.0,"ind":35.96,"ef":{"pj":5,"pg":3,"pe":0,"pp":2,"gf":11,"gc":8,"dif":3,"pts":9,"pct":60.0,"ind":53.23,"m":3},"anios":{"2026":{"pj":5,"pg":3,"pe":0,"pp":2,"gf":11,"gc":8,"dif":3,"pts":9,"pct":60.0,"ind":53.59}}},
    {"r":255,"n":"LCs","e":"Solo eF","pjPes":0,"pjEf":10,"pj":10,"pg":5,"pe":1,"pp":4,"gf":19,"gc":13,"dif":6,"pts":16,"pct":53.3,"ind":35.89,"ef":{"pj":10,"pg":5,"pe":1,"pp":4,"gf":19,"gc":13,"dif":6,"pts":16,"pct":53.3,"ind":16.41,"m":3},"anios":{"2023":{"pj":6,"pg":4,"pe":1,"pp":1,"gf":14,"gc":6,"dif":8,"pts":13,"pct":72.2,"ind":22.52},"2024":{"pj":4,"pg":1,"pe":0,"pp":3,"gf":5,"gc":7,"dif":-2,"pts":3,"pct":25.0,"ind":7.36}}},
    {"r":256,"n":"Kauann","e":"Solo eF","pjPes":0,"pjEf":11,"pj":11,"pg":5,"pe":2,"pp":4,"gf":13,"gc":18,"dif":-5,"pts":17,"pct":51.5,"ind":35.86,"ef":{"pj":11,"pg":5,"pe":2,"pp":4,"gf":13,"gc":18,"dif":-5,"pts":17,"pct":51.5,"ind":15.89,"m":3},"anios":{"2023":{"pj":11,"pg":5,"pe":2,"pp":4,"gf":13,"gc":18,"dif":-5,"pts":17,"pct":51.5,"ind":16.58}}},
    {"r":257,"n":"Levi Lustoza","e":"Solo eF","pjPes":0,"pjEf":53,"pj":53,"pg":21,"pe":11,"pp":21,"gf":59,"gc":53,"dif":6,"pts":74,"pct":46.5,"ind":35.82,"ef":{"pj":53,"pg":21,"pe":11,"pp":21,"gf":59,"gc":53,"dif":6,"pts":74,"pct":46.5,"ind":15.78,"m":9},"anios":{"2023":{"pj":39,"pg":15,"pe":9,"pp":15,"gf":38,"gc":33,"dif":5,"pts":54,"pct":46.2,"ind":17.14},"2024":{"pj":14,"pg":6,"pe":2,"pp":6,"gf":21,"gc":20,"dif":1,"pts":20,"pct":47.6,"ind":15.77}}},
    {"r":258,"n":"Picado","e":"Solo PES","pjPes":35,"pjEf":0,"pj":35,"pg":8,"pe":13,"pp":14,"gf":60,"gc":67,"dif":-7,"pts":37,"pct":35.2,"ind":35.77,"pes":{"pj":35,"pg":8,"pe":13,"pp":14,"gf":60,"gc":67,"dif":-7,"pts":37,"pct":35.2,"ind":30.42}},
    {"r":259,"n":"Caianz","e":"Solo eF","pjPes":0,"pjEf":5,"pj":5,"pg":3,"pe":1,"pp":1,"gf":12,"gc":6,"dif":6,"pts":10,"pct":66.7,"ind":35.64,"ef":{"pj":5,"pg":3,"pe":1,"pp":1,"gf":12,"gc":6,"dif":6,"pts":10,"pct":66.7,"ind":37.75,"m":1},"anios":{"2023":{"pj":5,"pg":3,"pe":1,"pp":1,"gf":12,"gc":6,"dif":6,"pts":10,"pct":66.7,"ind":38.16}}},
    {"r":260,"n":"Miguel","e":"Solo eF","pjPes":0,"pjEf":4,"pj":4,"pg":3,"pe":0,"pp":1,"gf":6,"gc":3,"dif":3,"pts":9,"pct":75.0,"ind":35.58,"ef":{"pj":4,"pg":3,"pe":0,"pp":1,"gf":6,"gc":3,"dif":3,"pts":9,"pct":75.0,"ind":22.73,"m":1},"anios":{"2023":{"pj":4,"pg":3,"pe":0,"pp":1,"gf":6,"gc":3,"dif":3,"pts":9,"pct":75.0,"ind":23.09}}},
    {"r":261,"n":"Nrc","e":"Solo eF","pjPes":0,"pjEf":4,"pj":4,"pg":3,"pe":0,"pp":1,"gf":8,"gc":4,"dif":4,"pts":9,"pct":75.0,"ind":35.58,"ef":{"pj":4,"pg":3,"pe":0,"pp":1,"gf":8,"gc":4,"dif":4,"pts":9,"pct":75.0,"ind":22.73,"m":1},"anios":{"2025":{"pj":4,"pg":3,"pe":0,"pp":1,"gf":8,"gc":4,"dif":4,"pts":9,"pct":75.0,"ind":22.87}}},
    {"r":262,"n":"Guilherme Victor","e":"Solo eF","pjPes":0,"pjEf":5,"pj":5,"pg":3,"pe":0,"pp":2,"gf":6,"gc":5,"dif":1,"pts":9,"pct":60.0,"ind":35.56,"ef":{"pj":5,"pg":3,"pe":0,"pp":2,"gf":6,"gc":5,"dif":1,"pts":9,"pct":60.0,"ind":41.56,"m":2},"anios":{"2023":{"pj":5,"pg":3,"pe":0,"pp":2,"gf":6,"gc":5,"dif":1,"pts":9,"pct":60.0,"ind":41.93}}},
    {"r":263,"n":"Maty","e":"Solo eF","pjPes":0,"pjEf":8,"pj":8,"pg":3,"pe":3,"pp":2,"gf":11,"gc":7,"dif":4,"pts":12,"pct":50.0,"ind":35.55,"ef":{"pj":8,"pg":3,"pe":3,"pp":2,"gf":11,"gc":7,"dif":4,"pts":12,"pct":50.0,"ind":33.97,"m":2},"anios":{"2024":{"pj":7,"pg":3,"pe":3,"pp":1,"gf":10,"gc":5,"dif":5,"pts":12,"pct":57.1,"ind":34.47},"2025":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":264,"n":"Elvis Souza","e":"Solo PES","pjPes":9,"pjEf":0,"pj":9,"pg":2,"pe":4,"pp":3,"gf":9,"gc":13,"dif":-4,"pts":10,"pct":37.0,"ind":35.53,"pes":{"pj":9,"pg":2,"pe":4,"pp":3,"gf":9,"gc":13,"dif":-4,"pts":10,"pct":37.0,"ind":28.98}},
    {"r":265,"n":"Lucas Nub","e":"Solo eF","pjPes":0,"pjEf":15,"pj":15,"pg":10,"pe":2,"pp":3,"gf":31,"gc":14,"dif":17,"pts":32,"pct":71.1,"ind":35.52,"ef":{"pj":15,"pg":10,"pe":2,"pp":3,"gf":31,"gc":14,"dif":17,"pts":32,"pct":71.1,"ind":37.51,"m":2},"anios":{"2024":{"pj":15,"pg":10,"pe":2,"pp":3,"gf":31,"gc":14,"dif":17,"pts":32,"pct":71.1,"ind":34.03}}},
    {"r":266,"n":"Angel V","e":"Solo eF","pjPes":0,"pjEf":141,"pj":141,"pg":46,"pe":37,"pp":58,"gf":196,"gc":216,"dif":-20,"pts":175,"pct":41.4,"ind":35.4,"ef":{"pj":141,"pg":46,"pe":37,"pp":58,"gf":196,"gc":216,"dif":-20,"pts":175,"pct":41.4,"ind":25.86,"m":23},"anios":{"2023":{"pj":37,"pg":13,"pe":9,"pp":15,"gf":49,"gc":53,"dif":-4,"pts":48,"pct":43.2,"ind":25.31},"2024":{"pj":87,"pg":31,"pe":23,"pp":33,"gf":130,"gc":131,"dif":-1,"pts":116,"pct":44.4,"ind":27.45},"2025":{"pj":17,"pg":2,"pe":5,"pp":10,"gf":17,"gc":32,"dif":-15,"pts":11,"pct":21.6,"ind":5.72}}},
    {"r":267,"n":"Vitinho","e":"Solo eF","pjPes":0,"pjEf":35,"pj":35,"pg":14,"pe":13,"pp":8,"gf":55,"gc":40,"dif":15,"pts":55,"pct":52.4,"ind":35.37,"ef":{"pj":35,"pg":14,"pe":13,"pp":8,"gf":55,"gc":40,"dif":15,"pts":55,"pct":52.4,"ind":32.02,"m":7},"anios":{"2023":{"pj":5,"pg":3,"pe":2,"pp":0,"gf":11,"gc":3,"dif":8,"pts":11,"pct":73.3,"ind":46.06},"2024":{"pj":30,"pg":11,"pe":11,"pp":8,"gf":44,"gc":37,"dif":7,"pts":44,"pct":48.9,"ind":26.71}}},
    {"r":268,"n":"José S","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":2,"pe":0,"pp":1,"gf":5,"gc":4,"dif":1,"pts":6,"pct":66.7,"ind":35.32,"ef":{"pj":3,"pg":2,"pe":0,"pp":1,"gf":5,"gc":4,"dif":1,"pts":6,"pct":66.7,"ind":43.59,"m":2},"anios":{"2023":{"pj":3,"pg":2,"pe":0,"pp":1,"gf":5,"gc":4,"dif":1,"pts":6,"pct":66.7,"ind":44.56}}},
    {"r":269,"n":"Erik","e":"Solo eF","pjPes":0,"pjEf":29,"pj":29,"pg":14,"pe":2,"pp":13,"gf":43,"gc":41,"dif":2,"pts":44,"pct":50.6,"ind":35.28,"ef":{"pj":29,"pg":14,"pe":2,"pp":13,"gf":43,"gc":41,"dif":2,"pts":44,"pct":50.6,"ind":36.59,"m":5},"anios":{"2026":{"pj":29,"pg":14,"pe":2,"pp":13,"gf":43,"gc":41,"dif":2,"pts":44,"pct":50.6,"ind":37.97}}},
    {"r":270,"n":"Cardenas","e":"Solo eF","pjPes":0,"pjEf":5,"pj":5,"pg":3,"pe":0,"pp":2,"gf":13,"gc":9,"dif":4,"pts":9,"pct":60.0,"ind":35.17,"ef":{"pj":5,"pg":3,"pe":0,"pp":2,"gf":13,"gc":9,"dif":4,"pts":9,"pct":60.0,"ind":35.73,"m":1},"anios":{"2025":{"pj":5,"pg":3,"pe":0,"pp":2,"gf":13,"gc":9,"dif":4,"pts":9,"pct":60.0,"ind":35.87}}},
    {"r":271,"n":"Alda","e":"Solo eF","pjPes":0,"pjEf":6,"pj":6,"pg":3,"pe":1,"pp":2,"gf":8,"gc":11,"dif":-3,"pts":10,"pct":55.6,"ind":35.1,"ef":{"pj":6,"pg":3,"pe":1,"pp":2,"gf":8,"gc":11,"dif":-3,"pts":10,"pct":55.6,"ind":16.92,"m":1},"anios":{"2024":{"pj":6,"pg":3,"pe":1,"pp":2,"gf":8,"gc":11,"dif":-3,"pts":10,"pct":55.6,"ind":17.41}}},
    {"r":272,"n":"Akir","e":"Solo eF","pjPes":0,"pjEf":8,"pj":8,"pg":4,"pe":0,"pp":4,"gf":12,"gc":12,"dif":0,"pts":12,"pct":50.0,"ind":35.08,"ef":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":12,"gc":12,"dif":0,"pts":12,"pct":50.0,"ind":15.3,"m":2},"anios":{"2025":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":12,"gc":12,"dif":0,"pts":12,"pct":50.0,"ind":15.49}}},
    {"r":273,"n":"Maikel","e":"Solo eF","pjPes":0,"pjEf":8,"pj":8,"pg":4,"pe":0,"pp":4,"gf":13,"gc":16,"dif":-3,"pts":12,"pct":50.0,"ind":35.08,"ef":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":13,"gc":16,"dif":-3,"pts":12,"pct":50.0,"ind":15.3,"m":2},"anios":{"2023":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":13,"gc":16,"dif":-3,"pts":12,"pct":50.0,"ind":15.79}}},
    {"r":274,"n":"Aldemir","e":"Solo eF","pjPes":0,"pjEf":27,"pj":27,"pg":13,"pe":4,"pp":10,"gf":44,"gc":39,"dif":5,"pts":43,"pct":53.1,"ind":35.06,"ef":{"pj":27,"pg":13,"pe":4,"pp":10,"gf":44,"gc":39,"dif":5,"pts":43,"pct":53.1,"ind":25.64,"m":6},"anios":{"2023":{"pj":25,"pg":13,"pe":4,"pp":8,"gf":43,"gc":35,"dif":8,"pts":43,"pct":57.3,"ind":28.25},"2024":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":1,"gc":4,"dif":-3,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":275,"n":"RN","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":2,"pe":0,"pp":1,"gf":6,"gc":4,"dif":2,"pts":6,"pct":66.7,"ind":35.02,"ef":{"pj":3,"pg":2,"pe":0,"pp":1,"gf":6,"gc":4,"dif":2,"pts":6,"pct":66.7,"ind":55.15,"m":1},"anios":{"2026":{"pj":3,"pg":2,"pe":0,"pp":1,"gf":6,"gc":4,"dif":2,"pts":6,"pct":66.7,"ind":55.39}}},
    {"r":276,"n":"Miguel CL","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":2,"pe":0,"pp":0,"gf":3,"gc":2,"dif":1,"pts":6,"pct":100.0,"ind":34.98,"ef":{"pj":2,"pg":2,"pe":0,"pp":0,"gf":3,"gc":2,"dif":1,"pts":6,"pct":100.0,"ind":30.15,"m":2},"anios":{"2024":{"pj":2,"pg":2,"pe":0,"pp":0,"gf":3,"gc":2,"dif":1,"pts":6,"pct":100.0,"ind":30.33}}},
    {"r":277,"n":"Gabo","e":"Solo eF","pjPes":0,"pjEf":20,"pj":20,"pg":10,"pe":5,"pp":5,"gf":34,"gc":21,"dif":13,"pts":35,"pct":58.3,"ind":34.96,"ef":{"pj":20,"pg":10,"pe":5,"pp":5,"gf":34,"gc":21,"dif":13,"pts":35,"pct":58.3,"ind":18.26,"m":6},"anios":{"2025":{"pj":20,"pg":10,"pe":5,"pp":5,"gf":34,"gc":21,"dif":13,"pts":35,"pct":58.3,"ind":18.41}}},
    {"r":278,"n":"GabyGol","e":"Solo eF","pjPes":0,"pjEf":24,"pj":24,"pg":12,"pe":2,"pp":10,"gf":35,"gc":30,"dif":5,"pts":38,"pct":52.8,"ind":34.87,"ef":{"pj":24,"pg":12,"pe":2,"pp":10,"gf":35,"gc":30,"dif":5,"pts":38,"pct":52.8,"ind":28.4,"m":2},"anios":{"2024":{"pj":24,"pg":12,"pe":2,"pp":10,"gf":35,"gc":30,"dif":5,"pts":38,"pct":52.8,"ind":26.56}}},
    {"r":279,"n":"Alex Lima","e":"Solo eF","pjPes":0,"pjEf":28,"pj":28,"pg":12,"pe":7,"pp":9,"gf":28,"gc":21,"dif":7,"pts":43,"pct":51.2,"ind":34.73,"ef":{"pj":28,"pg":12,"pe":7,"pp":9,"gf":28,"gc":21,"dif":7,"pts":43,"pct":51.2,"ind":25.65,"m":5},"anios":{"2023":{"pj":28,"pg":12,"pe":7,"pp":9,"gf":28,"gc":21,"dif":7,"pts":43,"pct":51.2,"ind":26.99}}},
    {"r":280,"n":"Suricato","e":"Solo eF","pjPes":0,"pjEf":4,"pj":4,"pg":2,"pe":1,"pp":1,"gf":7,"gc":5,"dif":2,"pts":7,"pct":58.3,"ind":34.66,"ef":{"pj":4,"pg":2,"pe":1,"pp":1,"gf":7,"gc":5,"dif":2,"pts":7,"pct":58.3,"ind":35.18,"m":2},"anios":{"2025":{"pj":4,"pg":2,"pe":1,"pp":1,"gf":7,"gc":5,"dif":2,"pts":7,"pct":58.3,"ind":35.29}}},
    {"r":281,"n":"Hector Gauto","e":"Solo eF","pjPes":0,"pjEf":4,"pj":4,"pg":2,"pe":1,"pp":1,"gf":12,"gc":4,"dif":8,"pts":7,"pct":58.3,"ind":34.6,"ef":{"pj":4,"pg":2,"pe":1,"pp":1,"gf":12,"gc":4,"dif":8,"pts":7,"pct":58.3,"ind":17.68,"m":1},"anios":{"2023":{"pj":4,"pg":2,"pe":1,"pp":1,"gf":12,"gc":4,"dif":8,"pts":7,"pct":58.3,"ind":17.96}}},
    {"r":282,"n":"Weverton","e":"Solo eF","pjPes":0,"pjEf":4,"pj":4,"pg":2,"pe":1,"pp":1,"gf":7,"gc":8,"dif":-1,"pts":7,"pct":58.3,"ind":34.6,"ef":{"pj":4,"pg":2,"pe":1,"pp":1,"gf":7,"gc":8,"dif":-1,"pts":7,"pct":58.3,"ind":17.68,"m":1},"anios":{"2025":{"pj":4,"pg":2,"pe":1,"pp":1,"gf":7,"gc":8,"dif":-1,"pts":7,"pct":58.3,"ind":17.79}}},
    {"r":283,"n":"Yonathan","e":"Solo eF","pjPes":0,"pjEf":4,"pj":4,"pg":2,"pe":1,"pp":1,"gf":6,"gc":4,"dif":2,"pts":7,"pct":58.3,"ind":34.6,"ef":{"pj":4,"pg":2,"pe":1,"pp":1,"gf":6,"gc":4,"dif":2,"pts":7,"pct":58.3,"ind":29.34,"m":1},"anios":{"2025":{"pj":4,"pg":2,"pe":1,"pp":1,"gf":6,"gc":4,"dif":2,"pts":7,"pct":58.3,"ind":29.45}}},
    {"r":284,"n":"Poder","e":"Solo eF","pjPes":0,"pjEf":58,"pj":58,"pg":24,"pe":9,"pp":25,"gf":80,"gc":78,"dif":2,"pts":81,"pct":46.6,"ind":34.33,"ef":{"pj":58,"pg":24,"pe":9,"pp":25,"gf":80,"gc":78,"dif":2,"pts":81,"pct":46.6,"ind":31.29,"m":6},"anios":{"2024":{"pj":58,"pg":24,"pe":9,"pp":25,"gf":80,"gc":78,"dif":2,"pts":81,"pct":46.6,"ind":30.48}}},
    {"r":285,"n":"ICON","e":"Solo eF","pjPes":0,"pjEf":29,"pj":29,"pg":12,"pe":6,"pp":11,"gf":43,"gc":40,"dif":3,"pts":42,"pct":48.3,"ind":34.27,"ef":{"pj":29,"pg":12,"pe":6,"pp":11,"gf":43,"gc":40,"dif":3,"pts":42,"pct":48.3,"ind":21.32,"m":10},"anios":{"2024":{"pj":24,"pg":11,"pe":4,"pp":9,"gf":38,"gc":33,"dif":5,"pts":37,"pct":51.4,"ind":21.54},"2025":{"pj":5,"pg":1,"pe":2,"pp":2,"gf":5,"gc":7,"dif":-2,"pts":5,"pct":33.3,"ind":10.06}}},
    {"r":286,"n":"Charles Arturo","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":1,"pe":0,"pp":0,"gf":11,"gc":1,"dif":10,"pts":3,"pct":100.0,"ind":34.21,"ef":{"pj":1,"pg":1,"pe":0,"pp":0,"gf":11,"gc":1,"dif":10,"pts":3,"pct":100.0,"ind":65.08,"m":1},"anios":{"2026":{"pj":1,"pg":1,"pe":0,"pp":0,"gf":11,"gc":1,"dif":10,"pts":3,"pct":100.0,"ind":65.2}}},
    {"r":287,"n":"Kaio","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":1,"pe":0,"pp":0,"gf":8,"gc":3,"dif":5,"pts":3,"pct":100.0,"ind":34.21,"ef":{"pj":1,"pg":1,"pe":0,"pp":0,"gf":8,"gc":3,"dif":5,"pts":3,"pct":100.0,"ind":65.08,"m":1},"anios":{"2026":{"pj":1,"pg":1,"pe":0,"pp":0,"gf":8,"gc":3,"dif":5,"pts":3,"pct":100.0,"ind":65.2}}},
    {"r":288,"n":"Maty G","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":1,"pe":0,"pp":0,"gf":1,"gc":0,"dif":1,"pts":3,"pct":100.0,"ind":34.21,"ef":{"pj":1,"pg":1,"pe":0,"pp":0,"gf":1,"gc":0,"dif":1,"pts":3,"pct":100.0,"ind":65.08,"m":1},"anios":{"2025":{"pj":1,"pg":1,"pe":0,"pp":0,"gf":1,"gc":0,"dif":1,"pts":3,"pct":100.0,"ind":65.12}}},
    {"r":289,"n":"Vt7","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":1,"pe":0,"pp":0,"gf":3,"gc":1,"dif":2,"pts":3,"pct":100.0,"ind":34.21,"ef":{"pj":1,"pg":1,"pe":0,"pp":0,"gf":3,"gc":1,"dif":2,"pts":3,"pct":100.0,"ind":65.08,"m":1},"anios":{"2025":{"pj":1,"pg":1,"pe":0,"pp":0,"gf":3,"gc":1,"dif":2,"pts":3,"pct":100.0,"ind":65.12}}},
    {"r":290,"n":"Well","e":"Solo eF","pjPes":0,"pjEf":6,"pj":6,"pg":2,"pe":2,"pp":2,"gf":7,"gc":6,"dif":1,"pts":8,"pct":44.4,"ind":34.17,"ef":{"pj":6,"pg":2,"pe":2,"pp":2,"gf":7,"gc":6,"dif":1,"pts":8,"pct":44.4,"ind":13.54,"m":2},"anios":{"2024":{"pj":6,"pg":2,"pe":2,"pp":2,"gf":7,"gc":6,"dif":1,"pts":8,"pct":44.4,"ind":13.77}}},
    {"r":291,"n":"LZINN","e":"Solo eF","pjPes":0,"pjEf":12,"pj":12,"pg":7,"pe":1,"pp":4,"gf":24,"gc":12,"dif":12,"pts":22,"pct":61.1,"ind":34.15,"ef":{"pj":12,"pg":7,"pe":1,"pp":4,"gf":24,"gc":12,"dif":12,"pts":22,"pct":61.1,"ind":30.49,"m":4},"anios":{"2024":{"pj":12,"pg":7,"pe":1,"pp":4,"gf":24,"gc":12,"dif":12,"pts":22,"pct":61.1,"ind":28.38}}},
    {"r":292,"n":"Kevinho","e":"Solo eF","pjPes":0,"pjEf":5,"pj":5,"pg":2,"pe":1,"pp":2,"gf":13,"gc":7,"dif":6,"pts":7,"pct":46.7,"ind":34.15,"ef":{"pj":5,"pg":2,"pe":1,"pp":2,"gf":13,"gc":7,"dif":6,"pts":7,"pct":46.7,"ind":25.84,"m":2},"anios":{"2025":{"pj":5,"pg":2,"pe":1,"pp":2,"gf":13,"gc":7,"dif":6,"pts":7,"pct":46.7,"ind":25.95}}},
    {"r":293,"n":"Theuzin","e":"Solo eF","pjPes":0,"pjEf":24,"pj":24,"pg":10,"pe":3,"pp":11,"gf":28,"gc":26,"dif":2,"pts":33,"pct":45.8,"ind":34.06,"ef":{"pj":24,"pg":10,"pe":3,"pp":11,"gf":28,"gc":26,"dif":2,"pts":33,"pct":45.8,"ind":37.88,"m":7},"anios":{"2024":{"pj":8,"pg":4,"pe":1,"pp":3,"gf":10,"gc":6,"dif":4,"pts":13,"pct":54.2,"ind":41.96},"2025":{"pj":16,"pg":6,"pe":2,"pp":8,"gf":18,"gc":20,"dif":-2,"pts":20,"pct":41.7,"ind":30.52}}},
    {"r":294,"n":"Ruddy","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":1,"pe":1,"pp":1,"gf":4,"gc":4,"dif":0,"pts":4,"pct":44.4,"ind":34.01,"ef":{"pj":3,"pg":1,"pe":1,"pp":1,"gf":4,"gc":4,"dif":0,"pts":4,"pct":44.4,"ind":36.77,"m":1},"anios":{"2024":{"pj":3,"pg":1,"pe":1,"pp":1,"gf":4,"gc":4,"dif":0,"pts":4,"pct":44.4,"ind":30.22}}},
    {"r":295,"n":"Gbr","e":"Solo eF","pjPes":0,"pjEf":10,"pj":10,"pg":6,"pe":1,"pp":3,"gf":22,"gc":11,"dif":11,"pts":19,"pct":63.3,"ind":33.99,"ef":{"pj":10,"pg":6,"pe":1,"pp":3,"gf":22,"gc":11,"dif":11,"pts":19,"pct":63.3,"ind":33.03,"m":2},"anios":{"2025":{"pj":10,"pg":6,"pe":1,"pp":3,"gf":22,"gc":11,"dif":11,"pts":19,"pct":63.3,"ind":33.13}}},
    {"r":296,"n":"Erick Alencar","e":"Solo eF","pjPes":0,"pjEf":14,"pj":14,"pg":8,"pe":1,"pp":5,"gf":18,"gc":5,"dif":13,"pts":25,"pct":59.5,"ind":33.94,"ef":{"pj":14,"pg":8,"pe":1,"pp":5,"gf":18,"gc":5,"dif":13,"pts":25,"pct":59.5,"ind":22.25,"m":4},"anios":{"2025":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":1,"gc":0,"dif":1,"pts":0,"pct":0.0,"ind":0.0},"2026":{"pj":12,"pg":8,"pe":1,"pp":3,"gf":17,"gc":5,"dif":12,"pts":25,"pct":69.4,"ind":28.03}}},
    {"r":297,"n":"Sagaz","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":1,"pe":0,"pp":0,"gf":1,"gc":0,"dif":1,"pts":3,"pct":100.0,"ind":33.73,"ef":{"pj":1,"pg":1,"pe":0,"pp":0,"gf":1,"gc":0,"dif":1,"pts":3,"pct":100.0,"ind":30.08,"m":1},"anios":{"2023":{"pj":1,"pg":1,"pe":0,"pp":0,"gf":1,"gc":0,"dif":1,"pts":3,"pct":100.0,"ind":30.2}}},
    {"r":298,"n":"Lucas S","e":"Solo eF","pjPes":0,"pjEf":6,"pj":6,"pg":1,"pe":4,"pp":1,"gf":6,"gc":8,"dif":-2,"pts":7,"pct":38.9,"ind":33.71,"ef":{"pj":6,"pg":1,"pe":4,"pp":1,"gf":6,"gc":8,"dif":-2,"pts":7,"pct":38.9,"ind":11.84,"m":3},"anios":{"2024":{"pj":6,"pg":1,"pe":4,"pp":1,"gf":6,"gc":8,"dif":-2,"pts":7,"pct":38.9,"ind":12.05}}},
    {"r":299,"n":"Lucas Felix","e":"Solo eF","pjPes":0,"pjEf":11,"pj":11,"pg":6,"pe":2,"pp":3,"gf":17,"gc":12,"dif":5,"pts":20,"pct":60.6,"ind":33.68,"ef":{"pj":11,"pg":6,"pe":2,"pp":3,"gf":17,"gc":12,"dif":5,"pts":20,"pct":60.6,"ind":18.62,"m":3},"anios":{"2023":{"pj":11,"pg":6,"pe":2,"pp":3,"gf":17,"gc":12,"dif":5,"pts":20,"pct":60.6,"ind":19.23}}},
    {"r":300,"n":"AlephCSS","e":"Solo eF","pjPes":0,"pjEf":24,"pj":24,"pg":11,"pe":2,"pp":11,"gf":27,"gc":23,"dif":4,"pts":35,"pct":48.6,"ind":33.67,"ef":{"pj":24,"pg":11,"pe":2,"pp":11,"gf":27,"gc":23,"dif":4,"pts":35,"pct":48.6,"ind":24.09,"m":7},"anios":{"2025":{"pj":17,"pg":8,"pe":2,"pp":7,"gf":20,"gc":13,"dif":7,"pts":26,"pct":51.0,"ind":15.83},"2026":{"pj":7,"pg":3,"pe":0,"pp":4,"gf":7,"gc":10,"dif":-3,"pts":9,"pct":42.9,"ind":30.79}}},
    {"r":301,"n":"Mathias","e":"Solo eF","pjPes":0,"pjEf":14,"pj":14,"pg":8,"pe":0,"pp":6,"gf":25,"gc":18,"dif":7,"pts":24,"pct":57.1,"ind":33.56,"ef":{"pj":14,"pg":8,"pe":0,"pp":6,"gf":25,"gc":18,"dif":7,"pts":24,"pct":57.1,"ind":38.57,"m":4},"anios":{"2024":{"pj":6,"pg":4,"pe":0,"pp":2,"gf":14,"gc":6,"dif":8,"pts":12,"pct":66.7,"ind":39.41},"2025":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":11,"gc":12,"dif":-1,"pts":12,"pct":50.0,"ind":32.24}}},
    {"r":302,"n":"Jafet","e":"Solo PES","pjPes":17,"pjEf":0,"pj":17,"pg":4,"pe":3,"pp":10,"gf":24,"gc":32,"dif":-8,"pts":15,"pct":29.4,"ind":33.55,"pes":{"pj":17,"pg":4,"pe":3,"pp":10,"gf":24,"gc":32,"dif":-8,"pts":15,"pct":29.4,"ind":26.78}},
    {"r":303,"n":"Barba Ruiva","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":1,"pe":1,"pp":1,"gf":4,"gc":3,"dif":1,"pts":4,"pct":44.4,"ind":33.54,"ef":{"pj":3,"pg":1,"pe":1,"pp":1,"gf":4,"gc":3,"dif":1,"pts":4,"pct":44.4,"ind":13.43,"m":2},"anios":{"2024":{"pj":3,"pg":1,"pe":1,"pp":1,"gf":4,"gc":3,"dif":1,"pts":4,"pct":44.4,"ind":13.55}}},
    {"r":304,"n":"Ferney","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":1,"pe":1,"pp":1,"gf":2,"gc":5,"dif":-3,"pts":4,"pct":44.4,"ind":33.54,"ef":{"pj":3,"pg":1,"pe":1,"pp":1,"gf":2,"gc":5,"dif":-3,"pts":4,"pct":44.4,"ind":13.43,"m":1},"anios":{"2024":{"pj":3,"pg":1,"pe":1,"pp":1,"gf":2,"gc":5,"dif":-3,"pts":4,"pct":44.4,"ind":13.55}}},
    {"r":305,"n":"Marcos M","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":1,"pe":1,"pp":1,"gf":3,"gc":3,"dif":0,"pts":4,"pct":44.4,"ind":33.54,"ef":{"pj":3,"pg":1,"pe":1,"pp":1,"gf":3,"gc":3,"dif":0,"pts":4,"pct":44.4,"ind":13.43,"m":2},"anios":{"2023":{"pj":3,"pg":1,"pe":1,"pp":1,"gf":3,"gc":3,"dif":0,"pts":4,"pct":44.4,"ind":13.6}}},
    {"r":306,"n":"Pepsi","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":1,"pe":1,"pp":1,"gf":3,"gc":3,"dif":0,"pts":4,"pct":44.4,"ind":33.54,"ef":{"pj":3,"pg":1,"pe":1,"pp":1,"gf":3,"gc":3,"dif":0,"pts":4,"pct":44.4,"ind":13.43,"m":1},"anios":{"2024":{"pj":3,"pg":1,"pe":1,"pp":1,"gf":3,"gc":3,"dif":0,"pts":4,"pct":44.4,"ind":13.55}}},
    {"r":307,"n":"Elkin","e":"Solo eF","pjPes":0,"pjEf":16,"pj":16,"pg":8,"pe":1,"pp":7,"gf":22,"gc":29,"dif":-7,"pts":25,"pct":52.1,"ind":33.42,"ef":{"pj":16,"pg":8,"pe":1,"pp":7,"gf":22,"gc":29,"dif":-7,"pts":25,"pct":52.1,"ind":16.19,"m":6},"anios":{"2024":{"pj":4,"pg":3,"pe":0,"pp":1,"gf":4,"gc":2,"dif":2,"pts":9,"pct":75.0,"ind":22.99},"2025":{"pj":12,"pg":5,"pe":1,"pp":6,"gf":18,"gc":27,"dif":-9,"pts":16,"pct":44.4,"ind":13.57}}},
    {"r":308,"n":"Alexsandre","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":1,"pe":0,"pp":1,"gf":2,"gc":2,"dif":0,"pts":3,"pct":50.0,"ind":33.42,"ef":{"pj":2,"pg":1,"pe":0,"pp":1,"gf":2,"gc":2,"dif":0,"pts":3,"pct":50.0,"ind":15.08,"m":1},"anios":{"2023":{"pj":2,"pg":1,"pe":0,"pp":1,"gf":2,"gc":2,"dif":0,"pts":3,"pct":50.0,"ind":15.2}}},
    {"r":309,"n":"Jfc","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":1,"pe":0,"pp":1,"gf":1,"gc":3,"dif":-2,"pts":3,"pct":50.0,"ind":33.42,"ef":{"pj":2,"pg":1,"pe":0,"pp":1,"gf":1,"gc":3,"dif":-2,"pts":3,"pct":50.0,"ind":15.08,"m":1},"anios":{"2026":{"pj":2,"pg":1,"pe":0,"pp":1,"gf":1,"gc":3,"dif":-2,"pts":3,"pct":50.0,"ind":15.2}}},
    {"r":310,"n":"Luchito","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":1,"pe":0,"pp":1,"gf":6,"gc":3,"dif":3,"pts":3,"pct":50.0,"ind":33.42,"ef":{"pj":2,"pg":1,"pe":0,"pp":1,"gf":6,"gc":3,"dif":3,"pts":3,"pct":50.0,"ind":15.08,"m":1},"anios":{"2024":{"pj":2,"pg":1,"pe":0,"pp":1,"gf":6,"gc":3,"dif":3,"pts":3,"pct":50.0,"ind":15.36}}},
    {"r":311,"n":"Saxofonista","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":1,"pe":0,"pp":1,"gf":3,"gc":3,"dif":0,"pts":3,"pct":50.0,"ind":33.42,"ef":{"pj":2,"pg":1,"pe":0,"pp":1,"gf":3,"gc":3,"dif":0,"pts":3,"pct":50.0,"ind":15.08,"m":1},"anios":{"2026":{"pj":2,"pg":1,"pe":0,"pp":1,"gf":3,"gc":3,"dif":0,"pts":3,"pct":50.0,"ind":15.2}}},
    {"r":312,"n":"Kevin Gamer","e":"Solo eF","pjPes":0,"pjEf":10,"pj":10,"pg":6,"pe":1,"pp":3,"gf":15,"gc":12,"dif":3,"pts":19,"pct":63.3,"ind":33.41,"ef":{"pj":10,"pg":6,"pe":1,"pp":3,"gf":15,"gc":12,"dif":3,"pts":19,"pct":63.3,"ind":23.24,"m":2},"anios":{"2023":{"pj":10,"pg":6,"pe":1,"pp":3,"gf":15,"gc":12,"dif":3,"pts":19,"pct":63.3,"ind":23.61}}},
    {"r":313,"n":"Inmortal","e":"Solo eF","pjPes":0,"pjEf":20,"pj":20,"pg":9,"pe":1,"pp":10,"gf":30,"gc":26,"dif":4,"pts":28,"pct":46.7,"ind":33.35,"ef":{"pj":20,"pg":9,"pe":1,"pp":10,"gf":30,"gc":26,"dif":4,"pts":28,"pct":46.7,"ind":14.67,"m":5},"anios":{"2023":{"pj":12,"pg":5,"pe":1,"pp":6,"gf":14,"gc":10,"dif":4,"pts":16,"pct":44.4,"ind":14.24},"2024":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":16,"gc":16,"dif":0,"pts":12,"pct":50.0,"ind":15.66}}},
    {"r":314,"n":"Caio","e":"Solo eF","pjPes":0,"pjEf":25,"pj":25,"pg":10,"pe":3,"pp":12,"gf":40,"gc":42,"dif":-2,"pts":33,"pct":44.0,"ind":33.28,"ef":{"pj":25,"pg":10,"pe":3,"pp":12,"gf":40,"gc":42,"dif":-2,"pts":33,"pct":44.0,"ind":13.96,"m":7},"anios":{"2024":{"pj":24,"pg":10,"pe":3,"pp":11,"gf":39,"gc":40,"dif":-1,"pts":33,"pct":45.8,"ind":15.79},"2026":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":315,"n":"Jean Correa","e":"Solo PES","pjPes":3,"pjEf":0,"pj":3,"pg":0,"pe":1,"pp":2,"gf":0,"gc":6,"dif":-6,"pts":1,"pct":11.1,"ind":33.27,"pes":{"pj":3,"pg":0,"pe":1,"pp":2,"gf":0,"gc":6,"dif":-6,"pts":1,"pct":11.1,"ind":27.05}},
    {"r":316,"n":"Marcelino","e":"Solo eF","pjPes":0,"pjEf":14,"pj":14,"pg":6,"pe":3,"pp":5,"gf":22,"gc":19,"dif":3,"pts":21,"pct":50.0,"ind":33.21,"ef":{"pj":14,"pg":6,"pe":3,"pp":5,"gf":22,"gc":19,"dif":3,"pts":21,"pct":50.0,"ind":30.63,"m":3},"anios":{"2026":{"pj":14,"pg":6,"pe":3,"pp":5,"gf":22,"gc":19,"dif":3,"pts":21,"pct":50.0,"ind":31.27}}},
    {"r":317,"n":"Roney","e":"Solo eF","pjPes":0,"pjEf":46,"pj":46,"pg":21,"pe":8,"pp":17,"gf":87,"gc":83,"dif":4,"pts":71,"pct":51.4,"ind":33.01,"ef":{"pj":46,"pg":21,"pe":8,"pp":17,"gf":87,"gc":83,"dif":4,"pts":71,"pct":51.4,"ind":32.27,"m":7},"anios":{"2026":{"pj":46,"pg":21,"pe":8,"pp":17,"gf":87,"gc":83,"dif":4,"pts":71,"pct":51.4,"ind":34.34}}},
    {"r":318,"n":"Alessandro","e":"Solo eF","pjPes":0,"pjEf":67,"pj":67,"pg":21,"pe":24,"pp":22,"gf":91,"gc":89,"dif":2,"pts":87,"pct":43.3,"ind":32.99,"ef":{"pj":67,"pg":21,"pe":24,"pp":22,"gf":91,"gc":89,"dif":2,"pts":87,"pct":43.3,"ind":27.52,"m":7},"anios":{"2023":{"pj":65,"pg":21,"pe":22,"pp":22,"gf":90,"gc":88,"dif":2,"pts":85,"pct":43.6,"ind":31.23},"2024":{"pj":2,"pg":0,"pe":2,"pp":0,"gf":1,"gc":1,"dif":0,"pts":2,"pct":33.3,"ind":10.11}}},
    {"r":319,"n":"Gustavo","e":"Solo eF","pjPes":0,"pjEf":25,"pj":25,"pg":8,"pe":7,"pp":10,"gf":36,"gc":40,"dif":-4,"pts":31,"pct":41.3,"ind":32.94,"ef":{"pj":25,"pg":8,"pe":7,"pp":10,"gf":36,"gc":40,"dif":-4,"pts":31,"pct":41.3,"ind":29.45,"m":5},"anios":{"2026":{"pj":25,"pg":8,"pe":7,"pp":10,"gf":36,"gc":40,"dif":-4,"pts":31,"pct":41.3,"ind":30.46}}},
    {"r":320,"n":"Barbara","e":"PES + eF","pjPes":12,"pjEf":38,"pj":50,"pg":20,"pe":9,"pp":21,"gf":32,"gc":55,"dif":-23,"pts":69,"pct":46.0,"ind":32.93,"pes":{"pj":12,"pg":6,"pe":1,"pp":5,"gf":15,"gc":15,"dif":0,"pts":19,"pct":52.8,"ind":38.13},"ef":{"pj":38,"pg":14,"pe":8,"pp":16,"gf":17,"gc":40,"dif":-23,"pts":50,"pct":43.9,"ind":25.83,"m":7},"anios":{"2023":{"pj":34,"pg":14,"pe":7,"pp":13,"gf":15,"gc":33,"dif":-18,"pts":49,"pct":48.0,"ind":33.2},"2025":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0},"2026":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":2,"gc":6,"dif":-4,"pts":1,"pct":16.7,"ind":4.92}}},
    {"r":321,"n":"Michael","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":2,"pp":0,"gf":3,"gc":3,"dif":0,"pts":2,"pct":33.3,"ind":32.9,"ef":{"pj":2,"pg":0,"pe":2,"pp":0,"gf":3,"gc":3,"dif":0,"pts":2,"pct":33.3,"ind":21.72,"m":2},"anios":{"2023":{"pj":2,"pg":0,"pe":2,"pp":0,"gf":3,"gc":3,"dif":0,"pts":2,"pct":33.3,"ind":21.8}}},
    {"r":322,"n":"Pato Batera","e":"Solo eF","pjPes":0,"pjEf":24,"pj":24,"pg":10,"pe":0,"pp":14,"gf":36,"gc":36,"dif":0,"pts":30,"pct":41.7,"ind":32.67,"ef":{"pj":24,"pg":10,"pe":0,"pp":14,"gf":36,"gc":36,"dif":0,"pts":30,"pct":41.7,"ind":13.11,"m":8},"anios":{"2023":{"pj":14,"pg":6,"pe":0,"pp":8,"gf":23,"gc":24,"dif":-1,"pts":18,"pct":42.9,"ind":13.74},"2024":{"pj":10,"pg":4,"pe":0,"pp":6,"gf":13,"gc":12,"dif":1,"pts":12,"pct":40.0,"ind":12.55}}},
    {"r":323,"n":"Patzuken","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":1,"pp":0,"gf":0,"gc":0,"dif":0,"pts":1,"pct":33.3,"ind":32.66,"ef":{"pj":1,"pg":0,"pe":1,"pp":0,"gf":0,"gc":0,"dif":0,"pts":1,"pct":33.3,"ind":21.69,"m":1},"anios":{"2026":{"pj":1,"pg":0,"pe":1,"pp":0,"gf":0,"gc":0,"dif":0,"pts":1,"pct":33.3,"ind":21.73}}},
    {"r":324,"n":"Theu","e":"Solo eF","pjPes":0,"pjEf":9,"pj":9,"pg":4,"pe":3,"pp":2,"gf":14,"gc":13,"dif":1,"pts":15,"pct":55.6,"ind":32.58,"ef":{"pj":9,"pg":4,"pe":3,"pp":2,"gf":14,"gc":13,"dif":1,"pts":15,"pct":55.6,"ind":34.43,"m":4},"anios":{"2026":{"pj":9,"pg":4,"pe":3,"pp":2,"gf":14,"gc":13,"dif":1,"pts":15,"pct":55.6,"ind":34.65}}},
    {"r":325,"n":"Dantas","e":"Solo eF","pjPes":0,"pjEf":14,"pj":14,"pg":5,"pe":2,"pp":7,"gf":22,"gc":25,"dif":-3,"pts":17,"pct":40.5,"ind":32.51,"ef":{"pj":14,"pg":5,"pe":2,"pp":7,"gf":22,"gc":25,"dif":-3,"pts":17,"pct":40.5,"ind":47.5,"m":5},"anios":{"2023":{"pj":6,"pg":2,"pe":1,"pp":3,"gf":6,"gc":7,"dif":-1,"pts":7,"pct":38.9,"ind":46.98},"2024":{"pj":8,"pg":3,"pe":1,"pp":4,"gf":16,"gc":18,"dif":-2,"pts":10,"pct":41.7,"ind":38.09}}},
    {"r":326,"n":"Andres Luis","e":"Solo eF","pjPes":0,"pjEf":10,"pj":10,"pg":5,"pe":3,"pp":2,"gf":20,"gc":12,"dif":8,"pts":18,"pct":60.0,"ind":32.43,"ef":{"pj":10,"pg":5,"pe":3,"pp":2,"gf":20,"gc":12,"dif":8,"pts":18,"pct":60.0,"ind":32.85,"m":1},"anios":{"2024":{"pj":10,"pg":5,"pe":3,"pp":2,"gf":20,"gc":12,"dif":8,"pts":18,"pct":60.0,"ind":29.04}}},
    {"r":327,"n":"TSKINNG","e":"Solo eF","pjPes":0,"pjEf":17,"pj":17,"pg":6,"pe":4,"pp":7,"gf":22,"gc":23,"dif":-1,"pts":22,"pct":43.1,"ind":32.37,"ef":{"pj":17,"pg":6,"pe":4,"pp":7,"gf":22,"gc":23,"dif":-1,"pts":22,"pct":43.1,"ind":25.13,"m":5},"anios":{"2024":{"pj":17,"pg":6,"pe":4,"pp":7,"gf":22,"gc":23,"dif":-1,"pts":22,"pct":43.1,"ind":22.91}}},
    {"r":328,"n":"Kendall","e":"Solo eF","pjPes":0,"pjEf":48,"pj":48,"pg":20,"pe":6,"pp":22,"gf":91,"gc":104,"dif":-13,"pts":66,"pct":45.8,"ind":32.37,"ef":{"pj":48,"pg":20,"pe":6,"pp":22,"gf":91,"gc":104,"dif":-13,"pts":66,"pct":45.8,"ind":26.95,"m":9},"anios":{"2023":{"pj":47,"pg":20,"pe":5,"pp":22,"gf":90,"gc":103,"dif":-13,"pts":65,"pct":46.1,"ind":29.22},"2024":{"pj":1,"pg":0,"pe":1,"pp":0,"gf":1,"gc":1,"dif":0,"pts":1,"pct":33.3,"ind":10.05}}},
    {"r":329,"n":"TADALA7","e":"Solo eF","pjPes":0,"pjEf":42,"pj":42,"pg":18,"pe":4,"pp":20,"gf":60,"gc":75,"dif":-15,"pts":58,"pct":46.0,"ind":32.25,"ef":{"pj":42,"pg":18,"pe":4,"pp":20,"gf":60,"gc":75,"dif":-15,"pts":58,"pct":46.0,"ind":29.27,"m":7},"anios":{"2024":{"pj":36,"pg":17,"pe":3,"pp":16,"gf":53,"gc":58,"dif":-5,"pts":54,"pct":50.0,"ind":28.6},"2025":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":5,"dif":-4,"pts":0,"pct":0.0,"ind":0.0},"2026":{"pj":5,"pg":1,"pe":1,"pp":3,"gf":6,"gc":12,"dif":-6,"pts":4,"pct":26.7,"ind":7.69}}},
    {"r":330,"n":"Steven Seagal","e":"Solo eF","pjPes":0,"pjEf":7,"pj":7,"pg":4,"pe":0,"pp":3,"gf":12,"gc":11,"dif":1,"pts":12,"pct":57.1,"ind":32.14,"ef":{"pj":7,"pg":4,"pe":0,"pp":3,"gf":12,"gc":11,"dif":1,"pts":12,"pct":57.1,"ind":17.38,"m":2},"anios":{"2024":{"pj":7,"pg":4,"pe":0,"pp":3,"gf":12,"gc":11,"dif":1,"pts":12,"pct":57.1,"ind":17.53}}},
    {"r":331,"n":"Isaac M","e":"Solo eF","pjPes":0,"pjEf":13,"pj":13,"pg":5,"pe":2,"pp":6,"gf":11,"gc":7,"dif":4,"pts":17,"pct":43.6,"ind":32.03,"ef":{"pj":13,"pg":5,"pe":2,"pp":6,"gf":11,"gc":7,"dif":4,"pts":17,"pct":43.6,"ind":13.47,"m":3},"anios":{"2024":{"pj":13,"pg":5,"pe":2,"pp":6,"gf":11,"gc":7,"dif":4,"pts":17,"pct":43.6,"ind":13.86}}},
    {"r":332,"n":"Bermudez","e":"Solo eF","pjPes":0,"pjEf":14,"pj":14,"pg":5,"pe":3,"pp":6,"gf":22,"gc":22,"dif":0,"pts":18,"pct":42.9,"ind":32.02,"ef":{"pj":14,"pg":5,"pe":3,"pp":6,"gf":22,"gc":22,"dif":0,"pts":18,"pct":42.9,"ind":13.28,"m":2},"anios":{"2024":{"pj":14,"pg":5,"pe":3,"pp":6,"gf":22,"gc":22,"dif":0,"pts":18,"pct":42.9,"ind":13.89}}},
    {"r":333,"n":"Ryan","e":"Solo eF","pjPes":0,"pjEf":15,"pj":15,"pg":6,"pe":1,"pp":8,"gf":21,"gc":25,"dif":-4,"pts":19,"pct":42.2,"ind":32.02,"ef":{"pj":15,"pg":6,"pe":1,"pp":8,"gf":21,"gc":25,"dif":-4,"pts":19,"pct":42.2,"ind":13.07,"m":5},"anios":{"2023":{"pj":12,"pg":6,"pe":1,"pp":5,"gf":20,"gc":19,"dif":1,"pts":19,"pct":52.8,"ind":17.09},"2024":{"pj":3,"pg":0,"pe":0,"pp":3,"gf":1,"gc":6,"dif":-5,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":334,"n":"Sayan","e":"Solo eF","pjPes":0,"pjEf":35,"pj":35,"pg":13,"pe":8,"pp":14,"gf":57,"gc":56,"dif":1,"pts":47,"pct":44.8,"ind":31.98,"ef":{"pj":35,"pg":13,"pe":8,"pp":14,"gf":57,"gc":56,"dif":1,"pts":47,"pct":44.8,"ind":30.28,"m":12},"anios":{"2024":{"pj":11,"pg":3,"pe":2,"pp":6,"gf":18,"gc":22,"dif":-4,"pts":11,"pct":33.3,"ind":10.08},"2025":{"pj":24,"pg":10,"pe":6,"pp":8,"gf":39,"gc":34,"dif":5,"pts":36,"pct":50.0,"ind":40.15}}},
    {"r":335,"n":"Pedrin","e":"Solo eF","pjPes":0,"pjEf":9,"pj":9,"pg":5,"pe":0,"pp":4,"gf":17,"gc":12,"dif":5,"pts":15,"pct":55.6,"ind":31.93,"ef":{"pj":9,"pg":5,"pe":0,"pp":4,"gf":17,"gc":12,"dif":5,"pts":15,"pct":55.6,"ind":16.85,"m":2},"anios":{"2024":{"pj":9,"pg":5,"pe":0,"pp":4,"gf":17,"gc":12,"dif":5,"pts":15,"pct":55.6,"ind":17.07}}},
    {"r":336,"n":"Guille","e":"Solo eF","pjPes":0,"pjEf":29,"pj":29,"pg":9,"pe":5,"pp":15,"gf":52,"gc":66,"dif":-14,"pts":32,"pct":36.8,"ind":31.91,"ef":{"pj":29,"pg":9,"pe":5,"pp":15,"gf":52,"gc":66,"dif":-14,"pts":32,"pct":36.8,"ind":25.62,"m":9},"anios":{"2023":{"pj":21,"pg":8,"pe":4,"pp":9,"gf":47,"gc":54,"dif":-7,"pts":28,"pct":44.4,"ind":23.51},"2024":{"pj":8,"pg":1,"pe":1,"pp":6,"gf":5,"gc":12,"dif":-7,"pts":4,"pct":16.7,"ind":29.47}}},
    {"r":337,"n":"Joss","e":"Solo eF","pjPes":0,"pjEf":8,"pj":8,"pg":4,"pe":0,"pp":4,"gf":14,"gc":13,"dif":1,"pts":12,"pct":50.0,"ind":31.82,"ef":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":14,"gc":13,"dif":1,"pts":12,"pct":50.0,"ind":26.9,"m":1},"anios":{"2025":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":14,"gc":13,"dif":1,"pts":12,"pct":50.0,"ind":26.89}}},
    {"r":338,"n":"Malvadeza","e":"Solo eF","pjPes":0,"pjEf":8,"pj":8,"pg":4,"pe":0,"pp":4,"gf":14,"gc":14,"dif":0,"pts":12,"pct":50.0,"ind":31.82,"ef":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":14,"gc":14,"dif":0,"pts":12,"pct":50.0,"ind":26.9,"m":2},"anios":{"2024":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":14,"gc":14,"dif":0,"pts":12,"pct":50.0,"ind":23.72}}},
    {"r":339,"n":"Ian","e":"Solo eF","pjPes":0,"pjEf":9,"pj":9,"pg":4,"pe":1,"pp":4,"gf":6,"gc":5,"dif":1,"pts":13,"pct":48.1,"ind":31.81,"ef":{"pj":9,"pg":4,"pe":1,"pp":4,"gf":6,"gc":5,"dif":1,"pts":13,"pct":48.1,"ind":26.37,"m":1},"anios":{"2025":{"pj":9,"pg":4,"pe":1,"pp":4,"gf":6,"gc":5,"dif":1,"pts":13,"pct":48.1,"ind":26.38}}},
    {"r":340,"n":"Johan","e":"Solo eF","pjPes":0,"pjEf":9,"pj":9,"pg":4,"pe":1,"pp":4,"gf":13,"gc":9,"dif":4,"pts":13,"pct":48.1,"ind":31.81,"ef":{"pj":9,"pg":4,"pe":1,"pp":4,"gf":13,"gc":9,"dif":4,"pts":13,"pct":48.1,"ind":26.37,"m":4},"anios":{"2026":{"pj":9,"pg":4,"pe":1,"pp":4,"gf":13,"gc":9,"dif":4,"pts":13,"pct":48.1,"ind":26.69}}},
    {"r":341,"n":"Zaid","e":"Solo eF","pjPes":0,"pjEf":27,"pj":27,"pg":8,"pe":6,"pp":13,"gf":28,"gc":43,"dif":-15,"pts":30,"pct":37.0,"ind":31.8,"ef":{"pj":27,"pg":8,"pe":6,"pp":13,"gf":28,"gc":43,"dif":-15,"pts":30,"pct":37.0,"ind":11.69,"m":6},"anios":{"2023":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":4,"gc":5,"dif":-1,"pts":3,"pct":33.3,"ind":10.05},"2024":{"pj":24,"pg":7,"pe":6,"pp":11,"gf":24,"gc":38,"dif":-14,"pts":27,"pct":37.5,"ind":12.13}}},
    {"r":342,"n":"Reizin","e":"Solo eF","pjPes":0,"pjEf":17,"pj":17,"pg":6,"pe":5,"pp":6,"gf":18,"gc":18,"dif":0,"pts":23,"pct":45.1,"ind":31.73,"ef":{"pj":17,"pg":6,"pe":5,"pp":6,"gf":18,"gc":18,"dif":0,"pts":23,"pct":45.1,"ind":16.83,"m":4},"anios":{"2024":{"pj":17,"pg":6,"pe":5,"pp":6,"gf":18,"gc":18,"dif":0,"pts":23,"pct":45.1,"ind":16.27}}},
    {"r":343,"n":"Héctor","e":"Solo eF","pjPes":0,"pjEf":12,"pj":12,"pg":5,"pe":2,"pp":5,"gf":16,"gc":19,"dif":-3,"pts":17,"pct":47.2,"ind":31.7,"ef":{"pj":12,"pg":5,"pe":2,"pp":5,"gf":16,"gc":19,"dif":-3,"pts":17,"pct":47.2,"ind":18.35,"m":2},"anios":{"2026":{"pj":12,"pg":5,"pe":2,"pp":5,"gf":16,"gc":19,"dif":-3,"pts":17,"pct":47.2,"ind":18.63}}},
    {"r":344,"n":"Leroy","e":"Solo eF","pjPes":0,"pjEf":7,"pj":7,"pg":3,"pe":2,"pp":2,"gf":12,"gc":12,"dif":0,"pts":11,"pct":52.4,"ind":31.69,"ef":{"pj":7,"pg":3,"pe":2,"pp":2,"gf":12,"gc":12,"dif":0,"pts":11,"pct":52.4,"ind":15.93,"m":2},"anios":{"2024":{"pj":7,"pg":3,"pe":2,"pp":2,"gf":12,"gc":12,"dif":0,"pts":11,"pct":52.4,"ind":16.05}}},
    {"r":345,"n":"Alemão","e":"Solo eF","pjPes":0,"pjEf":9,"pj":9,"pg":4,"pe":1,"pp":4,"gf":12,"gc":11,"dif":1,"pts":13,"pct":48.1,"ind":31.67,"ef":{"pj":9,"pg":4,"pe":1,"pp":4,"gf":12,"gc":11,"dif":1,"pts":13,"pct":48.1,"ind":14.71,"m":3},"anios":{"2023":{"pj":9,"pg":4,"pe":1,"pp":4,"gf":12,"gc":11,"dif":1,"pts":13,"pct":48.1,"ind":15.04}}},
    {"r":346,"n":"JAMG","e":"PES + eF","pjPes":8,"pjEf":27,"pj":35,"pg":13,"pe":8,"pp":14,"gf":42,"gc":58,"dif":-16,"pts":47,"pct":44.8,"ind":31.66,"pes":{"pj":8,"pg":6,"pe":1,"pp":1,"gf":14,"gc":8,"dif":6,"pts":19,"pct":79.2,"ind":42.43},"ef":{"pj":27,"pg":7,"pe":7,"pp":13,"gf":28,"gc":50,"dif":-22,"pts":28,"pct":34.6,"ind":22.34,"m":12},"anios":{"2023":{"pj":14,"pg":4,"pe":4,"pp":6,"gf":16,"gc":17,"dif":-1,"pts":16,"pct":38.1,"ind":47.18},"2024":{"pj":9,"pg":2,"pe":3,"pp":4,"gf":11,"gc":20,"dif":-9,"pts":9,"pct":33.3,"ind":10.19},"2025":{"pj":2,"pg":1,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":3,"pct":50.0,"ind":14.37},"2026":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":1,"gc":12,"dif":-11,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":347,"n":"Dan","e":"Solo eF","pjPes":0,"pjEf":11,"pj":11,"pg":4,"pe":3,"pp":4,"gf":15,"gc":15,"dif":0,"pts":15,"pct":45.5,"ind":31.64,"ef":{"pj":11,"pg":4,"pe":3,"pp":4,"gf":15,"gc":15,"dif":0,"pts":15,"pct":45.5,"ind":13.95,"m":3},"anios":{"2024":{"pj":11,"pg":4,"pe":3,"pp":4,"gf":15,"gc":15,"dif":0,"pts":15,"pct":45.5,"ind":14.19}}},
    {"r":348,"n":"Yahir","e":"Solo eF","pjPes":0,"pjEf":11,"pj":11,"pg":4,"pe":2,"pp":5,"gf":18,"gc":14,"dif":4,"pts":14,"pct":42.4,"ind":31.64,"ef":{"pj":11,"pg":4,"pe":2,"pp":5,"gf":18,"gc":14,"dif":4,"pts":14,"pct":42.4,"ind":13.05,"m":2},"anios":{"2024":{"pj":11,"pg":4,"pe":2,"pp":5,"gf":18,"gc":14,"dif":4,"pts":14,"pct":42.4,"ind":13.34}}},
    {"r":349,"n":"Oliver","e":"Solo eF","pjPes":0,"pjEf":24,"pj":24,"pg":7,"pe":5,"pp":12,"gf":23,"gc":24,"dif":-1,"pts":26,"pct":36.1,"ind":31.44,"ef":{"pj":24,"pg":7,"pe":5,"pp":12,"gf":23,"gc":24,"dif":-1,"pts":26,"pct":36.1,"ind":11.31,"m":9},"anios":{"2024":{"pj":6,"pg":2,"pe":3,"pp":1,"gf":5,"gc":4,"dif":1,"pts":9,"pct":50.0,"ind":15.49},"2025":{"pj":18,"pg":5,"pe":2,"pp":11,"gf":18,"gc":20,"dif":-2,"pts":17,"pct":31.5,"ind":9.24}}},
    {"r":350,"n":"Falcão","e":"Solo eF","pjPes":0,"pjEf":6,"pj":6,"pg":3,"pe":0,"pp":3,"gf":12,"gc":10,"dif":2,"pts":9,"pct":50.0,"ind":31.37,"ef":{"pj":6,"pg":3,"pe":0,"pp":3,"gf":12,"gc":10,"dif":2,"pts":9,"pct":50.0,"ind":26.83,"m":2},"anios":{"2023":{"pj":6,"pg":3,"pe":0,"pp":3,"gf":12,"gc":10,"dif":2,"pts":9,"pct":50.0,"ind":26.99}}},
    {"r":351,"n":"Bauti","e":"Solo eF","pjPes":0,"pjEf":8,"pj":8,"pg":4,"pe":0,"pp":4,"gf":12,"gc":11,"dif":1,"pts":12,"pct":50.0,"ind":31.35,"ef":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":12,"gc":11,"dif":1,"pts":12,"pct":50.0,"ind":15.17,"m":2},"anios":{"2024":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":12,"gc":11,"dif":1,"pts":12,"pct":50.0,"ind":15.12}}},
    {"r":352,"n":"Edu","e":"Solo eF","pjPes":0,"pjEf":31,"pj":31,"pg":14,"pe":1,"pp":16,"gf":52,"gc":52,"dif":0,"pts":43,"pct":46.2,"ind":31.31,"ef":{"pj":31,"pg":14,"pe":1,"pp":16,"gf":52,"gc":52,"dif":0,"pts":43,"pct":46.2,"ind":29.41,"m":5},"anios":{"2025":{"pj":20,"pg":11,"pe":1,"pp":8,"gf":35,"gc":31,"dif":4,"pts":34,"pct":56.7,"ind":37.84},"2026":{"pj":11,"pg":3,"pe":0,"pp":8,"gf":17,"gc":21,"dif":-4,"pts":9,"pct":27.3,"ind":7.49}}},
    {"r":353,"n":"Nelson F","e":"Solo eF","pjPes":0,"pjEf":45,"pj":45,"pg":16,"pe":10,"pp":19,"gf":33,"gc":37,"dif":-4,"pts":58,"pct":43.0,"ind":31.28,"ef":{"pj":45,"pg":16,"pe":10,"pp":19,"gf":33,"gc":37,"dif":-4,"pts":58,"pct":43.0,"ind":25.85,"m":7},"anios":{"2023":{"pj":45,"pg":16,"pe":10,"pp":19,"gf":33,"gc":37,"dif":-4,"pts":58,"pct":43.0,"ind":27.66}}},
    {"r":354,"n":"Jm","e":"Solo eF","pjPes":0,"pjEf":9,"pj":9,"pg":3,"pe":1,"pp":5,"gf":10,"gc":12,"dif":-2,"pts":10,"pct":37.0,"ind":31.26,"ef":{"pj":9,"pg":3,"pe":1,"pp":5,"gf":10,"gc":12,"dif":-2,"pts":10,"pct":37.0,"ind":46.29,"m":3},"anios":{"2024":{"pj":9,"pg":3,"pe":1,"pp":5,"gf":10,"gc":12,"dif":-2,"pts":10,"pct":37.0,"ind":36.36}}},
    {"r":355,"n":"Alexis","e":"Solo eF","pjPes":0,"pjEf":28,"pj":28,"pg":8,"pe":5,"pp":15,"gf":20,"gc":42,"dif":-22,"pts":29,"pct":34.5,"ind":31.25,"ef":{"pj":28,"pg":8,"pe":5,"pp":15,"gf":20,"gc":42,"dif":-22,"pts":29,"pct":34.5,"ind":10.83,"m":9},"anios":{"2023":{"pj":24,"pg":8,"pe":5,"pp":11,"gf":19,"gc":32,"dif":-13,"pts":29,"pct":40.3,"ind":13.55},"2024":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":2,"dif":-2,"pts":0,"pct":0.0,"ind":0.0},"2025":{"pj":3,"pg":0,"pe":0,"pp":3,"gf":1,"gc":8,"dif":-7,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":356,"n":"G7","e":"Solo eF","pjPes":0,"pjEf":6,"pj":6,"pg":3,"pe":0,"pp":3,"gf":11,"gc":8,"dif":3,"pts":9,"pct":50.0,"ind":31.23,"ef":{"pj":6,"pg":3,"pe":0,"pp":3,"gf":11,"gc":8,"dif":3,"pts":9,"pct":50.0,"ind":15.16,"m":2},"anios":{"2025":{"pj":6,"pg":3,"pe":0,"pp":3,"gf":11,"gc":8,"dif":3,"pts":9,"pct":50.0,"ind":15.1}}},
    {"r":357,"n":"Leonel Retamal","e":"Solo eF","pjPes":0,"pjEf":10,"pj":10,"pg":4,"pe":0,"pp":6,"gf":17,"gc":23,"dif":-6,"pts":12,"pct":40.0,"ind":31.23,"ef":{"pj":10,"pg":4,"pe":0,"pp":6,"gf":17,"gc":23,"dif":-6,"pts":12,"pct":40.0,"ind":12.23,"m":2},"anios":{"2024":{"pj":10,"pg":4,"pe":0,"pp":6,"gf":17,"gc":23,"dif":-6,"pts":12,"pct":40.0,"ind":12.55}}},
    {"r":358,"n":"Fernando R","e":"Solo eF","pjPes":0,"pjEf":6,"pj":6,"pg":2,"pe":1,"pp":3,"gf":8,"gc":12,"dif":-4,"pts":7,"pct":38.9,"ind":31.17,"ef":{"pj":6,"pg":2,"pe":1,"pp":3,"gf":8,"gc":12,"dif":-4,"pts":7,"pct":38.9,"ind":32.22,"m":1},"anios":{"2024":{"pj":6,"pg":2,"pe":1,"pp":3,"gf":8,"gc":12,"dif":-4,"pts":7,"pct":38.9,"ind":26.48}}},
    {"r":359,"n":"Joao Guilherme","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":2,"pe":0,"pp":1,"gf":4,"gc":3,"dif":1,"pts":6,"pct":66.7,"ind":31.14,"ef":{"pj":3,"pg":2,"pe":0,"pp":1,"gf":4,"gc":3,"dif":1,"pts":6,"pct":66.7,"ind":20.09,"m":1},"anios":{"2026":{"pj":3,"pg":2,"pe":0,"pp":1,"gf":4,"gc":3,"dif":1,"pts":6,"pct":66.7,"ind":20.12}}},
    {"r":360,"n":"Gabriel Angulo","e":"Solo eF","pjPes":0,"pjEf":20,"pj":20,"pg":6,"pe":3,"pp":11,"gf":22,"gc":30,"dif":-8,"pts":21,"pct":35.0,"ind":31.02,"ef":{"pj":20,"pg":6,"pe":3,"pp":11,"gf":22,"gc":30,"dif":-8,"pts":21,"pct":35.0,"ind":10.85,"m":7},"anios":{"2024":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":0,"dif":1,"pts":0,"pct":0.0,"ind":0.0},"2025":{"pj":19,"pg":6,"pe":3,"pp":10,"gf":21,"gc":30,"dif":-9,"pts":21,"pct":36.8,"ind":11.32}}},
    {"r":361,"n":"GIAN","e":"Solo eF","pjPes":0,"pjEf":45,"pj":45,"pg":16,"pe":10,"pp":19,"gf":54,"gc":60,"dif":-6,"pts":58,"pct":43.0,"ind":31.0,"ef":{"pj":45,"pg":16,"pe":10,"pp":19,"gf":54,"gc":60,"dif":-6,"pts":58,"pct":43.0,"ind":23.84,"m":6},"anios":{"2024":{"pj":45,"pg":16,"pe":10,"pp":19,"gf":54,"gc":60,"dif":-6,"pts":58,"pct":43.0,"ind":22.99}}},
    {"r":362,"n":"Paulo","e":"Solo eF","pjPes":0,"pjEf":29,"pj":29,"pg":6,"pe":11,"pp":12,"gf":22,"gc":36,"dif":-14,"pts":29,"pct":33.3,"ind":31.0,"ef":{"pj":29,"pg":6,"pe":11,"pp":12,"gf":22,"gc":36,"dif":-14,"pts":29,"pct":33.3,"ind":10.51,"m":8},"anios":{"2024":{"pj":28,"pg":5,"pe":11,"pp":12,"gf":21,"gc":36,"dif":-15,"pts":26,"pct":31.0,"ind":9.66},"2025":{"pj":1,"pg":1,"pe":0,"pp":0,"gf":1,"gc":0,"dif":1,"pts":3,"pct":100.0,"ind":30.12}}},
    {"r":363,"n":"Aczino","e":"Solo PES","pjPes":5,"pjEf":0,"pj":5,"pg":0,"pe":0,"pp":5,"gf":3,"gc":7,"dif":-4,"pts":0,"pct":0.0,"ind":30.99,"pes":{"pj":5,"pg":0,"pe":0,"pp":5,"gf":3,"gc":7,"dif":-4,"pts":0,"pct":0.0,"ind":24.0}},
    {"r":364,"n":"Andres Tm","e":"Solo eF","pjPes":0,"pjEf":4,"pj":4,"pg":2,"pe":0,"pp":2,"gf":3,"gc":6,"dif":-3,"pts":6,"pct":50.0,"ind":30.84,"ef":{"pj":4,"pg":2,"pe":0,"pp":2,"gf":3,"gc":6,"dif":-3,"pts":6,"pct":50.0,"ind":26.75,"m":1},"anios":{"2026":{"pj":4,"pg":2,"pe":0,"pp":2,"gf":3,"gc":6,"dif":-3,"pts":6,"pct":50.0,"ind":26.79}}},
    {"r":365,"n":"Pituzera","e":"Solo eF","pjPes":0,"pjEf":16,"pj":16,"pg":10,"pe":1,"pp":5,"gf":30,"gc":18,"dif":12,"pts":31,"pct":64.6,"ind":30.82,"ef":{"pj":16,"pg":10,"pe":1,"pp":5,"gf":30,"gc":18,"dif":12,"pts":31,"pct":64.6,"ind":19.91,"m":1},"anios":{"2025":{"pj":16,"pg":10,"pe":1,"pp":5,"gf":30,"gc":18,"dif":12,"pts":31,"pct":64.6,"ind":19.63}}},
    {"r":366,"n":"Mayorquin","e":"Solo eF","pjPes":0,"pjEf":7,"pj":7,"pg":2,"pe":2,"pp":3,"gf":10,"gc":13,"dif":-3,"pts":8,"pct":38.1,"ind":30.81,"ef":{"pj":7,"pg":2,"pe":2,"pp":3,"gf":10,"gc":13,"dif":-3,"pts":8,"pct":38.1,"ind":27.15,"m":3},"anios":{"2025":{"pj":5,"pg":2,"pe":1,"pp":2,"gf":7,"gc":8,"dif":-1,"pts":7,"pct":46.7,"ind":29.84},"2026":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":3,"gc":5,"dif":-2,"pts":1,"pct":16.7,"ind":4.92}}},
    {"r":367,"n":"Savio Gabriel","e":"Solo eF","pjPes":0,"pjEf":8,"pj":8,"pg":2,"pe":3,"pp":3,"gf":8,"gc":5,"dif":3,"pts":9,"pct":37.5,"ind":30.77,"ef":{"pj":8,"pg":2,"pe":3,"pp":3,"gf":8,"gc":5,"dif":3,"pts":9,"pct":37.5,"ind":11.44,"m":2},"anios":{"2024":{"pj":8,"pg":2,"pe":3,"pp":3,"gf":8,"gc":5,"dif":3,"pts":9,"pct":37.5,"ind":11.79}}},
    {"r":368,"n":"Manuel","e":"Solo eF","pjPes":0,"pjEf":7,"pj":7,"pg":2,"pe":2,"pp":3,"gf":8,"gc":10,"dif":-2,"pts":8,"pct":38.1,"ind":30.74,"ef":{"pj":7,"pg":2,"pe":2,"pp":3,"gf":8,"gc":10,"dif":-2,"pts":8,"pct":38.1,"ind":23.26,"m":2},"anios":{"2025":{"pj":7,"pg":2,"pe":2,"pp":3,"gf":8,"gc":10,"dif":-2,"pts":8,"pct":38.1,"ind":23.27}}},
    {"r":369,"n":"Fernando N","e":"Solo eF","pjPes":0,"pjEf":4,"pj":4,"pg":2,"pe":0,"pp":2,"gf":4,"gc":0,"dif":4,"pts":6,"pct":50.0,"ind":30.7,"ef":{"pj":4,"pg":2,"pe":0,"pp":2,"gf":4,"gc":0,"dif":4,"pts":6,"pct":50.0,"ind":15.09,"m":1},"anios":{"2025":{"pj":4,"pg":2,"pe":0,"pp":2,"gf":4,"gc":0,"dif":4,"pts":6,"pct":50.0,"ind":14.98}}},
    {"r":370,"n":"Jean","e":"Solo eF","pjPes":0,"pjEf":7,"pj":7,"pg":3,"pe":1,"pp":3,"gf":17,"gc":15,"dif":2,"pts":10,"pct":47.6,"ind":30.65,"ef":{"pj":7,"pg":3,"pe":1,"pp":3,"gf":17,"gc":15,"dif":2,"pts":10,"pct":47.6,"ind":14.34,"m":1},"anios":{"2023":{"pj":7,"pg":3,"pe":1,"pp":3,"gf":17,"gc":15,"dif":2,"pts":10,"pct":47.6,"ind":14.15}}},
    {"r":371,"n":"Fabian","e":"Solo eF","pjPes":0,"pjEf":47,"pj":47,"pg":15,"pe":12,"pp":20,"gf":29,"gc":53,"dif":-24,"pts":57,"pct":40.4,"ind":30.64,"ef":{"pj":47,"pg":15,"pe":12,"pp":20,"gf":29,"gc":53,"dif":-24,"pts":57,"pct":40.4,"ind":24.99,"m":5},"anios":{"2023":{"pj":47,"pg":15,"pe":12,"pp":20,"gf":29,"gc":53,"dif":-24,"pts":57,"pct":40.4,"ind":26.54}}},
    {"r":372,"n":"Gomez","e":"Solo PES","pjPes":8,"pjEf":0,"pj":8,"pg":0,"pe":2,"pp":6,"gf":8,"gc":18,"dif":-10,"pts":2,"pct":8.3,"ind":30.53,"pes":{"pj":8,"pg":0,"pe":2,"pp":6,"gf":8,"gc":18,"dif":-10,"pts":2,"pct":8.3,"ind":23.27}},
    {"r":373,"n":"Alanm","e":"Solo eF","pjPes":0,"pjEf":55,"pj":55,"pg":20,"pe":3,"pp":32,"gf":64,"gc":87,"dif":-23,"pts":63,"pct":38.2,"ind":30.52,"ef":{"pj":55,"pg":20,"pe":3,"pp":32,"gf":64,"gc":87,"dif":-23,"pts":63,"pct":38.2,"ind":26.15,"m":11},"anios":{"2023":{"pj":4,"pg":0,"pe":0,"pp":4,"gf":3,"gc":9,"dif":-6,"pts":0,"pct":0.0,"ind":0.0},"2025":{"pj":45,"pg":17,"pe":3,"pp":25,"gf":57,"gc":76,"dif":-19,"pts":54,"pct":40.0,"ind":24.42},"2026":{"pj":6,"pg":3,"pe":0,"pp":3,"gf":4,"gc":2,"dif":2,"pts":9,"pct":50.0,"ind":33.09}}},
    {"r":374,"n":"Bob Almeida","e":"Solo eF","pjPes":0,"pjEf":29,"pj":29,"pg":6,"pe":9,"pp":14,"gf":23,"gc":39,"dif":-16,"pts":27,"pct":31.0,"ind":30.44,"ef":{"pj":29,"pg":6,"pe":9,"pp":14,"gf":23,"gc":39,"dif":-16,"pts":27,"pct":31.0,"ind":9.7,"m":11},"anios":{"2023":{"pj":12,"pg":2,"pe":2,"pp":8,"gf":8,"gc":18,"dif":-10,"pts":8,"pct":22.2,"ind":6.29},"2024":{"pj":17,"pg":4,"pe":7,"pp":6,"gf":15,"gc":21,"dif":-6,"pts":19,"pct":37.3,"ind":11.92}}},
    {"r":375,"n":"Ronald","e":"Solo eF","pjPes":0,"pjEf":30,"pj":30,"pg":11,"pe":7,"pp":12,"gf":38,"gc":38,"dif":0,"pts":40,"pct":44.4,"ind":30.41,"ef":{"pj":30,"pg":11,"pe":7,"pp":12,"gf":38,"gc":38,"dif":0,"pts":40,"pct":44.4,"ind":14.25,"m":5},"anios":{"2025":{"pj":30,"pg":11,"pe":7,"pp":12,"gf":38,"gc":38,"dif":0,"pts":40,"pct":44.4,"ind":14.56}}},
    {"r":376,"n":"Fran","e":"Solo eF","pjPes":0,"pjEf":8,"pj":8,"pg":2,"pe":2,"pp":4,"gf":7,"gc":10,"dif":-3,"pts":8,"pct":33.3,"ind":30.33,"ef":{"pj":8,"pg":2,"pe":2,"pp":4,"gf":7,"gc":10,"dif":-3,"pts":8,"pct":33.3,"ind":10.13,"m":3},"anios":{"2023":{"pj":8,"pg":2,"pe":2,"pp":4,"gf":7,"gc":10,"dif":-3,"pts":8,"pct":33.3,"ind":10.23}}},
    {"r":377,"n":"Henrique","e":"Solo eF","pjPes":0,"pjEf":6,"pj":6,"pg":1,"pe":3,"pp":2,"gf":6,"gc":6,"dif":0,"pts":6,"pct":33.3,"ind":30.25,"ef":{"pj":6,"pg":1,"pe":3,"pp":2,"gf":6,"gc":6,"dif":0,"pts":6,"pct":33.3,"ind":10.11,"m":3},"anios":{"2024":{"pj":6,"pg":1,"pe":3,"pp":2,"gf":6,"gc":6,"dif":0,"pts":6,"pct":33.3,"ind":10.37}}},
    {"r":378,"n":"Yarissel","e":"Solo eF","pjPes":0,"pjEf":6,"pj":6,"pg":2,"pe":0,"pp":4,"gf":5,"gc":9,"dif":-4,"pts":6,"pct":33.3,"ind":30.25,"ef":{"pj":6,"pg":2,"pe":0,"pp":4,"gf":5,"gc":9,"dif":-4,"pts":6,"pct":33.3,"ind":10.08,"m":1},"anios":{"2024":{"pj":6,"pg":2,"pe":0,"pp":4,"gf":5,"gc":9,"dif":-4,"pts":6,"pct":33.3,"ind":10.03}}},
    {"r":379,"n":"Jesús","e":"Solo eF","pjPes":0,"pjEf":16,"pj":16,"pg":4,"pe":3,"pp":9,"gf":14,"gc":19,"dif":-5,"pts":15,"pct":31.2,"ind":30.2,"ef":{"pj":16,"pg":4,"pe":3,"pp":9,"gf":14,"gc":19,"dif":-5,"pts":15,"pct":31.2,"ind":9.57,"m":5},"anios":{"2023":{"pj":16,"pg":4,"pe":3,"pp":9,"gf":14,"gc":19,"dif":-5,"pts":15,"pct":31.2,"ind":9.61}}},
    {"r":380,"n":"Araujo","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":1,"pe":1,"pp":1,"gf":5,"gc":3,"dif":2,"pts":4,"pct":44.4,"ind":30.13,"ef":{"pj":3,"pg":1,"pe":1,"pp":1,"gf":5,"gc":3,"dif":2,"pts":4,"pct":44.4,"ind":19.2,"m":2},"anios":{"2023":{"pj":3,"pg":1,"pe":1,"pp":1,"gf":5,"gc":3,"dif":2,"pts":4,"pct":44.4,"ind":19.16}}},
    {"r":381,"n":"Kaká","e":"Solo eF","pjPes":0,"pjEf":4,"pj":4,"pg":1,"pe":1,"pp":2,"gf":4,"gc":6,"dif":-2,"pts":4,"pct":33.3,"ind":30.13,"ef":{"pj":4,"pg":1,"pe":1,"pp":2,"gf":4,"gc":6,"dif":-2,"pts":4,"pct":33.3,"ind":10.06,"m":2},"anios":{"2025":{"pj":4,"pg":1,"pe":1,"pp":2,"gf":4,"gc":6,"dif":-2,"pts":4,"pct":33.3,"ind":10.01}}},
    {"r":382,"n":"La Bestia","e":"Solo eF","pjPes":0,"pjEf":4,"pj":4,"pg":1,"pe":1,"pp":2,"gf":2,"gc":3,"dif":-1,"pts":4,"pct":33.3,"ind":30.13,"ef":{"pj":4,"pg":1,"pe":1,"pp":2,"gf":2,"gc":3,"dif":-1,"pts":4,"pct":33.3,"ind":10.06,"m":1},"anios":{"2024":{"pj":4,"pg":1,"pe":1,"pp":2,"gf":2,"gc":3,"dif":-1,"pts":4,"pct":33.3,"ind":10.07}}},
    {"r":383,"n":"MHF","e":"Solo eF","pjPes":0,"pjEf":4,"pj":4,"pg":1,"pe":1,"pp":2,"gf":7,"gc":6,"dif":1,"pts":4,"pct":33.3,"ind":30.13,"ef":{"pj":4,"pg":1,"pe":1,"pp":2,"gf":7,"gc":6,"dif":1,"pts":4,"pct":33.3,"ind":10.06,"m":1},"anios":{"2024":{"pj":4,"pg":1,"pe":1,"pp":2,"gf":7,"gc":6,"dif":1,"pts":4,"pct":33.3,"ind":10.26}}},
    {"r":384,"n":"Yuusse","e":"Solo eF","pjPes":0,"pjEf":4,"pj":4,"pg":1,"pe":1,"pp":2,"gf":3,"gc":4,"dif":-1,"pts":4,"pct":33.3,"ind":30.13,"ef":{"pj":4,"pg":1,"pe":1,"pp":2,"gf":3,"gc":4,"dif":-1,"pts":4,"pct":33.3,"ind":10.06,"m":2},"anios":{"2024":{"pj":4,"pg":1,"pe":1,"pp":2,"gf":3,"gc":4,"dif":-1,"pts":4,"pct":33.3,"ind":10.26}}},
    {"r":385,"n":"Alvin","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":1,"pe":0,"pp":2,"gf":4,"gc":5,"dif":-1,"pts":3,"pct":33.3,"ind":30.03,"ef":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":4,"gc":5,"dif":-1,"pts":3,"pct":33.3,"ind":10.04,"m":1},"anios":{"2025":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":4,"gc":5,"dif":-1,"pts":3,"pct":33.3,"ind":9.97}}},
    {"r":386,"n":"Elian Alba","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":1,"pe":0,"pp":2,"gf":3,"gc":4,"dif":-1,"pts":3,"pct":33.3,"ind":30.03,"ef":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":3,"gc":4,"dif":-1,"pts":3,"pct":33.3,"ind":10.04,"m":1},"anios":{"2023":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":3,"gc":4,"dif":-1,"pts":3,"pct":33.3,"ind":10.05}}},
    {"r":387,"n":"Herold","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":1,"pe":0,"pp":2,"gf":3,"gc":6,"dif":-3,"pts":3,"pct":33.3,"ind":30.03,"ef":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":3,"gc":6,"dif":-3,"pts":3,"pct":33.3,"ind":10.04,"m":1},"anios":{"2023":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":3,"gc":6,"dif":-3,"pts":3,"pct":33.3,"ind":10.05}}},
    {"r":388,"n":"Hilian","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":1,"pe":0,"pp":2,"gf":6,"gc":9,"dif":-3,"pts":3,"pct":33.3,"ind":30.03,"ef":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":6,"gc":9,"dif":-3,"pts":3,"pct":33.3,"ind":10.04,"m":1},"anios":{"2025":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":6,"gc":9,"dif":-3,"pts":3,"pct":33.3,"ind":9.97}}},
    {"r":389,"n":"Jhoel Arias","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":1,"pe":0,"pp":2,"gf":5,"gc":5,"dif":0,"pts":3,"pct":33.3,"ind":30.03,"ef":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":5,"gc":5,"dif":0,"pts":3,"pct":33.3,"ind":10.04,"m":1},"anios":{"2023":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":5,"gc":5,"dif":0,"pts":3,"pct":33.3,"ind":10.05}}},
    {"r":390,"n":"Vittex","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":1,"pe":0,"pp":1,"gf":4,"gc":2,"dif":2,"pts":3,"pct":50.0,"ind":30.01,"ef":{"pj":2,"pg":1,"pe":0,"pp":1,"gf":4,"gc":2,"dif":2,"pts":3,"pct":50.0,"ind":15.01,"m":1},"anios":{"2023":{"pj":2,"pg":1,"pe":0,"pp":1,"gf":4,"gc":2,"dif":2,"pts":3,"pct":50.0,"ind":14.93}}},
    {"r":391,"n":"KVL","e":"Solo eF","pjPes":0,"pjEf":32,"pj":32,"pg":13,"pe":6,"pp":13,"gf":52,"gc":54,"dif":-2,"pts":45,"pct":46.9,"ind":29.97,"ef":{"pj":32,"pg":13,"pe":6,"pp":13,"gf":52,"gc":54,"dif":-2,"pts":45,"pct":46.9,"ind":29.12,"m":3},"anios":{"2023":{"pj":32,"pg":13,"pe":6,"pp":13,"gf":52,"gc":54,"dif":-2,"pts":45,"pct":46.9,"ind":30.18}}},
    {"r":392,"n":"Carvalho","e":"Solo eF","pjPes":0,"pjEf":8,"pj":8,"pg":2,"pe":1,"pp":5,"gf":9,"gc":16,"dif":-7,"pts":7,"pct":29.2,"ind":29.89,"ef":{"pj":8,"pg":2,"pe":1,"pp":5,"gf":9,"gc":16,"dif":-7,"pts":7,"pct":29.2,"ind":8.82,"m":5},"anios":{"2024":{"pj":4,"pg":2,"pe":1,"pp":1,"gf":8,"gc":6,"dif":2,"pts":7,"pct":58.3,"ind":17.88},"2025":{"pj":4,"pg":0,"pe":0,"pp":4,"gf":1,"gc":10,"dif":-9,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":393,"n":"Angel G","e":"Solo eF","pjPes":0,"pjEf":31,"pj":31,"pg":12,"pe":5,"pp":14,"gf":44,"gc":38,"dif":6,"pts":41,"pct":44.1,"ind":29.83,"ef":{"pj":31,"pg":12,"pe":5,"pp":14,"gf":44,"gc":38,"dif":6,"pts":41,"pct":44.1,"ind":20.59,"m":6},"anios":{"2025":{"pj":31,"pg":12,"pe":5,"pp":14,"gf":44,"gc":38,"dif":6,"pts":41,"pct":44.1,"ind":20.21}}},
    {"r":394,"n":"Estevo Nub","e":"Solo eF","pjPes":0,"pjEf":6,"pj":6,"pg":1,"pe":2,"pp":3,"gf":8,"gc":14,"dif":-6,"pts":5,"pct":27.8,"ind":29.78,"ef":{"pj":6,"pg":1,"pe":2,"pp":3,"gf":8,"gc":14,"dif":-6,"pts":5,"pct":27.8,"ind":8.39,"m":2},"anios":{"2025":{"pj":6,"pg":1,"pe":2,"pp":3,"gf":8,"gc":14,"dif":-6,"pts":5,"pct":27.8,"ind":8.24}}},
    {"r":395,"n":"Dino","e":"Solo eF","pjPes":0,"pjEf":5,"pj":5,"pg":1,"pe":1,"pp":3,"gf":3,"gc":7,"dif":-4,"pts":4,"pct":26.7,"ind":29.72,"ef":{"pj":5,"pg":1,"pe":1,"pp":3,"gf":3,"gc":7,"dif":-4,"pts":4,"pct":26.7,"ind":8.03,"m":2},"anios":{"2023":{"pj":5,"pg":1,"pe":1,"pp":3,"gf":3,"gc":7,"dif":-4,"pts":4,"pct":26.7,"ind":7.96}}},
    {"r":396,"n":"Paolo Sangama","e":"Solo eF","pjPes":0,"pjEf":30,"pj":30,"pg":14,"pe":3,"pp":13,"gf":37,"gc":38,"dif":-1,"pts":45,"pct":50.0,"ind":29.65,"ef":{"pj":30,"pg":14,"pe":3,"pp":13,"gf":37,"gc":38,"dif":-1,"pts":45,"pct":50.0,"ind":21.59,"m":6},"anios":{"2024":{"pj":30,"pg":14,"pe":3,"pp":13,"gf":37,"gc":38,"dif":-1,"pts":45,"pct":50.0,"ind":20.08}}},
    {"r":397,"n":"Chuy Goat","e":"Solo eF","pjPes":0,"pjEf":4,"pj":4,"pg":1,"pe":0,"pp":3,"gf":5,"gc":7,"dif":-2,"pts":3,"pct":25.0,"ind":29.64,"ef":{"pj":4,"pg":1,"pe":0,"pp":3,"gf":5,"gc":7,"dif":-2,"pts":3,"pct":25.0,"ind":7.5,"m":2},"anios":{"2024":{"pj":4,"pg":1,"pe":0,"pp":3,"gf":5,"gc":7,"dif":-2,"pts":3,"pct":25.0,"ind":7.36}}},
    {"r":398,"n":"Marcos","e":"Solo eF","pjPes":0,"pjEf":11,"pj":11,"pg":1,"pe":6,"pp":4,"gf":9,"gc":14,"dif":-5,"pts":9,"pct":27.3,"ind":29.61,"ef":{"pj":11,"pg":1,"pe":6,"pp":4,"gf":9,"gc":14,"dif":-5,"pts":9,"pct":27.3,"ind":8.3,"m":3},"anios":{"2024":{"pj":11,"pg":1,"pe":6,"pp":4,"gf":9,"gc":14,"dif":-5,"pts":9,"pct":27.3,"ind":8.23}}},
    {"r":399,"n":"Yaniozinho","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":0,"pe":2,"pp":1,"gf":4,"gc":5,"dif":-1,"pts":2,"pct":22.2,"ind":29.53,"ef":{"pj":3,"pg":0,"pe":2,"pp":1,"gf":4,"gc":5,"dif":-1,"pts":2,"pct":22.2,"ind":6.68,"m":2},"anios":{"2025":{"pj":3,"pg":0,"pe":2,"pp":1,"gf":4,"gc":5,"dif":-1,"pts":2,"pct":22.2,"ind":6.6}}},
    {"r":400,"n":"Alejo Mx","e":"Solo eF","pjPes":0,"pjEf":19,"pj":19,"pg":8,"pe":2,"pp":9,"gf":35,"gc":33,"dif":2,"pts":26,"pct":45.6,"ind":29.49,"ef":{"pj":19,"pg":8,"pe":2,"pp":9,"gf":35,"gc":33,"dif":2,"pts":26,"pct":45.6,"ind":22.92,"m":4},"anios":{"2024":{"pj":19,"pg":8,"pe":2,"pp":9,"gf":35,"gc":33,"dif":2,"pts":26,"pct":45.6,"ind":21.06}}},
    {"r":401,"n":"Chino","e":"Solo eF","pjPes":0,"pjEf":8,"pj":8,"pg":2,"pe":0,"pp":6,"gf":9,"gc":10,"dif":-1,"pts":6,"pct":25.0,"ind":29.45,"ef":{"pj":8,"pg":2,"pe":0,"pp":6,"gf":9,"gc":10,"dif":-1,"pts":6,"pct":25.0,"ind":7.5,"m":3},"anios":{"2023":{"pj":8,"pg":2,"pe":0,"pp":6,"gf":9,"gc":10,"dif":-1,"pts":6,"pct":25.0,"ind":7.3}}},
    {"r":402,"n":"Kevin Josué","e":"Solo eF","pjPes":0,"pjEf":8,"pj":8,"pg":2,"pe":0,"pp":6,"gf":13,"gc":16,"dif":-3,"pts":6,"pct":25.0,"ind":29.45,"ef":{"pj":8,"pg":2,"pe":0,"pp":6,"gf":13,"gc":16,"dif":-3,"pts":6,"pct":25.0,"ind":7.5,"m":2},"anios":{"2025":{"pj":8,"pg":2,"pe":0,"pp":6,"gf":13,"gc":16,"dif":-3,"pts":6,"pct":25.0,"ind":7.15}}},
    {"r":403,"n":"Anderson P","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":1,"pp":1,"gf":2,"gc":2,"dif":0,"pts":1,"pct":16.7,"ind":29.38,"ef":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":2,"gc":2,"dif":0,"pts":1,"pct":16.7,"ind":4.99,"m":1},"anios":{"2024":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":2,"gc":2,"dif":0,"pts":1,"pct":16.7,"ind":4.9}}},
    {"r":404,"n":"Dary Werner","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":1,"pp":1,"gf":1,"gc":1,"dif":0,"pts":1,"pct":16.7,"ind":29.38,"ef":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":1,"gc":1,"dif":0,"pts":1,"pct":16.7,"ind":4.99,"m":1},"anios":{"2025":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":1,"gc":1,"dif":0,"pts":1,"pct":16.7,"ind":4.89}}},
    {"r":405,"n":"Keirryson","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":1,"pp":1,"gf":3,"gc":6,"dif":-3,"pts":1,"pct":16.7,"ind":29.38,"ef":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":3,"gc":6,"dif":-3,"pts":1,"pct":16.7,"ind":4.99,"m":1},"anios":{"2023":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":3,"gc":6,"dif":-3,"pts":1,"pct":16.7,"ind":4.92}}},
    {"r":406,"n":"Romilo","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":1,"pp":1,"gf":1,"gc":4,"dif":-3,"pts":1,"pct":16.7,"ind":29.38,"ef":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":1,"gc":4,"dif":-3,"pts":1,"pct":16.7,"ind":4.99,"m":1},"anios":{"2023":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":1,"gc":4,"dif":-3,"pts":1,"pct":16.7,"ind":4.92}}},
    {"r":407,"n":"Tony Quiroz","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":1,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":1,"pct":16.7,"ind":29.38,"ef":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":1,"pct":16.7,"ind":4.99,"m":1},"anios":{"2023":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":1,"pct":16.7,"ind":4.92}}},
    {"r":408,"n":"Biel","e":"Solo eF","pjPes":0,"pjEf":19,"pj":19,"pg":7,"pe":2,"pp":10,"gf":20,"gc":34,"dif":-14,"pts":23,"pct":40.4,"ind":29.37,"ef":{"pj":19,"pg":7,"pe":2,"pp":10,"gf":20,"gc":34,"dif":-14,"pts":23,"pct":40.4,"ind":28.52,"m":3},"anios":{"2025":{"pj":19,"pg":7,"pe":2,"pp":10,"gf":20,"gc":34,"dif":-14,"pts":23,"pct":40.4,"ind":28.41}}},
    {"r":409,"n":"Gabriel Freitas","e":"Solo eF","pjPes":0,"pjEf":19,"pj":19,"pg":8,"pe":1,"pp":10,"gf":8,"gc":7,"dif":1,"pts":25,"pct":43.9,"ind":29.29,"ef":{"pj":19,"pg":8,"pe":1,"pp":10,"gf":8,"gc":7,"dif":1,"pts":25,"pct":43.9,"ind":13.65,"m":2},"anios":{"2023":{"pj":19,"pg":8,"pe":1,"pp":10,"gf":8,"gc":7,"dif":1,"pts":25,"pct":43.9,"ind":14.24}}},
    {"r":410,"n":"KC","e":"Solo eF","pjPes":0,"pjEf":15,"pj":15,"pg":6,"pe":2,"pp":7,"gf":34,"gc":34,"dif":0,"pts":20,"pct":44.4,"ind":29.24,"ef":{"pj":15,"pg":6,"pe":2,"pp":7,"gf":34,"gc":34,"dif":0,"pts":20,"pct":44.4,"ind":27.74,"m":3},"anios":{"2023":{"pj":15,"pg":6,"pe":2,"pp":7,"gf":34,"gc":34,"dif":0,"pts":20,"pct":44.4,"ind":28.24}}},
    {"r":411,"n":"Lennos","e":"Solo eF","pjPes":0,"pjEf":12,"pj":12,"pg":7,"pe":0,"pp":5,"gf":22,"gc":22,"dif":0,"pts":21,"pct":58.3,"ind":29.2,"ef":{"pj":12,"pg":7,"pe":0,"pp":5,"gf":22,"gc":22,"dif":0,"pts":21,"pct":58.3,"ind":30.9,"m":3},"anios":{"2024":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":4,"dif":-4,"pts":0,"pct":0.0,"ind":0.0},"2025":{"pj":11,"pg":7,"pe":0,"pp":4,"gf":22,"gc":18,"dif":4,"pts":21,"pct":63.6,"ind":34.2}}},
    {"r":412,"n":"RabeloGol","e":"Solo eF","pjPes":0,"pjEf":31,"pj":31,"pg":11,"pe":4,"pp":16,"gf":47,"gc":54,"dif":-7,"pts":37,"pct":39.8,"ind":29.17,"ef":{"pj":31,"pg":11,"pe":4,"pp":16,"gf":47,"gc":54,"dif":-7,"pts":37,"pct":39.8,"ind":21.89,"m":6},"anios":{"2024":{"pj":31,"pg":11,"pe":4,"pp":16,"gf":47,"gc":54,"dif":-7,"pts":37,"pct":39.8,"ind":20.12}}},
    {"r":413,"n":"Cauazin","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":3,"dif":-2,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":3,"dif":-2,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2025":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":3,"dif":-2,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":414,"n":"Cn","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":4,"dif":-3,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":4,"dif":-3,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2023":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":4,"dif":-3,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":415,"n":"Emanuel (Uru)","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2024":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":416,"n":"Fuentes","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":5,"dif":-5,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":5,"dif":-5,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2026":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":5,"dif":-5,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":417,"n":"GUTT1","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":2,"dif":-2,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":2,"dif":-2,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2023":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":2,"dif":-2,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":418,"n":"Ito","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2024":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":419,"n":"Jhon","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":3,"dif":-2,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":3,"dif":-2,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2024":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":3,"dif":-2,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":420,"n":"Juan Jimenez","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":3,"dif":-2,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":3,"dif":-2,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2025":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":3,"dif":-2,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":421,"n":"JuniorSC","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2025":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":422,"n":"Lens","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":2,"gc":3,"dif":-1,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":2,"gc":3,"dif":-1,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2023":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":2,"gc":3,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":423,"n":"Manuel L","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2024":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":424,"n":"Nunes","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2024":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":425,"n":"Patricio Rojas","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":2,"gc":3,"dif":-1,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":2,"gc":3,"dif":-1,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2023":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":2,"gc":3,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":426,"n":"Thithi","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2023":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":1,"gc":2,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":427,"n":"Tocino","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2023":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":428,"n":"Tulio","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2023":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":429,"n":"Ykzm","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":2,"gc":3,"dif":-1,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":2,"gc":3,"dif":-1,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2026":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":2,"gc":3,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":430,"n":"dseven","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":2,"dif":-2,"pts":0,"pct":0.0,"ind":29.12,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":2,"dif":-2,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2025":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":2,"dif":-2,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":431,"n":"Leticia","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":0,"pe":1,"pp":2,"gf":1,"gc":9,"dif":-8,"pts":1,"pct":11.1,"ind":29.02,"ef":{"pj":3,"pg":0,"pe":1,"pp":2,"gf":1,"gc":9,"dif":-8,"pts":1,"pct":11.1,"ind":3.28,"m":2},"anios":{"2024":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":4,"dif":-4,"pts":0,"pct":0.0,"ind":0.0},"2025":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":1,"gc":5,"dif":-4,"pts":1,"pct":16.7,"ind":4.89}}},
    {"r":432,"n":"Lucas Marley","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":0,"pe":1,"pp":2,"gf":2,"gc":8,"dif":-6,"pts":1,"pct":11.1,"ind":29.02,"ef":{"pj":3,"pg":0,"pe":1,"pp":2,"gf":2,"gc":8,"dif":-6,"pts":1,"pct":11.1,"ind":3.28,"m":1},"anios":{"2026":{"pj":3,"pg":0,"pe":1,"pp":2,"gf":2,"gc":8,"dif":-6,"pts":1,"pct":11.1,"ind":3.1}}},
    {"r":433,"n":"Uesley","e":"Solo eF","pjPes":0,"pjEf":14,"pj":14,"pg":6,"pe":1,"pp":7,"gf":27,"gc":26,"dif":1,"pts":19,"pct":45.2,"ind":29.0,"ef":{"pj":14,"pg":6,"pe":1,"pp":7,"gf":27,"gc":26,"dif":1,"pts":19,"pct":45.2,"ind":13.95,"m":4},"anios":{"2024":{"pj":14,"pg":6,"pe":1,"pp":7,"gf":27,"gc":26,"dif":1,"pts":19,"pct":45.2,"ind":14.58}}},
    {"r":434,"n":"Eder","e":"Solo eF","pjPes":0,"pjEf":28,"pj":28,"pg":9,"pe":5,"pp":14,"gf":33,"gc":43,"dif":-10,"pts":32,"pct":38.1,"ind":28.97,"ef":{"pj":28,"pg":9,"pe":5,"pp":14,"gf":33,"gc":43,"dif":-10,"pts":32,"pct":38.1,"ind":25.71,"m":5},"anios":{"2024":{"pj":24,"pg":9,"pe":4,"pp":11,"gf":29,"gc":34,"dif":-5,"pts":31,"pct":43.1,"ind":24.21},"2025":{"pj":4,"pg":0,"pe":1,"pp":3,"gf":4,"gc":9,"dif":-5,"pts":1,"pct":8.3,"ind":2.09}}},
    {"r":435,"n":"JonyPro","e":"Solo eF","pjPes":0,"pjEf":7,"pj":7,"pg":1,"pe":1,"pp":5,"gf":5,"gc":11,"dif":-6,"pts":4,"pct":19.0,"ind":28.94,"ef":{"pj":7,"pg":1,"pe":1,"pp":5,"gf":5,"gc":11,"dif":-6,"pts":4,"pct":19.0,"ind":5.67,"m":1},"anios":{"2024":{"pj":7,"pg":1,"pe":1,"pp":5,"gf":5,"gc":11,"dif":-6,"pts":4,"pct":19.0,"ind":5.33}}},
    {"r":436,"n":"Alisson","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":0,"pp":2,"gf":3,"gc":8,"dif":-5,"pts":0,"pct":0.0,"ind":28.85,"ef":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":3,"gc":8,"dif":-5,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2024":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":3,"gc":8,"dif":-5,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":437,"n":"Andrei","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":4,"dif":-2,"pts":0,"pct":0.0,"ind":28.85,"ef":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":4,"dif":-2,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2025":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":4,"dif":-2,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":438,"n":"BIMA","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":0,"pp":2,"gf":1,"gc":6,"dif":-5,"pts":0,"pct":0.0,"ind":28.85,"ef":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":1,"gc":6,"dif":-5,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2023":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":1,"gc":6,"dif":-5,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":439,"n":"Gui Victor","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":3,"dif":-3,"pts":0,"pct":0.0,"ind":28.85,"ef":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":3,"dif":-3,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2026":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":3,"dif":-3,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":440,"n":"Javier","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":6,"dif":-4,"pts":0,"pct":0.0,"ind":28.85,"ef":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":6,"dif":-4,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2023":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":6,"dif":-4,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":441,"n":"Jose Contreras","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":28.85,"ef":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2025":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":442,"n":"Juan V","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":8,"dif":-6,"pts":0,"pct":0.0,"ind":28.85,"ef":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":8,"dif":-6,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2023":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":8,"dif":-6,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":443,"n":"KF","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":4,"dif":-4,"pts":0,"pct":0.0,"ind":28.85,"ef":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":4,"dif":-4,"pts":0,"pct":0.0,"ind":0.0,"m":2},"anios":{"2023":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":4,"dif":-4,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":444,"n":"Neto","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":5,"dif":-5,"pts":0,"pct":0.0,"ind":28.85,"ef":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":5,"dif":-5,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2023":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":5,"dif":-5,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":445,"n":"Papi Juan","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":6,"dif":-4,"pts":0,"pct":0.0,"ind":28.85,"ef":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":6,"dif":-4,"pts":0,"pct":0.0,"ind":0.0,"m":2},"anios":{"2023":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":6,"dif":-4,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":446,"n":"Raynel","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":9,"dif":-7,"pts":0,"pct":0.0,"ind":28.85,"ef":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":9,"dif":-7,"pts":0,"pct":0.0,"ind":0.0,"m":2},"anios":{"2025":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":2,"gc":9,"dif":-7,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":447,"n":"Rodrigo","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":4,"dif":-4,"pts":0,"pct":0.0,"ind":28.85,"ef":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":4,"dif":-4,"pts":0,"pct":0.0,"ind":0.0,"m":2},"anios":{"2024":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":4,"dif":-4,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":448,"n":"Thiago A","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":5,"dif":-5,"pts":0,"pct":0.0,"ind":28.85,"ef":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":5,"dif":-5,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2024":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":0,"gc":5,"dif":-5,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":449,"n":"Francisco","e":"Solo eF","pjPes":0,"pjEf":25,"pj":25,"pg":8,"pe":5,"pp":12,"gf":47,"gc":40,"dif":7,"pts":29,"pct":38.7,"ind":28.66,"ef":{"pj":25,"pg":8,"pe":5,"pp":12,"gf":47,"gc":40,"dif":7,"pts":29,"pct":38.7,"ind":12.12,"m":5},"anios":{"2023":{"pj":4,"pg":1,"pe":0,"pp":3,"gf":5,"gc":7,"dif":-2,"pts":3,"pct":25.0,"ind":7.4},"2024":{"pj":21,"pg":7,"pe":5,"pp":9,"gf":42,"gc":33,"dif":9,"pts":26,"pct":41.3,"ind":14.01}}},
    {"r":450,"n":"Flopz","e":"Solo eF","pjPes":0,"pjEf":9,"pj":9,"pg":1,"pe":2,"pp":6,"gf":6,"gc":16,"dif":-10,"pts":5,"pct":18.5,"ind":28.65,"ef":{"pj":9,"pg":1,"pe":2,"pp":6,"gf":6,"gc":16,"dif":-10,"pts":5,"pct":18.5,"ind":5.5,"m":5},"anios":{"2023":{"pj":8,"pg":1,"pe":2,"pp":5,"gf":6,"gc":15,"dif":-9,"pts":5,"pct":20.8,"ind":5.98},"2024":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":451,"n":"Joaco","e":"Solo eF","pjPes":0,"pjEf":11,"pj":11,"pg":5,"pe":0,"pp":6,"gf":21,"gc":27,"dif":-6,"pts":15,"pct":45.5,"ind":28.64,"ef":{"pj":11,"pg":5,"pe":0,"pp":6,"gf":21,"gc":27,"dif":-6,"pts":15,"pct":45.5,"ind":13.91,"m":3},"anios":{"2023":{"pj":11,"pg":5,"pe":0,"pp":6,"gf":21,"gc":27,"dif":-6,"pts":15,"pct":45.5,"ind":14.21}}},
    {"r":452,"n":"Dylan","e":"Solo eF","pjPes":0,"pjEf":13,"pj":13,"pg":5,"pe":2,"pp":6,"gf":20,"gc":23,"dif":-3,"pts":17,"pct":43.6,"ind":28.62,"ef":{"pj":13,"pg":5,"pe":2,"pp":6,"gf":20,"gc":23,"dif":-3,"pts":17,"pct":43.6,"ind":13.4,"m":3},"anios":{"2024":{"pj":5,"pg":1,"pe":2,"pp":2,"gf":8,"gc":6,"dif":2,"pts":5,"pct":33.3,"ind":10.32},"2026":{"pj":8,"pg":4,"pe":0,"pp":4,"gf":12,"gc":17,"dif":-5,"pts":12,"pct":50.0,"ind":15.52}}},
    {"r":453,"n":"Camorlinga","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":0,"pe":0,"pp":3,"gf":4,"gc":10,"dif":-6,"pts":0,"pct":0.0,"ind":28.52,"ef":{"pj":3,"pg":0,"pe":0,"pp":3,"gf":4,"gc":10,"dif":-6,"pts":0,"pct":0.0,"ind":0.0,"m":2},"anios":{"2024":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":1,"gc":5,"dif":-4,"pts":0,"pct":0.0,"ind":0.0},"2025":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":3,"gc":5,"dif":-2,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":454,"n":"Jose Zamora","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":0,"pe":0,"pp":3,"gf":2,"gc":6,"dif":-4,"pts":0,"pct":0.0,"ind":28.52,"ef":{"pj":3,"pg":0,"pe":0,"pp":3,"gf":2,"gc":6,"dif":-4,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2026":{"pj":3,"pg":0,"pe":0,"pp":3,"gf":2,"gc":6,"dif":-4,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":455,"n":"Parodis","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":0,"pe":0,"pp":3,"gf":1,"gc":11,"dif":-10,"pts":0,"pct":0.0,"ind":28.52,"ef":{"pj":3,"pg":0,"pe":0,"pp":3,"gf":1,"gc":11,"dif":-10,"pts":0,"pct":0.0,"ind":0.0,"m":2},"anios":{"2023":{"pj":2,"pg":0,"pe":0,"pp":2,"gf":1,"gc":8,"dif":-7,"pts":0,"pct":0.0,"ind":0.0},"2026":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":3,"dif":-3,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":456,"n":"Christian","e":"Solo eF","pjPes":0,"pjEf":7,"pj":7,"pg":1,"pe":0,"pp":6,"gf":14,"gc":19,"dif":-5,"pts":3,"pct":14.3,"ind":28.49,"ef":{"pj":7,"pg":1,"pe":0,"pp":6,"gf":14,"gc":19,"dif":-5,"pts":3,"pct":14.3,"ind":4.17,"m":2},"anios":{"2023":{"pj":7,"pg":1,"pe":0,"pp":6,"gf":14,"gc":19,"dif":-5,"pts":3,"pct":14.3,"ind":3.73}}},
    {"r":457,"n":"Joao Victor","e":"Solo eF","pjPes":0,"pjEf":7,"pj":7,"pg":0,"pe":3,"pp":4,"gf":6,"gc":12,"dif":-6,"pts":3,"pct":14.3,"ind":28.49,"ef":{"pj":7,"pg":0,"pe":3,"pp":4,"gf":6,"gc":12,"dif":-6,"pts":3,"pct":14.3,"ind":4.21,"m":4},"anios":{"2023":{"pj":1,"pg":0,"pe":1,"pp":0,"gf":1,"gc":1,"dif":0,"pts":1,"pct":33.3,"ind":10.07},"2024":{"pj":3,"pg":0,"pe":1,"pp":2,"gf":2,"gc":6,"dif":-4,"pts":1,"pct":11.1,"ind":3.09},"2025":{"pj":3,"pg":0,"pe":1,"pp":2,"gf":3,"gc":5,"dif":-2,"pts":1,"pct":11.1,"ind":3.07}}},
    {"r":458,"n":"Douglas","e":"Solo eF","pjPes":0,"pjEf":6,"pj":6,"pg":0,"pe":2,"pp":4,"gf":10,"gc":14,"dif":-4,"pts":2,"pct":11.1,"ind":28.4,"ef":{"pj":6,"pg":0,"pe":2,"pp":4,"gf":10,"gc":14,"dif":-4,"pts":2,"pct":11.1,"ind":3.23,"m":2},"anios":{"2024":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":1,"dif":-1,"pts":0,"pct":0.0,"ind":0.0},"2025":{"pj":5,"pg":0,"pe":2,"pp":3,"gf":10,"gc":13,"dif":-3,"pts":2,"pct":13.3,"ind":3.63}}},
    {"r":459,"n":"Lucas Santana","e":"Solo eF","pjPes":0,"pjEf":15,"pj":15,"pg":6,"pe":2,"pp":7,"gf":21,"gc":17,"dif":4,"pts":20,"pct":44.4,"ind":28.39,"ef":{"pj":15,"pg":6,"pe":2,"pp":7,"gf":21,"gc":17,"dif":4,"pts":20,"pct":44.4,"ind":13.6,"m":3},"anios":{"2023":{"pj":15,"pg":6,"pe":2,"pp":7,"gf":21,"gc":17,"dif":4,"pts":20,"pct":44.4,"ind":13.7}}},
    {"r":460,"n":"MT","e":"Solo eF","pjPes":0,"pjEf":55,"pj":55,"pg":23,"pe":6,"pp":26,"gf":83,"gc":80,"dif":3,"pts":75,"pct":45.5,"ind":28.38,"ef":{"pj":55,"pg":23,"pe":6,"pp":26,"gf":83,"gc":80,"dif":3,"pts":75,"pct":45.5,"ind":29.34,"m":14},"anios":{"2023":{"pj":26,"pg":12,"pe":3,"pp":11,"gf":36,"gc":33,"dif":3,"pts":39,"pct":50.0,"ind":33.13},"2024":{"pj":13,"pg":4,"pe":2,"pp":7,"gf":16,"gc":18,"dif":-2,"pts":14,"pct":35.9,"ind":36.09},"2025":{"pj":11,"pg":4,"pe":1,"pp":6,"gf":15,"gc":17,"dif":-2,"pts":13,"pct":39.4,"ind":20.98},"2026":{"pj":5,"pg":3,"pe":0,"pp":2,"gf":16,"gc":12,"dif":4,"pts":9,"pct":60.0,"ind":36.09}}},
    {"r":461,"n":"Romanof","e":"Solo eF","pjPes":0,"pjEf":20,"pj":20,"pg":6,"pe":5,"pp":9,"gf":24,"gc":26,"dif":-2,"pts":23,"pct":38.3,"ind":28.28,"ef":{"pj":20,"pg":6,"pe":5,"pp":9,"gf":24,"gc":26,"dif":-2,"pts":23,"pct":38.3,"ind":19.68,"m":4},"anios":{"2023":{"pj":20,"pg":6,"pe":5,"pp":9,"gf":24,"gc":26,"dif":-2,"pts":23,"pct":38.3,"ind":20.08}}},
    {"r":462,"n":"Cleiton","e":"Solo eF","pjPes":0,"pjEf":15,"pj":15,"pg":5,"pe":3,"pp":7,"gf":16,"gc":25,"dif":-9,"pts":18,"pct":40.0,"ind":28.24,"ef":{"pj":15,"pg":5,"pe":3,"pp":7,"gf":16,"gc":25,"dif":-9,"pts":18,"pct":40.0,"ind":18.15,"m":3},"anios":{"2023":{"pj":15,"pg":5,"pe":3,"pp":7,"gf":16,"gc":25,"dif":-9,"pts":18,"pct":40.0,"ind":18.45}}},
    {"r":463,"n":"PIN","e":"Solo eF","pjPes":0,"pjEf":9,"pj":9,"pg":4,"pe":0,"pp":5,"gf":7,"gc":6,"dif":1,"pts":12,"pct":44.4,"ind":28.24,"ef":{"pj":9,"pg":4,"pe":0,"pp":5,"gf":7,"gc":6,"dif":1,"pts":12,"pct":44.4,"ind":13.53,"m":2},"anios":{"2023":{"pj":9,"pg":4,"pe":0,"pp":5,"gf":7,"gc":6,"dif":1,"pts":12,"pct":44.4,"ind":13.71}}},
    {"r":464,"n":"Felipe","e":"Solo eF","pjPes":0,"pjEf":25,"pj":25,"pg":8,"pe":6,"pp":11,"gf":40,"gc":40,"dif":0,"pts":30,"pct":40.0,"ind":28.22,"ef":{"pj":25,"pg":8,"pe":6,"pp":11,"gf":40,"gc":40,"dif":0,"pts":30,"pct":40.0,"ind":18.15,"m":3},"anios":{"2023":{"pj":25,"pg":8,"pe":6,"pp":11,"gf":40,"gc":40,"dif":0,"pts":30,"pct":40.0,"ind":18.03}}},
    {"r":465,"n":"BryanGTM","e":"Solo eF","pjPes":0,"pjEf":21,"pj":21,"pg":6,"pe":5,"pp":10,"gf":30,"gc":31,"dif":-1,"pts":23,"pct":36.5,"ind":27.97,"ef":{"pj":21,"pg":6,"pe":5,"pp":10,"gf":30,"gc":31,"dif":-1,"pts":23,"pct":36.5,"ind":17.15,"m":3},"anios":{"2023":{"pj":21,"pg":6,"pe":5,"pp":10,"gf":30,"gc":31,"dif":-1,"pts":23,"pct":36.5,"ind":17.44}}},
    {"r":466,"n":"Deka","e":"Solo eF","pjPes":0,"pjEf":10,"pj":10,"pg":3,"pe":3,"pp":4,"gf":7,"gc":10,"dif":-3,"pts":12,"pct":40.0,"ind":27.82,"ef":{"pj":10,"pg":3,"pe":3,"pp":4,"gf":7,"gc":10,"dif":-3,"pts":12,"pct":40.0,"ind":12.2,"m":2},"anios":{"2024":{"pj":10,"pg":3,"pe":3,"pp":4,"gf":7,"gc":10,"dif":-3,"pts":12,"pct":40.0,"ind":12.24}}},
    {"r":467,"n":"Pedro","e":"Solo eF","pjPes":0,"pjEf":7,"pj":7,"pg":3,"pe":0,"pp":4,"gf":14,"gc":12,"dif":2,"pts":9,"pct":42.9,"ind":27.79,"ef":{"pj":7,"pg":3,"pe":0,"pp":4,"gf":14,"gc":12,"dif":2,"pts":9,"pct":42.9,"ind":12.98,"m":2},"anios":{"2024":{"pj":4,"pg":2,"pe":0,"pp":2,"gf":7,"gc":7,"dif":0,"pts":6,"pct":50.0,"ind":15.06},"2025":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":7,"gc":5,"dif":2,"pts":3,"pct":33.3,"ind":9.97}}},
    {"r":468,"n":"CarpeDiem","e":"Solo eF","pjPes":0,"pjEf":31,"pj":31,"pg":5,"pe":3,"pp":23,"gf":30,"gc":59,"dif":-29,"pts":18,"pct":19.4,"ind":27.52,"ef":{"pj":31,"pg":5,"pe":3,"pp":23,"gf":30,"gc":59,"dif":-29,"pts":18,"pct":19.4,"ind":5.59,"m":9},"anios":{"2023":{"pj":27,"pg":5,"pe":1,"pp":21,"gf":29,"gc":50,"dif":-21,"pts":16,"pct":19.8,"ind":4.58},"2024":{"pj":4,"pg":0,"pe":2,"pp":2,"gf":1,"gc":9,"dif":-8,"pts":2,"pct":16.7,"ind":4.81}}},
    {"r":469,"n":"Choutinho","e":"Solo eF","pjPes":0,"pjEf":6,"pj":6,"pg":2,"pe":1,"pp":3,"gf":10,"gc":12,"dif":-2,"pts":7,"pct":38.9,"ind":27.3,"ef":{"pj":6,"pg":2,"pe":1,"pp":3,"gf":10,"gc":12,"dif":-2,"pts":7,"pct":38.9,"ind":11.74,"m":3},"anios":{"2026":{"pj":6,"pg":2,"pe":1,"pp":3,"gf":10,"gc":12,"dif":-2,"pts":7,"pct":38.9,"ind":11.71}}},
    {"r":470,"n":"Pedro Fera","e":"Solo eF","pjPes":0,"pjEf":9,"pj":9,"pg":2,"pe":3,"pp":4,"gf":11,"gc":15,"dif":-4,"pts":9,"pct":33.3,"ind":27.21,"ef":{"pj":9,"pg":2,"pe":3,"pp":4,"gf":11,"gc":15,"dif":-4,"pts":9,"pct":33.3,"ind":23.42,"m":1},"anios":{"2024":{"pj":9,"pg":2,"pe":3,"pp":4,"gf":11,"gc":15,"dif":-4,"pts":9,"pct":33.3,"ind":19.84}}},
    {"r":471,"n":"Rigo","e":"Solo eF","pjPes":0,"pjEf":15,"pj":15,"pg":4,"pe":3,"pp":8,"gf":28,"gc":39,"dif":-11,"pts":15,"pct":33.3,"ind":27.13,"ef":{"pj":15,"pg":4,"pe":3,"pp":8,"gf":28,"gc":39,"dif":-11,"pts":15,"pct":33.3,"ind":16.0,"m":3},"anios":{"2024":{"pj":12,"pg":4,"pe":2,"pp":6,"gf":18,"gc":26,"dif":-8,"pts":14,"pct":38.9,"ind":16.03},"2025":{"pj":3,"pg":0,"pe":1,"pp":2,"gf":10,"gc":13,"dif":-3,"pts":1,"pct":11.1,"ind":3.07}}},
    {"r":472,"n":"Jardiel","e":"Solo eF","pjPes":0,"pjEf":9,"pj":9,"pg":3,"pe":2,"pp":4,"gf":20,"gc":17,"dif":3,"pts":11,"pct":40.7,"ind":26.91,"ef":{"pj":9,"pg":3,"pe":2,"pp":4,"gf":20,"gc":17,"dif":3,"pts":11,"pct":40.7,"ind":29.78,"m":1},"anios":{"2023":{"pj":9,"pg":3,"pe":2,"pp":4,"gf":20,"gc":17,"dif":3,"pts":11,"pct":40.7,"ind":29.55}}},
    {"r":473,"n":"Andrezinn","e":"Solo eF","pjPes":0,"pjEf":5,"pj":5,"pg":1,"pe":2,"pp":2,"gf":10,"gc":12,"dif":-2,"pts":5,"pct":33.3,"ind":26.79,"ef":{"pj":5,"pg":1,"pe":2,"pp":2,"gf":10,"gc":12,"dif":-2,"pts":5,"pct":33.3,"ind":15.86,"m":1},"anios":{"2024":{"pj":5,"pg":1,"pe":2,"pp":2,"gf":10,"gc":12,"dif":-2,"pts":5,"pct":33.3,"ind":14.02}}},
    {"r":474,"n":"Blackzin","e":"Solo eF","pjPes":0,"pjEf":16,"pj":16,"pg":4,"pe":3,"pp":9,"gf":22,"gc":29,"dif":-7,"pts":15,"pct":31.2,"ind":26.77,"ef":{"pj":16,"pg":4,"pe":3,"pp":9,"gf":22,"gc":29,"dif":-7,"pts":15,"pct":31.2,"ind":18.87,"m":4},"anios":{"2023":{"pj":16,"pg":4,"pe":3,"pp":9,"gf":22,"gc":29,"dif":-7,"pts":15,"pct":31.2,"ind":19.25}}},
    {"r":475,"n":"Pb","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":1,"pe":0,"pp":2,"gf":2,"gc":3,"dif":-1,"pts":3,"pct":33.3,"ind":26.77,"ef":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":2,"gc":3,"dif":-1,"pts":3,"pct":33.3,"ind":21.64,"m":1},"anios":{"2026":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":2,"gc":3,"dif":-1,"pts":3,"pct":33.3,"ind":21.45}}},
    {"r":476,"n":"Jh","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":1,"pe":0,"pp":2,"gf":7,"gc":5,"dif":2,"pts":3,"pct":33.3,"ind":26.63,"ef":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":7,"gc":5,"dif":2,"pts":3,"pct":33.3,"ind":9.97,"m":1},"anios":{"2025":{"pj":3,"pg":1,"pe":0,"pp":2,"gf":7,"gc":5,"dif":2,"pts":3,"pct":33.3,"ind":9.71}}},
    {"r":477,"n":"Pezao","e":"Solo eF","pjPes":0,"pjEf":32,"pj":32,"pg":13,"pe":5,"pp":14,"gf":54,"gc":56,"dif":-2,"pts":44,"pct":45.8,"ind":26.62,"ef":{"pj":32,"pg":13,"pe":5,"pp":14,"gf":54,"gc":56,"dif":-2,"pts":44,"pct":45.8,"ind":28.58,"m":6},"anios":{"2024":{"pj":32,"pg":13,"pe":5,"pp":14,"gf":54,"gc":56,"dif":-2,"pts":44,"pct":45.8,"ind":25.57}}},
    {"r":478,"n":"Leonardo","e":"Solo eF","pjPes":0,"pjEf":8,"pj":8,"pg":2,"pe":1,"pp":5,"gf":5,"gc":18,"dif":-13,"pts":7,"pct":29.2,"ind":26.48,"ef":{"pj":8,"pg":2,"pe":1,"pp":5,"gf":5,"gc":18,"dif":-13,"pts":7,"pct":29.2,"ind":8.75,"m":4},"anios":{"2025":{"pj":7,"pg":2,"pe":1,"pp":4,"gf":5,"gc":15,"dif":-10,"pts":7,"pct":33.3,"ind":9.99},"2026":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":3,"dif":-3,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":479,"n":"Marti","e":"Solo eF","pjPes":0,"pjEf":4,"pj":4,"pg":1,"pe":0,"pp":3,"gf":6,"gc":12,"dif":-6,"pts":3,"pct":25.0,"ind":26.23,"ef":{"pj":4,"pg":1,"pe":0,"pp":3,"gf":6,"gc":12,"dif":-6,"pts":3,"pct":25.0,"ind":7.43,"m":1},"anios":{"2026":{"pj":4,"pg":1,"pe":0,"pp":3,"gf":6,"gc":12,"dif":-6,"pts":3,"pct":25.0,"ind":7.13}}},
    {"r":480,"n":"Cheka","e":"Solo eF","pjPes":0,"pjEf":2,"pj":2,"pg":0,"pe":1,"pp":1,"gf":1,"gc":4,"dif":-3,"pts":1,"pct":16.7,"ind":25.97,"ef":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":1,"gc":4,"dif":-3,"pts":1,"pct":16.7,"ind":4.92,"m":1},"anios":{"2025":{"pj":2,"pg":0,"pe":1,"pp":1,"gf":1,"gc":4,"dif":-3,"pts":1,"pct":16.7,"ind":4.62}}},
    {"r":481,"n":"Josi","e":"Solo eF","pjPes":0,"pjEf":6,"pj":6,"pg":1,"pe":1,"pp":4,"gf":7,"gc":13,"dif":-6,"pts":4,"pct":22.2,"ind":25.78,"ef":{"pj":6,"pg":1,"pe":1,"pp":4,"gf":7,"gc":13,"dif":-6,"pts":4,"pct":22.2,"ind":15.86,"m":1},"anios":{"2025":{"pj":6,"pg":1,"pe":1,"pp":4,"gf":7,"gc":13,"dif":-6,"pts":4,"pct":22.2,"ind":15.18}}},
    {"r":482,"n":"Fariasz","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":3,"dif":-3,"pts":0,"pct":0.0,"ind":25.72,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":3,"dif":-3,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2025":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":3,"dif":-3,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":483,"n":"Rezende","e":"Solo eF","pjPes":0,"pjEf":1,"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":3,"dif":-3,"pts":0,"pct":0.0,"ind":25.72,"ef":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":3,"dif":-3,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2026":{"pj":1,"pg":0,"pe":0,"pp":1,"gf":0,"gc":3,"dif":-3,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":484,"n":"Sandrinho","e":"Solo eF","pjPes":0,"pjEf":9,"pj":9,"pg":2,"pe":0,"pp":7,"gf":14,"gc":30,"dif":-16,"pts":6,"pct":22.2,"ind":25.67,"ef":{"pj":9,"pg":2,"pe":0,"pp":7,"gf":14,"gc":30,"dif":-16,"pts":6,"pct":22.2,"ind":6.56,"m":3},"anios":{"2026":{"pj":9,"pg":2,"pe":0,"pp":7,"gf":14,"gc":30,"dif":-16,"pts":6,"pct":22.2,"ind":6.04}}},
    {"r":485,"n":"Yuri","e":"Solo eF","pjPes":0,"pjEf":4,"pj":4,"pg":0,"pe":2,"pp":2,"gf":3,"gc":8,"dif":-5,"pts":2,"pct":16.7,"ind":25.41,"ef":{"pj":4,"pg":0,"pe":2,"pp":2,"gf":3,"gc":8,"dif":-5,"pts":2,"pct":16.7,"ind":4.84,"m":2},"anios":{"2025":{"pj":4,"pg":0,"pe":2,"pp":2,"gf":3,"gc":8,"dif":-5,"pts":2,"pct":16.7,"ind":4.25}}},
    {"r":486,"n":"Manuel Costa","e":"Solo eF","pjPes":0,"pjEf":3,"pj":3,"pg":0,"pe":0,"pp":3,"gf":2,"gc":7,"dif":-5,"pts":0,"pct":0.0,"ind":25.11,"ef":{"pj":3,"pg":0,"pe":0,"pp":3,"gf":2,"gc":7,"dif":-5,"pts":0,"pct":0.0,"ind":0.0,"m":1},"anios":{"2026":{"pj":3,"pg":0,"pe":0,"pp":3,"gf":2,"gc":7,"dif":-5,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":487,"n":"Black Nub","e":"Solo eF","pjPes":0,"pjEf":5,"pj":5,"pg":0,"pe":0,"pp":5,"gf":5,"gc":7,"dif":-2,"pts":0,"pct":0.0,"ind":24.41,"ef":{"pj":5,"pg":0,"pe":0,"pp":5,"gf":5,"gc":7,"dif":-2,"pts":0,"pct":0.0,"ind":0.0,"m":2},"anios":{"2023":{"pj":5,"pg":0,"pe":0,"pp":5,"gf":5,"gc":7,"dif":-2,"pts":0,"pct":0.0,"ind":0.0}}},
    {"r":488,"n":"Naxo","e":"Solo eF","pjPes":0,"pjEf":6,"pj":6,"pg":0,"pe":1,"pp":5,"gf":2,"gc":23,"dif":-21,"pts":1,"pct":5.6,"ind":24.2,"ef":{"pj":6,"pg":0,"pe":1,"pp":5,"gf":2,"gc":23,"dif":-21,"pts":1,"pct":5.6,"ind":1.37,"m":4},"anios":{"2026":{"pj":6,"pg":0,"pe":1,"pp":5,"gf":2,"gc":23,"dif":-21,"pts":1,"pct":5.6,"ind":0.45}}},
    {"r":489,"n":"Blackbeear","e":"Solo eF","pjPes":0,"pjEf":9,"pj":9,"pg":1,"pe":2,"pp":6,"gf":1,"gc":10,"dif":-9,"pts":5,"pct":18.5,"ind":23.88,"ef":{"pj":9,"pg":1,"pe":2,"pp":6,"gf":1,"gc":10,"dif":-9,"pts":5,"pct":18.5,"ind":5.31,"m":4},"anios":{"2025":{"pj":9,"pg":1,"pe":2,"pp":6,"gf":1,"gc":10,"dif":-9,"pts":5,"pct":18.5,"ind":4.26}}},
    {"r":490,"n":"Jorge H","e":"Solo eF","pjPes":0,"pjEf":9,"pj":9,"pg":0,"pe":1,"pp":8,"gf":10,"gc":23,"dif":-13,"pts":1,"pct":3.7,"ind":23.54,"ef":{"pj":9,"pg":0,"pe":1,"pp":8,"gf":10,"gc":23,"dif":-13,"pts":1,"pct":3.7,"ind":0.77,"m":3},"anios":{"2024":{"pj":9,"pg":0,"pe":1,"pp":8,"gf":10,"gc":23,"dif":-13,"pts":1,"pct":3.7,"ind":0.0}}},
    {"r":491,"n":"Dg","e":"Solo eF","pjPes":0,"pjEf":16,"pj":16,"pg":6,"pe":1,"pp":9,"gf":27,"gc":23,"dif":4,"pts":19,"pct":39.6,"ind":23.37,"ef":{"pj":16,"pg":6,"pe":1,"pp":9,"gf":27,"gc":23,"dif":4,"pts":19,"pct":39.6,"ind":23.47,"m":3},"anios":{"2023":{"pj":10,"pg":4,"pe":0,"pp":6,"gf":15,"gc":14,"dif":1,"pts":12,"pct":40.0,"ind":26.74},"2024":{"pj":6,"pg":2,"pe":1,"pp":3,"gf":12,"gc":9,"dif":3,"pts":7,"pct":38.9,"ind":11.08}}}
  ],

  // Ordenados del más reciente (#291) al más antiguo (#1)
  palmares: [
    {"torneo": "COPA ANUBIS", "fed": "OBQ", "fecha": "08/11/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "SUPER CUP", "fed": "AKL FEDERATIONS", "fecha": "30/10/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "SLYTHERIN CUP", "fed": "INTERCONTINENTAL", "fecha": "18/10/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "FORTIS ET MAGNUS", "fed": "INTERCONTINENTAL", "fecha": "04/10/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "CAMPEONATO SULAMERICANO", "fed": "OBQ", "fecha": "20/09/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "ECSTASIS CUP", "fed": "INTERCONTINENTAL", "fecha": "19/09/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "GOLDEN GOAL", "fed": "OBQ", "fecha": "18/09/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "SUPER COPA", "fed": "FIEM", "fecha": "13/09/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "ELEMENTRIX", "fed": "OBQ", "fecha": "04/09/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "ANUBIS 3X3", "fed": "OBQ", "fecha": "04/09/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "COPA FÉNIX", "fed": "OBQ", "fecha": "17/08/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "PRIMERA DIVISIÓN ROAR LEAGUE", "fed": "AKL FEDERATIONS", "fecha": "29/07/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "STAR CUP", "fed": "BEST EFOOTBALL", "fecha": "28/07/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "TORNEO ÉPICO", "fed": "FIEM", "fecha": "16/07/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "KRYSTAL CUP", "fed": "INTERCONTINENTAL", "fecha": "03/07/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "THE ROOM OF LEGENDS", "fed": "INTERCONTINENTAL", "fecha": "03/07/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "ECSTASIS CUP", "fed": "INTERCONTINENTAL", "fecha": "03/07/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "THE DREAM TEAM", "fed": "INTERCONTINENTAL", "fecha": "26/06/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "ROAR LEAGUE S7 APERTURA", "fed": "AKL FEDERATIONS", "fecha": "26/05/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "PHOENIX CUP", "fed": "INTERCONTINENTAL", "fecha": "14/05/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "COPA FORTIS ET MAGNUS", "fed": "INTERCONTINENTAL", "fecha": "25/03/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "LEAGUE CUP", "fed": "FIEM", "fecha": "23/03/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "COPA SANTANDER", "fed": "INTERCONTINENTAL", "fecha": "22/03/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "TORNEO ÉPICO", "fed": "FIEM", "fecha": "22/03/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "TORNEO HORROCRUX", "fed": "OBQ", "fecha": "18/03/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "THE ROOM OF LEGENDS", "fed": "INTERCONTINENTAL", "fecha": "17/03/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "DEVILS CUP", "fed": "INTERCONTINENTAL", "fecha": "15/03/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "TORNEO ARRIVVALL", "fed": "BEST EFOOTBALL", "fecha": "18/02/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "COPA ELITE PLUS", "fed": "ELITE PLUS", "fecha": "04/02/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "SUPER LIGA", "fed": "FIEM", "fecha": "26/01/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "COPA KRYPTON", "fed": "FIEM", "fecha": "25/01/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "TORNEO DREAM TEAM", "fed": "INTERCONTINENTAL", "fecha": "21/01/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "TORNEO LA 27", "fed": "FIEM", "fecha": "21/01/2026", "anio": 2026, "era": "eFootball"},
    {"torneo": "COPA LIVE CLANS", "fed": "VIKINGS LEAGUE", "fecha": "20/12/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "BATTLE OF CHAMPIONS", "fed": "W.E", "fecha": "14/12/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "ROAR LEAGUE APERTURA", "fed": "AKL FEDERATIONS", "fecha": "12/12/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "KRYSTAL CUP", "fed": "INTERCONTINENTAL", "fecha": "12/12/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "EVOLUTION SOCCER", "fed": "OBQ", "fecha": "12/12/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "DREAM TEAM", "fed": "INTERCONTINENTAL", "fecha": "07/12/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA ELEMENTRIX", "fed": "OBQ", "fecha": "29/11/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "PRIMERA DIVISIÓN", "fed": "FIEM", "fecha": "18/11/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "SUPER CUP", "fed": "VIKINGS LEAGUE", "fecha": "14/11/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA FÉNIX", "fed": "OBQ", "fecha": "10/11/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "TORNEO LA 27", "fed": "FIEM", "fecha": "07/11/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "OKUMA MUSTANG", "fed": "BEST EFOOTBALL", "fecha": "04/11/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA E.M.M.A", "fed": "OBQ", "fecha": "31/10/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA MAYA", "fed": "OBQ", "fecha": "09/10/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "MUNDIAL DE CLANES", "fed": "ELITE PLUS", "fecha": "06/10/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "BALLON D'OR", "fed": "FEDELATAM", "fecha": "29/09/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "SHHAMANS", "fed": "FEDELATAM", "fecha": "28/09/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "LIGA A", "fed": "MERCOSUL", "fecha": "28/09/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "THE ROOM OF LEGENDS", "fed": "INTERCONTINENTAL", "fecha": "26/09/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "SAMURAI CUP", "fed": "OBQ", "fecha": "24/09/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "AIRMALL", "fed": "BEST EFOOTBALL", "fecha": "23/09/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "FOATBALL", "fed": "BEST EFOOTBALL", "fecha": "22/09/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "OKUMA MUSTANG", "fed": "BEST EFOOTBALL", "fecha": "13/09/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "INFINITY CUP", "fed": "W.E", "fecha": "07/09/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "KRYSTAL CUP", "fed": "INTERCONTINENTAL", "fecha": "06/09/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "ECSTASIS CUP", "fed": "INTERCONTINENTAL", "fecha": "03/09/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "THE MESSI EXPERIENCE", "fed": "FEDELATAM", "fecha": "26/08/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "MUNDIAL DE CLANES", "fed": "ELITE PLUS", "fecha": "22/08/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "TORNEO SLEGULS", "fed": "BEST EFOOTBALL", "fecha": "18/08/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "SULAMERICANO", "fed": "OBQ", "fecha": "18/08/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "BALLON D'OR", "fed": "FEDELATAM", "fecha": "18/08/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA FÉNIX", "fed": "OBQ", "fecha": "15/08/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "2DA DIVISIÓN", "fed": "W.E", "fecha": "15/08/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA CLANDESTINOS", "fed": "FED CLANDESTINOS", "fecha": "15/08/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "STAR CUP", "fed": "BEST EFOOTBALL", "fecha": "15/08/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "ONE SHOOT", "fed": "BEST EFOOTBALL", "fecha": "11/08/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "CHAMPIONS SOCCER", "fed": "BEST EFOOTBALL", "fecha": "11/08/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA THE BEST", "fed": "W.E", "fecha": "10/08/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "CUP SERIES", "fed": "BEST EFOOTBALL", "fecha": "10/08/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "CHAMPIONS LEAGUE", "fed": "OBQ", "fecha": "09/08/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "TORNEO VOLTDIWA", "fed": "BEST EFOOTBALL", "fecha": "07/08/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "LIGA A", "fed": "MERCOSUL", "fecha": "28/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "FENTANILO CUP", "fed": "INTERCONTINENTAL", "fecha": "18/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "EVOLUTION SOCCER", "fed": "OBQ", "fecha": "18/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA CASH", "fed": "INTERCONTINENTAL", "fecha": "16/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "ECSTASIS CUP", "fed": "INTERCONTINENTAL", "fecha": "16/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA AZTECA", "fed": "OBQ", "fecha": "14/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "GOLDEN GOAL", "fed": "OBQ", "fecha": "12/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "THE DREAM TEAM", "fed": "INTERCONTINENTAL", "fecha": "12/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "WARRIORS CUP", "fed": "FED CLANDESTINOS", "fecha": "11/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA FORTIS ET MAGNUS", "fed": "INTERCONTINENTAL", "fecha": "11/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "KRYSTAL CUP", "fed": "INTERCONTINENTAL", "fecha": "09/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "FANTASY GOLD", "fed": "INTERCONTINENTAL", "fecha": "09/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "TORNEO VOLTDIWA", "fed": "BEST EFOOTBALL", "fecha": "08/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "3RA DIVISIÓN", "fed": "W.E", "fecha": "08/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "TORNEO SOCCER", "fed": "BEST EFOOTBALL", "fecha": "06/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "TORNEO EL COMANDANTE", "fed": "FEDELATAM", "fecha": "06/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "XTETRME SOCCER", "fed": "BEST EFOOTBALL", "fecha": "05/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "THE MESSI EXPERIENCE", "fed": "FEDELATAM", "fecha": "02/07/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "FOTBALL MOBILE CLUB", "fed": "BEST EFOOTBALL", "fecha": "28/06/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "GUARDIANS OF THE LEGACY", "fed": "FEDELATAM", "fecha": "27/06/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "DEVILS CUP", "fed": "INTERCONTINENTAL", "fecha": "25/06/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "THE CHAMPS", "fed": "INTERCONTINENTAL", "fecha": "24/06/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "ECSTASIS CUP", "fed": "INTERCONTINENTAL", "fecha": "23/06/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "TORNEO SHISHIGANG", "fed": "FEDELATAM", "fecha": "22/06/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "CUP SERIES", "fed": "BEST EFOOTBALL", "fecha": "14/06/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "SAMURAI CUP", "fed": "OBQ", "fecha": "05/06/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "PISTON CUP", "fed": "INTERCONTINENTAL", "fecha": "03/06/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "TORNEO TITANS", "fed": "BEST EFOOTBALL", "fecha": "02/06/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA MAYA", "fed": "OBQ", "fecha": "02/06/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "THE DREAM TEAM", "fed": "INTERCONTINENTAL", "fecha": "02/06/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA CLAN-DESTINOS", "fed": "FED CLANDESTINOS", "fecha": "01/06/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "KRYSTAL CUP", "fed": "INTERCONTINENTAL", "fecha": "26/05/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "GOLDEN GOAL", "fed": "OBQ", "fecha": "20/05/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "TORNEO EL COMANDANTE", "fed": "FEDELATAM", "fecha": "17/05/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA UNIÓN", "fed": "OBQ", "fecha": "16/05/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "FOTTBALL ONLINE", "fed": "BEST EFOOTBALL", "fecha": "15/05/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "FANTASY GOLD", "fed": "INTERCONTINENTAL", "fecha": "15/05/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "TORNEO SLEGULS", "fed": "BEST EFOOTBALL", "fecha": "14/05/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA SANTANDER", "fed": "INTERCONTINENTAL", "fecha": "13/05/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "SULAMERICANA", "fed": "MERCOSUL", "fecha": "13/05/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "PLAY PRO GAMER", "fed": "BEST EFOOTBALL", "fecha": "08/05/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "THE CHAMPS", "fed": "INTERCONTINENTAL", "fecha": "05/05/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "GOLDEN PLIUS GAMER", "fed": "BEST EFOOTBALL", "fecha": "05/05/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "CAMPEONATO SULAMERICANO", "fed": "OBQ", "fecha": "29/04/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "CUP HEROINA", "fed": "INTERCONTINENTAL", "fecha": "29/04/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "TORNEO FOATBALL", "fed": "BEST EFOOTBALL", "fecha": "27/04/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "SOCCER SPORT CLUB", "fed": "OBQ", "fecha": "22/04/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "OLIMPO CUP", "fed": "FEDELATAM", "fecha": "21/04/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "FOOTBAL LAGLINE", "fed": "BEST EFOOTBALL", "fecha": "30/03/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "ALIANZA", "fed": "FIEM", "fecha": "17/03/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "5TA EDICIÓN MUNDIAL DE CLUBES", "fed": "MERCOSUL", "fecha": "14/03/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "CHAMPIONS", "fed": "ELITE PLUS", "fecha": "23/02/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "EFOOTBALL CHAMPIONSHIP LEAGUE", "fed": "FBPM", "fecha": "18/02/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "OLIMPO CUP", "fed": "FEDELATAM", "fecha": "14/02/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "LEONES LATINOS T4", "fed": "CONCAF", "fecha": "08/02/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA E.M.M.A", "fed": "OBQ", "fecha": "05/02/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "TORNEO HORROCRUX", "fed": "OBQ", "fecha": "02/02/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA STARS", "fed": "FIEM", "fecha": "02/02/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "ALIANZA", "fed": "FIEM", "fecha": "02/02/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "COPA AZTECA", "fed": "OBQ", "fecha": "26/01/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "SUPER COPA", "fed": "FIEM", "fecha": "24/01/2025", "anio": 2025, "era": "eFootball"},
    {"torneo": "LEONES LATINOS T3", "fed": "CONCAF", "fecha": "29/12/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "ALIANZA", "fed": "ELITE PLUS", "fecha": "17/12/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "LATIN SOCCER", "fed": "LATIN SOCCER", "fecha": "13/12/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "NEW TROCKLER", "fed": "BEST EFOOTBALL", "fecha": "30/11/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "LEONES LATINOS T2", "fed": "CONCAF", "fecha": "18/11/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "TORNEO CHAMPAGNE", "fed": "ELITE PLUS", "fecha": "17/11/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "COPA DA LIGA", "fed": "MERCOSUL", "fecha": "16/11/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "COPA KRYPTON", "fed": "FIEM", "fecha": "06/11/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "PRIMERA DIVISIÓN", "fed": "FIEM", "fecha": "06/11/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "COPA E.M.M.A", "fed": "OBQ", "fecha": "04/11/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "EUROCOPA", "fed": "ELITE PLUS", "fecha": "01/11/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "GESELLSCHAFT", "fed": "ELITE PLUS", "fecha": "01/11/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "COPA ORO", "fed": "ELITE PLUS", "fecha": "01/11/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "COPA UNIÓN", "fed": "OBQ", "fecha": "26/10/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "ECG FLASH CUP", "fed": "MDA BLAST", "fecha": "12/10/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "SOCCER SPORTS CLUB", "fed": "OBQ", "fecha": "06/10/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "WORLD CUP", "fed": "ELITE PLUS", "fecha": "04/10/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "FOOTBALL MOBILE CLUB", "fed": "BEST EFOOTBALL", "fecha": "02/10/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "GESELLSCHAFT", "fed": "ELITE PLUS", "fecha": "27/09/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "MILENIO", "fed": "ELITE PLUS", "fecha": "24/09/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "TORNEO JOGA BONITO", "fed": "FED 94", "fecha": "21/09/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "EGC GUERRA DE CLANES", "fed": "MDA BLAST", "fecha": "21/09/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "TORNEO ARRIVVALL", "fed": "BEST EFOOTBALL", "fecha": "19/09/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "TORNEO FOTBALL ONLINE", "fed": "BEST EFOOTBALL", "fecha": "18/09/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "TORNEO APOKALYPSE", "fed": "BEST EFOOTBALL", "fecha": "16/09/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "BRIDGESTONE PRO", "fed": "BEST EFOOTBALL", "fecha": "15/09/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "ECLASH CUP", "fed": "FIEM", "fecha": "03/09/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "OLIMPIADAS PARÍS 2024", "fed": "", "fecha": "30/08/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "TORNEO TITANS", "fed": "BEST EFOOTBALL", "fecha": "29/08/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "TORNEO SHISHIGANG", "fed": "FEDELATAM", "fecha": "29/08/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "TORNEO SHHAMANS", "fed": "FEDELATAM", "fecha": "26/08/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "EFOOTBALL COMUNITY CUP", "fed": "", "fecha": "20/08/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "CHAMPIONS", "fed": "ELITE PLUS", "fecha": "17/08/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "WORLD CUP", "fed": "ELITE PLUS", "fecha": "01/08/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "1RA DIVISIÓN", "fed": "W.E", "fecha": "26/07/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "TORNEO AIR MALL", "fed": "BEST EFOOTBALL", "fecha": "25/07/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "FOOTBALL LAGLINE", "fed": "BEST EFOOTBALL", "fecha": "22/07/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "BALLON D'OR", "fed": "FEDELATAM", "fecha": "21/07/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "COPA KRYPTON", "fed": "FIEM", "fecha": "15/07/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "2DA DIVISIÓN", "fed": "W.E", "fecha": "06/07/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "COPA DA LIGA", "fed": "MERCOSUL", "fecha": "22/06/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "ALIANZA", "fed": "FIEM", "fecha": "07/06/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "1RA DIVISIÓN", "fed": "ELITE PLUS", "fecha": "06/06/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "LATAM LEAGUE", "fed": "", "fecha": "29/05/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "ECLASH CUP", "fed": "FIEM", "fecha": "29/05/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "LIGA \"D\"", "fed": "FIEM", "fecha": "14/05/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "THE MESSI EXPERIENCE", "fed": "FEDELATAM", "fecha": "11/04/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "LATIN SOCCER", "fed": "LATIN SOCCER", "fecha": "04/04/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "CBE SOCCER", "fed": "BEST EFOOTBALL", "fecha": "30/03/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "SULAMERICANA", "fed": "MERCOSUL", "fecha": "22/03/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "AFFIP LEAGUE", "fed": "AFFIP", "fecha": "29/02/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "COPA", "fed": "AFFIP", "fecha": "28/02/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "SUPER LIGA", "fed": "FIEM", "fecha": "24/02/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "PRIMERA DIVISIÓN", "fed": "FIEM", "fecha": "17/02/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "RELÁMPAGO DE CLANES", "fed": "FBPM", "fecha": "10/01/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "TORNEO ELITE", "fed": "", "fecha": "07/01/2024", "anio": 2024, "era": "eFootball"},
    {"torneo": "OLYMPUS CUP", "fed": "", "fecha": "13/12/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "1RA DIVISIÓN", "fed": "CLS", "fecha": "06/12/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "3RA DIVISIÓN", "fed": "W.E", "fecha": "05/12/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "SERIE A", "fed": "FIRE", "fecha": "01/12/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "COPA STAR", "fed": "FIEM", "fecha": "27/11/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "LIGA C", "fed": "MERCOSUL", "fecha": "18/10/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "COPA FBPM ED9", "fed": "FBPM", "fecha": "23/09/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "SUPER COPA", "fed": "FIRE", "fecha": "19/09/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "AFFIP LEAGUE", "fed": "AFFIP", "fecha": "17/09/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "BONSAI HOKIDACHI", "fed": "BEST EFOOTBALL", "fecha": "19/08/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "SEGUNDA DIVISIÓN", "fed": "CLS", "fecha": "22/06/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "TORNEO FEDERACIONES", "fed": "FEDEPES - FIEM", "fecha": "20/06/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "CHAMPIONS LEAGUE EFOOTBALL", "fed": "", "fecha": "02/04/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "TORNEO", "fed": "FBPM", "fecha": "26/03/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "TORNEO RELÁMPAGO", "fed": "FBPM", "fecha": "08/02/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "TORNEO RELÁMPAGO", "fed": "FBPM", "fecha": "07/01/2023", "anio": 2023, "era": "eFootball"},
    {"torneo": "COPA ALIANZA", "fed": "", "fecha": "28/10/2022", "anio": 2022, "era": "PES"},
    {"torneo": "COPA ALIANZA", "fed": "", "fecha": "04/08/2022", "anio": 2022, "era": "PES"},
    {"torneo": "SUPER COPA", "fed": "CFE", "fecha": "08/06/2022", "anio": 2022, "era": "PES"},
    {"torneo": "PRIMERA DIVISIÓN", "fed": "CFE", "fecha": "01/06/2022", "anio": 2022, "era": "PES"},
    {"torneo": "PES WORLD CLAN GAME", "fed": "", "fecha": "22/05/2022", "anio": 2022, "era": "PES"},
    {"torneo": "COPA AZUL AL ED1", "fed": "", "fecha": "20/05/2022", "anio": 2022, "era": "PES"},
    {"torneo": "TORNEO FEMUNDPES", "fed": "FEMUNDPES", "fecha": "19/05/2022", "anio": 2022, "era": "PES"},
    {"torneo": "TORNEO DE MAESTROS", "fed": "", "fecha": "11/05/2022", "anio": 2022, "era": "PES"},
    {"torneo": "TORNEO THE CRACKS", "fed": "", "fecha": "01/05/2022", "anio": 2022, "era": "PES"},
    {"torneo": "COPA PLATA", "fed": "", "fecha": "13/04/2022", "anio": 2022, "era": "PES"},
    {"torneo": "LIGA DE CLANES", "fed": "", "fecha": "04/04/2022", "anio": 2022, "era": "PES"},
    {"torneo": "GLADIATORS CUP", "fed": "", "fecha": "17/03/2022", "anio": 2022, "era": "PES"},
    {"torneo": "TORNEO CFE", "fed": "CFE", "fecha": "25/02/2022", "anio": 2022, "era": "PES"},
    {"torneo": "SÚPER COPA", "fed": "CFE", "fecha": "09/02/2022", "anio": 2022, "era": "PES"},
    {"torneo": "SEGUNDA DIVISIÓN", "fed": "ASO-PES", "fecha": "11/01/2022", "anio": 2022, "era": "PES"},
    {"torneo": "TORNEO ESTRELLA", "fed": "", "fecha": "05/11/2021", "anio": 2021, "era": "PES"},
    {"torneo": "RELÁMPAGO DE CLANES", "fed": "FBPM", "fecha": "05/11/2021", "anio": 2021, "era": "PES"},
    {"torneo": "COPA FIDP", "fed": "FIDP", "fecha": "15/10/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TORNEO BLACK PANTHERS", "fed": "", "fecha": "01/10/2021", "anio": 2021, "era": "PES"},
    {"torneo": "COPA GOP", "fed": "GOP", "fecha": "15/09/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TORNEO WAR OF GODS", "fed": "", "fecha": "05/09/2021", "anio": 2021, "era": "PES"},
    {"torneo": "COPA E-LEGENDS", "fed": "E-LEGENDS", "fecha": "01/09/2021", "anio": 2021, "era": "PES"},
    {"torneo": "ELITE CUP ED2", "fed": "", "fecha": "21/08/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TORNEO REY DE REYES", "fed": "", "fecha": "18/08/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TERCERA DIVISIÓN", "fed": "ASO-PES", "fecha": "27/07/2021", "anio": 2021, "era": "PES"},
    {"torneo": "COPA FIDP", "fed": "FIDP", "fecha": "15/07/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TORNEO BLACK PANTHERS", "fed": "", "fecha": "10/07/2021", "anio": 2021, "era": "PES"},
    {"torneo": "SUPERCUP", "fed": "", "fecha": "06/07/2021", "anio": 2021, "era": "PES"},
    {"torneo": "LIGA DE CLANES", "fed": "", "fecha": "18/06/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TORNEO FIDP", "fed": "FIDP", "fecha": "04/06/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TORNEO UNIVERSO 7", "fed": "", "fecha": "29/05/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TORNEO WAR OF GODS", "fed": "", "fecha": "26/05/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TORNEO DE MAESTROS", "fed": "", "fecha": "16/04/2021", "anio": 2021, "era": "PES"},
    {"torneo": "GOLD CUP", "fed": "", "fecha": "05/04/2021", "anio": 2021, "era": "PES"},
    {"torneo": "CUP LATIN CHAMPIONS", "fed": "", "fecha": "04/04/2021", "anio": 2021, "era": "PES"},
    {"torneo": "CHAMPIONS LEAGUE PES", "fed": "", "fecha": "29/03/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TORNEO LIGA DE CLANES", "fed": "FIDP", "fecha": "27/03/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TORNEO CHAMPIONS TITANS", "fed": "", "fecha": "22/03/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TORNEO THE CRACKS", "fed": "", "fecha": "17/02/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TORNEO CUP OF LEGENDS", "fed": "", "fecha": "10/02/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TORNEO DE GLADIADORES", "fed": "", "fecha": "15/01/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TORNEO ELITE PLAYERS", "fed": "", "fecha": "05/01/2021", "anio": 2021, "era": "PES"},
    {"torneo": "TORNEO DE MAESTROS", "fed": "", "fecha": "16/12/2020", "anio": 2020, "era": "PES"},
    {"torneo": "TORNEO DRAGONES NEGROS", "fed": "", "fecha": "01/12/2020", "anio": 2020, "era": "PES"},
    {"torneo": "COPA DE LAS ESTRELLAS", "fed": "", "fecha": "05/10/2020", "anio": 2020, "era": "PES"},
    {"torneo": "LIBERTADORES ED2", "fed": "", "fecha": "01/10/2020", "anio": 2020, "era": "PES"},
    {"torneo": "TORNEO LEGENDS CUP", "fed": "", "fecha": "27/09/2020", "anio": 2020, "era": "PES"},
    {"torneo": "TORNEO LEGENDARIOS BLACK", "fed": "", "fecha": "26/09/2020", "anio": 2020, "era": "PES"},
    {"torneo": "TORNEO ÁGUILAS AZTECAS", "fed": "", "fecha": "22/09/2020", "anio": 2020, "era": "PES"},
    {"torneo": "TORNEO VICTORIOUS DRAGON", "fed": "", "fecha": "11/09/2020", "anio": 2020, "era": "PES"},
    {"torneo": "COPA ORO", "fed": "", "fecha": "28/08/2020", "anio": 2020, "era": "PES"},
    {"torneo": "EUROLEAGUE", "fed": "", "fecha": "24/08/2020", "anio": 2020, "era": "PES"},
    {"torneo": "TORNEO CAP", "fed": "CAP", "fecha": "21/08/2020", "anio": 2020, "era": "PES"},
    {"torneo": "1RA DIVISIÓN", "fed": "ATLPM", "fecha": "15/06/2020", "anio": 2020, "era": "PES"},
    {"torneo": "TORNEO LEGENDS CUP", "fed": "", "fecha": "11/05/2020", "anio": 2020, "era": "PES"},
    {"torneo": "LEAGUE FLPM", "fed": "FLPM", "fecha": "02/05/2020", "anio": 2020, "era": "PES"},
    {"torneo": "TORNEO DRAGONES LEGENDARIOS", "fed": "", "fecha": "24/04/2020", "anio": 2020, "era": "PES"},
    {"torneo": "GUERRA DE CLANES", "fed": "ASO-PES", "fecha": "14/04/2020", "anio": 2020, "era": "PES"},
    {"torneo": "INTERNATIONAL CUP 2DA EDICIÓN", "fed": "", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "LEONES LATINOS", "fed": "", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "TORNEO FLPM", "fed": "FLPM", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "TORNEO VENOM", "fed": "", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "SEGUNDA DIVISIÓN ED. 2", "fed": "ASO-PES", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "CHAMPIONS LEAGUE", "fed": "UZUMAKI", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "TORNEO JOGA BONITO", "fed": "", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "2DA DIVISIÓN", "fed": "IFP", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "COPA ASCENSO", "fed": "", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "LIGA DE CLANES 2019 ED1", "fed": "", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "MUNDIAL DE CLANES", "fed": "", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "TORNEO UZUMAKI", "fed": "UZUMAKI", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "TERCERA DIVISIÓN", "fed": "ASO-PES", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "SEGUNDA DIVISIÓN ED. 1", "fed": "ASO-PES", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "PRIMERA DIVISIÓN", "fed": "ASO-PES", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "CHAMPIONS LEAGUE", "fed": "ASO-PES", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "DÉCIMO-PRIMERA EDICIÓN GUERRA DE CLANES", "fed": "ASO-PES", "fecha": "", "anio": 2019, "era": "PES"},
    {"torneo": "COPA MUNDIAL PES 18", "fed": "", "fecha": "", "anio": 2018, "era": "PES"},
    {"torneo": "COPA KONAMI", "fed": "", "fecha": "", "anio": 2018, "era": "PES"},
    {"torneo": "CAMPEONATO WISP", "fed": "", "fecha": "", "anio": 2018, "era": "PES"},
    {"torneo": "TORNEO PES2018", "fed": "", "fecha": "", "anio": 2018, "era": "PES"},
    {"torneo": "LEONES DE AMÉRICA", "fed": "", "fecha": "", "anio": 2018, "era": "PES"},
    {"torneo": "COPA PES UNITED", "fed": "", "fecha": "", "anio": 2018, "era": "PES"},
    {"torneo": "COPA LATINOS", "fed": "", "fecha": "", "anio": 2018, "era": "PES"},
    {"torneo": "TORNEO UZUMAKI", "fed": "UZUMAKI", "fecha": "", "anio": 2018, "era": "PES"},
    {"torneo": "4TA EDICIÓN GUERRA DE CLANES", "fed": "ASO-PES", "fecha": "", "anio": 2018, "era": "PES"}
  ],

  // ================= HISTORIAL COMPLETO VS. CLANES (PES + eFOOTBALL + GLOBAL) =================
  historialClanes: {"resumen": {"global": {"clanes": 67, "series": 2702, "g": 1672, "e": 236, "p": 794, "pct": 64.8, "favor": 63}, "ef": {"clanes": 66, "series": 2065, "g": 1265, "e": 185, "p": 615, "pct": 64.2, "favor": 60, "vsTot": 13419, "vsG": 6403, "vsE": 2300, "vsP": 4716, "gf": 23141, "gc": 19493, "dif": 3648, "finales": 314, "titulos": 207, "subcamp": 107, "efFinales": 65.9, "defPJ": 143, "defPG": 87, "defPct": 60.8}, "pes": {"clanes": 26, "series": 608, "g": 395, "e": 44, "p": 169, "pct": 67.4, "favor": 26}, "efPorAnio": [{"anio": 2023, "series": 286, "g": 172, "e": 21, "p": 93, "pct": 62.6, "vsTot": 2678, "gf": 4245, "gc": 3829, "dif": 416, "defPJ": 9, "defPG": 6, "finales": 16, "titulos": 16}, {"anio": 2024, "series": 650, "g": 388, "e": 49, "p": 213, "pct": 62.2, "vsTot": 4728, "gf": 7515, "gc": 6366, "dif": 1149, "defPJ": 48, "defPG": 30, "finales": 56, "titulos": 56}, {"anio": 2025, "series": 829, "g": 519, "e": 85, "p": 225, "pct": 66.0, "vsTot": 4488, "gf": 8263, "gc": 6752, "dif": 1511, "defPJ": 59, "defPG": 34, "finales": 102, "titulos": 102}, {"anio": 2026, "series": 300, "g": 186, "e": 30, "p": 84, "pct": 65.3, "vsTot": 1525, "gf": 3118, "gc": 2546, "dif": 572, "defPJ": 27, "defPG": 17, "finales": 33, "titulos": 33}]}, "clanes": [{"nombre": "Black Leyends", "alias": "", "sigla": "BKL", "era": "PES + eF", "rivalidadId": "black-leyends", "logo": "assets/rival-black-leyends.jpg", "notaGlobal": "Archivo histórico completo (incluye cruces previos a jul. 2023)", "global": {"ser": 148, "g": 71, "e": 15, "p": 62, "pct": 51.4, "finMI": 21, "finRiv": 14}, "ef": {"ser": 31, "g": 19, "e": 2, "p": 10, "pct": 63.4, "vsg": 111, "vse": 57, "vsp": 89, "gf": 394, "gc": 368, "dif": 26, "finMI": 2, "finRiv": 0}, "pes": {"ser": 91, "g": 44, "e": 7, "p": 40, "pct": 50.9, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Josue V", "pj": 10, "pg": 7, "pe": 1, "pp": 2, "pct": 73.3}, {"n": "Paltozo", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Exe", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Luis David", "pj": 7, "pg": 4, "pe": 2, "pp": 1, "pct": 66.7}, {"n": "Nik", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Eraldinho", "pj": 7, "pg": 4, "pe": 1, "pp": 2, "pct": 61.9}, {"n": "Marcos Vasquez", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Luccas", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}], "figurasRivalEF": [{"n": "Paltozo", "pj": 7, "pg": 6, "pe": 0, "pp": 1, "pct": 85.7}, {"n": "Yvl", "pj": 13, "pg": 6, "pe": 3, "pp": 4, "pct": 53.8}, {"n": "Fabian C", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Dary", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Aczino", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Valmir", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}], "figurasPES": ["David Osorio", "Quintero", "Sebastian N.", "FelipeMj", "Joel Ac", "Ayman", "Luis David", "Josue V"], "figurasRival": ["Arellano", "Paltozo", "Samuel", "Dary Werner", "Brian A", "Juan Jimenez", "Kelly", "Guiguiba"]}, {"nombre": "Niupi Team", "alias": "", "sigla": "NT", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 141, "g": 83, "e": 13, "p": 45, "pct": 61.9, "finMI": 9, "finRiv": 3}, "ef": {"ser": 102, "g": 57, "e": 9, "p": 36, "pct": 58.8, "vsg": 271, "vse": 86, "vsp": 227, "gf": 992, "gc": 906, "dif": 86, "finMI": 7, "finRiv": 3}, "pes": {"ser": 39, "g": 26, "e": 4, "p": 9, "pct": 70.1, "finMI": 2, "finRiv": 0}, "figurasEF": [{"n": "Jhonatan Cardona", "pj": 14, "pg": 11, "pe": 0, "pp": 3, "pct": 78.6}, {"n": "Fernando", "pj": 12, "pg": 8, "pe": 3, "pp": 1, "pct": 75.0}, {"n": "Joel Ac", "pj": 15, "pg": 9, "pe": 2, "pp": 4, "pct": 64.4}, {"n": "Alan Amarilla", "pj": 15, "pg": 9, "pe": 2, "pp": 4, "pct": 64.4}, {"n": "Pato", "pj": 6, "pg": 6, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Cesar", "pj": 7, "pg": 6, "pe": 1, "pp": 0, "pct": 90.5}, {"n": "Nik", "pj": 7, "pg": 6, "pe": 0, "pp": 1, "pct": 85.7}, {"n": "Gu1", "pj": 12, "pg": 7, "pe": 0, "pp": 5, "pct": 58.3}], "figurasRivalEF": [{"n": "Jairo", "pj": 16, "pg": 9, "pe": 1, "pp": 6, "pct": 58.3}, {"n": "Bryan", "pj": 7, "pg": 6, "pe": 1, "pp": 0, "pct": 90.5}, {"n": "Canoles", "pj": 12, "pg": 7, "pe": 2, "pp": 3, "pct": 63.9}, {"n": "Alejandro", "pj": 17, "pg": 8, "pe": 2, "pp": 7, "pct": 51.0}, {"n": "Suricato", "pj": 10, "pg": 6, "pe": 1, "pp": 3, "pct": 63.3}, {"n": "Leo", "pj": 7, "pg": 5, "pe": 0, "pp": 2, "pct": 71.4}], "figurasPES": [], "figurasRival": []}, {"nombre": "Ragnarok", "alias": "", "sigla": "RGK", "era": "PES + eF", "rivalidadId": "ragnarok", "logo": "assets/rival-ragnarok.jpg", "notaGlobal": "Archivo histórico completo (incluye era Olympus y previos a jul. 2023)", "global": {"ser": 132, "g": 67, "e": 9, "p": 56, "pct": 53.0, "finMI": 15, "finRiv": 12}, "ef": {"ser": 81, "g": 35, "e": 4, "p": 42, "pct": 44.9, "vsg": 190, "vse": 105, "vsp": 228, "gf": 714, "gc": 770, "dif": -56, "finMI": 4, "finRiv": 11}, "pes": {"ser": 48, "g": 28, "e": 4, "p": 16, "pct": 61.1, "finMI": 8, "finRiv": 2}, "figurasEF": [{"n": "Brayan C", "pj": 7, "pg": 6, "pe": 0, "pp": 1, "pct": 85.7}, {"n": "Belman", "pj": 13, "pg": 7, "pe": 2, "pp": 4, "pct": 59.0}, {"n": "Jessinho", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Arthur", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "JV", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Gustavo D", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Gu1", "pj": 4, "pg": 2, "pe": 1, "pp": 1, "pct": 58.3}], "figurasRivalEF": [{"n": "Juninho", "pj": 40, "pg": 28, "pe": 7, "pp": 5, "pct": 75.8}, {"n": "Alexandre", "pj": 42, "pg": 24, "pe": 10, "pp": 8, "pct": 65.1}, {"n": "Diego A", "pj": 22, "pg": 18, "pe": 3, "pp": 1, "pct": 86.4}, {"n": "Shem", "pj": 23, "pg": 18, "pe": 1, "pp": 4, "pct": 79.7}, {"n": "Khevin", "pj": 17, "pg": 13, "pe": 2, "pp": 2, "pct": 80.4}, {"n": "Pedro", "pj": 12, "pg": 9, "pe": 1, "pp": 2, "pct": 77.8}], "figurasPES": ["Jhonatan Cardona", "FelipeMj", "Quintero", "Blackwhite", "Eraldinho", "Pedrinho", "Belman", "Joel Ac", "Brayan C"], "figurasRival": ["Juninho", "Oigres", "Medrado", "Alexandre", "Liu", "Jairo C", "Nicolas H", "Pedro"]}, {"nombre": "Falcons", "alias": "", "sigla": "F", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 118, "g": 92, "e": 11, "p": 15, "pct": 81.1, "finMI": 2, "finRiv": 0}, "ef": {"ser": 118, "g": 92, "e": 11, "p": 15, "pct": 81.1, "vsg": 391, "vse": 129, "vsp": 178, "gf": 1410, "gc": 898, "dif": 512, "finMI": 2, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Blackwhite", "pj": 20, "pg": 14, "pe": 1, "pp": 5, "pct": 71.7}, {"n": "Luccas", "pj": 13, "pg": 11, "pe": 1, "pp": 1, "pct": 87.2}, {"n": "Nik", "pj": 9, "pg": 9, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Edson", "pj": 11, "pg": 9, "pe": 2, "pp": 0, "pct": 87.9}, {"n": "Pedrinho", "pj": 13, "pg": 9, "pe": 3, "pp": 1, "pct": 76.9}, {"n": "Diego K", "pj": 19, "pg": 10, "pe": 4, "pp": 5, "pct": 59.6}, {"n": "Dhiego N", "pj": 8, "pg": 7, "pe": 1, "pp": 0, "pct": 91.7}, {"n": "Fernando", "pj": 10, "pg": 7, "pe": 3, "pp": 0, "pct": 80.0}], "figurasRivalEF": [{"n": "Luis", "pj": 31, "pg": 16, "pe": 4, "pp": 11, "pct": 55.9}, {"n": "Camilo", "pj": 15, "pg": 7, "pe": 2, "pp": 6, "pct": 51.1}, {"n": "Gustavo", "pj": 8, "pg": 4, "pe": 3, "pp": 1, "pct": 62.5}, {"n": "Dudu", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Lelin", "pj": 5, "pg": 3, "pe": 0, "pp": 2, "pct": 60.0}, {"n": "Moura", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}], "figurasPES": [], "figurasRival": []}, {"nombre": "Darkness Spartans", "alias": "", "sigla": "DAS", "era": "Solo eF", "rivalidadId": "darkness-spartans", "logo": "assets/rival-darkness-spartans.jpg", "notaGlobal": "", "global": {"ser": 105, "g": 54, "e": 11, "p": 40, "pct": 54.9, "finMI": 15, "finRiv": 13}, "ef": {"ser": 105, "g": 54, "e": 11, "p": 40, "pct": 54.9, "vsg": 264, "vse": 125, "vsp": 257, "gf": 1161, "gc": 1105, "dif": 56, "finMI": 12, "finRiv": 13}, "pes": null, "figurasEF": [{"n": "Luccas", "pj": 34, "pg": 18, "pe": 7, "pp": 9, "pct": 59.8}, {"n": "Joel Ac", "pj": 24, "pg": 13, "pe": 3, "pp": 8, "pct": 58.3}, {"n": "Jhonatan Cardona", "pj": 14, "pg": 7, "pe": 3, "pp": 4, "pct": 57.1}, {"n": "Abdiel", "pj": 5, "pg": 5, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Eraldinho", "pj": 10, "pg": 5, "pe": 5, "pp": 0, "pct": 66.7}, {"n": "Belman", "pj": 9, "pg": 5, "pe": 2, "pp": 2, "pct": 63.0}, {"n": "Pedrinho", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}, {"n": "Andres", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}], "figurasRivalEF": [{"n": "Juan", "pj": 37, "pg": 24, "pe": 4, "pp": 9, "pct": 68.5}, {"n": "Jason", "pj": 21, "pg": 12, "pe": 6, "pp": 3, "pct": 66.7}, {"n": "Kaio", "pj": 19, "pg": 12, "pe": 2, "pp": 5, "pct": 66.7}, {"n": "Will", "pj": 14, "pg": 7, "pe": 4, "pp": 3, "pct": 59.5}, {"n": "Nicocavs", "pj": 5, "pg": 5, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Nico", "pj": 7, "pg": 5, "pe": 1, "pp": 1, "pct": 76.2}], "figurasPES": [], "figurasRival": ["Juan", "Nicocavs", "Luckz", "Navas", "Kaio", "Patukzn", "Jeffry", "Theylor"]}, {"nombre": "Indestructibles", "alias": "", "sigla": "I", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 104, "g": 60, "e": 6, "p": 38, "pct": 59.6, "finMI": 6, "finRiv": 4}, "ef": {"ser": 104, "g": 60, "e": 6, "p": 38, "pct": 59.6, "vsg": 323, "vse": 149, "vsp": 271, "gf": 1164, "gc": 1093, "dif": 71, "finMI": 6, "finRiv": 4}, "pes": null, "figurasEF": [{"n": "Eraldinho", "pj": 23, "pg": 14, "pe": 4, "pp": 5, "pct": 66.7}, {"n": "Pedrinho", "pj": 20, "pg": 11, "pe": 5, "pp": 4, "pct": 63.3}, {"n": "Nik", "pj": 14, "pg": 9, "pe": 2, "pp": 3, "pct": 69.0}, {"n": "Alan Amarilla", "pj": 16, "pg": 8, "pe": 4, "pp": 4, "pct": 58.3}, {"n": "Dhiego N", "pj": 11, "pg": 7, "pe": 2, "pp": 2, "pct": 69.7}, {"n": "Blackwhite", "pj": 12, "pg": 7, "pe": 2, "pp": 3, "pct": 63.9}, {"n": "LV7", "pj": 8, "pg": 6, "pe": 0, "pp": 2, "pct": 75.0}, {"n": "Luccas", "pj": 5, "pg": 5, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Cárdenas", "pj": 16, "pg": 13, "pe": 0, "pp": 3, "pct": 81.2}, {"n": "Mago", "pj": 15, "pg": 8, "pe": 5, "pp": 2, "pct": 64.4}, {"n": "Carlos Leon", "pj": 12, "pg": 8, "pe": 0, "pp": 4, "pct": 66.7}, {"n": "Fabricio", "pj": 11, "pg": 7, "pe": 1, "pp": 3, "pct": 66.7}, {"n": "Pastrana", "pj": 8, "pg": 6, "pe": 0, "pp": 2, "pct": 75.0}, {"n": "Nik", "pj": 9, "pg": 6, "pe": 1, "pp": 2, "pct": 70.4}], "figurasPES": [], "figurasRival": []}, {"nombre": "Shelby", "alias": "", "sigla": "SHB", "era": "PES + eF", "rivalidadId": "shelby", "logo": "assets/rival-shelby.jpg", "notaGlobal": "", "global": {"ser": 93, "g": 49, "e": 7, "p": 37, "pct": 55.2, "finMI": 4, "finRiv": 5}, "ef": {"ser": 64, "g": 31, "e": 4, "p": 29, "pct": 50.5, "vsg": 188, "vse": 80, "vsp": 181, "gf": 689, "gc": 662, "dif": 27, "finMI": 3, "finRiv": 3}, "pes": {"ser": 29, "g": 18, "e": 3, "p": 8, "pct": 65.5, "finMI": 1, "finRiv": 3}, "figurasEF": [{"n": "Luccas", "pj": 17, "pg": 10, "pe": 1, "pp": 6, "pct": 60.8}, {"n": "Joel Ac", "pj": 13, "pg": 8, "pe": 3, "pp": 2, "pct": 69.2}, {"n": "FelipeMj", "pj": 13, "pg": 8, "pe": 2, "pp": 3, "pct": 66.7}, {"n": "Jairo C", "pj": 6, "pg": 6, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Seat", "pj": 9, "pg": 6, "pe": 1, "pp": 2, "pct": 70.4}, {"n": "Luis David", "pj": 9, "pg": 6, "pe": 0, "pp": 3, "pct": 66.7}, {"n": "Gu1", "pj": 10, "pg": 6, "pe": 1, "pp": 3, "pct": 63.3}, {"n": "Nico", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}], "figurasRivalEF": [{"n": "Luckz", "pj": 13, "pg": 10, "pe": 0, "pp": 3, "pct": 76.9}, {"n": "Diego", "pj": 10, "pg": 7, "pe": 1, "pp": 2, "pct": 73.3}, {"n": "Pietrø", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Leo", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "One", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Criss", "pj": 12, "pg": 5, "pe": 3, "pp": 4, "pct": 50.0}], "figurasPES": ["Karlos S", "Obando", "Luis David", "FelipeMj", "Blackwhite", "David Osorio", "Exe", "Bruninho"], "figurasRival": ["Mago", "Diego Muniz", "Roney", "One", "Leo", "Mayorquin", "Andrés G", "Luckz"]}, {"nombre": "SOW", "alias": "", "sigla": "S", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 88, "g": 45, "e": 7, "p": 36, "pct": 53.8, "finMI": 2, "finRiv": 4}, "ef": {"ser": 88, "g": 45, "e": 7, "p": 36, "pct": 53.8, "vsg": 293, "vse": 119, "vsp": 274, "gf": 1064, "gc": 988, "dif": 76, "finMI": 2, "finRiv": 4}, "pes": null, "figurasEF": [{"n": "Pedrinho", "pj": 20, "pg": 14, "pe": 2, "pp": 4, "pct": 73.3}, {"n": "Dhiego N", "pj": 11, "pg": 9, "pe": 1, "pp": 1, "pct": 84.8}, {"n": "FelipeMj", "pj": 16, "pg": 8, "pe": 4, "pp": 4, "pct": 58.3}, {"n": "Karlos S", "pj": 11, "pg": 7, "pe": 1, "pp": 3, "pct": 66.7}, {"n": "Belman", "pj": 13, "pg": 7, "pe": 3, "pp": 3, "pct": 61.5}, {"n": "MF", "pj": 5, "pg": 5, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Luis David", "pj": 11, "pg": 6, "pe": 2, "pp": 3, "pct": 60.6}, {"n": "Carlos SP", "pj": 5, "pg": 4, "pe": 1, "pp": 0, "pct": 86.7}], "figurasRivalEF": [{"n": "Diego Alonso", "pj": 33, "pg": 26, "pe": 4, "pp": 3, "pct": 82.8}, {"n": "Ruan", "pj": 21, "pg": 12, "pe": 2, "pp": 7, "pct": 60.3}, {"n": "Cristian", "pj": 10, "pg": 6, "pe": 1, "pp": 3, "pct": 63.3}, {"n": "Luis Ortiz", "pj": 7, "pg": 5, "pe": 0, "pp": 2, "pct": 71.4}, {"n": "Vielman", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Gustagol", "pj": 12, "pg": 6, "pe": 1, "pp": 5, "pct": 52.8}], "figurasPES": [], "figurasRival": []}, {"nombre": "LDS", "alias": "", "sigla": "L", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 83, "g": 59, "e": 8, "p": 16, "pct": 74.3, "finMI": 0, "finRiv": 0}, "ef": {"ser": 62, "g": 43, "e": 6, "p": 13, "pct": 72.6, "vsg": 213, "vse": 86, "vsp": 142, "gf": 767, "gc": 598, "dif": 169, "finMI": 0, "finRiv": 0}, "pes": {"ser": 21, "g": 16, "e": 2, "p": 3, "pct": 79.4, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Eraldinho", "pj": 10, "pg": 10, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Belman", "pj": 17, "pg": 10, "pe": 1, "pp": 6, "pct": 60.8}, {"n": "Nik", "pj": 6, "pg": 6, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Alan Amarilla", "pj": 8, "pg": 6, "pe": 1, "pp": 1, "pct": 79.2}, {"n": "Karlos S", "pj": 9, "pg": 6, "pe": 1, "pp": 2, "pct": 70.4}, {"n": "Exe", "pj": 6, "pg": 5, "pe": 1, "pp": 0, "pct": 88.9}, {"n": "Luis David", "pj": 8, "pg": 5, "pe": 1, "pp": 2, "pct": 66.7}, {"n": "Gabriel Souza", "pj": 7, "pg": 4, "pe": 3, "pp": 0, "pct": 71.4}], "figurasRivalEF": [{"n": "Dalson", "pj": 19, "pg": 11, "pe": 4, "pp": 4, "pct": 64.9}, {"n": "Jr7", "pj": 12, "pg": 7, "pe": 3, "pp": 2, "pct": 66.7}, {"n": "Julio", "pj": 13, "pg": 7, "pe": 2, "pp": 4, "pct": 59.0}, {"n": "Enrique", "pj": 8, "pg": 5, "pe": 1, "pp": 2, "pct": 66.7}, {"n": "Manuel", "pj": 9, "pg": 5, "pe": 1, "pp": 3, "pct": 59.3}, {"n": "Bryan", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}], "figurasPES": [], "figurasRival": []}, {"nombre": "Furia Nocturna", "alias": "", "sigla": "FN", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 79, "g": 63, "e": 7, "p": 9, "pct": 82.7, "finMI": 2, "finRiv": 0}, "ef": {"ser": 57, "g": 46, "e": 5, "p": 6, "pct": 83.6, "vsg": 185, "vse": 62, "vsp": 79, "gf": 608, "gc": 373, "dif": 235, "finMI": 2, "finRiv": 0}, "pes": {"ser": 22, "g": 17, "e": 2, "p": 3, "pct": 80.3, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "David Osorio", "pj": 8, "pg": 7, "pe": 0, "pp": 1, "pct": 87.5}, {"n": "Exe", "pj": 6, "pg": 5, "pe": 1, "pp": 0, "pct": 88.9}, {"n": "Jhonatan Cardona", "pj": 6, "pg": 5, "pe": 0, "pp": 1, "pct": 83.3}, {"n": "Nik", "pj": 7, "pg": 5, "pe": 1, "pp": 1, "pct": 76.2}, {"n": "Joel Ac", "pj": 10, "pg": 5, "pe": 4, "pp": 1, "pct": 63.3}, {"n": "Blackwhite", "pj": 9, "pg": 5, "pe": 1, "pp": 3, "pct": 59.3}, {"n": "Marcos Vasquez", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Pato", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Alan", "pj": 12, "pg": 7, "pe": 1, "pp": 4, "pct": 61.1}, {"n": "Kevin", "pj": 8, "pg": 3, "pe": 4, "pp": 1, "pct": 54.2}, {"n": "Josmar", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Rommel", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Potoy", "pj": 5, "pg": 2, "pe": 2, "pp": 1, "pct": 53.3}, {"n": "Goncalo", "pj": 6, "pg": 2, "pe": 3, "pp": 1, "pct": 50.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "New Gods", "alias": "", "sigla": "NG", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 77, "g": 56, "e": 10, "p": 11, "pct": 77.1, "finMI": 3, "finRiv": 0}, "ef": {"ser": 77, "g": 56, "e": 10, "p": 11, "pct": 77.1, "vsg": 265, "vse": 88, "vsp": 157, "gf": 917, "gc": 679, "dif": 238, "finMI": 3, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Edson", "pj": 6, "pg": 6, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Luis David", "pj": 8, "pg": 6, "pe": 1, "pp": 1, "pct": 79.2}, {"n": "David Osorio", "pj": 9, "pg": 6, "pe": 2, "pp": 1, "pct": 74.1}, {"n": "Josue V", "pj": 7, "pg": 5, "pe": 2, "pp": 0, "pct": 81.0}, {"n": "Exe", "pj": 6, "pg": 5, "pe": 0, "pp": 1, "pct": 83.3}, {"n": "William", "pj": 6, "pg": 5, "pe": 0, "pp": 1, "pct": 83.3}, {"n": "Belman", "pj": 7, "pg": 5, "pe": 0, "pp": 2, "pct": 71.4}, {"n": "LV7", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Omar", "pj": 12, "pg": 7, "pe": 2, "pp": 3, "pct": 63.9}, {"n": "Fabián", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Daniel", "pj": 8, "pg": 5, "pe": 0, "pp": 3, "pct": 62.5}, {"n": "Olivera", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Gian", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}, {"n": "Meneses", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Team Secret", "alias": "", "sigla": "TS", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 76, "g": 52, "e": 6, "p": 18, "pct": 71.1, "finMI": 2, "finRiv": 1}, "ef": {"ser": 76, "g": 52, "e": 6, "p": 18, "pct": 71.1, "vsg": 227, "vse": 77, "vsp": 145, "gf": 800, "gc": 634, "dif": 166, "finMI": 2, "finRiv": 1}, "pes": null, "figurasEF": [{"n": "Joel Ac", "pj": 12, "pg": 8, "pe": 3, "pp": 1, "pct": 75.0}, {"n": "Luccas", "pj": 10, "pg": 8, "pe": 0, "pp": 2, "pct": 80.0}, {"n": "Exe", "pj": 12, "pg": 8, "pe": 2, "pp": 2, "pct": 72.2}, {"n": "Jhonatan Cardona", "pj": 7, "pg": 6, "pe": 1, "pp": 0, "pct": 90.5}, {"n": "Dhiego N", "pj": 6, "pg": 5, "pe": 1, "pp": 0, "pct": 88.9}, {"n": "FelipeMj", "pj": 8, "pg": 5, "pe": 3, "pp": 0, "pct": 75.0}, {"n": "Blackwhite", "pj": 10, "pg": 6, "pe": 0, "pp": 4, "pct": 60.0}, {"n": "William", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Raquelson", "pj": 15, "pg": 8, "pe": 4, "pp": 3, "pct": 62.2}, {"n": "David", "pj": 9, "pg": 6, "pe": 2, "pp": 1, "pct": 74.1}, {"n": "Rabelo", "pj": 10, "pg": 5, "pe": 2, "pp": 3, "pct": 56.7}, {"n": "Fran", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Deivid", "pj": 8, "pg": 4, "pe": 1, "pp": 3, "pct": 54.2}, {"n": "José C", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "MPG", "alias": "", "sigla": "M", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 71, "g": 50, "e": 6, "p": 15, "pct": 73.2, "finMI": 5, "finRiv": 2}, "ef": {"ser": 60, "g": 41, "e": 5, "p": 14, "pct": 71.1, "vsg": 188, "vse": 43, "vsp": 114, "gf": 633, "gc": 460, "dif": 173, "finMI": 5, "finRiv": 2}, "pes": {"ser": 11, "g": 9, "e": 1, "p": 1, "pct": 84.8, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Joel Ac", "pj": 16, "pg": 9, "pe": 3, "pp": 4, "pct": 62.5}, {"n": "Diego K", "pj": 10, "pg": 7, "pe": 2, "pp": 1, "pct": 76.7}, {"n": "Jairo C", "pj": 7, "pg": 6, "pe": 0, "pp": 1, "pct": 85.7}, {"n": "Alan Amarilla", "pj": 7, "pg": 6, "pe": 0, "pp": 1, "pct": 85.7}, {"n": "Luis Fernando", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Luccas", "pj": 11, "pg": 5, "pe": 4, "pp": 2, "pct": 57.6}, {"n": "Criss Castro", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Karlos S", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}], "figurasRivalEF": [{"n": "Javier", "pj": 9, "pg": 6, "pe": 1, "pp": 2, "pct": 70.4}, {"n": "Ronald", "pj": 10, "pg": 6, "pe": 1, "pp": 3, "pct": 63.3}, {"n": "Aldair", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "David", "pj": 11, "pg": 5, "pe": 4, "pp": 2, "pct": 57.6}, {"n": "Ramírez", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}, {"n": "Jhonatan", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "PureSkill", "alias": "", "sigla": "PSK", "era": "PES + eF", "rivalidadId": "pureskill", "logo": "assets/rival-pureskill.jpg", "notaGlobal": "", "global": {"ser": 69, "g": 46, "e": 10, "p": 13, "pct": 71.5, "finMI": 7, "finRiv": 3}, "ef": {"ser": 41, "g": 25, "e": 8, "p": 8, "pct": 67.5, "vsg": 145, "vse": 49, "vsp": 100, "gf": 542, "gc": 466, "dif": 76, "finMI": 3, "finRiv": 2}, "pes": {"ser": 28, "g": 21, "e": 2, "p": 5, "pct": 77.4, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Luccas", "pj": 11, "pg": 9, "pe": 2, "pp": 0, "pct": 87.9}, {"n": "Nico", "pj": 7, "pg": 6, "pe": 0, "pp": 1, "pct": 85.7}, {"n": "FelipeMj", "pj": 5, "pg": 5, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Edson", "pj": 7, "pg": 5, "pe": 1, "pp": 1, "pct": 76.2}, {"n": "Joel Ac", "pj": 9, "pg": 5, "pe": 1, "pp": 3, "pct": 59.3}, {"n": "Gabriel Souza", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}, {"n": "Seat", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}, {"n": "Anderson B", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Gustavo", "pj": 10, "pg": 6, "pe": 1, "pp": 3, "pct": 63.3}, {"n": "Gabriel", "pj": 12, "pg": 6, "pe": 0, "pp": 6, "pct": 50.0}, {"n": "Ilians", "pj": 10, "pg": 5, "pe": 1, "pp": 4, "pct": 53.3}, {"n": "Erick N", "pj": 11, "pg": 5, "pe": 2, "pp": 4, "pct": 51.5}, {"n": "Rick", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Sebastian", "pj": 7, "pg": 4, "pe": 1, "pp": 2, "pct": 61.9}], "figurasPES": ["FelipeMj", "Sebastian N.", "Diego Fabian", "Fernando", "Josue V", "Nico", "Quintero", "Nik"], "figurasRival": ["Ilians", "Mathias", "Dionisio", "Biel", "Gabriel"]}, {"nombre": "LCDP", "alias": "", "sigla": "LCDP", "era": "PES + eF", "rivalidadId": "lcdp", "logo": "assets/rival-lcdp.jpg", "notaGlobal": "", "global": {"ser": 65, "g": 37, "e": 4, "p": 24, "pct": 59.0, "finMI": 7, "finRiv": 5}, "ef": {"ser": 8, "g": 5, "e": 2, "p": 1, "pct": 70.8, "vsg": 36, "vse": 16, "vsp": 22, "gf": 88, "gc": 72, "dif": 16, "finMI": 0, "finRiv": 0}, "pes": {"ser": 57, "g": 32, "e": 2, "p": 23, "pct": 57.3, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Karlos S", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Diego Fabian", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Sergio David", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Luis David", "pj": 5, "pg": 3, "pe": 1, "pp": 1, "pct": 66.7}, {"n": "Renato", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Camilo B", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}], "figurasRivalEF": [{"n": "Barbosa", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Steward", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Edu", "pj": 7, "pg": 3, "pe": 3, "pp": 1, "pct": 57.1}, {"n": "Jhonny", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": ["Gabriel Souza", "Obando", "Luis David", "Belman", "Karlos S", "Josue V", "Joel Ac", "FelipeMj"], "figurasRival": ["Andrespg", "Jhonny", "Edu", "Diegby", "Criss", "Stiven R", "David N", "Yester"]}, {"nombre": "Mictlan", "alias": "", "sigla": "M", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 64, "g": 44, "e": 5, "p": 15, "pct": 71.4, "finMI": 4, "finRiv": 1}, "ef": {"ser": 64, "g": 44, "e": 5, "p": 15, "pct": 71.4, "vsg": 200, "vse": 60, "vsp": 112, "gf": 711, "gc": 514, "dif": 197, "finMI": 4, "finRiv": 1}, "pes": null, "figurasEF": [{"n": "Luccas", "pj": 10, "pg": 8, "pe": 2, "pp": 0, "pct": 86.7}, {"n": "Blackwhite", "pj": 11, "pg": 8, "pe": 2, "pp": 1, "pct": 78.8}, {"n": "Jhonatan Cardona", "pj": 9, "pg": 7, "pe": 0, "pp": 2, "pct": 77.8}, {"n": "Cesar", "pj": 5, "pg": 5, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Joel Ac", "pj": 10, "pg": 6, "pe": 1, "pp": 3, "pct": 63.3}, {"n": "Belman", "pj": 7, "pg": 5, "pe": 0, "pp": 2, "pct": 71.4}, {"n": "Yori", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Diego Fabian", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}], "figurasRivalEF": [{"n": "Gere", "pj": 10, "pg": 6, "pe": 2, "pp": 2, "pct": 66.7}, {"n": "Cabelo", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Ademilton", "pj": 8, "pg": 4, "pe": 2, "pp": 2, "pct": 58.3}, {"n": "Santi", "pj": 6, "pg": 3, "pe": 1, "pp": 2, "pct": 55.6}, {"n": "Kevin M", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}, {"n": "Mercado", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}], "figurasPES": [], "figurasRival": []}, {"nombre": "Death Cadets", "alias": "", "sigla": "DC", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 62, "g": 36, "e": 3, "p": 23, "pct": 59.7, "finMI": 7, "finRiv": 3}, "ef": {"ser": 62, "g": 36, "e": 3, "p": 23, "pct": 59.7, "vsg": 192, "vse": 66, "vsp": 147, "gf": 681, "gc": 595, "dif": 86, "finMI": 7, "finRiv": 3}, "pes": null, "figurasEF": [{"n": "Exe", "pj": 17, "pg": 14, "pe": 2, "pp": 1, "pct": 86.3}, {"n": "Luccas", "pj": 20, "pg": 13, "pe": 2, "pp": 5, "pct": 68.3}, {"n": "Abdiel", "pj": 12, "pg": 8, "pe": 1, "pp": 3, "pct": 69.4}, {"n": "Nik", "pj": 14, "pg": 8, "pe": 1, "pp": 5, "pct": 59.5}, {"n": "Dhiego N", "pj": 6, "pg": 5, "pe": 1, "pp": 0, "pct": 88.9}, {"n": "Joel Ac", "pj": 12, "pg": 7, "pe": 0, "pp": 5, "pct": 58.3}, {"n": "Blackwhite", "pj": 10, "pg": 6, "pe": 0, "pp": 4, "pct": 60.0}, {"n": "Luiz Nub", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "KM", "pj": 20, "pg": 11, "pe": 2, "pp": 7, "pct": 58.3}, {"n": "Omar", "pj": 9, "pg": 6, "pe": 1, "pp": 2, "pct": 70.4}, {"n": "Manu", "pj": 15, "pg": 7, "pe": 2, "pp": 6, "pct": 51.1}, {"n": "Victor", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Teo", "pj": 8, "pg": 5, "pe": 0, "pp": 3, "pct": 62.5}, {"n": "JV", "pj": 9, "pg": 5, "pe": 1, "pp": 3, "pct": 59.3}], "figurasPES": [], "figurasRival": []}, {"nombre": "PlayPES", "alias": "", "sigla": "P", "era": "Solo PES", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 55, "g": 33, "e": 3, "p": 19, "pct": 61.8, "finMI": 0, "finRiv": 0}, "ef": null, "pes": {"ser": 55, "g": 33, "e": 3, "p": 19, "pct": 61.8, "finMI": null, "finRiv": null}, "figurasEF": [], "figurasRivalEF": [], "figurasPES": [], "figurasRival": []}, {"nombre": "Elite JKZ", "alias": "", "sigla": "EJ", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 55, "g": 22, "e": 0, "p": 33, "pct": 40.0, "finMI": 3, "finRiv": 12}, "ef": {"ser": 55, "g": 22, "e": 0, "p": 33, "pct": 40.0, "vsg": 160, "vse": 63, "vsp": 198, "gf": 605, "gc": 684, "dif": -79, "finMI": 3, "finRiv": 12}, "pes": null, "figurasEF": [{"n": "Nik", "pj": 13, "pg": 9, "pe": 1, "pp": 3, "pct": 71.8}, {"n": "Luccas", "pj": 11, "pg": 8, "pe": 0, "pp": 3, "pct": 72.7}, {"n": "Dhiego N", "pj": 12, "pg": 7, "pe": 1, "pp": 4, "pct": 61.1}, {"n": "Mauro", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}, {"n": "Jessinho", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "TioSam", "pj": 6, "pg": 3, "pe": 1, "pp": 2, "pct": 55.6}, {"n": "Luis Flores", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Axel", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}], "figurasRivalEF": [{"n": "Luiz nub", "pj": 28, "pg": 18, "pe": 7, "pp": 3, "pct": 72.6}, {"n": "Pastrana", "pj": 20, "pg": 14, "pe": 5, "pp": 1, "pct": 78.3}, {"n": "Diego", "pj": 16, "pg": 11, "pe": 1, "pp": 4, "pct": 70.8}, {"n": "Mago", "pj": 13, "pg": 9, "pe": 0, "pp": 4, "pct": 69.2}, {"n": "Guillerme", "pj": 13, "pg": 8, "pe": 2, "pp": 3, "pct": 66.7}, {"n": "Cesar", "pj": 13, "pg": 8, "pe": 1, "pp": 4, "pct": 64.1}], "figurasPES": [], "figurasRival": []}, {"nombre": "Nueva Generación", "alias": "", "sigla": "NG", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 53, "g": 32, "e": 6, "p": 15, "pct": 64.2, "finMI": 0, "finRiv": 0}, "ef": {"ser": 23, "g": 12, "e": 3, "p": 8, "pct": 56.5, "vsg": 87, "vse": 58, "vsp": 71, "gf": 319, "gc": 270, "dif": 49, "finMI": 0, "finRiv": 0}, "pes": {"ser": 30, "g": 20, "e": 3, "p": 7, "pct": 70.0, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Gustavo D", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "CS", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Camilo B", "pj": 5, "pg": 3, "pe": 1, "pp": 1, "pct": 66.7}, {"n": "Yori", "pj": 5, "pg": 3, "pe": 1, "pp": 1, "pct": 66.7}, {"n": "Kendel", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Josue V", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Base", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Checho", "pj": 13, "pg": 6, "pe": 4, "pp": 3, "pct": 56.4}, {"n": "Jose", "pj": 8, "pg": 5, "pe": 0, "pp": 3, "pct": 62.5}, {"n": "Lemar", "pj": 9, "pg": 4, "pe": 3, "pp": 2, "pct": 55.6}, {"n": "Roldensky", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}, {"n": "Yender", "pj": 4, "pg": 2, "pe": 2, "pp": 0, "pct": 66.7}], "figurasPES": [], "figurasRival": []}, {"nombre": "Hat Tr3ck", "alias": "", "sigla": "HT", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 53, "g": 31, "e": 3, "p": 19, "pct": 60.4, "finMI": 4, "finRiv": 0}, "ef": {"ser": 53, "g": 31, "e": 3, "p": 19, "pct": 60.4, "vsg": 171, "vse": 53, "vsp": 135, "gf": 587, "gc": 530, "dif": 57, "finMI": 4, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Luis David", "pj": 11, "pg": 10, "pe": 1, "pp": 0, "pct": 93.9}, {"n": "Nik", "pj": 10, "pg": 7, "pe": 2, "pp": 1, "pct": 76.7}, {"n": "Alan Amarilla", "pj": 8, "pg": 6, "pe": 1, "pp": 1, "pct": 79.2}, {"n": "Eraldinho", "pj": 6, "pg": 5, "pe": 0, "pp": 1, "pct": 83.3}, {"n": "Luccas", "pj": 10, "pg": 6, "pe": 0, "pp": 4, "pct": 60.0}, {"n": "FelipeMj", "pj": 7, "pg": 5, "pe": 0, "pp": 2, "pct": 71.4}, {"n": "Ariel N", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}, {"n": "Gustavo D", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}], "figurasRivalEF": [{"n": "Goku", "pj": 28, "pg": 16, "pe": 2, "pp": 10, "pct": 59.5}, {"n": "Calm", "pj": 13, "pg": 9, "pe": 2, "pp": 2, "pct": 74.4}, {"n": "Mello", "pj": 7, "pg": 5, "pe": 1, "pp": 1, "pct": 76.2}, {"n": "Thiago", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Thony", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Jefer", "pj": 6, "pg": 4, "pe": 0, "pp": 2, "pct": 66.7}], "figurasPES": [], "figurasRival": []}, {"nombre": "La Elite", "alias": "", "sigla": "LE", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 48, "g": 30, "e": 8, "p": 10, "pct": 68.1, "finMI": 0, "finRiv": 0}, "ef": {"ser": 22, "g": 12, "e": 6, "p": 4, "pct": 63.6, "vsg": 84, "vse": 39, "vsp": 67, "gf": 279, "gc": 270, "dif": 9, "finMI": 0, "finRiv": 0}, "pes": {"ser": 26, "g": 18, "e": 2, "p": 6, "pct": 71.8, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Luis David", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Pedrinho", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Camilo B", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "FelipeMj", "pj": 6, "pg": 3, "pe": 2, "pp": 1, "pct": 61.1}, {"n": "Arthur", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Yori", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Pezao", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Favio", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Lucas Ferreira", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Fabio", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Bryan", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Jere", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Gladiators", "alias": "", "sigla": "G", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 43, "g": 33, "e": 4, "p": 6, "pct": 79.8, "finMI": 1, "finRiv": 0}, "ef": {"ser": 29, "g": 21, "e": 4, "p": 4, "pct": 77.0, "vsg": 83, "vse": 22, "vsp": 35, "gf": 295, "gc": 186, "dif": 109, "finMI": 1, "finRiv": 0}, "pes": {"ser": 14, "g": 12, "e": 0, "p": 2, "pct": 85.7, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Edson", "pj": 5, "pg": 5, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Ronaldo", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Blackwhite", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}, {"n": "Joel Ac", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Exe", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Jhonatan Cardona", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "William", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Stiven", "pj": 11, "pg": 5, "pe": 2, "pp": 4, "pct": 51.5}, {"n": "Yefri", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Ale", "pj": 4, "pg": 2, "pe": 0, "pp": 2, "pct": 50.0}, {"n": "Farid", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Marcio", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Hellfish", "alias": "", "sigla": "H", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 41, "g": 26, "e": 4, "p": 11, "pct": 66.7, "finMI": 6, "finRiv": 3}, "ef": {"ser": 41, "g": 26, "e": 4, "p": 11, "pct": 66.7, "vsg": 133, "vse": 46, "vsp": 87, "gf": 454, "gc": 367, "dif": 87, "finMI": 6, "finRiv": 3}, "pes": null, "figurasEF": [{"n": "Luccas", "pj": 9, "pg": 7, "pe": 1, "pp": 1, "pct": 81.5}, {"n": "Exe", "pj": 8, "pg": 6, "pe": 1, "pp": 1, "pct": 79.2}, {"n": "Joel Ac", "pj": 13, "pg": 7, "pe": 2, "pp": 4, "pct": 59.0}, {"n": "Blackwhite", "pj": 12, "pg": 6, "pe": 3, "pp": 3, "pct": 58.3}, {"n": "Nik", "pj": 8, "pg": 5, "pe": 1, "pp": 2, "pct": 66.7}, {"n": "James B", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Eraldinho", "pj": 7, "pg": 4, "pe": 1, "pp": 2, "pct": 61.9}, {"n": "Karlos S", "pj": 7, "pg": 4, "pe": 1, "pp": 2, "pct": 61.9}], "figurasRivalEF": [{"n": "Pituzera", "pj": 7, "pg": 6, "pe": 0, "pp": 1, "pct": 85.7}, {"n": "Fernando", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "KM", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "NIK", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Murcia", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Motta", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}], "figurasPES": [], "figurasRival": []}, {"nombre": "Space Fear", "alias": "", "sigla": "SF", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 40, "g": 19, "e": 4, "p": 17, "pct": 50.8, "finMI": 3, "finRiv": 3}, "ef": {"ser": 40, "g": 19, "e": 4, "p": 17, "pct": 50.8, "vsg": 103, "vse": 29, "vsp": 87, "gf": 385, "gc": 365, "dif": 20, "finMI": 3, "finRiv": 3}, "pes": null, "figurasEF": [{"n": "Luccas", "pj": 22, "pg": 12, "pe": 4, "pp": 6, "pct": 60.6}, {"n": "Exe", "pj": 16, "pg": 9, "pe": 3, "pp": 4, "pct": 62.5}, {"n": "Blackwhite", "pj": 12, "pg": 8, "pe": 2, "pp": 2, "pct": 72.2}, {"n": "Abdiel", "pj": 10, "pg": 7, "pe": 1, "pp": 2, "pct": 73.3}, {"n": "Rique", "pj": 6, "pg": 5, "pe": 0, "pp": 1, "pct": 83.3}, {"n": "Joel Ac", "pj": 12, "pg": 6, "pe": 2, "pp": 4, "pct": 55.6}, {"n": "Edson", "pj": 7, "pg": 4, "pe": 1, "pp": 2, "pct": 61.9}, {"n": "Seat", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}], "figurasRivalEF": [{"n": "Cesar", "pj": 19, "pg": 13, "pe": 2, "pp": 4, "pct": 71.9}, {"n": "Mago", "pj": 8, "pg": 6, "pe": 1, "pp": 1, "pct": 79.2}, {"n": "Kgol", "pj": 8, "pg": 6, "pe": 1, "pp": 1, "pct": 79.2}, {"n": "Ednaldo", "pj": 7, "pg": 5, "pe": 0, "pp": 2, "pct": 71.4}, {"n": "Laxx", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Harol", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Red Devils", "alias": "", "sigla": "RD", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 39, "g": 20, "e": 4, "p": 15, "pct": 54.7, "finMI": 3, "finRiv": 4}, "ef": {"ser": 39, "g": 20, "e": 4, "p": 15, "pct": 54.7, "vsg": 87, "vse": 24, "vsp": 84, "gf": 371, "gc": 368, "dif": 3, "finMI": 3, "finRiv": 4}, "pes": null, "figurasEF": [{"n": "Edson", "pj": 9, "pg": 7, "pe": 0, "pp": 2, "pct": 77.8}, {"n": "Luccas", "pj": 10, "pg": 6, "pe": 1, "pp": 3, "pct": 63.3}, {"n": "Exe", "pj": 12, "pg": 6, "pe": 3, "pp": 3, "pct": 58.3}, {"n": "Andres", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}, {"n": "Jes", "pj": 7, "pg": 4, "pe": 2, "pp": 1, "pct": 66.7}, {"n": "William", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Cesar", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Jessinho", "pj": 5, "pg": 3, "pe": 1, "pp": 1, "pct": 66.7}], "figurasRivalEF": [{"n": "Eduardo", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Santy", "pj": 5, "pg": 3, "pe": 1, "pp": 1, "pct": 66.7}, {"n": "Sotto", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}, {"n": "Juanca", "pj": 9, "pg": 4, "pe": 1, "pp": 4, "pct": 48.1}, {"n": "Pedro", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "ViciousX", "alias": "", "sigla": "V", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 39, "g": 18, "e": 4, "p": 17, "pct": 49.6, "finMI": 1, "finRiv": 3}, "ef": {"ser": 39, "g": 18, "e": 4, "p": 17, "pct": 49.6, "vsg": 98, "vse": 23, "vsp": 97, "gf": 387, "gc": 384, "dif": 3, "finMI": 1, "finRiv": 3}, "pes": null, "figurasEF": [{"n": "Luccas", "pj": 14, "pg": 9, "pe": 3, "pp": 2, "pct": 71.4}, {"n": "William", "pj": 5, "pg": 5, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "FelipeMj", "pj": 6, "pg": 5, "pe": 1, "pp": 0, "pct": 88.9}, {"n": "Edson", "pj": 8, "pg": 5, "pe": 0, "pp": 3, "pct": 62.5}, {"n": "Diego K", "pj": 9, "pg": 5, "pe": 1, "pp": 3, "pct": 59.3}, {"n": "Jhonatan Cardona", "pj": 5, "pg": 3, "pe": 0, "pp": 2, "pct": 60.0}, {"n": "David Osorio", "pj": 5, "pg": 3, "pe": 0, "pp": 2, "pct": 60.0}, {"n": "Rique", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}], "figurasRivalEF": [{"n": "Jesus", "pj": 7, "pg": 7, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Antonio", "pj": 8, "pg": 5, "pe": 1, "pp": 2, "pct": 66.7}, {"n": "Jean", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Cupincha", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Henry", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Tec", "pj": 4, "pg": 2, "pe": 1, "pp": 1, "pct": 58.3}], "figurasPES": [], "figurasRival": []}, {"nombre": "Leones de América", "alias": "", "sigla": "LDA", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 38, "g": 28, "e": 4, "p": 6, "pct": 77.2, "finMI": 0, "finRiv": 1}, "ef": {"ser": 31, "g": 21, "e": 4, "p": 6, "pct": 72.0, "vsg": 95, "vse": 31, "vsp": 48, "gf": 290, "gc": 181, "dif": 109, "finMI": 0, "finRiv": 1}, "pes": {"ser": 7, "g": 7, "e": 0, "p": 0, "pct": 100.0, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Blackwhite", "pj": 8, "pg": 7, "pe": 1, "pp": 0, "pct": 91.7}, {"n": "Nik", "pj": 5, "pg": 5, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Rique", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Exe", "pj": 8, "pg": 5, "pe": 0, "pp": 3, "pct": 62.5}, {"n": "Diego Fabian", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Joakin", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Coluchi", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Joel Ac", "pj": 8, "pg": 4, "pe": 2, "pp": 2, "pct": 58.3}], "figurasRivalEF": [{"n": "Rafa", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Frank", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Pazos", "pj": 8, "pg": 4, "pe": 2, "pp": 2, "pct": 58.3}, {"n": "Carlos", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}, {"n": "Diego", "pj": 4, "pg": 2, "pe": 1, "pp": 1, "pct": 58.3}, {"n": "Vina", "pj": 4, "pg": 2, "pe": 0, "pp": 2, "pct": 50.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "GDA", "alias": "", "sigla": "G", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 36, "g": 19, "e": 6, "p": 11, "pct": 58.3, "finMI": 4, "finRiv": 1}, "ef": {"ser": 36, "g": 19, "e": 6, "p": 11, "pct": 58.3, "vsg": 99, "vse": 26, "vsp": 77, "gf": 359, "gc": 292, "dif": 67, "finMI": 4, "finRiv": 1}, "pes": null, "figurasEF": [{"n": "Exe", "pj": 11, "pg": 8, "pe": 0, "pp": 3, "pct": 72.7}, {"n": "Alan Amarilla", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}, {"n": "Pato", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Edson", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Braigton", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Blackwhite", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}, {"n": "Criss Castro", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}, {"n": "Luccas", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}], "figurasRivalEF": [{"n": "Ivan", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Uziel", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Paidojo", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}, {"n": "Alejo", "pj": 4, "pg": 2, "pe": 2, "pp": 0, "pct": 66.7}], "figurasPES": [], "figurasRival": []}, {"nombre": "Legionarios", "alias": "", "sigla": "L", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 29, "g": 22, "e": 2, "p": 5, "pct": 78.2, "finMI": 0, "finRiv": 0}, "ef": {"ser": 18, "g": 12, "e": 2, "p": 4, "pct": 70.4, "vsg": 75, "vse": 23, "vsp": 45, "gf": 243, "gc": 154, "dif": 89, "finMI": 0, "finRiv": 0}, "pes": {"ser": 11, "g": 10, "e": 0, "p": 1, "pct": 90.9, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Blackwhite", "pj": 5, "pg": 5, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Joel Ac", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Thannyson", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Karlos S", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Gustavo D", "pj": 5, "pg": 3, "pe": 2, "pp": 0, "pct": 73.3}, {"n": "FelipeMj", "pj": 5, "pg": 3, "pe": 1, "pp": 1, "pct": 66.7}, {"n": "Wilson Reyes", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "The Manija", "pj": 7, "pg": 5, "pe": 1, "pp": 1, "pct": 76.2}, {"n": "Kevin", "pj": 11, "pg": 6, "pe": 0, "pp": 5, "pct": 54.5}, {"n": "Ronald", "pj": 8, "pg": 4, "pe": 3, "pp": 1, "pct": 62.5}, {"n": "Alex", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Fernando", "pj": 5, "pg": 3, "pe": 1, "pp": 1, "pct": 66.7}], "figurasPES": [], "figurasRival": []}, {"nombre": "HPF", "alias": "", "sigla": "H", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 29, "g": 17, "e": 1, "p": 11, "pct": 59.8, "finMI": 2, "finRiv": 0}, "ef": {"ser": 29, "g": 17, "e": 1, "p": 11, "pct": 59.8, "vsg": 95, "vse": 43, "vsp": 78, "gf": 314, "gc": 306, "dif": 8, "finMI": 2, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "FelipeMj", "pj": 10, "pg": 7, "pe": 0, "pp": 3, "pct": 70.0}, {"n": "Abdiel", "pj": 7, "pg": 5, "pe": 2, "pp": 0, "pct": 81.0}, {"n": "Dhiego N", "pj": 9, "pg": 5, "pe": 4, "pp": 0, "pct": 70.4}, {"n": "Jhonatan Cardona", "pj": 6, "pg": 5, "pe": 0, "pp": 1, "pct": 83.3}, {"n": "Pedrinho", "pj": 12, "pg": 6, "pe": 2, "pp": 4, "pct": 55.6}, {"n": "Eraldinho", "pj": 7, "pg": 4, "pe": 2, "pp": 1, "pct": 66.7}, {"n": "Velhinho", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Enzo", "pj": 30, "pg": 13, "pe": 7, "pp": 10, "pct": 51.1}, {"n": "Kgol", "pj": 10, "pg": 6, "pe": 3, "pp": 1, "pct": 70.0}, {"n": "Godson", "pj": 16, "pg": 8, "pe": 0, "pp": 8, "pct": 50.0}, {"n": "Adams", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Eugenio", "pj": 7, "pg": 4, "pe": 1, "pp": 2, "pct": 61.9}], "figurasPES": [], "figurasRival": []}, {"nombre": "PGNG", "alias": "", "sigla": "P", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 27, "g": 18, "e": 2, "p": 7, "pct": 69.1, "finMI": 1, "finRiv": 0}, "ef": {"ser": 7, "g": 6, "e": 0, "p": 1, "pct": 85.7, "vsg": 39, "vse": 14, "vsp": 24, "gf": 126, "gc": 93, "dif": 33, "finMI": 1, "finRiv": 0}, "pes": {"ser": 20, "g": 12, "e": 2, "p": 6, "pct": 63.3, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Luis David", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "FelipeMj", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Karlos S", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Josue V", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Juanma", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Belman", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}], "figurasRivalEF": [{"n": "Pepe", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "DGR", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Tincho", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Sasavi", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}], "figurasPES": [], "figurasRival": []}, {"nombre": "Magic Soccer", "alias": "", "sigla": "MS", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 27, "g": 17, "e": 1, "p": 9, "pct": 64.2, "finMI": 0, "finRiv": 0}, "ef": {"ser": 7, "g": 4, "e": 0, "p": 3, "pct": 57.1, "vsg": 28, "vse": 10, "vsp": 23, "gf": 103, "gc": 97, "dif": 6, "finMI": 0, "finRiv": 0}, "pes": {"ser": 20, "g": 13, "e": 1, "p": 6, "pct": 66.7, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Josue V", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Belman", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Sebastian N.", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Emanuel", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Karlos S", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "LV7", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}], "figurasRivalEF": [{"n": "Kervin", "pj": 6, "pg": 5, "pe": 1, "pp": 0, "pct": 88.9}, {"n": "Marcelo", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Camilo", "pj": 7, "pg": 4, "pe": 1, "pp": 2, "pct": 61.9}, {"n": "Andinn", "pj": 5, "pg": 3, "pe": 1, "pp": 1, "pct": 66.7}], "figurasPES": [], "figurasRival": []}, {"nombre": "TM Forze", "alias": "", "sigla": "FRZ", "era": "Solo eF", "rivalidadId": "tm-forze", "logo": "assets/rival-forze.jpg", "notaGlobal": "", "global": {"ser": 26, "g": 13, "e": 0, "p": 13, "pct": 50.0, "finMI": 2, "finRiv": 1}, "ef": {"ser": 26, "g": 13, "e": 0, "p": 13, "pct": 50.0, "vsg": 64, "vse": 19, "vsp": 68, "gf": 279, "gc": 281, "dif": -2, "finMI": 2, "finRiv": 1}, "pes": null, "figurasEF": [{"n": "Luccas", "pj": 15, "pg": 9, "pe": 2, "pp": 4, "pct": 64.4}, {"n": "FelipeMj", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Cesar", "pj": 9, "pg": 5, "pe": 1, "pp": 3, "pct": 59.3}, {"n": "Pastrana", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}, {"n": "Luiz Nub", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Nico", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Pedrinho", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}], "figurasRivalEF": [{"n": "Calcina", "pj": 14, "pg": 11, "pe": 0, "pp": 3, "pct": 78.6}, {"n": "Coringa", "pj": 9, "pg": 6, "pe": 2, "pp": 1, "pct": 74.1}, {"n": "Eugênio", "pj": 5, "pg": 5, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "William", "pj": 5, "pg": 5, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Israel", "pj": 8, "pg": 5, "pe": 1, "pp": 2, "pct": 66.7}], "figurasPES": [], "figurasRival": ["Calcina", "Meriño", "Mago", "Akon", "Coringa", "Eugenio"]}, {"nombre": "TBL", "alias": "", "sigla": "T", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 25, "g": 15, "e": 2, "p": 8, "pct": 62.7, "finMI": 3, "finRiv": 0}, "ef": {"ser": 25, "g": 15, "e": 2, "p": 8, "pct": 62.7, "vsg": 67, "vse": 19, "vsp": 50, "gf": 243, "gc": 223, "dif": 20, "finMI": 3, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "FelipeMj", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Blackwhite", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}, {"n": "Andres", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}, {"n": "Gabriel Souza", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Nico", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Joel Ac", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "GB7", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Keno", "pj": 10, "pg": 4, "pe": 3, "pp": 3, "pct": 50.0}, {"n": "Kyno", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Felistal", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Verdugo", "pj": 6, "pg": 3, "pe": 1, "pp": 2, "pct": 55.6}, {"n": "Detch", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}], "figurasPES": [], "figurasRival": []}, {"nombre": "Bugaba Legends", "alias": "", "sigla": "BL", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 23, "g": 17, "e": 2, "p": 4, "pct": 76.8, "finMI": 0, "finRiv": 0}, "ef": {"ser": 9, "g": 7, "e": 1, "p": 1, "pct": 81.5, "vsg": 45, "vse": 18, "vsp": 26, "gf": 159, "gc": 113, "dif": 46, "finMI": 0, "finRiv": 0}, "pes": {"ser": 14, "g": 10, "e": 1, "p": 3, "pct": 73.8, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "FelipeMj", "pj": 7, "pg": 6, "pe": 1, "pp": 0, "pct": 90.5}, {"n": "David Osorio", "pj": 5, "pg": 4, "pe": 1, "pp": 0, "pct": 86.7}, {"n": "Yori", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Diego Fabian", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Sebastian N.", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Pato", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}], "figurasRivalEF": [{"n": "Menarco", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Manuel. A", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}, {"n": "Darin", "pj": 4, "pg": 2, "pe": 2, "pp": 0, "pct": 66.7}, {"n": "Jesus", "pj": 6, "pg": 3, "pe": 0, "pp": 3, "pct": 50.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Sayang", "alias": "", "sigla": "S", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 23, "g": 17, "e": 1, "p": 5, "pct": 75.4, "finMI": 0, "finRiv": 0}, "ef": {"ser": 8, "g": 6, "e": 1, "p": 1, "pct": 79.2, "vsg": 22, "vse": 3, "vsp": 15, "gf": 103, "gc": 79, "dif": 24, "finMI": 0, "finRiv": 0}, "pes": {"ser": 15, "g": 11, "e": 0, "p": 4, "pct": 73.3, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Diego K", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Brayan C", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Jhonatan Cardona", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Alan Amarilla", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Seat", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "FelipeMj", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}], "figurasRivalEF": [{"n": "Farley", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Karrillo", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Jesus", "pj": 4, "pg": 2, "pe": 1, "pp": 1, "pct": 58.3}, {"n": "Anderson", "pj": 4, "pg": 2, "pe": 0, "pp": 2, "pct": 50.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Crazthack", "alias": "", "sigla": "C", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 22, "g": 11, "e": 2, "p": 9, "pct": 53.0, "finMI": 0, "finRiv": 0}, "ef": {"ser": 13, "g": 5, "e": 1, "p": 7, "pct": 41.0, "vsg": 44, "vse": 25, "vsp": 55, "gf": 169, "gc": 206, "dif": -37, "finMI": 0, "finRiv": 0}, "pes": {"ser": 9, "g": 6, "e": 1, "p": 2, "pct": 70.4, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Andryck", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Camilo B", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "FelipeMj", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}, {"n": "Cris Riquelme", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Thallys Xavier", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}, {"n": "Fernando Alonso", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}], "figurasRivalEF": [{"n": "Miguel", "pj": 11, "pg": 10, "pe": 0, "pp": 1, "pct": 90.9}, {"n": "Nacho", "pj": 7, "pg": 6, "pe": 0, "pp": 1, "pct": 85.7}, {"n": "Chris", "pj": 11, "pg": 5, "pe": 3, "pp": 3, "pct": 54.5}, {"n": "Gely", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Calr", "pj": 6, "pg": 3, "pe": 3, "pp": 0, "pct": 66.7}], "figurasPES": [], "figurasRival": []}, {"nombre": "Black Legends", "alias": "", "sigla": "BL", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 21, "g": 13, "e": 1, "p": 7, "pct": 63.5, "finMI": 1, "finRiv": 1}, "ef": {"ser": 21, "g": 13, "e": 1, "p": 7, "pct": 63.5, "vsg": 65, "vse": 18, "vsp": 47, "gf": 227, "gc": 204, "dif": 23, "finMI": 1, "finRiv": 1}, "pes": null, "figurasEF": [{"n": "Exe", "pj": 7, "pg": 5, "pe": 0, "pp": 2, "pct": 71.4}, {"n": "Pedrinho", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Ariel N", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Luis David", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Samuel", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Vergara", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Abdiel", "pj": 5, "pg": 3, "pe": 0, "pp": 2, "pct": 60.0}], "figurasRivalEF": [{"n": "Lukas", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Pulgar", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Black Momo", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Johnnis", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Dudu", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "GOAT FC", "alias": "", "sigla": "GF", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 21, "g": 12, "e": 4, "p": 5, "pct": 63.5, "finMI": 1, "finRiv": 0}, "ef": {"ser": 21, "g": 12, "e": 4, "p": 5, "pct": 63.5, "vsg": 51, "vse": 14, "vsp": 34, "gf": 181, "gc": 154, "dif": 27, "finMI": 1, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Alan Amarilla", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Pedrinho", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}, {"n": "FelipeMj", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Axel", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Luccas", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Base", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Jhonatan Cardona", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}], "figurasRivalEF": [{"n": "Pops", "pj": 9, "pg": 5, "pe": 0, "pp": 4, "pct": 55.6}, {"n": "Lucas", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Guichard", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Olivier", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Yungstrap", "pj": 4, "pg": 2, "pe": 0, "pp": 2, "pct": 50.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Skullbreaker", "alias": "", "sigla": "S", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 20, "g": 12, "e": 3, "p": 5, "pct": 65.0, "finMI": 1, "finRiv": 0}, "ef": {"ser": 20, "g": 12, "e": 3, "p": 5, "pct": 65.0, "vsg": 57, "vse": 21, "vsp": 36, "gf": 231, "gc": 173, "dif": 58, "finMI": 1, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Diego K", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Exe", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Blackwhite", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "William", "pj": 6, "pg": 3, "pe": 3, "pp": 0, "pct": 66.7}, {"n": "Jairo C", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Nacho", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Rique", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Nacho", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Luchito", "pj": 8, "pg": 5, "pe": 0, "pp": 3, "pct": 62.5}, {"n": "Juaned", "pj": 8, "pg": 4, "pe": 2, "pp": 2, "pct": 58.3}, {"n": "Luis", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Orlando", "pj": 4, "pg": 2, "pe": 0, "pp": 2, "pct": 50.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "TM Persas", "alias": "", "sigla": "TP", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 18, "g": 15, "e": 3, "p": 0, "pct": 88.9, "finMI": 1, "finRiv": 0}, "ef": {"ser": 18, "g": 15, "e": 3, "p": 0, "pct": 88.9, "vsg": 58, "vse": 13, "vsp": 22, "gf": 207, "gc": 115, "dif": 92, "finMI": 1, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Joel Ac", "pj": 5, "pg": 5, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Cesar", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Exe", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Gu1", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Andres", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Axel", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Jairo C", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Gabriel", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Gerson", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Cristian", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Leitho", "pj": 5, "pg": 2, "pe": 0, "pp": 3, "pct": 40.0}, {"n": "Lenin", "pj": 3, "pg": 1, "pe": 1, "pp": 1, "pct": 44.4}], "figurasPES": [], "figurasRival": []}, {"nombre": "Dragon Legends", "alias": "", "sigla": "DL", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 18, "g": 16, "e": 0, "p": 2, "pct": 88.9, "finMI": 0, "finRiv": 0}, "ef": {"ser": 5, "g": 5, "e": 0, "p": 0, "pct": 100.0, "vsg": 23, "vse": 4, "vsp": 12, "gf": 68, "gc": 50, "dif": 18, "finMI": 0, "finRiv": 0}, "pes": {"ser": 13, "g": 11, "e": 0, "p": 2, "pct": 84.6, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Karlos S", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Brayan C", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Joel Ac", "pj": 5, "pg": 3, "pe": 2, "pp": 0, "pct": 73.3}, {"n": "Fernando", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Jhonatan Cardona", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Pedrinho", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Abdiel", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Dukuray", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Pablo", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Alberto", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}], "figurasPES": [], "figurasRival": []}, {"nombre": "Annihilators", "alias": "", "sigla": "A", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 18, "g": 13, "e": 1, "p": 4, "pct": 74.1, "finMI": 0, "finRiv": 0}, "ef": {"ser": 18, "g": 13, "e": 1, "p": 4, "pct": 74.1, "vsg": 62, "vse": 31, "vsp": 43, "gf": 214, "gc": 178, "dif": 36, "finMI": 0, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Angel V", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "JV", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Thannyson", "pj": 4, "pg": 2, "pe": 2, "pp": 0, "pct": 66.7}, {"n": "Maykol", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Chriss R", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Sebastian N.", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}, {"n": "Karlos S", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}], "figurasRivalEF": [{"n": "Juárez", "pj": 5, "pg": 4, "pe": 1, "pp": 0, "pct": 86.7}, {"n": "Diego", "pj": 6, "pg": 4, "pe": 2, "pp": 0, "pct": 77.8}, {"n": "MAX", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Alonso", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Dozy", "pj": 4, "pg": 2, "pe": 2, "pp": 0, "pct": 66.7}], "figurasPES": [], "figurasRival": []}, {"nombre": "Atletas Canábicos", "alias": "", "sigla": "AC", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 17, "g": 13, "e": 2, "p": 2, "pct": 80.4, "finMI": 2, "finRiv": 1}, "ef": {"ser": 17, "g": 13, "e": 2, "p": 2, "pct": 80.4, "vsg": 58, "vse": 10, "vsp": 29, "gf": 211, "gc": 151, "dif": 60, "finMI": 2, "finRiv": 1}, "pes": null, "figurasEF": [{"n": "Wilson Reyes", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Alan Amarilla", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Luccas", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Seat", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Blackwhite", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Exe", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Base", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Moisesspty", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Juan", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Moises", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Gaby", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Moisespty", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}], "figurasPES": [], "figurasRival": []}, {"nombre": "Guerreros", "alias": "", "sigla": "GRS", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 17, "g": 9, "e": 1, "p": 7, "pct": 54.9, "finMI": 1, "finRiv": 0}, "ef": {"ser": 17, "g": 9, "e": 1, "p": 7, "pct": 54.9, "vsg": 52, "vse": 19, "vsp": 48, "gf": 190, "gc": 173, "dif": 17, "finMI": 1, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Dhiego N", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Nik", "pj": 7, "pg": 4, "pe": 1, "pp": 2, "pct": 61.9}, {"n": "Axel", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Luis David", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Thannyson", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Paltozo", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Gu1", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Cayo", "pj": 11, "pg": 5, "pe": 6, "pp": 0, "pct": 63.6}, {"n": "Doony", "pj": 12, "pg": 6, "pe": 3, "pp": 3, "pct": 58.3}, {"n": "Danielo", "pj": 5, "pg": 4, "pe": 1, "pp": 0, "pct": 86.7}, {"n": "Hariel", "pj": 12, "pg": 6, "pe": 0, "pp": 6, "pct": 50.0}, {"n": "Adams", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Death Attack", "alias": "", "sigla": "DA", "era": "Solo eF", "rivalidadId": "death-attack", "logo": "assets/rival-death-attack.jpg", "notaGlobal": "", "global": {"ser": 16, "g": 12, "e": 2, "p": 2, "pct": 79.2, "finMI": 1, "finRiv": 0}, "ef": {"ser": 16, "g": 12, "e": 2, "p": 2, "pct": 79.2, "vsg": 49, "vse": 5, "vsp": 22, "gf": 151, "gc": 107, "dif": 44, "finMI": 1, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Dhiego N", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Luccas", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Cesar", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Pastrana", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Rique", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Diego Fabian", "pj": 5, "pg": 3, "pe": 1, "pp": 1, "pct": 66.7}, {"n": "Alan Amarilla", "pj": 5, "pg": 3, "pe": 1, "pp": 1, "pct": 66.7}], "figurasRivalEF": [{"n": "Alejandro", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Akir", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Gabriel", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Mendonca", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Will", "pj": 4, "pg": 2, "pe": 1, "pp": 1, "pct": 58.3}], "figurasPES": [], "figurasRival": ["Kaio", "Sotto", "Mendonca", "Titinho", "Gabriel P", "Will"]}, {"nombre": "Clandestino", "alias": "", "sigla": "C", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 15, "g": 11, "e": 0, "p": 4, "pct": 73.3, "finMI": 2, "finRiv": 0}, "ef": {"ser": 15, "g": 11, "e": 0, "p": 4, "pct": 73.3, "vsg": 48, "vse": 19, "vsp": 31, "gf": 167, "gc": 131, "dif": 36, "finMI": 2, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Dhiego N", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "GB7", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Blackwhite", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Diego Fabian", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Pineda", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Arthur", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Eraldinho", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}], "figurasRivalEF": [{"n": "Nicolas", "pj": 9, "pg": 5, "pe": 3, "pp": 1, "pct": 66.7}, {"n": "Alan", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Fernando", "pj": 4, "pg": 2, "pe": 1, "pp": 1, "pct": 58.3}, {"n": "Ariza", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}, {"n": "Daniel V", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "The Kings", "alias": "", "sigla": "TK", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 15, "g": 10, "e": 1, "p": 4, "pct": 68.9, "finMI": 1, "finRiv": 0}, "ef": {"ser": 15, "g": 10, "e": 1, "p": 4, "pct": 68.9, "vsg": 42, "vse": 8, "vsp": 28, "gf": 172, "gc": 128, "dif": 44, "finMI": 1, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Edson", "pj": 7, "pg": 6, "pe": 0, "pp": 1, "pct": 85.7}, {"n": "David Osorio", "pj": 8, "pg": 6, "pe": 0, "pp": 2, "pct": 75.0}, {"n": "Diego K", "pj": 10, "pg": 5, "pe": 3, "pp": 2, "pct": 60.0}, {"n": "Alan Amarilla", "pj": 5, "pg": 4, "pe": 0, "pp": 1, "pct": 80.0}, {"n": "Joel Ac", "pj": 7, "pg": 4, "pe": 2, "pp": 1, "pct": 66.7}, {"n": "Gu1", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Richard", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}], "figurasRivalEF": [{"n": "Ponassi", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Javier", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "David", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Rafa", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Diego", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}], "figurasPES": [], "figurasRival": []}, {"nombre": "Egyptian Wolf", "alias": "", "sigla": "EW", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 14, "g": 11, "e": 2, "p": 1, "pct": 83.3, "finMI": 0, "finRiv": 0}, "ef": {"ser": 7, "g": 7, "e": 0, "p": 0, "pct": 100.0, "vsg": 39, "vse": 7, "vsp": 6, "gf": 135, "gc": 54, "dif": 81, "finMI": 0, "finRiv": 0}, "pes": {"ser": 7, "g": 4, "e": 2, "p": 1, "pct": 66.7, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Karlos S", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Nico", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Gabriel Souza", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Diego Fabian", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Sebastian N.", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Alan Amarilla", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Fabio Decoud", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Edwin", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Abdiel", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Sergio", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Cazadores", "alias": "", "sigla": "C", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 14, "g": 11, "e": 0, "p": 3, "pct": 78.6, "finMI": 1, "finRiv": 0}, "ef": {"ser": 6, "g": 4, "e": 0, "p": 2, "pct": 66.7, "vsg": 26, "vse": 19, "vsp": 14, "gf": 91, "gc": 76, "dif": 15, "finMI": 1, "finRiv": 0}, "pes": {"ser": 8, "g": 7, "e": 0, "p": 1, "pct": 87.5, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Gabriel Souza", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "FelipeMj", "pj": 6, "pg": 3, "pe": 2, "pp": 1, "pct": 61.1}, {"n": "Karlos S", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Camilo B", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Caique", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Nik", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Saimer", "pj": 8, "pg": 5, "pe": 0, "pp": 3, "pct": 62.5}, {"n": "Joaquin", "pj": 11, "pg": 5, "pe": 2, "pp": 4, "pct": 51.5}, {"n": "Wicho", "pj": 11, "pg": 5, "pe": 2, "pp": 4, "pct": 51.5}, {"n": "SÁ", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Sudametrica", "alias": "", "sigla": "S", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 14, "g": 9, "e": 2, "p": 3, "pct": 69.0, "finMI": 0, "finRiv": 0}, "ef": {"ser": 14, "g": 9, "e": 2, "p": 3, "pct": 69.0, "vsg": 33, "vse": 19, "vsp": 21, "gf": 118, "gc": 99, "dif": 19, "finMI": 0, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Exe", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Alan Amarilla", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Jairo C", "pj": 5, "pg": 3, "pe": 2, "pp": 0, "pct": 73.3}, {"n": "Abdiel", "pj": 5, "pg": 3, "pe": 1, "pp": 1, "pct": 66.7}, {"n": "Gu1", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "William", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Ariel N", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}], "figurasRivalEF": [{"n": "Edwin Glez", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}, {"n": "Jhosep", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Bley T", "pj": 4, "pg": 2, "pe": 0, "pp": 2, "pct": 50.0}, {"n": "Victor", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}, {"n": "Steven", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Groove Street", "alias": "", "sigla": "GS", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 13, "g": 10, "e": 1, "p": 2, "pct": 79.5, "finMI": 0, "finRiv": 0}, "ef": {"ser": 8, "g": 5, "e": 1, "p": 2, "pct": 66.7, "vsg": 37, "vse": 15, "vsp": 24, "gf": 138, "gc": 111, "dif": 27, "finMI": 0, "finRiv": 0}, "pes": {"ser": 5, "g": 5, "e": 0, "p": 0, "pct": 100.0, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Alvaro", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Iuri Campelo", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Karlos S", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Eraldinho", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Luis David", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Joel Ac", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Joss", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Linerte", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Yahir", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Privado", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Teremar Massive", "alias": "", "sigla": "TM", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 13, "g": 8, "e": 1, "p": 4, "pct": 64.1, "finMI": 0, "finRiv": 0}, "ef": {"ser": 9, "g": 6, "e": 0, "p": 3, "pct": 66.7, "vsg": 40, "vse": 14, "vsp": 31, "gf": 137, "gc": 139, "dif": -2, "finMI": 0, "finRiv": 0}, "pes": {"ser": 4, "g": 2, "e": 1, "p": 1, "pct": 58.3, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Belman", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Eraldinho", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "CS", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Sebastian N.", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Diego Fabian", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Joel Ac", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Victor", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "David", "pj": 5, "pg": 3, "pe": 1, "pp": 1, "pct": 66.7}, {"n": "Jose Jiménez", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Yeral", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}], "figurasPES": [], "figurasRival": []}, {"nombre": "La Cantera", "alias": "", "sigla": "LC", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 12, "g": 10, "e": 1, "p": 1, "pct": 86.1, "finMI": 1, "finRiv": 0}, "ef": {"ser": 12, "g": 10, "e": 1, "p": 1, "pct": 86.1, "vsg": 59, "vse": 22, "vsp": 34, "gf": 208, "gc": 148, "dif": 60, "finMI": 1, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "FelipeMj", "pj": 8, "pg": 6, "pe": 2, "pp": 0, "pct": 83.3}, {"n": "Karlos S", "pj": 6, "pg": 4, "pe": 1, "pp": 1, "pct": 72.2}, {"n": "Luis David", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Diego Fabian", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Maykol", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Luccas", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Eraldinho", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}], "figurasRivalEF": [{"n": "Camilo", "pj": 15, "pg": 8, "pe": 3, "pp": 4, "pct": 60.0}, {"n": "Keider", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Pulga", "pj": 6, "pg": 3, "pe": 2, "pp": 1, "pct": 61.1}, {"n": "Luis", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Ander", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Toronto", "alias": "", "sigla": "T", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 12, "g": 5, "e": 2, "p": 5, "pct": 47.2, "finMI": 1, "finRiv": 0}, "ef": {"ser": 12, "g": 5, "e": 2, "p": 5, "pct": 47.2, "vsg": 31, "vse": 7, "vsp": 26, "gf": 118, "gc": 105, "dif": 13, "finMI": 1, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Edson", "pj": 6, "pg": 4, "pe": 0, "pp": 2, "pct": 66.7}, {"n": "Luccas", "pj": 6, "pg": 4, "pe": 0, "pp": 2, "pct": 66.7}, {"n": "Exe", "pj": 6, "pg": 4, "pe": 0, "pp": 2, "pct": 66.7}, {"n": "David Osorio", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Panda", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}, {"n": "Richard", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}], "figurasRivalEF": [{"n": "Victor", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "TM Leñadores", "alias": "", "sigla": "TL", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 10, "g": 7, "e": 2, "p": 1, "pct": 76.7, "finMI": 1, "finRiv": 0}, "ef": {"ser": 10, "g": 7, "e": 2, "p": 1, "pct": 76.7, "vsg": 28, "vse": 8, "vsp": 13, "gf": 118, "gc": 80, "dif": 38, "finMI": 1, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Exe", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Edson", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Alan Amarilla", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Jhonatan Cardona", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Diego K", "pj": 5, "pg": 3, "pe": 2, "pp": 0, "pct": 73.3}, {"n": "Josue V", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Theylor", "pj": 4, "pg": 4, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Juampi", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Carlos", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}, {"n": "Mateus", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}], "figurasPES": [], "figurasRival": []}, {"nombre": "Lions of War", "alias": "", "sigla": "LOW", "era": "PES + eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 10, "g": 7, "e": 1, "p": 2, "pct": 73.3, "finMI": 0, "finRiv": 1}, "ef": {"ser": 6, "g": 4, "e": 0, "p": 2, "pct": 66.7, "vsg": 24, "vse": 7, "vsp": 18, "gf": 121, "gc": 90, "dif": 31, "finMI": 0, "finRiv": 1}, "pes": {"ser": 4, "g": 3, "e": 1, "p": 0, "pct": 83.3, "finMI": null, "finRiv": null}, "figurasEF": [{"n": "Byron", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "FelipeMj", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}, {"n": "Sebastian N.", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Luis David", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "LV7", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Hector Gauto", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Ricardo", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Angel", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Bruno", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Keith", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "LEGOP", "alias": "", "sigla": "L", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 7, "g": 5, "e": 1, "p": 1, "pct": 76.2, "finMI": 0, "finRiv": 0}, "ef": {"ser": 7, "g": 5, "e": 1, "p": 1, "pct": 76.2, "vsg": 31, "vse": 12, "vsp": 21, "gf": 109, "gc": 86, "dif": 23, "finMI": 0, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Renato", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Belman", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Alvaro", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}, {"n": "Luis David", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Fabian", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Johnnis", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}], "figurasRivalEF": [{"n": "Jeferson", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Juligol", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}, {"n": "Edgar", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}, {"n": "Chris", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "El Congreso", "alias": "", "sigla": "EC", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 6, "g": 5, "e": 0, "p": 1, "pct": 83.3, "finMI": 0, "finRiv": 0}, "ef": {"ser": 6, "g": 5, "e": 0, "p": 1, "pct": 83.3, "vsg": 25, "vse": 2, "vsp": 14, "gf": 91, "gc": 66, "dif": 25, "finMI": 0, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Kev", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Luccas", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Diego K", "pj": 4, "pg": 3, "pe": 0, "pp": 1, "pct": 75.0}, {"n": "Jhonatan Cardona", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Edson", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}, {"n": "Exe", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}], "figurasRivalEF": [{"n": "Benja", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Joseph", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Walter", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "John", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Latasia", "alias": "", "sigla": "L", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 6, "g": 5, "e": 0, "p": 1, "pct": 83.3, "finMI": 1, "finRiv": 0}, "ef": {"ser": 6, "g": 5, "e": 0, "p": 1, "pct": 83.3, "vsg": 19, "vse": 4, "vsp": 8, "gf": 54, "gc": 35, "dif": 19, "finMI": 1, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Diego K", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Richard", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Andres", "pj": 5, "pg": 3, "pe": 1, "pp": 1, "pct": 66.7}, {"n": "JoseAT", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Exe", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Alan Amarilla", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Enyer", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Nezu", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Neymar", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Lanzini", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Legion of Kings", "alias": "", "sigla": "LOK", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 6, "g": 3, "e": 0, "p": 3, "pct": 50.0, "finMI": 0, "finRiv": 0}, "ef": {"ser": 6, "g": 3, "e": 0, "p": 3, "pct": 50.0, "vsg": 22, "vse": 9, "vsp": 21, "gf": 93, "gc": 89, "dif": 4, "finMI": 0, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Pato", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Karlos S", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Gabriel Souza", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Sebastian N.", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "LV7", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}], "figurasRivalEF": [{"n": "Bastian", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Jairo", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Gabriel", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Vinijr", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "PrimeSquad", "alias": "", "sigla": "P", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 5, "g": 4, "e": 1, "p": 0, "pct": 86.7, "finMI": 2, "finRiv": 0}, "ef": {"ser": 5, "g": 4, "e": 1, "p": 0, "pct": 86.7, "vsg": 13, "vse": 1, "vsp": 5, "gf": 35, "gc": 20, "dif": 15, "finMI": 2, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Exe", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Joel Ac", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}, {"n": "Luccas", "pj": 3, "pg": 1, "pe": 2, "pp": 0, "pct": 55.6}, {"n": "Diego K", "pj": 4, "pg": 2, "pe": 0, "pp": 2, "pct": 50.0}, {"n": "Andres", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}], "figurasRivalEF": [{"n": "George", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Zill", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Top Performance", "alias": "", "sigla": "TP", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 5, "g": 3, "e": 2, "p": 0, "pct": 73.3, "finMI": 1, "finRiv": 0}, "ef": {"ser": 5, "g": 3, "e": 2, "p": 0, "pct": 73.3, "vsg": 14, "vse": 1, "vsp": 4, "gf": 37, "gc": 22, "dif": 15, "finMI": 1, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Edson", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Seat", "pj": 4, "pg": 2, "pe": 1, "pp": 1, "pct": 58.3}, {"n": "Alan Amarilla", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Andres", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Joel Ac", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Cesar", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Piero", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Serisawa", "pj": 3, "pg": 2, "pe": 0, "pp": 1, "pct": 66.7}, {"n": "Yonatan", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "Isabella", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "Latam Stars", "alias": "", "sigla": "LS", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 5, "g": 3, "e": 1, "p": 1, "pct": 66.7, "finMI": 0, "finRiv": 0}, "ef": {"ser": 5, "g": 3, "e": 1, "p": 1, "pct": 66.7, "vsg": 12, "vse": 3, "vsp": 7, "gf": 43, "gc": 38, "dif": 5, "finMI": 0, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Gabriel Souza", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Aldo", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Blackwhite", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}, {"n": "Ronaldo", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}, {"n": "William", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}, {"n": "Braigton", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}], "figurasRivalEF": [{"n": "Piero", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Willy", "pj": 3, "pg": 2, "pe": 1, "pp": 0, "pct": 77.8}, {"n": "Ignacio", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}, {"n": "Carlos", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}], "figurasPES": [], "figurasRival": []}, {"nombre": "Red Shot", "alias": "", "sigla": "RS", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 4, "g": 4, "e": 0, "p": 0, "pct": 100.0, "finMI": 0, "finRiv": 0}, "ef": {"ser": 4, "g": 4, "e": 0, "p": 0, "pct": 100.0, "vsg": 15, "vse": 2, "vsp": 4, "gf": 47, "gc": 30, "dif": 17, "finMI": 0, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Aldo", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Seat", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Jes", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Panda", "pj": 2, "pg": 1, "pe": 1, "pp": 0, "pct": 66.7}, {"n": "Obando", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Richard", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Jeremy", "pj": 4, "pg": 3, "pe": 1, "pp": 0, "pct": 83.3}, {"n": "Jhoel", "pj": 2, "pg": 1, "pe": 0, "pp": 1, "pct": 50.0}, {"n": "VictorZB", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Lucas", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}, {"nombre": "SKUR", "alias": "", "sigla": "S", "era": "Solo eF", "rivalidadId": null, "logo": null, "notaGlobal": "", "global": {"ser": 4, "g": 4, "e": 0, "p": 0, "pct": 100.0, "finMI": 3, "finRiv": 0}, "ef": {"ser": 4, "g": 4, "e": 0, "p": 0, "pct": 100.0, "vsg": 9, "vse": 1, "vsp": 0, "gf": 24, "gc": 11, "dif": 13, "finMI": 3, "finRiv": 0}, "pes": null, "figurasEF": [{"n": "Exe", "pj": 3, "pg": 3, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Luiz Nub", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "JoseAT", "pj": 2, "pg": 2, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Diego Fabian", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Andres", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Abdiel", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}], "figurasRivalEF": [{"n": "Fabiano", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Dr Vicco", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}, {"n": "Solayman", "pj": 1, "pg": 1, "pe": 0, "pp": 0, "pct": 100.0}], "figurasPES": [], "figurasRival": []}]},

  // ================= RANKING DE DEFINITORIOS / DESEMPATES (2023-2026) =================
  definitorios: {"totales": {"pj": 143, "pg": 87, "pp": 56, "pct": 60.8, "gf": 310, "gc": 243, "rey": "Luccas"}, "porAnio": {"ALL": [{"n": "Luccas", "pj": 30, "pg": 18, "pp": 12, "pct": 60.0, "gf": 55, "gc": 56}, {"n": "Nik", "pj": 21, "pg": 15, "pp": 6, "pct": 71.4, "gf": 51, "gc": 32}, {"n": "Exe", "pj": 8, "pg": 5, "pp": 3, "pct": 62.5, "gf": 31, "gc": 13}, {"n": "Luis David", "pj": 8, "pg": 5, "pp": 3, "pct": 62.5, "gf": 13, "gc": 10}, {"n": "Luiz Nub", "pj": 5, "pg": 4, "pp": 1, "pct": 80.0, "gf": 11, "gc": 5}, {"n": "Blackwhite", "pj": 7, "pg": 4, "pp": 3, "pct": 57.1, "gf": 12, "gc": 9}, {"n": "Pedrinho", "pj": 7, "pg": 4, "pp": 3, "pct": 57.1, "gf": 10, "gc": 11}, {"n": "Edson", "pj": 3, "pg": 3, "pp": 0, "pct": 100.0, "gf": 15, "gc": 6}, {"n": "Diego Fabian", "pj": 4, "pg": 3, "pp": 1, "pct": 75.0, "gf": 11, "gc": 5}, {"n": "Josue V", "pj": 6, "pg": 3, "pp": 3, "pct": 50.0, "gf": 10, "gc": 7}, {"n": "Abdiel", "pj": 3, "pg": 2, "pp": 1, "pct": 66.7, "gf": 5, "gc": 3}, {"n": "Eraldinho", "pj": 3, "pg": 2, "pp": 1, "pct": 66.7, "gf": 4, "gc": 1}, {"n": "Diego K", "pj": 4, "pg": 2, "pp": 2, "pct": 50.0, "gf": 5, "gc": 10}, {"n": "JAMG", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 7, "gc": 0}, {"n": "William", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 7, "gc": 2}, {"n": "Gerson", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 4, "gc": 3}, {"n": "Alan Amarilla", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 3, "gc": 0}, {"n": "Belman", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 3, "gc": 2}, {"n": "FelipeMj", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 3, "gc": 2}, {"n": "Gustavo D", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 3, "gc": 0}, {"n": "Jean Franco", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 3, "gc": 1}, {"n": "Jes", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 3, "gc": 1}, {"n": "Murilo", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 3, "gc": 0}, {"n": "Alvaro", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 2, "gc": 1}, {"n": "Jairo C", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 1, "gc": 0}, {"n": "Poder", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 1, "gc": 0}, {"n": "Joel Ac", "pj": 2, "pg": 1, "pp": 1, "pct": 50.0, "gf": 9, "gc": 13}, {"n": "TioSam", "pj": 2, "pg": 1, "pp": 1, "pct": 50.0, "gf": 4, "gc": 4}, {"n": "WL", "pj": 2, "pg": 1, "pp": 1, "pct": 50.0, "gf": 2, "gc": 2}, {"n": "Cesar", "pj": 4, "pg": 1, "pp": 3, "pct": 25.0, "gf": 4, "gc": 6}, {"n": "Gu1", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 4, "gc": 5}, {"n": "Jhonatan Cardona", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 2, "gc": 3}, {"n": "JN Joga Easy", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 2, "gc": 4}, {"n": "Jorge H", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 2, "gc": 4}, {"n": "Felipe Coelho", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 1, "gc": 2}, {"n": "Karlos S", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 1, "gc": 2}, {"n": "Pato", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 1, "gc": 2}, {"n": "Sin nombre (MI)", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 1, "gc": 2}, {"n": "Victor Allan", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 1, "gc": 3}, {"n": "Mati", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 0, "gc": 1}, {"n": "Obando", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 0, "gc": 10}], "2026": [{"n": "Luccas", "pj": 11, "pg": 8, "pp": 3, "pct": 72.7, "gf": 28, "gc": 20}, {"n": "Edson", "pj": 3, "pg": 3, "pp": 0, "pct": 100.0, "gf": 15, "gc": 6}, {"n": "Diego K", "pj": 4, "pg": 2, "pp": 2, "pct": 50.0, "gf": 5, "gc": 10}, {"n": "FelipeMj", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 3, "gc": 2}, {"n": "Jes", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 3, "gc": 1}, {"n": "WL", "pj": 2, "pg": 1, "pp": 1, "pct": 50.0, "gf": 2, "gc": 2}, {"n": "Exe", "pj": 4, "pg": 1, "pp": 3, "pct": 25.0, "gf": 8, "gc": 10}, {"n": "Pato", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 1, "gc": 2}], "2025": [{"n": "Luccas", "pj": 17, "pg": 8, "pp": 9, "pct": 47.1, "gf": 24, "gc": 35}, {"n": "Nik", "pj": 10, "pg": 6, "pp": 4, "pct": 60.0, "gf": 29, "gc": 25}, {"n": "Exe", "pj": 4, "pg": 4, "pp": 0, "pct": 100.0, "gf": 23, "gc": 3}, {"n": "Luiz Nub", "pj": 5, "pg": 4, "pp": 1, "pct": 80.0, "gf": 11, "gc": 5}, {"n": "Blackwhite", "pj": 4, "pg": 3, "pp": 1, "pct": 75.0, "gf": 9, "gc": 4}, {"n": "Abdiel", "pj": 3, "pg": 2, "pp": 1, "pct": 66.7, "gf": 5, "gc": 3}, {"n": "William", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 7, "gc": 2}, {"n": "Alan A", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 3, "gc": 0}, {"n": "Jean Franco", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 3, "gc": 1}, {"n": "Murilo", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 3, "gc": 0}, {"n": "Luis David", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 2, "gc": 1}, {"n": "Joel Ac", "pj": 2, "pg": 1, "pp": 1, "pct": 50.0, "gf": 9, "gc": 13}, {"n": "Cesar", "pj": 4, "pg": 1, "pp": 3, "pct": 25.0, "gf": 4, "gc": 6}, {"n": "Gu1", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 4, "gc": 5}, {"n": "Cardona", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 2, "gc": 3}, {"n": "Jn Joga Easy", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 2, "gc": 4}, {"n": "Mati", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 0, "gc": 1}, {"n": "Obando", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 0, "gc": 10}], "2024": [{"n": "Nik", "pj": 11, "pg": 9, "pp": 2, "pct": 81.8, "gf": 22, "gc": 7}, {"n": "Luis David", "pj": 7, "pg": 4, "pp": 3, "pct": 57.1, "gf": 11, "gc": 9}, {"n": "Pedrinho", "pj": 7, "pg": 4, "pp": 3, "pct": 57.1, "gf": 10, "gc": 11}, {"n": "Luccas", "pj": 2, "pg": 2, "pp": 0, "pct": 100.0, "gf": 3, "gc": 1}, {"n": "Eraldinho", "pj": 3, "pg": 2, "pp": 1, "pct": 66.7, "gf": 4, "gc": 1}, {"n": "Josue V", "pj": 4, "pg": 2, "pp": 2, "pct": 50.0, "gf": 7, "gc": 4}, {"n": "Gustavo D", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 3, "gc": 0}, {"n": "Belman", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 3, "gc": 2}, {"n": "Gerson", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 4, "gc": 3}, {"n": "Jairo C", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 1, "gc": 0}, {"n": "Poder", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 1, "gc": 0}, {"n": "TioSam", "pj": 2, "pg": 1, "pp": 1, "pct": 50.0, "gf": 4, "gc": 4}, {"n": "Blackwhite", "pj": 3, "pg": 1, "pp": 2, "pct": 33.3, "gf": 3, "gc": 5}, {"n": "Felipe Coelho", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 1, "gc": 2}, {"n": "Karlos S", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 1, "gc": 2}, {"n": "Jorge H", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 2, "gc": 4}, {"n": "Victor Allan", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 1, "gc": 3}], "2023": [{"n": "Diego Fabian", "pj": 4, "pg": 3, "pp": 1, "pct": 75.0, "gf": 11, "gc": 5}, {"n": "JAMG", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 7, "gc": 0}, {"n": "Alvaro", "pj": 1, "pg": 1, "pp": 0, "pct": 100.0, "gf": 2, "gc": 1}, {"n": "Josue V", "pj": 2, "pg": 1, "pp": 1, "pct": 50.0, "gf": 3, "gc": 3}, {"n": "Sin nombre (MI)", "pj": 1, "pg": 0, "pp": 1, "pct": 0.0, "gf": 1, "gc": 2}]}},

  // ================= RESUMEN OFICIAL DEL CLUB (TARJETAS IG) =================
  clubStats: {"titulosTotal": 291, "titulosPES": 84, "titulosEF": 207, "picoAnual": 102, "picoAnio": 2025, "pjJugadores": 16537, "efJugadores": 58.1, "difJugadores": 7639, "seriesGlobal": 2702, "seriesEF": 2065, "seriesPES": 608, "clanesGlobal": 67, "efSeriesGlobal": 64.8, "efSeriesEF": 64.2, "efSeriesPES": 67.4, "vsEF": 13419, "finalesEF": 314, "efFinalesEF": 65.9, "defPJ": 143, "defPG": 87, "defPct": 60.8}
};

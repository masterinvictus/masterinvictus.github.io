// =========================================================================
// MASTER INVICTUS — BASE DE DATOS OFICIAL v50 (data.js)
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
        "Jamg"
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
        "Osorio",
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
    "Josué",
    "Osorio",
    "Joel Ac",
    "Luccas",
    "Diego K",
    "Exe",
    "Valentino",
    "Sayan",
    "Jamg",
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
      "resumen": "El primer gran choque que sembró la semilla de uno de los clásicos más intensos de nuestra historia. En pleno septiembre de 2020, un naciente Olympus —el germen del clan que más adelante pasaría a llamarse Ragnarok— alcanzaba sus primeras finales decidido a desafiar al gigante que dominaba la era PES Mobile: Master Invictus en su prime arrollador. En la Gran Final de la Guerra de Clanes Águila Azteca (12vs12), la jerarquía de la franja roja no dio margen a sorpresas. Mientras Aldair sostuvo el invicto con un sólido 1-1, el equipo desató una ráfaga implacable de seis victorias al hilo: Brayan C (3-1), FelipeMj (2-0), Josué (2-0), Ayman (4-2), Alejo (3-2) y Orlando (2-0) sentenciaron un categórico 6-0 sin derrotas, coronando el Trofeo #36 con cinco tableros aún sin necesidad de disputarse y reafirmando la hegemonía absoluta del campeón de época.",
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

  // Historial VS y Clásicos — para cargar un historial oficial, reemplaza null por los números reales en g, e, p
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
        "Osorio",
        "Quintero",
        "Sebas N",
        "FelipeMj",
        "Joel Ac",
        "Ayman",
        "Luis David",
        "Josué"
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
      "dobleCamiseta": []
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
        "Cardona",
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
        "Carlinhos (BR)"
      ]
    },
    {
      "id": "darkness-spartans",
      "nombre": "DARKNESS SPARTANS",
      "sigla": "DAS",
      "logo": "assets/rival-darkness-spartans.jpg",
      "categoria": "Choque de Titanes",
      "era": "Era eFootball",
      "g": 49,
      "e": 9,
      "p": 35,
      "finales": {
        "mi": 15,
        "rival": 13
      },
      "resumen": "Nacido en 2023 y convertido rápidamente en uno de los gigantes de la era eFootball, Darkness Spartans (DAS) se consolidó como uno de nuestros mayores rivales: un proyecto con una gran estructura de administradores y fuerte respaldo económico, protagonista de varios conflictos por tentar y llevarse jugadores mediante ofertas de dinero. Frente a esa billetera, Master Invictus nunca renunció a sus convicciones: esto no es solo un clan, es un sentimiento. Incluso sin competir en igualdad de condiciones económicas y frente a un rival muy fuerte en su mejor momento, la camiseta y el vestuario se impusieron tanto en el historial global (49G · 9E · 35P) como en finales directas por el título (15–13).",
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
        "Alan A",
        "Cardona",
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
      "dobleCamiseta": []
    },
    {
      "id": "shelby",
      "nombre": "SHELBY",
      "sigla": "SHB",
      "logo": "assets/rival-shelby.jpg",
      "categoria": "Clásico Histórico",
      "era": "PES & eFootball",
      "g": 44,
      "e": 5,
      "p": 32,
      "finales": {
        "mi": 4,
        "rival": 5
      },
      "resumen": "Nacido en 2022 en el cierre de la era PES y vigente hasta hoy en eFootball, Shelby se consolidó como uno de los clásicos más tensos y exigentes de nuestra historia. En sus primeros años Master Invictus marcó la diferencia en cruces eliminatorios —forjando la ventaja en el historial global (44G · 5E · 32P)—, mientras que a partir de 2023 su fuerte salto competitivo, respaldado por inversión económica y fichajes de alto calibre, les permitió competir de igual a igual durante nuestra reconstrucción y sacar ventaja mínima en finales directas (4–5). Entre polémicas por captación de jugadores y series de máxima fricción, esta rivalidad nos exigió siempre al límite y nos hizo más fuertes —dejando triunfos imborrables como la Gran Final de la Cup Series 2025 (3–2 · Trofeo #193) con Joel Ac como figura.",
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
        "Osorio",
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
      ]
    },
    {
      "id": "pureskill",
      "nombre": "PURESKILL",
      "sigla": "PSK",
      "logo": "assets/rival-pureskill.jpg",
      "categoria": "Rival de Élite",
      "era": "PES & eFootball",
      "g": 45,
      "e": 7,
      "p": 14,
      "resumen": "Uno de los rivales más enfrentados en nuestra historia (66 cruces oficiales), donde Master Invictus impuso una amplia paternidad tanto en el historial global (45G · 7E · 14P) como en finales directas por el título (7–3). Entre sus capítulos más recordados destaca la cerradísima Gran Final de Primera División de FIEM que nos consolidó por encima de la barrera histórica de los 250 títulos (Trofeo #251 · 2–1).",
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
        "Sebas N",
        "Diego F",
        "Fernando",
        "Josué",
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
      }
    },
    {
      "id": "lcdp",
      "nombre": "LCDP",
      "sigla": "LCDP",
      "logo": "assets/rival-lcdp.jpg",
      "miLogo": "assets/escudo-mi-pes.jpg",
      "categoria": "Clásico Histórico",
      "era": "Era PES Clásico",
      "g": 31,
      "e": 6,
      "p": 19,
      "finales": {
        "mi": 7,
        "rival": 5
      },
      "resumen": "La Crew Del Pes fue uno de los clanes más grandes y peligrosos de la época dorada de PES Mobile: un rival temible en instancias decisivas que cada vez que alcanzaba una final solía ganarla. Pese a la exigencia de sus planteles, Master Invictus marcó superioridad tanto en el historial global (31G · 6E · 19P) como en finales directas por el título (7–5), incluyendo el inolvidable 6-2 del Trofeo #70 en nuestro regreso a ASO-PES.",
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
        "Josué",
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
      "dobleCamiseta": []
    },
    {
      "id": "tm-forze",
      "nombre": "TM FORZE",
      "sigla": "FRZ",
      "logo": "assets/rival-forze.jpg",
      "categoria": "Choque de Titanes",
      "era": "Era eFootball",
      "g": 15,
      "e": 0,
      "p": 14,
      "resumen": "La historia contra la chequera: el proyecto de mayor inversión económica del momento, reforzado con estrellas internacionales, frente a la garra y solidez de Master Invictus. Un pulso parejísimo en el historial global (15G · 0E · 14P) y favorable para la franja roja en finales directas (2–1), inmortalizado en la épica victoria 5–4 de The Messi Experience (Trofeo #232).",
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
      }
    },
    {
      "id": "death-attack",
      "nombre": "DEATH ATTACK",
      "sigla": "DA",
      "logo": "assets/rival-death-attack.jpg",
      "categoria": "Rival de Élite",
      "era": "Era eFootball",
      "g": 15,
      "e": 1,
      "p": 7,
      "resumen": "Rival de élite ante el cual Master Invictus sostiene una ventaja categórica en el historial global (15G · 1E · 7P) y eficacia perfecta en finales directas (1–0), protagonizando una de las noches más vibrantes de 2025: la Gran Final de Xtetrme Soccer empatada 3–3 y definida en desempate 1–0 por Luccas para conquistar el histórico Trofeo #201.",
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
      }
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
          "ATQ": 84,
          "PAS": 90,
          "REG": 85,
          "DEF": 79,
          "TAC": 88,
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
      "nombre": "Josue",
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
        "etapa": "2019 – 2027",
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
      "nombre": "Osorio",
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
        "etapa": "2020 – 2027",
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
        "etapa": "2023 – 2027",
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
      "salonFama": "idolo",
      "perfil": {
        "estado": "Activo",
        "etapa": "2023 – 2027",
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
        "etapa": "2024 – 2027",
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
      "salonFama": "idolo",
      "perfil": {
        "estado": "Activo",
        "etapa": "2 años en M.I",
        "apodo": "Exeren",
        "estilo": "Contraataque Rápido",
        "formacion": "4-2-2-2",
        "fetiche": "Gullit",
        "rolVS": "Todoterreno",
        "prime": {
          "ATQ": 95,
          "PAS": 93,
          "REG": 93,
          "DEF": 94,
          "TAC": 90,
          "CLU": 92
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
      "salonFama": "idolo",
      "perfil": {
        "estado": "Semi-retirado",
        "etapa": "2022 – 2027",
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
        "etapa": "2024 – 2027",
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
        "etapa": "2024 – 2027",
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
        "resena": "Histórico peruano injustamente infravalorado tanto por su juego como por su liderazgo. Siempre cumplidor y dueño de un nivel competitivo a toda prueba, hoy aporta su jerarquía en la Junta Directiva y pelea palmo a palmo la titularidad en los VS más exigentes del club. Un seguro de vida cuya experiencia engrandece a Master Invictus."
      }
    },
    {
      "num": 12,
      "nombre": "Jamg",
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
        "etapa": "2023 – 2027",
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
        "etapa": "2025 – 2027",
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
      "nombre": "Alan A",
      "code": "PY",
      "pais": "Paraguay",
      "flag": "🇵🇾",
      "roles": [],
      "foto": "assets/players/alan-a.jpg",
      "fotoFull": "assets/players/alan-a-full.jpg",
      "salonFama": "idolo",
      "perfil": {
        "estado": "Retirado",
        "etapa": "2018 – 2027",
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
        "etapa": "2023 – 2027",
        "estilo": "Posesión Vertical",
        "formacion": "3-4-2-1",
        "fetiche": "Neymar",
        "rolVS": "Abridor de Serie",
        "prime": {
          "ATQ": 93,
          "PAS": 94,
          "REG": 92,
          "DEF": 91,
          "TAC": 89,
          "CLU": 92
        },
        "actual": {
          "ATQ": 91,
          "PAS": 92,
          "REG": 92,
          "DEF": 89,
          "TAC": 88,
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
        "etapa": "2020 – 2027",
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
          "DEF": 89,
          "TAC": 91,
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
        "etapa": "2019 – 2027",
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
        "etapa": "2023 – 2027",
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
        "etapa": "2023 – 2027",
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
        "etapa": "2024 – 2027",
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
      "roles": []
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
        "etapa": "2020 – 2027",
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
      "roles": []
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
      "salonFama": "referente"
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
      "nombre": "Carlinhos",
      "code": "BO",
      "pais": "Bolivia",
      "flag": "🇧🇴",
      "roles": [],
      "salonFama": "referente"
    },
    {
      "num": 33,
      "nombre": "Orlando",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": [],
      "salonFama": "referente"
    },
    {
      "num": 34,
      "nombre": "Axel",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": [],
      "salonFama": "referente"
    },
    {
      "num": 35,
      "nombre": "Joao Guilherme",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": []
    },
    {
      "num": 36,
      "nombre": "Caio",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": []
    },
    {
      "num": 37,
      "nombre": "Vinizinn",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": []
    },
    {
      "num": 38,
      "nombre": "D.Saloto",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": []
    },
    {
      "num": 39,
      "nombre": "Mike",
      "code": "CO",
      "pais": "Colombia",
      "flag": "🇨🇴",
      "roles": []
    },
    {
      "num": 40,
      "nombre": "Ronald",
      "code": "PE",
      "pais": "Perú",
      "flag": "🇵🇪",
      "roles": []
    },
    {
      "num": 41,
      "nombre": "Choutinho",
      "code": "HT",
      "pais": "Haití",
      "flag": "🇭🇹",
      "roles": []
    },
    {
      "num": 42,
      "nombre": "Andres Tm",
      "code": "EC",
      "pais": "Ecuador",
      "flag": "🇪🇨",
      "roles": []
    },
    {
      "num": 43,
      "nombre": "René",
      "code": "EC",
      "pais": "Ecuador",
      "flag": "🇪🇨",
      "roles": []
    },
    {
      "num": 44,
      "nombre": "Saxofonista",
      "code": "DO",
      "pais": "Rep. Dominicana",
      "flag": "🇩🇴",
      "roles": []
    },
    {
      "num": 45,
      "nombre": "Enos",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": []
    },
    {
      "num": 46,
      "nombre": "SV Kratos",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": []
    },
    {
      "num": 47,
      "nombre": "Farrell Dias",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": []
    },
    {
      "num": 48,
      "nombre": "Jfc",
      "code": "HN",
      "pais": "Honduras",
      "flag": "🇭🇳",
      "roles": []
    },
    {
      "num": 49,
      "nombre": "Gustavo",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": [],
      "foto": "assets/players/gustavo.jpg"
    },
    {
      "num": 50,
      "nombre": "Leonardo",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": []
    },
    {
      "num": 51,
      "nombre": "Gabriel Souza",
      "code": "BR",
      "pais": "Brasil",
      "flag": "🇧🇷",
      "roles": [],
      "salonFama": "idolo",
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
      "num": 52,
      "nombre": "Barbara",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": [],
      "salonFama": "referente"
    },
    {
      "num": 53,
      "nombre": "Charles Arturo",
      "code": "CL",
      "pais": "Chile",
      "flag": "🇨🇱",
      "roles": []
    },
    {
      "num": 54,
      "nombre": "Mateo",
      "code": "MX",
      "pais": "México",
      "flag": "🇲🇽",
      "roles": []
    }
  ],

  // Fichas de perfil y radar para leyendas / exjugadores históricos (se abren desde el Salón de la Fama)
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
        "eras": "PES Clásico",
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
      "salonFama": "idolo",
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
    "Cardona": {
      "nombre": "Cardona",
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
        "eras": "eFootball",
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
      "salonFama": "idolo",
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
        "eras": "PES Clásico",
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
      "salonFama": "historico",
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
        "etapa": "2022 – 2027",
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
    "Roney": {
      "nombre": "Roney",
      "code": "CR",
      "pais": "Costa Rica",
      "flag": "🇨🇷",
      "foto": "assets/players/roney.jpg",
      "fotoFull": "assets/players/roney-full.jpg",
      "salonFama": "referente",
      "perfil": {
        "estado": "Icono Honorífico",
        "etapa": "2026",
        "estilo": "Camaleónico (Sub-Táctica)",
        "formacion": "4-2-2-2",
        "fetiche": "Haaland",
        "rolVS": "Seguro de Vida",
        "prime": {
          "ATQ": 91,
          "PAS": 92,
          "REG": 91,
          "DEF": 94,
          "TAC": 95,
          "CLU": 92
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
        "etapa": "2024 – 2025",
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
    "Brayan (UY)": {
      "nombre": "Brayan (UY)",
      "code": "UY",
      "pais": "Uruguay",
      "flag": "🇺🇾",
      "salonFama": "referente",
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
        "eras": "PES Clásico",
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
    "Sebas N": {
      "nombre": "Sebas N",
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
    }
  },

  // 11 Ideal por Temporada (9 canchas interactivas — PES 2018–2022 & eFootball 2023–2026)
  onceIdeal: [
    {
      "id": "pes-2018",
      "anio": 2018,
      "titulo": "PES 2018",
      "era": "PES",
      "formacion": "4-3-1-2",
      "dt": null,
      "nota": "Temporada fundacional — Alineación oficial en preparación.",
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
          "pos": "MO",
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
      "nota": "Consolidación inicial — Alineación oficial en preparación.",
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
          "pos": "MO",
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
      "dt": null,
      "nota": "Inicio de la Era de Oro PES Mobile — Alineación oficial en preparación.",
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
          "pos": "MO",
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
      "tieneSuplentes": true,
      "suplentes": [
        null,
        null,
        null,
        null,
        null
      ]
    },
    {
      "id": "pes-2021",
      "anio": 2021,
      "titulo": "PES 2021",
      "era": "PES",
      "formacion": "4-3-1-2",
      "dt": null,
      "nota": "Cúspide de la Era PES Clásico — Alineación oficial en preparación.",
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
          "pos": "MO",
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
      "tieneSuplentes": true,
      "suplentes": [
        null,
        null,
        null,
        null,
        null
      ]
    },
    {
      "id": "pes-2022",
      "anio": 2022,
      "titulo": "PES 2022",
      "era": "PES",
      "formacion": "4-3-1-2",
      "dt": null,
      "nota": "Cierre de la Era PES Clásico — Alineación oficial en preparación.",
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
          "pos": "MO",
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
      "tieneSuplentes": true,
      "suplentes": [
        null,
        null,
        null,
        null,
        null
      ]
    },
    {
      "id": "ef-2023",
      "anio": 2023,
      "titulo": "eFootball 2023",
      "era": "eFootball",
      "formacion": "4-2-2-2",
      "dt": null,
      "nota": "Reconstrucción y Trofeo #100 — Alineación oficial en preparación.",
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
          "pos": "MO",
          "nombre": null
        },
        {
          "pos": "MO",
          "nombre": null
        },
        {
          "pos": "MCD",
          "nombre": null
        },
        {
          "pos": "MCD",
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
      "tieneSuplentes": true,
      "suplentes": [
        null,
        null,
        null,
        null,
        null
      ]
    },
    {
      "id": "ef-2024",
      "anio": 2024,
      "titulo": "eFootball 2024",
      "era": "eFootball",
      "formacion": "4-2-2-2",
      "dt": null,
      "nota": "El gran resurgir (56 títulos) — Alineación oficial en preparación.",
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
          "pos": "MO",
          "nombre": null
        },
        {
          "pos": "MO",
          "nombre": null
        },
        {
          "pos": "MCD",
          "nombre": null
        },
        {
          "pos": "MCD",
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
      "tieneSuplentes": true,
      "suplentes": [
        null,
        null,
        null,
        null,
        null
      ]
    },
    {
      "id": "ef-2025",
      "anio": 2025,
      "titulo": "eFootball 2025",
      "era": "eFootball",
      "formacion": "4-2-2-2",
      "dt": null,
      "nota": "Temporada récord histórica (102 títulos) — Alineación oficial en preparación.",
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
          "pos": "MO",
          "nombre": null
        },
        {
          "pos": "MO",
          "nombre": null
        },
        {
          "pos": "MCD",
          "nombre": null
        },
        {
          "pos": "MCD",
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
      "tieneSuplentes": true,
      "suplentes": [
        null,
        null,
        null,
        null,
        null
      ]
    },
    {
      "id": "ef-2026",
      "anio": 2026,
      "titulo": "eFootball 2026",
      "era": "eFootball",
      "formacion": "4-2-2-2",
      "dt": null,
      "nota": "Temporada vigente — Alineación oficial en preparación.",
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
          "pos": "MO",
          "nombre": null
        },
        {
          "pos": "MO",
          "nombre": null
        },
        {
          "pos": "MCD",
          "nombre": null
        },
        {
          "pos": "MCD",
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
      "tieneSuplentes": true,
      "suplentes": [
        null,
        null,
        null,
        null,
        null
      ]
    }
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
  ]
};
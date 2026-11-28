// Vocabulario de Trials of Mastery.
// englishWords: palabra en inglés -> traducciones aceptadas en español.
// spanishWords: palabra en español -> equivalencia(s) aceptadas en inglés.
// newWords: subconjunto temporal para practicar vocabulario nuevo.

const levels = [
    { name: "Awakening", time: 90 },
    { name: "Runes", time: 80 },
    { name: "Adept", time: 70 },
    { name: "Guardian", time: 60 },
    { name: "Spells", time: 50 },
    { name: "Master", time: 50 },
    { name: "Elder", time: 50 }
];

const englishWords = {
    "always": [
        "siempre"
    ],
    "the": [
        "el",
        "la",
        "los",
        "las"
    ],
    "therefore": [
        "por lo tanto"
    ],
    "sustainable": [
        "sostenible"
    ],
    "landslide": [
        "derrumbe"
    ],
    "there is": [
        "hay"
    ],
    "there are": [
        "hay"
    ],
    "because of": [
        "por causa de"
    ],
    "biodiversity": [
        "biodiversidad"
    ],
    "environment": [
        "ambiente"
    ],
    "alternative": [
        "alternativa"
    ],
    "satellite": [
        "satélite",
        "satelite"
    ],
    "send": [
        "enviar"
    ],
    "describe": [
        "describir"
    ],
    "repeat": [
        "repetir"
    ],
    "shout": [
        "gritar"
    ],
    "like": [
        "gustar",
        "como"
    ],
    "love": [
        "amor",
        "amar"
    ],
    "want": [
        "querer"
    ],
    "need": [
        "necesitar"
    ],
    "use": [
        "usar"
    ],
    "try": [
        "intentar"
    ],
    "move": [
        "mudarse",
        "moverse"
    ],
    "of": [
        "de"
    ],
    "tons": [
        "toneladas"
    ],
    "every": [
        "todos",
        "cada"
    ],
    "root": [
        "raíz",
        "raiz"
    ],
    "hold": [
        "sostener"
    ],
    "disappear": [
        "desaparecer"
    ],
    "ground": [
        "piso"
    ],
    "did": [
        "hacer en pasado"
    ],
    "last": [
        "último",
        "ultimo",
        "pasado"
    ],
    "weekend": [
        "fin de semana"
    ],
    "the same": [
        "el mismo",
        "lo mismo"
    ],
    "anymore": [
        "nunca más",
        "nunca mas",
        "ya no"
    ],
    "look": [
        "ver",
        "lucir"
    ],
    "gold": [
        "oro"
    ],
    "however": [
        "sin embargo"
    ],
    "illegal": [
        "ilegal"
    ],
    "mining": [
        "minería",
        "mineria"
    ],
    "create": [
        "crear"
    ],
    "big": [
        "grande"
    ],
    "miner": [
        "minero"
    ],
    "often": [
        "a menudo"
    ],
    "cut down": [
        "talar"
    ],
    "tree": [
        "árbol",
        "arbol"
    ],
    "machine": [
        "máquina",
        "maquina"
    ],
    "destroy": [
        "destruir"
    ],
    "soil": [
        "suelo"
    ],
    "now": [
        "ahora"
    ],
    "fire": [
        "fuego"
    ],
    "burn": [
        "quemar"
    ],
    "forest": [
        "bosque"
    ],
    "start": [
        "empezar",
        "comenzar"
    ],
    "dry season": [
        "estación seca",
        "temporada seca"
    ],
    "spread": [
        "extenderse",
        "propagarse"
    ],
    "fast": [
        "rápido",
        "rapido"
    ],
    "firefighter": [
        "bombero"
    ],
    "stop": [
        "detener"
    ],
    "them": [
        "ellos"
    ],
    "flames": [
        "llamas"
    ],
    "damage": [
        "dañar"
    ],
    "hectare": [
        "hectárea",
        "hectarea"
    ],
    "give": [
        "dar"
    ],
    "us": [
        "nosotros"
    ],
    "clean": [
        "limpio",
        "limpiar"
    ],
    "small": [
        "pequeño"
    ],
    "easy": [
        "fácil",
        "facil"
    ],
    "have": [
        "tener",
        "comer",
        "haber"
    ],
    "do": [
        "hacer"
    ],
    "say": [
        "decir"
    ],
    "get": [
        "obtener",
        "comprar",
        "llegar"
    ],
    "make": [
        "hacer"
    ],
    "answer": [
        "respuesta",
        "responder"
    ],
    "explain": [
        "explicar"
    ],
    "protect": [
        "proteger"
    ],
    "without": [
        "sin"
    ],
    "other": [
        "otros"
    ],
    "itself": [
        "si mismo",
        "sí mismo"
    ],
    "finally": [
        "finalmente"
    ],
    "as a result": [
        "como resultado"
    ],
    "who": [
        "quién",
        "quien"
    ],
    "these": [
        "estos",
        "estas"
    ],
    "never": [
        "nunca"
    ],
    "rarely": [
        "raramente"
    ],
    "give up": [
        "rendirse"
    ],
    "a/an": [
        "un",
        "una"
    ],
    "alert": [
        "alerta",
        "alertar"
    ],
    "quickly": [
        "rápidamente",
        "rapidamente"
    ],
    "authority": [
        "autoridad"
    ],
    "everyone": [
        "todos"
    ],
    "can": [
        "poder"
    ],
    "act": [
        "actuar"
    ],
    "technology": [
        "tecnología"
    ],
    "in addition": [
        "además",
        "ademas"
    ],
    "either": [
        "tampoco"
    ],
    "run": [
        "correr",
        "administrar"
    ],
    "tree nursery": [
        "vivero"
    ],
    "actually": [
        "de hecho",
        "realmente"
    ],
    "those": [
        "esos",
        "esas"
    ],
    "No way!": [
        "no lo puedo creer"
    ],
    "wait": [
        "esperar"
    ],
    "really": [
        "realmente"
    ],
    "cool": [
        "frío",
        "frio",
        "genial"
    ],
    "news": [
        "noticia"
    ],
    "help": [
        "ayudar",
        "ayuda"
    ],
    "be": [
        "ser",
        "estar"
    ],
    "go": [
        "ir"
    ],
    "work": [
        "trabajo",
        "trabajar"
    ],
    "play": [
        "jugar",
        "tocar un instrumento"
    ],
    "watch": [
        "ver"
    ],
    "learn": [
        "aprender"
    ],
    "study": [
        "estudiar"
    ],
    "teach": [
        "enseñar"
    ],
    "stay": [
        "quedarse"
    ],
    "everything": [
        "todo"
    ],
    "fall": [
        "caer",
        "caerse"
    ],
    "into": [
        "en",
        "dentro de"
    ],
    "exactly": [
        "exactamente"
    ],
    "find": [
        "encontrar"
    ],
    "eat": [
        "comer"
    ],
    "grow": [
        "crecer",
        "cultivar"
    ],
    "that": [
        "ese",
        "eso",
        "esa",
        "que"
    ],
    "stuff": [
        "cosa"
    ],
    "too": [
        "también",
        "tambien",
        "demasiado"
    ],
    "there": [
        "allí",
        "alli"
    ],
    "before": [
        "antes"
    ],
    "just": [
        "solo",
        "acabar de"
    ],
    "carry": [
        "transportar",
        "llevar"
    ],
    "chemicals": [
        "químicos",
        "quimicos"
    ],
    "so": [
        "entonces",
        "tan",
        "asi",
        "así"
    ],
    "die": [
        "morir"
    ],
    "sometimes": [
        "a veces"
    ],
    "many": [
        "muchos"
    ],
    "early": [
        "temprano"
    ],
    "because": [
        "porque"
    ],
    "some": [
        "algunos"
    ],
    "people": [
        "personas"
    ],
    "lose": [
        "perder"
    ],
    "home": [
        "hogar"
    ],
    "air": [
        "aire"
    ],
    "become": [
        "volverse",
        "convertirse en"
    ],
    "dirty": [
        "sucio"
    ],
    "hard": [
        "duro",
        "difícil",
        "dificil"
    ],
    "every day": [
        "todos los días",
        "todos los dias"
    ],
    "each other": [
        "los unos a los otros"
    ],
    "plant": [
        "planta",
        "plantar",
        "sembrar"
    ],
    "new": [
        "nuevo"
    ],
    "continue": [
        "continuar",
        "seguir"
    ],
    "believe": [
        "creer"
    ],
    "although": [
        "aunque"
    ],
    "future": [
        "futuro"
    ],
    "better": [
        "mejor"
    ],
    "life": [
        "vida"
    ],
    "difficult": [
        "difícil",
        "dificil"
    ],
    "strong": [
        "fuerte"
    ],
    "know": [
        "saber"
    ],
    "think": [
        "pensar"
    ],
    "take": [
        "tomar"
    ],
    "tell": [
        "decir",
        "contar"
    ],
    "ask": [
        "preguntar"
    ],
    "talk": [
        "hablar",
        "conversar"
    ],
    "call": [
        "llamar"
    ],
    "speak": [
        "hablar"
    ],
    "complicated": [
        "complicado"
    ],
    "blame": [
        "culpar"
    ],
    "job": [
        "trabajo"
    ],
    "anyone": [
        "alguien",
        "nadie",
        "cualquiera"
    ],
    "todos": [
        "every",
        "everyone",
        "the"
    ],
    "cada": [
        "every"
    ],
    "safe": [
        "seguro"
    ],
    "government": [
        "gobierno"
    ],
    "also": [
        "también",
        "tambien"
    ],
    "more than": [
        "más de",
        "mas de"
    ],
    "thousand": [
        "mil"
    ],
    "should": [
        "debería",
        "deberia"
    ],
    "native": [
        "nativo"
    ],
    "support": [
        "apoyar"
    ],
    "must": [
        "tener que"
    ],
    "about": [
        "acerca"
    ],
    "more": [
        "más",
        "mas"
    ],
    "read": [
        "leer"
    ],
    "write": [
        "escribir"
    ],
    "spell": [
        "deletrear"
    ],
    "listen": [
        "escuchar"
    ],
    "understand": [
        "entender"
    ],
    "here": [
        "aquí",
        "aqui"
    ],
    "feel": [
        "sentir"
    ],
    "that's why": [
        "por eso es que"
    ],
    "stable": [
        "estable"
    ],
    "rainy": [
        "lluvioso"
    ],
    "hillside": [
        "ladera"
    ],
    "over": [
        "sobre",
        "más de",
        "mas de"
    ],
    "exist": [
        "existir"
    ],
    "this": [
        "este",
        "esta",
        "esto"
    ],
    "a lot of": [
        "mucho",
        "muchos"
    ],
    "I get it": [
        "lo entiendo"
    ],
    "uncle": [
        "tío",
        "tio"
    ],
    "come back": [
        "regresar"
    ],
    "right": [
        "derecha",
        "correcto"
    ],
    "that's messed up": [
        "eso está muy mal",
        "eso esta muy mal"
    ],
    "but": [
        "pero"
    ],
    "children": [
        "niños"
    ],
    "even though": [
        "aunque"
    ],
    "education": [
        "educación",
        "educacion"
    ],
    "parents": [
        "padres"
    ],
    "usually": [
        "usualmente",
        "normalmente"
    ],
    "then": [
        "entonces",
        "luego"
    ],
    "field": [
        "campo"
    ],
    "river": [
        "río",
        "rio"
    ],
    "town": [
        "pueblo",
        "ciudad pequeña"
    ],
    "region": [
        "región",
        "region"
    ],
    "genial": [
        "cool"
    ],
    "rich": [
        "rico"
    ],
    "fish": [
        "pez",
        "pescado"
    ],
    "my": [
        "mi"
    ],
    "your": [
        "tu"
    ],
    "his": [
        "su de él",
        "su de el"
    ],
    "her": [
        "su de ella"
    ],
    "its": [
        "su de eso"
    ],
    "our": [
        "nuestro"
    ],
    "their": [
        "su de ellos",
        "sus"
    ],
    "I": [
        "yo"
    ],
    "you": [
        "tú",
        "tu"
    ],
    "he": [
        "él",
        "el"
    ],
    "she": [
        "ella"
    ],
    "comer": [
        "eat"
    ],
    "haber": [
        "have"
    ],
    "cosa": [
        "stuff"
    ],
    "antes": [
        "before"
    ],
    "todo": [
        "everything"
    ],
    "it": [
        "eso"
    ],
    "we": [
        "nosotros"
    ],
    "they": [
        "ellos"
    ],
    "tall": [
        "alto"
    ],
    "short": [
        "bajo"
    ],
    "average height": [
        "estatura promedio"
    ],
    "single": [
        "soltero"
    ],
    "married": [
        "casado"
    ],
    "young": [
        "joven"
    ],
    "old": [
        "viejo"
    ],
    "attractive": [
        "atractivo"
    ],
    "the UK": [
        "Reino Unido"
    ],
    "the USA": [
        "Estados Unidos"
    ],
    "Germany": [
        "Alemania"
    ],
    "Italy": [
        "Italia"
    ],
    "Egypt": [
        "Egipto"
    ],
    "Turkey": [
        "Turquía"
    ],
    "turkish": [
        "turco"
    ],
    "british": [
        "británico",
        "britanico"
    ],
    "Brazilian": [
        "brasileño"
    ],
    "greece": [
        "Grecia"
    ],
    "greek": [
        "griego"
    ],
    "japan": [
        "Japón",
        "Japon"
    ],
    "japanese": [
        "japonés",
        "Japones"
    ],
    "chinese": [
        "chino"
    ],
    "are": [
        "son",
        "están",
        "estan"
    ],
    "is": [
        "es",
        "está",
        "esta"
    ],
    "mil": [
        "thousand"
    ]
};

const spanishWords = {
    "aquí": "here",
    "sentir": "feel",
    "por eso es que": "that's why",
    "estable": "stable",
    "lluvioso": "rainy",
    "ladera": "hillside",
    "tampoco": "either",
    "correr": "run",
    "administrar": "run",
    "vivero": "tree nursery",
    "de hecho": "actually",
    "realmente": [
        "actually",
        "really"
    ],
    "esos": "those",
    "esas": "those",
    "no lo puedo creer": "No way!",
    "esperar": "wait",
    "frío": "cool",
    "noticia": "news",
    "derrumbe": "landslide",
    "hay (para una sola cosa)": "there is",
    "hay (para varias cosas)": "there are",
    "mudarse": "move",
    "moverse": "move",
    "de": "of",
    "toneladas": "tons",
    "el": [
        "the",
        "he"
    ],
    "la": "the",
    "los": "the",
    "las": "the",
    "hacer en pasado": "did",
    "último": "last",
    "pasado": "last",
    "fin de semana": "weekend",
    "el mismo": "the same",
    "lo mismo": "the same",
    "nunca más": "anymore",
    "ya no": "anymore",
    "tener": "have",
    "hacer (acción)": "do",
    "hacer (fabricar)": "make",
    "decir": [
        "say",
        "tell"
    ],
    "obtener": "get",
    "comprar": "get",
    "hablar": [
        "talk",
        "speak"
    ],
    "conversar": [
        "talk",
        "speak"
    ],
    "llamar": "call",
    "respuesta": "answer",
    "responder": "answer",
    "explicar": "explain",
    "también": [
        "too",
        "also"
    ],
    "demasiado": "too",
    "allí": "there",
    "gustar": "like",
    "como": "like",
    "solo": "just",
    "acabar de": "just",
    "caer": "fall",
    "caerse": "fall",
    "en": "into",
    "dentro de": "into",
    "exactamente": "exactly",
    "usar": "use",
    "encontrar": "find",
    "siempre": "always",
    "los las": "the",
    "por lo tanto": "therefore",
    "sostenible": "sustainable",
    "por causa de": "because of",
    "biodiversidad": "biodiversity",
    "ambiente": "environment",
    "alternativa": "alternative",
    "satélite": "satellite",
    "enviar": "send",
    "un": "a/an",
    "una": "a/an",
    "alerta": "alert",
    "alertar": "alert",
    "complicado": "complicated",
    "culpar": "blame",
    "trabajo": [
        "job",
        "work"
    ],
    "alguien": "anyone",
    "nadie": "anyone",
    "cualquiera": "anyone",
    "crecer": "grow",
    "cultivar": "grow",
    "rápido": "fast",
    "sobre": "over",
    "más de": [
        "over",
        "more than"
    ],
    "existir": "exist",
    "raíz": "root",
    "sostener": "hold",
    "desaparecer": "disappear",
    "piso": "ground",
    "quedarse": "stay",
    "ver": [
        "look",
        "watch"
    ],
    "lucir": "look",
    "limpio": "clean",
    "limpiar": "clean",
    "ese": "that",
    "esa": "that",
    "eso": [
        "that",
        "it"
    ],
    "regresar": "come back",
    "derecha": "right",
    "correcto": "right",
    "eso está muy mal": "that's messed up",
    "como resultado": "as a result",
    "quién": "who",
    "quien": "who",
    "estos": "these",
    "estas": "these",
    "nunca": "never",
    "raramente": "rarely",
    "rendirse": "give up",
    "rápidamente": "quickly",
    "autoridad": "authority",
    "poder": "can",
    "actuar": "act",
    "tecnología": "technology",
    "además": "in addition",
    "seguro": "safe",
    "gobierno": "government",
    "este": "this",
    "esta": [
        "this",
        "is"
    ],
    "esto": "this",
    "que": "that",
    "mucho": "a lot of",
    "muchos": [
        "a lot of",
        "many"
    ],
    "lo entiendo": "I get it",
    "tío": "uncle",
    "debería": "should",
    "nativo": "native",
    "apoyar": "support",
    "tener que": "must",
    "acerca": "about",
    "más": "more",
    "finalmente": "finally",
    "proteger": "protect",
    "sin": "without",
    "otros": "other",
    "sí mismo": "itself",
    "hay": [
        "there is",
        "there are"
    ],
    "satelite": "satellite",
    "describir": "describe",
    "repetir": "repeat",
    "gritar": "shout",
    "amor": "love",
    "amar": "love",
    "querer": "want",
    "necesitar": "need",
    "intentar": "try",
    "todos": [
        "every",
        "everyone"
    ],
    "cada": "every",
    "raiz": "root",
    "ultimo": "last",
    "nunca mas": "anymore",
    "oro": "gold",
    "sin embargo": "however",
    "ilegal": "illegal",
    "minería": "mining",
    "mineria": "mining",
    "crear": "create",
    "grande": "big",
    "minero": "miner",
    "a menudo": "often",
    "talar": "cut down",
    "árbol": "tree",
    "arbol": "tree",
    "máquina": "machine",
    "maquina": "machine",
    "destruir": "destroy",
    "suelo": "soil",
    "ahora": "now",
    "fuego": "fire",
    "quemar": "burn",
    "bosque": "forest",
    "empezar": "start",
    "comenzar": "start",
    "estación seca": "dry season",
    "temporada seca": "dry season",
    "extenderse": "spread",
    "propagarse": "spread",
    "rapido": "fast",
    "bombero": "firefighter",
    "detener": "stop",
    "ellos": [
        "them",
        "they"
    ],
    "llamas": "flames",
    "dañar": "damage",
    "hectárea": "hectare",
    "hectarea": "hectare",
    "dar": "give",
    "nosotros": [
        "us",
        "we"
    ],
    "pequeño": "small",
    "fácil": "easy",
    "facil": "easy",
    "comer": [
        "have",
        "eat"
    ],
    "haber": "have",
    "hacer": [
        "do",
        "make"
    ],
    "llegar": "get",
    "si mismo": "itself",
    "rapidamente": "quickly",
    "ademas": "in addition",
    "frio": "cool",
    "genial": "cool",
    "ayudar": "help",
    "ayuda": "help",
    "ser": "be",
    "estar": "be",
    "ir": "go",
    "trabajar": "work",
    "jugar": "play",
    "tocar un instrumento": "play",
    "aprender": "learn",
    "estudiar": "study",
    "enseñar": "teach",
    "todo": "everything",
    "cosa": "stuff",
    "tambien": [
        "too",
        "also"
    ],
    "alli": "there",
    "antes": "before",
    "transportar": "carry",
    "llevar": "carry",
    "químicos": "chemicals",
    "quimicos": "chemicals",
    "entonces": [
        "so",
        "then"
    ],
    "tan": "so",
    "asi": "so",
    "así": "so",
    "morir": "die",
    "a veces": "sometimes",
    "temprano": "early",
    "porque": "because",
    "algunos": "some",
    "personas": "people",
    "perder": "lose",
    "hogar": "home",
    "aire": "air",
    "volverse": "become",
    "convertirse en": "become",
    "sucio": "dirty",
    "duro": "hard",
    "difícil": [
        "hard",
        "difficult"
    ],
    "dificil": [
        "hard",
        "difficult"
    ],
    "todos los días": "every day",
    "todos los dias": "every day",
    "los unos a los otros": "each other",
    "planta": "plant",
    "plantar": "plant",
    "sembrar": "plant",
    "nuevo": "new",
    "continuar": "continue",
    "seguir": "continue",
    "creer": "believe",
    "aunque": [
        "although",
        "even though"
    ],
    "futuro": "future",
    "mejor": "better",
    "vida": "life",
    "fuerte": "strong",
    "saber": "know",
    "pensar": "think",
    "tomar": "take",
    "contar": "tell",
    "preguntar": "ask",
    "every": [
        "todos",
        "cada"
    ],
    "everyone": "todos",
    "the": "todos",
    "mas de": [
        "more than",
        "over"
    ],
    "mil": "thousand",
    "deberia": "should",
    "mas": "more",
    "leer": "read",
    "escribir": "write",
    "deletrear": "spell",
    "escuchar": "listen",
    "entender": "understand",
    "aqui": "here",
    "tio": "uncle",
    "eso esta muy mal": "that's messed up",
    "pero": "but",
    "niños": "children",
    "educación": "education",
    "educacion": "education",
    "padres": "parents",
    "usualmente": "usually",
    "normalmente": "usually",
    "luego": "then",
    "campo": "field",
    "río": "river",
    "rio": "river",
    "pueblo": "town",
    "ciudad pequeña": "town",
    "región": "region",
    "region": "region",
    "cool": "genial",
    "rico": "rich",
    "pez": "fish",
    "pescado": "fish",
    "mi": "my",
    "tu": [
        "your",
        "you"
    ],
    "su de él": "his",
    "su de el": "his",
    "su de ella": "her",
    "su de eso": "its",
    "nuestro": "our",
    "su de ellos": "their",
    "sus": "their",
    "yo": "I",
    "tú": "you",
    "él": "he",
    "ella": "she",
    "eat": "comer",
    "have": "haber",
    "stuff": "cosa",
    "before": "antes",
    "everything": "todo",
    "alto": "tall",
    "bajo": "short",
    "estatura promedio": "average height",
    "soltero": "single",
    "casado": "married",
    "joven": "young",
    "viejo": "old",
    "atractivo": "attractive",
    "Reino Unido": "the UK",
    "Estados Unidos": "the USA",
    "Alemania": "Germany",
    "Italia": "Italy",
    "Egipto": "Egypt",
    "Turquía": "Turkey",
    "turco": "turkish",
    "británico": "british",
    "britanico": "british",
    "brasileño": "Brazilian",
    "Grecia": "greece",
    "griego": "greek",
    "Japón": "japan",
    "Japon": "japan",
    "japonés": "japanese",
    "Japones": "japanese",
    "chino": "chinese",
    "son": "are",
    "están": "are",
    "estan": "are",
    "es": "is",
    "está": "is",
    "thousand": "mil"
};

// Practica temporal: cada palabra que agregues aquí también debe estar
// en englishWords y spanishWords. Al aprenderla, elimínala solo de newWords.
const newWords = {
};

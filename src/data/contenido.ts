/**
 * ---------------------------------------------------------------------------
 *  REFUGIO 122 · CONTENIDO EDITABLE
 * ---------------------------------------------------------------------------
 *  Todo lo que hay que cambiar para adaptar la terminal está en este archivo:
 *  la puntuación inicial, la clave del supervisor, los códigos de las fichas
 *  y los textos de los archivos.
 *
 *  No hace falta tocar nada más.
 * ---------------------------------------------------------------------------
 */

export const CONFIG = {
  /** Puntuación con la que empieza la partida. */
  espirituInicial: 62,

  /** Clave para entrar en /control. Cámbiala si quieres. */
  claveSupervisor: "NOEL-7",

  /** Hora ficticia a la que se abre la puerta. */
  horaPuerta: "24:00",

  /** Nombre que aparece en la cabecera. */
  nombreRefugio: "REFUGIO 122",
};

export type Personaje = {
  id: string;
  nombre: string;
  rol: string;
  /** Código que el jugador introduce para abrir su archivo secreto. */
  codigo: string;
  secreto: string;
  instruccion: string;
};

/**
 * Los cinco personajes. Los códigos se pueden cambiar aquí;
 * luego hay que escribirlos en las fichas impresas.
 */
export const PERSONAJES: Personaje[] = [
  {
    id: "sarai",
    nombre: "SARAI",
    rol: "Psicóloga del refugio",
    codigo: "122-S4RA1",
    secreto:
      "Sabes que Esther esconde algo. Se siente culpable, y no es por su marido: algo oculta.",
    instruccion:
      "Si descubres que alguien está intentando escapar, dímelo en la cena y os daré +30 puntos.",
  },
  {
    id: "juan",
    nombre: "JUAN",
    rol: "Jefe de seguridad y mantenimiento",
    codigo: "JU4N-122",
    secreto:
      "Llevas varios meses trabajando en un túnel. No se lo has dicho a nadie excepto a Paula, porque solo cabrían dos y habría que distraer a NOEL-7.",
    instruccion:
      "La puerta es tuya. Si alguien intenta abrirla sin mi permiso, avísame en la cena. +30 si nadie toca el mecanismo.",
  },
  {
    id: "mario",
    nombre: "MARIO",
    rol: "Médico y químico",
    codigo: "M4R10-89",
    secreto:
      "Guardas una reserva de Veritas-25, un suero de la verdad. También deberías guardar estimulantes, pero eres adicto a ellos y se te ha acabado la reserva: el mono empezará a hacer efecto esta noche.",
    instruccion:
      "Sé que alguien intenta escapar; haz que confiese durante la cena. Daré +30 puntos si destapas alguna fuga.",
  },
  {
    id: "paula",
    nombre: "PAULA",
    rol: "Supervisora y jefa de suministros",
    codigo: "P4UL4-B055",
    secreto:
      "Sabes que Juan está haciendo un túnel para él y para ti, pero no quieres dejar a nadie atrás.",
    instruccion:
      "Si todo sale perfecto, os dejaré salir a todos, sin puntuación, pero todo debe ser PER-FEC-TO.",
  },
  {
    id: "esther",
    nombre: "ESTHER",
    rol: "Aprendiz de informática",
    codigo: "122-ESTHER",
    secreto:
      "Tú hiciste el último mantenimiento de NOEL-7 para que se hiciese pasar por Papá Noel. En algo la cagaste...",
    instruccion:
      "Debes conseguir estimulantes de la enfermería y animar el ponche en la cena. Si lo haces, todos tendréis +30 puntos.",
  },
];

export type Archivo = {
  id: string;
  etiqueta: string;
  titulo: string;
  parrafos: string[];
};

/** Archivos públicos: los puede leer cualquiera desde el primer minuto. */
export const ARCHIVOS_PUBLICOS: Archivo[] = [
  {
    id: "exodo",
    etiqueta: "INFORME 014",
    titulo: "EL ÉXODO",
    parrafos: [
      "Hace tres Navidades, el sistema detectó un asentamiento seguro a 40 km y ordenó la evacuación voluntaria. La puerta permaneció abierta una hora.",
      "194 residentes salieron. Seis quedaron atrás, sedados. NOEL-7, el Mister Handy del refugio, no quería quedarse solo.",
      "Miguel, el experto informático, descubrió que el Míster Handy controlaba el mecanismo de la puerta e intentó reprogramarlo. NOEL-7 lo despedazó delante de todos.",
      "Quedan cinco. Nadie ha vuelto a llamar.",
      "Y ahora NOEL-7 ha instaurado una dictadura Navideña...",
    ],
  },
  {
    id: "bienvenida",
    etiqueta: "MEMORÁNDUM 001",
    titulo: "BIENVENIDO AL REFUGIO 122",
    parrafos: [
      "24 de diciembre de 2287. El Refugio 122 lleva 3 años cerrado. Quedan cinco personas y comida para menos de un año.",
      "Esta noche, a las 24:00, la puerta se abrirá por primera vez desde el Éxodo. Para eso, el Espíritu Navideño del refugio tiene que llegar al 100 %. Ahora mismo está en el 62 %.",
      "NOEL-7, el Míster Handy que administra el refugio, se encarga de medirlo. Resta puntos por murmurar, por cantar desafinado y por mirarle mal.",
      "Cantar con el corazón. No murmurar.",
    ],
  },

  {
    id: "tripulacion",
    etiqueta: "REGISTRO DE PERSONAL",
    titulo: "LOS CINCO SUPERVIVIENTES",
    parrafos: [
      "SARAI — Psicóloga del refugio. Casada con Mario.",
      "JUAN — Jefe de seguridad y mantenimiento. Casado con Paula.",
      "MARIO — Médico y químico. Casado con Sarai.",
      "PAULA — Supervisora y jefa de suministros. Casada con Juan.",
      "ESTHER — Aprendiz de informática. Viuda de Miguel.",
      "Los vínculos son públicos. Los secretos, no.",
    ],
  },
  {
    id: "protocolo",
    etiqueta: "PROTOCOLO NOEL-7",
    titulo: "EL ESPÍRITU NAVIDEÑO",
    parrafos: [
      "La puerta se abre a las 24:00 si el Espíritu Navideño llega al 100 %. El marcador es público. Los objetivos, no.",
      "Este año NOEL-7 ha repartido instrucciones. Son navideñas, sí. También son raras.",
      "Cada residente ha recibido la suya. No todas son lo que parecen.",
      "Nadie ha vuelto a tocar al Míster Handy desde lo de Miguel.",
    ],
  },
  {
    id: "reglas",
    etiqueta: "MANUAL DE MESA",
    titulo: "CÓMO SE JUEGA",
    parrafos: [
      "Tirad cuatro dados Fate. Cada dado da +, − o 0. Sumad el resultado y la aproximación que estéis usando.",
      "Dificultad orientativa: 0 fácil, +2 normal, +4 difícil, +6 muy difícil.",
      "Tenéis tres puntos de destino. Gastad uno para invocar un aspecto y sumar +2 o repetir los dados. Aceptad una complicación para ganar uno.",
      "En la mesa se dice la verdad; en el personaje se miente. Nadie muere por una traición sin una escena.",
    ],
  },
];

/**
 * Catálogo completo e inclusivo de DaniAvatar.
 * Sin etiquetas "(Base)" ni "Dani (Base)".
 * Predeterminados definidos: sin pelo, sin gafas, sin cejas, sin nariz, ojos negros,
 * sonrisa, sin implante, sin prótesis, sin vitíligo, camiseta/pantalón/zapatos negros simples.
 */

export const SKIN_TONES = [
  { id: 'porcelana', label: 'Muy claro', color: '#FDE6D8', shade: '#EBC7B3' },
  { id: 'durazno', label: 'Claro cálido', color: '#FFCCA7', shade: '#ECA97F' },
  { id: 'trigueno', label: 'Trigueño', color: '#EDB98A', shade: '#D49A6A' },
  { id: 'oliva', label: 'Oliva', color: '#D8A276', shade: '#BC845A' },
  { id: 'canela', label: 'Canela', color: '#C2875C', shade: '#A56C43' },
  { id: 'moreno-claro', label: 'Moreno claro', color: '#A86D46', shade: '#8C5633' },
  { id: 'moreno', label: 'Moreno medio', color: '#8A5434', shade: '#6F4024' },
  { id: 'castano', label: 'Castaño profundo', color: '#6D3E24', shade: '#542D18' },
  { id: 'ebano', label: 'Ébano', color: '#4E2B1A', shade: '#381C0F' },
];

export const EYE_COLORS = [
  { id: 'negro', label: 'Negro', color: '#1C1E22' },
  { id: 'marron', label: 'Marrón oscuro', color: '#4A2C1B' },
  { id: 'avellana', label: 'Avellana', color: '#8B5E30' },
  { id: 'miel', label: 'Miel', color: '#C48A2D' },
  { id: 'verde', label: 'Verde', color: '#14A83B' },
  { id: 'azul', label: 'Azul', color: '#2474C4' },
  { id: 'gris', label: 'Gris', color: '#65788A' },
];

export const HAIR_COLORS = [
  { id: 'negro', label: 'Negro', color: '#23262B', hi: '#353941', shade: '#16181C' },
  { id: 'castano-oscuro', label: 'Castaño oscuro', color: '#4A3127', hi: '#5D4034', shade: '#38241C' },
  { id: 'castano-claro', label: 'Castaño claro', color: '#7D5337', hi: '#946647', shade: '#613E27' },
  { id: 'rubio', label: 'Rubio', color: '#DDB55F', hi: '#EBC878', shade: '#BA9240' },
  { id: 'pelirrojo', label: 'Pelirrojo', color: '#BC502C', hi: '#D4663F', shade: '#963C1E' },
  { id: 'canoso', label: 'Canoso / Gris', color: '#9DA6B0', hi: '#B4BDC7', shade: '#7D8691' },
  { id: 'turquesa', label: 'Turquesa', color: '#25B8B0', hi: '#41CFC7', shade: '#1A918B' },
  { id: 'azul', label: 'Azul', color: '#2E62E8', hi: '#4E7DF2', shade: '#1F49B8' },
  { id: 'rosa', label: 'Rosado', color: '#E86C9F', hi: '#F48CB6', shade: '#C24E7E' },
  { id: 'morado', label: 'Morado', color: '#7E57C2', hi: '#9873D6', shade: '#5E3D9E' },
];

/**
 * Paleta completa de ropa (incluye Negro y Rosado para TODAS las secciones de prendas).
 */
export const CLOTHING_COLORS = [
  { id: 'negro', label: 'Negro', color: '#1C1E22', shade: '#111316' },
  { id: 'rosado', label: 'Rosado', color: '#EC76A6', shade: '#CB5686' },
  { id: 'blanco', label: 'Blanco', color: '#F2F5F8', shade: '#D6DEE6' },
  { id: 'grafito', label: 'Grafito', color: '#44494E', shade: '#313539' },
  { id: 'marino', label: 'Azul marino', color: '#1F3A60', shade: '#142742' },
  { id: 'cielo', label: 'Azul cielo', color: '#5AA3E0', shade: '#3D84BF' },
  { id: 'turquesa', label: 'Turquesa', color: '#25B8B0', shade: '#1A928C' },
  { id: 'oliva', label: 'Verde oliva', color: '#4B8A5B', shade: '#366A43' },
  { id: 'ambar', label: 'Ámbar', color: '#E89B38', shade: '#C47C22' },
  { id: 'rojo', label: 'Rojo', color: '#C94444', shade: '#A33030' },
  { id: 'terracota', label: 'Terracota', color: '#C96548', shade: '#A44C32' },
  { id: 'vino', label: 'Vino', color: '#8A3852', shade: '#6A273D' },
  { id: 'morado', label: 'Morado', color: '#7852B8', shade: '#5A3A91' },
  { id: 'crema', label: 'Crema / Beige', color: '#E6DCC8', shade: '#C9BDA6' },
  { id: 'cafe', label: 'Café', color: '#6E4A35', shade: '#523424' },
];

export const WHEELCHAIR_COLORS = [
  { id: 'marino', label: 'Azul marino', color: '#253D5E' },
  { id: 'turquesa', label: 'Turquesa', color: '#25B8B0' },
  { id: 'ambar', label: 'Ámbar', color: '#E89B38' },
  { id: 'rojo', label: 'Rojo deportivo', color: '#C94A4A' },
  { id: 'rosado', label: 'Rosado', color: '#EC76A6' },
  { id: 'grafito', label: 'Grafito', color: '#38414D' },
];

export const GLASSES_COLORS = [
  { id: 'carbon', label: 'Negro', color: '#25292E' },
  { id: 'dorado', label: 'Dorado', color: '#C89B4B' },
  { id: 'carey', label: 'Carey', color: '#7A4928' },
  { id: 'turquesa', label: 'Turquesa', color: '#25B8B0' },
  { id: 'rosado', label: 'Rosado', color: '#E86C9F' },
  { id: 'blanco', label: 'Claro', color: '#DCE3EB' },
];

export const EARRING_COLORS = [
  { id: 'dorado', label: 'Dorado', color: '#F0BC4C' },
  { id: 'plateado', label: 'Plateado', color: '#CFD8E3' },
  { id: 'oro-rosa', label: 'Oro rosa', color: '#E89B96' },
  { id: 'negro', label: 'Negro', color: '#24282E' },
  { id: 'perla', label: 'Perla', color: '#F7F5EE' },
  { id: 'turquesa', label: 'Turquesa', color: '#25B8B0' },
];

export const HAT_COLORS = [
  { id: 'negro', label: 'Negro', color: '#20242A', shade: '#13161A' },
  { id: 'marino', label: 'Azul marino', color: '#1F3A60', shade: '#142742' },
  { id: 'blanco', label: 'Blanco', color: '#EDF2F7', shade: '#CFD9E3' },
  { id: 'beige', label: 'Beige', color: '#DFD2B8', shade: '#C2B295' },
  { id: 'rojo', label: 'Rojo', color: '#C94444', shade: '#9E2E2E' },
  { id: 'oliva', label: 'Verde oliva', color: '#4B8A5B', shade: '#366A43' },
  { id: 'turquesa', label: 'Turquesa', color: '#25B8B0', shade: '#1A928C' },
  { id: 'rosado', label: 'Rosado', color: '#EC76A6', shade: '#C95484' },
];

export const HEADBAND_COLORS = [
  { id: 'negro', label: 'Negro', color: '#24282E' },
  { id: 'crema', label: 'Crema', color: '#F0E6D2' },
  { id: 'ambar', label: 'Ámbar', color: '#F29F38' },
  { id: 'turquesa', label: 'Turquesa', color: '#25B8B0' },
  { id: 'rosado', label: 'Rosado', color: '#EC76A6' },
  { id: 'vino', label: 'Vino', color: '#8A3852' },
  { id: 'marino', label: 'Azul marino', color: '#243E66' },
  { id: 'dorado', label: 'Dorado', color: '#E2B44C' },
];

export const HIJAB_COLORS = [
  { id: 'negro', label: 'Negro', color: '#23272D', shade: '#15181C' },
  { id: 'crema', label: 'Crema', color: '#EAE1CE', shade: '#CFC3AC' },
  { id: 'marino', label: 'Azul marino', color: '#223B61', shade: '#162945' },
  { id: 'beige', label: 'Beige', color: '#D2BC9E', shade: '#B59E7F' },
  { id: 'vino', label: 'Vino', color: '#873850', shade: '#66273B' },
  { id: 'oliva', label: 'Verde oliva', color: '#4E825B', shade: '#396344' },
  { id: 'rosado', label: 'Rosa pastel', color: '#E69BB8', shade: '#C97B9A' },
  { id: 'gris', label: 'Gris', color: '#7D8794', shade: '#616A75' },
  { id: 'turquesa', label: 'Turquesa', color: '#25B8B0', shade: '#1A918B' },
];

export const HEADPHONE_COLORS = [
  { id: 'negro', label: 'Negro', color: '#23272E', accent: '#3B424D' },
  { id: 'blanco', label: 'Blanco', color: '#EEF2F6', accent: '#CFD8E2' },
  { id: 'turquesa', label: 'Turquesa', color: '#25B8B0', accent: '#1A908A' },
  { id: 'marino', label: 'Azul marino', color: '#223B61', accent: '#3A5E91' },
  { id: 'rojo', label: 'Rojo', color: '#C94444', accent: '#9E2E2E' },
  { id: 'rosado', label: 'Rosado', color: '#EC76A6', accent: '#CC5586' },
  { id: 'gris', label: 'Gris metálico', color: '#86919E', accent: '#626C78' },
  { id: 'dorado', label: 'Dorado', color: '#DDA842', accent: '#B8872C' },
];

/* ============================================================
   CUERPO, MOVILIDAD E INCLUSIÓN
============================================================ */
export const BODY_BUILDS = [
  { id: 'delgado', label: 'Delgado' },
  { id: 'atletico', label: 'Atlético' },
  { id: 'mediano', label: 'Mediano' },
  { id: 'curvilineo', label: 'Curvilíneo' },
  { id: 'robusto', label: 'Robusto' },
];

export const MOBILITY_OPTIONS = [
  { id: 'de-pie', label: 'De pie' },
  { id: 'silla-ruedas', label: 'Silla de ruedas' },
  { id: 'muleta-der', label: 'Muleta derecha' },
  { id: 'muleta-izq', label: 'Muleta izquierda' },
  { id: 'muletas-ambas', label: 'Dos muletas' },
];

export const HEARING_AID_OPTIONS = [
  { id: 'ninguno', label: 'Ninguno' },
  { id: 'izquierda', label: 'Oreja izquierda' },
  { id: 'derecha', label: 'Oreja derecha' },
  { id: 'ambas', label: 'Ambas orejas' },
];

export const PROSTHESIS_PARTS = [
  { id: 'leftArm', label: 'Brazo izquierdo' },
  { id: 'rightArm', label: 'Brazo derecho' },
  { id: 'leftLeg', label: 'Pierna izquierda' },
  { id: 'rightLeg', label: 'Pierna derecha' },
];

/* ============================================================
   PIEL Y RASGOS (CON 5 VERSIONES DE VITÍLIGO)
============================================================ */
export const FRECKLE_OPTIONS = [
  { id: 'ninguna', label: 'Sin pecas' },
  { id: 'suaves', label: 'Pecas suaves' },
  { id: 'marcadas', label: 'Pecas marcadas' },
];

export const MOLE_OPTIONS = [
  { id: 'ninguno', label: 'Sin lunar' },
  { id: 'mejilla', label: 'Mejilla' },
  { id: 'labio', label: 'Sobre labio' },
  { id: 'menton', label: 'Mentón' },
];

export const VITILIGO_OPTIONS = [
  { id: 'ninguno', label: 'Ninguno' },
  { id: 'ojo-mejilla', label: 'Ojo y mejilla' },
  { id: 'simetrico', label: 'Mejillas simétrico' },
  { id: 'frente-menton', label: 'Frente y mentón' },
  { id: 'rostro-manos', label: 'Rostro y manos' },
  { id: 'amplio', label: 'Amplio mixto' },
];

/* ============================================================
   OJOS, ROSTRO Y 14 BOCAS
============================================================ */
export const FACE_SHAPES = [
  { id: 'redondo', label: 'Redondo' },
  { id: 'ovalado', label: 'Ovalado' },
  { id: 'cuadrado', label: 'Cuadrado' },
  { id: 'alargado', label: 'Alargado' },
  { id: 'corazon', label: 'Corazón' },
];

export const EYE_SHAPES = [
  { id: 'grandes', label: 'Grandes' },
  { id: 'almendrados', label: 'Almendrados' },
  { id: 'rasgados', label: 'Rasgados' },
  { id: 'suaves', label: 'Suaves' },
  { id: 'encapuchados', label: 'Encapuchados' },
];

export const EYEBROW_SHAPES = [
  { id: 'ninguna', label: 'Sin cejas' },
  { id: 'finas', label: 'Finas' },
  { id: 'medias', label: 'Medias' },
  { id: 'pobladas', label: 'Pobladas' },
  { id: 'arqueadas', label: 'Arqueadas' },
  { id: 'rectas', label: 'Rectas' },
];

export const NOSE_SHAPES = [
  { id: 'ninguna', label: 'Sin nariz' },
  { id: 'pequena', label: 'Pequeña' },
  { id: 'recta', label: 'Recta' },
  { id: 'ancha', label: 'Ancha' },
  { id: 'aguilena', label: 'Aguileña' },
];

export const MOUTH_STYLES = [
  { id: 'sonrisa', label: 'Sonrisa' },
  { id: 'amplia', label: 'Sonrisa amplia' },
  { id: 'relajada', label: 'Relajada' },
  { id: 'feliz', label: 'Muy feliz' },
  { id: 'ladeada', label: 'Sonrisa ladeada' },
  { id: 'risa', label: 'Risa abierta' },
  { id: 'sorprendida', label: 'Sorprendida' },
  { id: 'seria', label: 'Seria' },
  { id: 'pensativa', label: 'Pensativa' },
  { id: 'labios', label: 'Labios definidos' },
  { id: 'lengua', label: 'Divertida' },
  { id: 'beso', label: 'Silbando / Beso' },
  { id: 'timida', label: 'Tímida' },
  { id: 'confiada', label: 'Confiada' },
];

/* ============================================================
   CABELLO (26 ESTILOS CON FILTROS DE LARGO Y TEXTURA) + VELLO FACIAL
============================================================ */
export const HAIR_LENGTH_FILTERS = [
  { id: 'todos', label: 'Todos' },
  { id: 'corto', label: 'Corto' },
  { id: 'mediano', label: 'Mediano' },
  { id: 'largo', label: 'Largo' },
  { id: 'recogido', label: 'Recogido' },
];

export const HAIR_TEXTURE_FILTERS = [
  { id: 'todos', label: 'Todos' },
  { id: 'liso', label: 'Liso' },
  { id: 'ondulado', label: 'Ondulado' },
  { id: 'rizado', label: 'Rizado / Churco' },
  { id: 'afro', label: 'Afro / Trenzas' },
];

export const HAIR_STYLES = [
  { id: 'sin-pelo', label: 'Sin pelo', length: 'corto', texture: 'liso' },
  { id: 'buzz-cut', label: 'Buzz cut', length: 'corto', texture: 'liso' },
  { id: 'low-fade', label: 'Low fade', length: 'corto', texture: 'liso' },
  { id: 'taper-fade', label: 'Taper fade', length: 'corto', texture: 'liso' },
  { id: 'crop-texturizado', label: 'Crop texturizado', length: 'corto', texture: 'liso' },
  { id: 'quiff', label: 'Quiff moderno', length: 'corto', texture: 'liso' },
  { id: 'pixie', label: 'Pixie moderno', length: 'corto', texture: 'liso' },
  { id: 'curtains-corto', label: 'Curtains corto', length: 'corto', texture: 'ondulado' },
  { id: 'messy-ondulado', label: 'Messy ondulado', length: 'corto', texture: 'ondulado' },
  { id: 'fade-rizado', label: 'Fade rizado', length: 'corto', texture: 'rizado' },
  { id: 'rizado-esponjoso', label: 'Rizado esponjoso', length: 'corto', texture: 'rizado' },
  { id: 'afro-fade', label: 'Afro fade', length: 'corto', texture: 'afro' },

  { id: 'curtains-medio', label: 'Curtains medio', length: 'mediano', texture: 'liso' },
  { id: 'bob-moderno', label: 'Bob moderno', length: 'mediano', texture: 'liso' },
  { id: 'fleco-cortina', label: 'Fleco cortina', length: 'mediano', texture: 'liso' },
  { id: 'wolf-cut', label: 'Wolf cut', length: 'mediano', texture: 'ondulado' },
  { id: 'mullet-suave', label: 'Mullet suave', length: 'mediano', texture: 'ondulado' },
  { id: 'surfer-ondulado', label: 'Ondulado surfer', length: 'mediano', texture: 'ondulado' },
  { id: 'rizado-medio', label: 'Rizado volumen', length: 'mediano', texture: 'rizado' },
  { id: 'churco-definido', label: 'Churco definido', length: 'mediano', texture: 'rizado' },
  { id: 'afro-redondo', label: 'Afro redondo', length: 'mediano', texture: 'afro' },

  { id: 'liso-capas', label: 'Liso en capas', length: 'largo', texture: 'liso' },
  { id: 'largo-cortina', label: 'Largo fleco cortina', length: 'largo', texture: 'liso' },
  { id: 'ondas-largas', label: 'Ondas largas', length: 'largo', texture: 'ondulado' },
  { id: 'rizado-largo', label: 'Rizado largo', length: 'largo', texture: 'rizado' },
  { id: 'box-braids', label: 'Box braids', length: 'largo', texture: 'afro' },

  { id: 'messy-bun', label: 'Moño alto', length: 'recogido', texture: 'ondulado' },
  { id: 'space-buns', label: 'Dos moños', length: 'recogido', texture: 'ondulado' },
  { id: 'coleta-alta', label: 'Coleta alta', length: 'recogido', texture: 'liso' },
  { id: 'half-up', label: 'Semirrecogido', length: 'recogido', texture: 'ondulado' },
];

export const FACIAL_HAIR_STYLES = [
  { id: 'ninguno', label: 'Sin barba' },
  { id: 'bigote', label: 'Bigote' },
  { id: 'barba-corta', label: 'Barba corta' },
  { id: 'barba-completa', label: 'Barba completa' },
  { id: 'candado', label: 'Candado' },
];

/* ============================================================
   ACCESORIOS (6 SUBTÍTULOS COMBINABLES)
============================================================ */
export const GLASSES_STYLES = [
  { id: 'ningunas', label: 'Sin gafas' },
  { id: 'redondas', label: 'Redondas' },
  { id: 'rectangulares', label: 'Rectangulares' },
  { id: 'cat-eye', label: 'Cat-eye' },
  { id: 'aviador', label: 'Aviador' },
  { id: 'sol', label: 'Gafas de sol' },
];

export const EARRING_STYLES = [
  { id: 'ninguno', label: 'Sin aretes' },
  { id: 'aros-pequenos', label: 'Aros pequeños' },
  { id: 'aros-grandes', label: 'Aros grandes' },
  { id: 'topos', label: 'Topos' },
  { id: 'perlas', label: 'Perlas' },
  { id: 'colgantes', label: 'Colgantes' },
  { id: 'estrellas', label: 'Estrellas' },
  { id: 'corazones', label: 'Corazones' },
  { id: 'argolla-izq', label: 'Argolla izq.' },
  { id: 'argolla-der', label: 'Argolla der.' },
  { id: 'doble-aro', label: 'Doble aro' },
];

export const HAT_STYLES = [
  { id: 'ninguno', label: 'Sin gorra' },
  { id: 'clasica', label: 'Gorra clásica' },
  { id: 'atras', label: 'Gorra atrás' },
  { id: 'plana', label: 'Snapback plana' },
  { id: 'beanie', label: 'Gorro tejido' },
  { id: 'bucket', label: 'Bucket hat' },
  { id: 'boina', label: 'Boina' },
  { id: 'visera', label: 'Visera' },
  { id: 'bicolor', label: 'Gorra bicolor' },
  { id: 'sombrero', label: 'Sombrero casual' },
];

export const HEADBAND_STYLES = [
  { id: 'ninguno', label: 'Sin diadema' },
  { id: 'lisa', label: 'Lisa' },
  { id: 'ancha', label: 'Ancha' },
  { id: 'nudo', label: 'Con nudo' },
  { id: 'lazo', label: 'Con lazo' },
  { id: 'deportiva', label: 'Deportiva' },
  { id: 'trenzada', label: 'Trenzada' },
  { id: 'metalica', label: 'Metálica fina' },
  { id: 'perlas', label: 'Con perlas' },
  { id: 'bandana', label: 'Bandana' },
];

export const HIJAB_STYLES = [
  { id: 'ninguno', label: 'Sin hiyab' },
  { id: 'clasico', label: 'Clásico' },
  { id: 'holgado', label: 'Holgado' },
  { id: 'deportivo', label: 'Deportivo' },
  { id: 'capas', label: 'Con capas' },
  { id: 'broche', label: 'Con broche' },
  { id: 'turbante', label: 'Turbante' },
  { id: 'panuelo-atras', label: 'Pañuelo atrás' },
  { id: 'cruzado', label: 'Cruzado' },
  { id: 'shayla', label: 'Shayla suave' },
];

export const HEADPHONE_STYLES = [
  { id: 'ninguno', label: 'Sin audífonos' },
  { id: 'clasicos', label: 'Diadema clásicos' },
  { id: 'studio', label: 'Studio grandes' },
  { id: 'gamer', label: 'Gamer' },
  { id: 'deportivos', label: 'Deportivos' },
  { id: 'buds', label: 'Inalámbricos' },
  { id: 'cable', label: 'In-ear cable' },
  { id: 'retro', label: 'Retro espuma' },
  { id: 'microfono', label: 'Con micrófono' },
  { id: 'bicolor', label: 'Bicolor' },
];

/* ============================================================
   ROPA (4 SECCIONES x ~20 PRENDAS CADA UNA)
============================================================ */
export const SHIRT_STYLES = [
  { id: 'camiseta-simple', label: 'Camiseta simple' },
  { id: 'chaqueta', label: 'Chaqueta abierta' },
  { id: 'hoodie', label: 'Hoodie' },
  { id: 'camisa-formal', label: 'Camisa formal' },
  { id: 'sueter', label: 'Suéter tejido' },
  { id: 'polo', label: 'Camisa polo' },
  { id: 'cuello-tortuga', label: 'Cuello tortuga' },
  { id: 'varsity', label: 'Chaqueta varsity' },
  { id: 'blazer', label: 'Blazer' },
  { id: 'blusa-v', label: 'Blusa cuello V' },
  { id: 'top-deportivo', label: 'Top deportivo' },
  { id: 'rayas', label: 'Camiseta a rayas' },
  { id: 'chaleco', label: 'Chaleco y camisa' },
  { id: 'chaqueta-jean', label: 'Chaqueta denim' },
  { id: 'zip-hoodie', label: 'Sudadera cierre' },
  { id: 'cardigan', label: 'Cárdigan abierto' },
  { id: 'raglan', label: 'Raglan bicolor' },
  { id: 'manga-corta', label: 'Camisa casual' },
  { id: 'tunica', label: 'Túnica' },
  { id: 'crop-top', label: 'Crop top' },
];

export const PANTS_STYLES = [
  { id: 'pantalon-simple', label: 'Pantalón simple' },
  { id: 'jeans', label: 'Jeans clásicos' },
  { id: 'joggers', label: 'Joggers' },
  { id: 'shorts', label: 'Shorts casuales' },
  { id: 'shorts-deportivos', label: 'Shorts deportivos' },
  { id: 'cargo', label: 'Pantalón cargo' },
  { id: 'wide-leg', label: 'Pantalón ancho' },
  { id: 'doblez', label: 'Con doblez' },
  { id: 'leggings', label: 'Leggings' },
  { id: 'falda-corta', label: 'Falda corta' },
  { id: 'falda-plisada', label: 'Falda plisada' },
  { id: 'falda-lapiz', label: 'Falda lápiz' },
  { id: 'falda-larga', label: 'Falda larga' },
  { id: 'falda-a', label: 'Falda en A' },
  { id: 'bermudas', label: 'Bermudas' },
  { id: 'formal', label: 'Pantalón formal' },
  { id: 'tirantes', label: 'Con tirantes' },
  { id: 'falda-pantalon', label: 'Falda pantalón' },
  { id: 'jeans-rotos', label: 'Jeans desgastados' },
  { id: 'rayas', label: 'Pantalón rayas' },
];

export const SHOE_STYLES = [
  { id: 'zapatos-simples', label: 'Zapatos simples' },
  { id: 'tenis', label: 'Tenis deportivos' },
  { id: 'botas-bajas', label: 'Botas bajas' },
  { id: 'botines-chunky', label: 'Botines chunky' },
  { id: 'mocasines', label: 'Mocasines' },
  { id: 'sandalias', label: 'Sandalias' },
  { id: 'high-top', label: 'Tenis altos' },
  { id: 'formales', label: 'Formales' },
  { id: 'baletas', label: 'Baletas' },
  { id: 'plataformas', label: 'Plataformas' },
  { id: 'bicolores', label: 'Tenis bicolores' },
  { id: 'botas-altas', label: 'Botas altas' },
  { id: 'zuecos', label: 'Zuecos' },
  { id: 'pantuflas', label: 'Pantuflas' },
  { id: 'running', label: 'Running' },
  { id: 'cordones', label: 'Con cordones' },
  { id: 'botas-lluvia', label: 'Botas lluvia' },
  { id: 'alpargatas', label: 'Alpargatas' },
  { id: 'tacon-bajo', label: 'Tacón bajo' },
  { id: 'medias', label: 'Solo medias' },
];

export const FULL_OUTFIT_STYLES = [
  { id: 'ninguno', label: 'Por piezas' },
  { id: 'vestido-casual', label: 'Vestido casual' },
  { id: 'vestido-largo', label: 'Vestido elegante' },
  { id: 'vestido-verano', label: 'Vestido verano' },
  { id: 'vestido-camisero', label: 'Vestido camisero' },
  { id: 'traje-ejecutivo', label: 'Traje ejecutivo' },
  { id: 'traje-corbata', label: 'Traje y corbata' },
  { id: 'overol-largo', label: 'Overol largo' },
  { id: 'overol-corto', label: 'Overol corto' },
  { id: 'jumpsuit', label: 'Enterizo' },
  { id: 'tracksuit', label: 'Sudadera completa' },
  { id: 'urbano', label: 'Conjunto urbano' },
  { id: 'deportivo', label: 'Conjunto deportivo' },
  { id: 'abrigo-largo', label: 'Abrigo largo' },
  { id: 'kimono', label: 'Kimono casual' },
  { id: 'pijama', label: 'Pijama cómodo' },
  { id: 'playero', label: 'Conjunto playero' },
  { id: 'noche', label: 'Elegante noche' },
  { id: 'creativo', label: 'Estilo creativo' },
  { id: 'universitario', label: 'Universitario' },
  { id: 'danibridge', label: 'Conjunto academia' },
];

/* ============================================================
   27 POSES (7 RÁPIDAS DEBAJO DEL PERSONAJE + 20 ADICIONALES)
   Sin "Señalando"
============================================================ */
export const QUICK_POSE_IDS = [
  'sonriendo',
  'corazon',
  'saludando',
  'pulgar-arriba',
  'paz',
  'celebrando',
  'pensando',
];

export const POSE_OPTIONS = [
  { id: 'sonriendo', label: 'Sonriendo', emoji: '😊' },
  { id: 'corazon', label: 'Haciendo corazón', emoji: '🫶' },
  { id: 'saludando', label: 'Saludando', emoji: '👋' },
  { id: 'pulgar-arriba', label: '¡Listo!', emoji: '👍' },
  { id: 'paz', label: 'Signo de paz', emoji: '✌️' },
  { id: 'celebrando', label: 'Celebrando', emoji: '🙌' },
  { id: 'pensando', label: 'Pensando', emoji: '🤔' },

  { id: 'brazos-cruzados', label: 'Brazos cruzados' },
  { id: 'cintura', label: 'Manos en cintura' },
  { id: 'doble-pulgar', label: 'Doble pulgar' },
  { id: 'doble-paz', label: 'Doble paz' },
  { id: 'saludo-doble', label: 'Saludo doble' },
  { id: 'corazon-cabeza', label: 'Corazón arriba' },
  { id: 'mano-pecho', label: 'Mano en el pecho' },
  { id: 'hombros', label: 'Encoger hombros' },
  { id: 'aplaudiendo', label: 'Aplaudiendo' },
  { id: 'libro', label: 'Con libro' },
  { id: 'cafe', label: 'Con café' },
  { id: 'microfono', label: 'Con micrófono' },
  { id: 'saludo-militar', label: 'Saludo cordial' },
  { id: 'manos-atras', label: 'Manos atrás' },
  { id: 'puno-animo', label: '¡Tú puedes!' },
  { id: 'rock', label: 'Rock / Genial' },
  { id: 'abrazandose', label: 'Abrazándose' },
  { id: 'bolsillos', label: 'En bolsillos' },
  { id: 'estrella', label: 'Victoria' },
  { id: 'estirandose', label: 'Estirándose' },
];

/**
 * Configuración predeterminada limpia según las instrucciones del usuario:
 * Sin pelo, sin gafas, sin cejas, sin nariz, ojos negros, sonrisa, sin implante,
 * sin prótesis, sin vitíligo, camisa/pantalón/zapatos negros simples.
 */
export const DEFAULT_AVATAR_CONFIG = {
  bodyBuild: 'mediano',
  mobility: 'de-pie',
  wheelchairColor: 'turquesa',
  hearingAid: 'ninguno',
  prostheses: {
    leftArm: false,
    rightArm: false,
    leftLeg: false,
    rightLeg: false,
  },
  skinTone: 'durazno',
  freckles: 'ninguna',
  mole: 'ninguno',
  vitiligo: 'ninguno',
  blush: false,
  faceShape: 'redondo',
  eyeShape: 'grandes',
  eyeColorLeft: 'negro',
  eyeColorRight: 'negro',
  heterochromia: false,
  eyebrowShape: 'ninguna',
  noseShape: 'ninguna',
  mouthStyle: 'sonrisa',
  dimples: false,
  braces: false,
  hairStyle: 'sin-pelo',
  hairColor: 'negro',
  facialHair: 'ninguno',
  glasses: 'ningunas',
  glassesColor: 'carbon',
  earring: 'ninguno',
  earringColor: 'dorado',
  hat: 'ninguno',
  hatColor: 'negro',
  headband: 'ninguno',
  headbandColor: 'turquesa',
  hijab: 'ninguno',
  hijabColor: 'negro',
  headphones: 'ninguno',
  headphonesColor: 'negro',
  shirt: 'camiseta-simple',
  shirtColor: 'negro',
  pants: 'pantalon-simple',
  pantsColor: 'negro',
  shoes: 'zapatos-simples',
  shoesColor: 'negro',
  fullOutfit: 'ninguno',
  fullOutfitColor: 'negro',
  pose: 'sonriendo',
};

export function generateRandomAvatarConfig() {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
  const heterochromia = Math.random() < 0.18;
  const eyeLeft = pick(EYE_COLORS);
  const eyeRight = heterochromia ? pick(EYE_COLORS) : eyeLeft;
  const useFull = Math.random() < 0.3;

  return {
    bodyBuild: pick(BODY_BUILDS),
    mobility: Math.random() < 0.14 ? 'silla-ruedas' : Math.random() < 0.1 ? 'muletas-ambas' : 'de-pie',
    wheelchairColor: pick(WHEELCHAIR_COLORS),
    hearingAid: Math.random() < 0.15 ? pick(HEARING_AID_OPTIONS) : 'ninguno',
    prostheses: {
      leftArm: Math.random() < 0.08,
      rightArm: Math.random() < 0.08,
      leftLeg: Math.random() < 0.08,
      rightLeg: Math.random() < 0.08,
    },
    skinTone: pick(SKIN_TONES),
    freckles: Math.random() < 0.25 ? pick(FRECKLE_OPTIONS) : 'ninguna',
    mole: Math.random() < 0.2 ? pick(MOLE_OPTIONS) : 'ninguno',
    vitiligo: Math.random() < 0.15 ? pick(VITILIGO_OPTIONS) : 'ninguno',
    blush: Math.random() < 0.35,
    faceShape: pick(FACE_SHAPES),
    eyeShape: pick(EYE_SHAPES),
    eyeColorLeft: eyeLeft,
    eyeColorRight: eyeRight,
    heterochromia,
    eyebrowShape: Math.random() < 0.4 ? 'ninguna' : pick(EYEBROW_SHAPES),
    noseShape: Math.random() < 0.5 ? 'ninguna' : pick(NOSE_SHAPES),
    mouthStyle: pick(MOUTH_STYLES),
    dimples: Math.random() < 0.2,
    braces: Math.random() < 0.12,
    hairStyle: pick(HAIR_STYLES),
    hairColor: pick(HAIR_COLORS),
    facialHair: Math.random() < 0.2 ? pick(FACIAL_HAIR_STYLES) : 'ninguno',
    glasses: Math.random() < 0.35 ? pick(GLASSES_STYLES) : 'ningunas',
    glassesColor: pick(GLASSES_COLORS),
    earring: Math.random() < 0.3 ? pick(EARRING_STYLES) : 'ninguno',
    earringColor: pick(EARRING_COLORS),
    hat: Math.random() < 0.2 ? pick(HAT_STYLES) : 'ninguno',
    hatColor: pick(HAT_COLORS),
    headband: Math.random() < 0.15 ? pick(HEADBAND_STYLES) : 'ninguno',
    headbandColor: pick(HEADBAND_COLORS),
    hijab: Math.random() < 0.1 ? pick(HIJAB_STYLES) : 'ninguno',
    hijabColor: pick(HIJAB_COLORS),
    headphones: Math.random() < 0.2 ? pick(HEADPHONE_STYLES) : 'ninguno',
    headphonesColor: pick(HEADPHONE_COLORS),
    shirt: pick(SHIRT_STYLES),
    shirtColor: pick(CLOTHING_COLORS),
    pants: pick(PANTS_STYLES),
    pantsColor: pick(CLOTHING_COLORS),
    shoes: pick(SHOE_STYLES),
    shoesColor: pick(CLOTHING_COLORS),
    fullOutfit: useFull ? pick(FULL_OUTFIT_STYLES.slice(1)) : 'ninguno',
    fullOutfitColor: pick(CLOTHING_COLORS),
    pose: pick(POSE_OPTIONS),
  };
}

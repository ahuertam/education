// Los ajustes del aula.
//
// Un educador puede querer quitar el minijuego de premio: en una sesión
// programada, lo que interesa es la práctica, no el regalo. El ajuste se
// guarda en el navegador y se aplica a todos los juegos.
//
// También se apaga el sonido (en un aula con-many niños, el beep es ruido) y
// se elige el curso de la clase, que es la banda de contenido de los juegos de
// inglés.
//
// ponytail: un solo ajuste y un solo archivo. Si algún día hay más, se
// añaden campos al mismo objeto.

const CLAVE = 'edutika:ajustes';

// Los cursos de la clase: la banda de contenido de los juegos de inglés.
export const CURSOS = ['3', '4', '5', '6'];

export const AJUSTES_INICIALES = {
  // El minijuego de premio (y con él, las pegatinas) está encendido.
  premio: true,
  // Los efectos de sonido.
  sonido: true,
  // El curso de la clase: 3º por defecto, la banda más fácil.
  curso: '3',
};

// El interruptor tiene que ser un booleano de verdad: si un guardado
// tuviera "false" como texto en vez de false, el checkbox se quedaría
// pillado. Solo se apaga con false (o su texto).
const aBooleano = (v) => v !== false && v !== 'false';

export function cargarAjustes() {
  try {
    const texto = localStorage.getItem(CLAVE);
    if (!texto) return { ...AJUSTES_INICIALES };
    const datos = JSON.parse(texto);
    if (!datos || typeof datos !== 'object') return { ...AJUSTES_INICIALES };
    return {
      ...AJUSTES_INICIALES,
      ...datos,
      premio: aBooleano(datos.premio),
      sonido: aBooleano(datos.sonido),
      curso: CURSOS.includes(datos.curso) ? datos.curso : AJUSTES_INICIALES.curso,
    };
  } catch (e) {
    // Sin localStorage o con el JSON corrupto: los ajustes por defecto.
    return { ...AJUSTES_INICIALES };
  }
}

export function guardarAjustes(ajustes) {
  const nuevo = {
    ...AJUSTES_INICIALES,
    ...ajustes,
    premio: aBooleano(ajustes.premio),
    sonido: aBooleano(ajustes.sonido),
    curso: CURSOS.includes(ajustes.curso) ? ajustes.curso : AJUSTES_INICIALES.curso,
  };
  try {
    localStorage.setItem(CLAVE, JSON.stringify(nuevo));
  } catch (e) {
    // Sin localStorage el ajuste solo vive en esta sesión.
  }
  return nuevo;
}

// ¿Se muestra el minijuego de premio al terminar una partida?
export function premioActivado() {
  return cargarAjustes().premio;
}

// ¿Suenan los efectos de sonido?
export function sonidoActivado() {
  return cargarAjustes().sonido;
}

// El curso de la clase: '3' | '4' | '5' | '6'. Es la banda de contenido de los
// juegos de inglés.
export function cursoIngles() {
  return cargarAjustes().curso;
}

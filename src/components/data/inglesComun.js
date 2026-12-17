// Lo común a los tres juegos de inglés.
//
// El contenido va en bandas: 3º, 4º, 5º y 6º. El educador elige el curso de
// la clase en los Ajustes de la portada y los tres juegos usan esa banda.

/** Baraja una lista (Fisher-Yates). */
export const barajar = (lista) => {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** La banda de un curso. Si no hay banda para ese curso, la más fácil. */
export const bandaDe = (datos, curso) => datos[curso] || datos['3'];

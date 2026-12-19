// Test de flujo de los tres juegos de inglés.
//
// Lo que se comprueba: que se montan, que se responde, que el acierto se
// explica y que, si el dispositivo no tiene voz inglesa, la Radio avisa y se
// puede seguir jugando (el juego nunca se queda bloqueado).

import { render, screen, fireEvent } from '@testing-library/react';
import LibroMagicoGame from './LibroMagicoGame';
import RadioGame from './RadioGame';
import FabricaFrasesGame from './FabricaFrasesGame';
import { LECTURA } from './data/inglesLectura';
import { GRAMATICA, REGLAS } from './data/inglesGramatica';

// El item que está en pantalla: se busca por su texto entre los de la banda.
const itemEnPantalla = (datos) => {
  const texto = document.body.textContent;
  return datos['3'].find(
    (i) => (i.enunciado && texto.includes(i.enunciado)) || (i.texto && texto.includes(i.texto))
  );
};

const botonConTexto = (texto) =>
  screen.getAllByRole('button').find((b) => b.textContent.trim() === texto);

describe('El Libro Mágico', () => {
  it('muestra la ronda y explica el acierto', () => {
    render(<LibroMagicoGame onBack={() => {}} />);

    const item = itemEnPantalla(LECTURA);
    expect(item).toBeTruthy();

    fireEvent.click(botonConTexto(item.correcta));

    expect(screen.getByText(/¡Correcto!/)).toBeTruthy();
    expect(screen.getByText(item.explicacion)).toBeTruthy();
  });

  it('al fallar dice cuál era la respuesta', () => {
    render(<LibroMagicoGame onBack={() => {}} />);

    const item = itemEnPantalla(LECTURA);
    const otra = item.opciones.find((o) => o !== item.correcta);
    fireEvent.click(botonConTexto(otra));

    expect(screen.getByText(`La respuesta correcta era "${item.correcta}".`)).toBeTruthy();
    expect(screen.getByText(item.explicacion)).toBeTruthy();
  });

  it('se llega al final de la partida y se puede volver a jugar', () => {
    render(<LibroMagicoGame onBack={() => {}} />);

    // Se responde ronda a ronda hasta el final.
    for (let i = 0; i < 40; i++) {
      const verResultado = screen.queryByText('Ver resultado');
      if (verResultado) {
        fireEvent.click(verResultado);
        break;
      }
      const opciones = screen
        .getAllByRole('button')
        .filter((b) => b.textContent.trim() !== 'Volver' && /\S/.test(b.textContent) && !b.disabled);
      if (!opciones.length) break;
      fireEvent.click(opciones[0]);
      const siguiente = screen.queryByText('Siguiente');
      if (siguiente) fireEvent.click(siguiente);
    }

    expect(screen.getByText('¡Partida terminada!')).toBeTruthy();
    // Y el botón de otra partida deja volver al juego.
    fireEvent.click(screen.getByText('Otra partida'));
    expect(screen.queryByText('¡Partida terminada!')).toBeNull();
  });
});

describe('La Radio', () => {
  it('tiene el botón de escuchar', () => {
    render(<RadioGame onBack={() => {}} />);
    expect(screen.getByRole('button', { name: /Escuchar/ })).toBeTruthy();
  });

  it('sin voz inglesa avisa y se puede seguir jugando', async () => {
    // jsdom no tiene motor de voz: el juego debe avisar y no bloquearse.
    render(<RadioGame onBack={() => {}} />);

    expect(await screen.findByText(/no tiene voz inglesa/)).toBeTruthy();

    // Y la ronda se juega igual: se elige una opción y sale el feedback.
    const opciones = screen.getAllByRole('button').filter((b) => /\S/.test(b.textContent));
    fireEvent.click(opciones[opciones.length - 1]);
    expect(screen.getByText(/¡Correcto!|Era /)).toBeTruthy();
  });
});

describe('La Fábrica de Frases', () => {
  it('enseña la regla de la ronda', () => {
    render(<FabricaFrasesGame onBack={() => {}} />);
    // En pantalla está el texto de la regla de la ronda que ha tocado.
    const reglas = Object.values(REGLAS);
    const enPantalla = reglas.some((r) => document.body.textContent.includes(r));
    expect(enPantalla).toBe(true);
  });

  it('al fallar dice cuál era la respuesta', () => {
    render(<FabricaFrasesGame onBack={() => {}} />);

    const item = itemEnPantalla(GRAMATICA);
    if (!item || !item.opciones) {
      // Si ha salido una ronda de ordenar, la comprobación es la de abajo.
      const palabras = screen.getAllByRole('button').filter((b) => /\S/.test(b.textContent));
      fireEvent.click(palabras[0]);
      expect(screen.getByText('Comprobar')).toBeTruthy();
      return;
    }
    const otra = item.opciones.find((o) => o !== item.correcta);
    fireEvent.click(botonConTexto(otra));
    expect(screen.getByText(/Era /)).toBeTruthy();
  });

  it('una ronda de ordenar se puede resolver y se acertar', () => {
    render(<FabricaFrasesGame onBack={() => {}} />);

    // Las palabras sueltas del banco: cada botón dice "Poner <palabra>".
    const enElBanco = (palabra) =>
      screen.queryAllByRole('button', { name: `Poner ${palabra}` }).length > 0;

    // Las rondas salen barajadas: se avanza hasta que toca una de ordenar.
    let item = null;
    for (let intento = 0; intento < 10 && !item; intento++) {
      const texto = document.body.textContent;
      item = GRAMATICA['3'].find(
        (i) => i.tipo === 'ordenar' && i.palabras.every(enElBanco)
      );
      if (item) break;

      // Se responde la ronda que haya tocado y se pasa a la siguiente.
      const actual = GRAMATICA['3'].find((i) => i.enunciado && texto.includes(i.enunciado));
      if (actual) {
        fireEvent.click(botonConTexto(actual.correcta));
      } else {
        const ordenar = GRAMATICA['3'].find((i) => i.tipo === 'ordenar' && i.palabras.every(enElBanco));
        if (!ordenar) break;
        for (const palabra of ordenar.solucion.split(' ')) {
          const boton = screen
            .queryAllByRole('button', { name: `Poner ${palabra}` })
            .find((b) => !b.disabled);
          fireEvent.click(boton);
        }
        fireEvent.click(screen.getByText('Comprobar'));
      }
      fireEvent.click(screen.getByText('Siguiente'));
    }

    expect(item).toBeTruthy();
    // La frase se monta en el orden correcto y se reconoce como acierto.
    for (const palabra of item.solucion.split(' ')) {
      const boton = screen
        .queryAllByRole('button', { name: `Poner ${palabra}` })
        .find((b) => !b.disabled);
      fireEvent.click(boton);
    }
    fireEvent.click(screen.getByText('Comprobar'));

    expect(screen.getByText(/¡Correcto!/)).toBeTruthy();
  });
});

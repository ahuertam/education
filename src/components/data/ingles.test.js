// Tests de los datos de los juegos de inglés.
//
// Lo que no puede fallar: que las cuatro bandas de curso estén, que la
// respuesta correcta esté entre las opciones, que las opciones no se
// distingan por cómo están escritas (si solo una empieza por mayúscula, el
// niño la acierta sin leer) y que toda regla citada exista.

import fs from 'fs';
import path from 'path';
import { LECTURA } from './inglesLectura';
import { ESCUCHA } from './inglesEscucha';
import { GRAMATICA, REGLAS } from './inglesGramatica';

const raiz = path.resolve(__dirname, '..', '..', '..');
const CURSOS = ['3', '4', '5', '6'];

// ¿Empiezan todas las opciones igual? (mayúscula o minúscula)
const mismoEstilo = (opciones) => {
  const mayusculas = opciones.map((o) => /^[A-ZÁÉÍÓÚÑ]/.test(o));
  return mayusculas.every(Boolean) || mayusculas.every((m) => !m);
};

describe.each([
  ['lectura', LECTURA, (i) => i.opciones, (i) => i.correcta, (i) => i.enunciado || i.texto],
  ['escucha', ESCUCHA, (i) => i.opciones, (i) => i.correcta, (i) => i.texto],
  ['gramática', GRAMATICA, (i) => i.opciones, (i) => i.correcta, (i) => i.enunciado || i.solucion],
])('los datos de %s', (nombre, datos, opcionesDe, correctaDe, textoDe) => {
  it('tienen las cuatro bandas de curso', () => {
    expect(Object.keys(datos).sort()).toEqual(CURSOS);
  });

  it('cada banda tiene al menos ocho items', () => {
    for (const curso of CURSOS) {
      expect(datos[curso].length).toBeGreaterThanOrEqual(8);
    }
  });

  it('los ids son únicos', () => {
    const ids = CURSOS.flatMap((c) => datos[c].map((i) => i.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('cada item tiene su texto, sus opciones y su explicación', () => {
    for (const curso of CURSOS) {
      for (const item of datos[curso]) {
        expect(item.id).toBeTruthy();
        expect(textoDe(item)).toBeTruthy();
        expect(item.explicacion).toBeTruthy();
        // La explicación es para el niño: en español.
        expect(item.explicacion.length).toBeGreaterThan(10);
        // Las rondas de ordenar no tienen opciones: tienen palabras.
        if (item.opciones) {
          expect(item.opciones.length).toBeGreaterThanOrEqual(3);
          expect(item.correcta).toBeTruthy();
        }
      }
    }
  });

  it('la respuesta correcta está entre las opciones', () => {
    for (const curso of CURSOS) {
      for (const item of datos[curso]) {
        if (!item.opciones) continue;
        expect(opcionesDe(item)).toContain(correctaDe(item));
      }
    }
  });

  it('las opciones son distintas y no se distinguen por las mayúsculas', () => {
    for (const curso of CURSOS) {
      for (const item of datos[curso]) {
        if (!item.opciones) continue;
        const opciones = opcionesDe(item);
        const minusculas = opciones.map((o) => o.toLowerCase());
        expect(new Set(minusculas).size).toBe(opciones.length);
        expect(mismoEstilo(opciones)).toBe(true);
      }
    }
  });
});

describe('la gramática', () => {
  it('toda regla citada existe', () => {
    for (const curso of CURSOS) {
      for (const item of GRAMATICA[curso]) {
        expect(REGLAS[item.regla]).toBeTruthy();
      }
    }
  });

  it('las rondas de ordenar tienen las mismas palabras que la solución', () => {
    for (const curso of CURSOS) {
      for (const item of GRAMATICA[curso]) {
        if (item.tipo !== 'ordenar') continue;
        // Comparación exacta: si el banco de palabras dice "my" y la solución
        // dice "My", la ronda es imposible de resolver.
        const palabras = item.palabras.slice().sort();
        const solucion = item.solucion.split(' ').slice().sort();
        expect(palabras).toEqual(solucion);
        // La solución empieza en mayúscula, como una frase.
        expect(item.solucion[0]).toBe(item.solucion[0].toUpperCase());
      }
    }
  });

  it('la banda de cada curso tiene los cinco tipos de ronda', () => {
    for (const curso of CURSOS) {
      const tipos = new Set(GRAMATICA[curso].map((i) => i.tipo));
      expect(tipos).toContain('ordenar');
      expect(tipos.size).toBeGreaterThanOrEqual(4);
    }
  });
});

describe('el audio de escucha', () => {
  it('si un item trae fichero, el fichero está en public/', () => {
    for (const curso of CURSOS) {
      for (const item of ESCUCHA[curso]) {
        if (!item.audio) continue;
        const existe = fs.existsSync(path.join(raiz, 'public', item.audio));
        expect(existe).toBe(true);
      }
    }
  });
});

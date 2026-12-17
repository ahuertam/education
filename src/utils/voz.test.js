// Tests de la voz.
//
// Lo importante: que el juego nunca se quede bloqueado esperando a una voz
// que no existe. Sin motor de voz, hablar() resuelve al instante.

import { iniciarVoz, hayVozInglesa, estadoVoz, hablar, callar } from './voz';

// Un motor de voz falso.
const motorFalso = (voces) => ({
  getVoices: () => voces,
  speak: (u) => setTimeout(() => u.onend && u.onend(), 0),
  cancel: () => {},
  addEventListener: () => {},
});

describe('la voz', () => {
  afterEach(() => {
    delete window.speechSynthesis;
  });

  it('sin motor de voz lo dice y no se cuelga', async () => {
    await iniciarVoz();
    expect(estadoVoz()).toBe('sin-motor');
    expect(hayVozInglesa()).toBe(false);
    await expect(hablar('hello')).resolves.toBeUndefined();
  });

  it('elige la voz en-GB si la hay', async () => {
    window.speechSynthesis = motorFalso([
      { lang: 'en-US', name: 'Americana' },
      { lang: 'en-GB', name: 'Britanica' },
      { lang: 'es-ES', name: 'Espanola' },
    ]);
    await iniciarVoz();
    expect(estadoVoz()).toBe('ok');
    expect(hayVozInglesa()).toBe(true);
  });

  it('si solo hay voces que no son inglesas, no hay voz inglesa', async () => {
    window.speechSynthesis = motorFalso([{ lang: 'es-ES', name: 'Espanola' }]);
    await iniciarVoz();
    expect(hayVozInglesa()).toBe(false);
  });

  it('hablar avisa cuando termina', async () => {
    window.speechSynthesis = motorFalso([{ lang: 'en-GB', name: 'Britanica' }]);
    let terminado = false;
    await hablar('hello', { onend: () => { terminado = true; } });
    expect(terminado).toBe(true);
  });

  it('hablar con un fichero grabado usa ese fichero', async () => {
    window.speechSynthesis = motorFalso([{ lang: 'en-GB', name: 'Britanica' }]);
    const original = window.Audio;
    const audios = [];
    window.Audio = class {
      constructor(src) { this.src = src; audios.push(src); }
      play() {
        setTimeout(() => this.onended && this.onended(), 0);
        return Promise.resolve();
      }
    };
    try {
      await hablar('apple', { audio: 'ingles/3/apple.mp3' });
    } finally {
      window.Audio = original;
    }
    expect(audios[0]).toContain('ingles/3/apple.mp3');
  });

  it('callar no rompe si no hay motor', () => {
    expect(() => callar()).not.toThrow();
  });
});

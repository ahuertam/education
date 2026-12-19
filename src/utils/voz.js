// La voz inglesa.
//
// Dos caminos para que el niño oiga una palabra o una frase:
//
//   1. Un fichero grabado (item.audio = 'ingles/3/apple.mp3'). Es lo que se
//      usará en cuanto haya las grabaciones.
//   2. La voz del navegador (Web Speech API). No hay que grabar nada, pero
//      depende de que el dispositivo tenga una voz inglesa instalada.
//
// Detalles del navegador que hay que respetar:
//
// - El sonido no puede sonar hasta que el niño ha pulsado algo: la voz se
//   dispara desde un botón, que es un gesto válido.
// - Las voces cargan de forma asíncrona: getVoices() suele venir vacío la
//   primera vez. Se escucha 'voiceschanged' y se reintenta un par de veces.
// - Safari corta la locución si el componente se desmonta o si se llama dos
//   veces seguidas muy rápido: se cancela siempre antes de hablar y se espera
//   un momento.
// - Si onend no llega (una voz de red sin descargar, por ejemplo), hablar()
//   resuelve igual: una ronda bloqueada es el peor fallo posible.

const SIN_MOTOR = 'sin-motor';
const SIN_VOZ = 'sin-voz';
const OK = 'ok';

let estado = 'desconocido';
let vocesCache = [];

// ¿Hay motor de voz en este navegador?
const motor = () =>
  typeof window !== 'undefined' && typeof window.speechSynthesis !== 'undefined';

// Las voces del sistema, si ya han cargado.
const leerVoces = () => {
  if (!motor()) return [];
  try {
    vocesCache = window.speechSynthesis.getVoices() || [];
  } catch {
    vocesCache = [];
  }
  return vocesCache;
};

/**
 * Busca la voz inglesa: primero una de british (en-GB) y si no, cualquiera en
 * inglés.
 */
export function vozInglesa() {
  const inglesas = vocesCache.filter((v) => /^en/i.test(v.lang || ''));
  if (!inglesas.length) return null;
  return inglesas.find((v) => /^en-GB/i.test(v.lang)) || inglesas[0];
}

/** ¿Hay alguna voz inglesa disponible? */
export function hayVozInglesa() {
  return Boolean(vozInglesa());
}

/** El estado de la voz: 'desconocido' | 'ok' | 'sin-motor' | 'sin-voz'. */
export function estadoVoz() {
  return estado;
}

/**
 * Prepara la voz. Devuelve una promesa que se resuelve cuando ya se sabe si
 * hay voz inglesa o no (o si el navegador no tiene motor de voz).
 */
export function iniciarVoz() {
  if (!motor()) {
    estado = SIN_MOTOR;
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    let resuelto = false;

    const terminar = () => {
      if (resuelto) return;
      resuelto = true;
      if (typeof window.removeEventListener === 'function') {
        window.removeEventListener('voiceschanged', comprobar);
      }
      resolve();
    };

    const comprobar = () => {
      const voces = leerVoces();
      if (voces.length) {
        estado = OK;
        terminar();
        return true;
      }
      return false;
    };

    if (comprobar()) return;

    // Las voces todavía no han cargado: se espera al aviso del navegador.
    if (typeof window.addEventListener === 'function') {
      window.addEventListener('voiceschanged', comprobar);
    }
    // Y por si el aviso no llega, se reintenta un par de veces. Si a los dos
    // segundos no hay voces, se da el caso por perdido y se avisa.
    setTimeout(() => comprobar(), 500);
    setTimeout(() => {
      comprobar();
      if (!resuelto) {
        estado = vocesCache.length ? OK : SIN_VOZ;
        terminar();
      }
    }, 2000);
  });
}

/** Corta lo que se esté diciendo ahora mismo. */
export function callar() {
  if (!motor()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // da igual
  }
}

/**
 * Habla un texto en inglés.
 *
 * Si `audio` trae la ruta de un fichero, se reproduce ese fichero; si no, se
 * usa la voz del navegador. Siempre resuelve: si no hay motor de voz, o si la
 * voz no termina, no se queda esperando.
 */
export function hablar(texto, { audio = null, velocidad = 0.9, onend } = {}) {
  return new Promise((resolve) => {
    let terminado = false;
    const finish = () => {
      if (terminado) return;
      terminado = true;
      if (onend) onend();
      resolve();
    };

    // Un fichero grabado manda sobre la voz del sistema.
    if (audio) {
      try {
        const son = new Audio(`${process.env.PUBLIC_URL}/${audio}`);
        son.volume = 1;
        son.onended = finish;
        son.onerror = finish;
        son.play().catch(finish);
        setTimeout(finish, 6000);
      } catch {
        finish();
      }
      return;
    }

    if (!motor()) {
      estado = SIN_MOTOR;
      finish();
      return;
    }

    try {
      // Safari cancela la locución anterior si se llama dos veces muy rápido.
      window.speechSynthesis.cancel();
      setTimeout(() => {
        try {
          const u = new SpeechSynthesisUtterance(texto);
          u.lang = 'en-GB';
          u.rate = velocidad;
          const voz = vozInglesa();
          if (voz) {
            u.voice = voz;
          } else {
            // Aunque no haya voz declarada, muchos motores pronuncian bien el
            // inglés si el texto está en inglés y se pide en-US.
            u.lang = 'en-US';
          }
          u.onend = finish;
          u.onerror = finish;
          window.speechSynthesis.speak(u);
        } catch {
          finish();
        }
      }, 60);

      // Red de seguridad: si onend no llega, la ronda no se queda colgada.
      setTimeout(finish, 4000);
    } catch {
      finish();
    }
  });
}

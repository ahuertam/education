// La Fábrica de Frases: gramática y vocabulario en inglés.
//
// Cada ronda es una regla que poner en práctica: la forma del verbo, el
// artículo, el verbo "ser", la palabra clave de una frase... y una ronda en la
// que hay que ordenar las palabras.
//
// Cada acierto enseña la regla (REGLAS) y luego explica esa frase en
// concreto. Cuando falla, se ve la respuesta igualmente.

import React, { useState } from 'react';
import styled from 'styled-components';
import {
  Page, Tarjeta, Enunciado, Ayuda, Visual, Opciones, Opcion, Feedback,
  Explicacion, Accion, BarraJuego, PantallaFinal, Progreso, ProgresoBarra,
  Fichas, Ficha, NAVY, VERDE, ROJO,
} from './ui/JuegoBase';
import { usePartida } from './ui/usePartida';
import { GRAMATICA, REGLAS } from './data/inglesGramatica';
import { barajar, bandaDe } from './data/inglesComun';
import { cursoIngles } from '../utils/ajustes';

const Frase = styled.div`
  font-size: clamp(1.4rem, 5vw, 2.2rem);
  font-weight: 800;
  color: ${NAVY};
  text-align: center;
  line-height: 1.5;
`;

const Regla = styled.p`
  margin: 0.2rem auto 1rem;
  max-width: 620px;
  text-align: center;
  font-size: 0.98rem;
  line-height: 1.5;
  color: #5b7286;
  background: #f7fafc;
  border-radius: 12px;
  padding: 0.6rem 0.9rem;
`;

const FraseConstruida = styled.div`
  min-height: 3.4rem;
  display: flex;
  gap: 0.45rem;
  justify-content: center;
  flex-wrap: wrap;
  align-items: center;
  background: #f7fafc;
  border: 2px dashed rgba(11, 43, 69, 0.2);
  border-radius: 16px;
  padding: 0.6rem 0.8rem;
  margin-bottom: 1rem;
`;

const FabricaFrasesGame = ({ onBack }) => {
  const curso = cursoIngles();
  const {
    rondas, indice, ronda, puntos, racha, mejorRacha, aciertos, ranking, terminada,
    anotar, siguiente, reiniciar,
  } = usePartida({
    gameKey: 'fabricafrases',
    crearRondas: () => barajar(bandaDe(GRAMATICA, curso)),
  });

  const [elegida, setElegida] = useState(null);
  const [puestas, setPuestas] = useState([]); // los índices de las palabras ya colocadas
  const respondida = elegida !== null;
  const ordenar = ronda?.tipo === 'ordenar';

  const responder = (opcion) => {
    if (respondida || !ronda) return;
    setElegida(opcion);
    anotar(opcion === ronda.correcta);
  };

  // La ronda de ordenar: se pulsan las palabras y se colocan en la frase. Se
  // guardan los índices y no las palabras, porque una frase puede repetir
  // palabra ("the dog chases the cat").
  const poner = (indice) => {
    if (respondida) return;
    setPuestas((p) => (p.includes(indice) ? p.filter((i) => i !== indice) : [...p, indice]));
  };

  const comprobar = () => {
    if (respondida || !ronda) return;
    const montada = puestas.map((i) => ronda.palabras[i]).join(' ');
    const ok = montada === ronda.solucion;
    setElegida(ok ? ronda.solucion : 'mal');
    anotar(ok);
  };

  const siguienteRonda = () => {
    setElegida(null);
    setPuestas([]);
    siguiente();
  };

  const reiniciarPartida = () => {
    setElegida(null);
    setPuestas([]);
    reiniciar();
  };

  const regla = ronda?.regla ? REGLAS[ronda.regla] : '';
  // Las rondas de ordenar no tienen "correcta": lo que se busca es la frase
  // montada. Sin esto, el acierto se mostraba siempre como fallo.
  const respuesta = ordenar ? ronda?.solucion : ronda?.correcta;

  return (
    <Page>
      <BarraJuego
        onBack={onBack}
        titulo="🏭 La Fábrica de Frases"
        ronda={Math.min(indice + 1, rondas.length)}
        rondas={rondas.length}
        puntos={puntos}
        racha={racha}
      />

      {!terminada && (
        <Progreso><ProgresoBarra style={{ width: `${(indice / rondas.length) * 100}%` }} /></Progreso>
      )}

      {!terminada && ronda && (
        <Tarjeta>
          {ordenar ? (
            <>
              <Enunciado>Ordena las palabras</Enunciado>
              <Ayuda>Pulsa las palabras en el orden correcto y después comprueba.</Ayuda>
              {regla && <Regla>{regla}</Regla>}
              <FraseConstruida>
                {puestas.length === 0 && <span style={{ color: '#7d93a5' }}>…</span>}
                {puestas.map((i, n) => (
                  <Ficha
                    key={`${i}-${n}`}
                    type="button"
                    $puesta
                    disabled={respondida}
                    aria-label={`Quitar ${ronda.palabras[i]}`}
                    onClick={() => poner(i)}
                  >
                    {ronda.palabras[i]}
                  </Ficha>
                ))}
              </FraseConstruida>
              <Visual>
                <Fichas>
                  {ronda.palabras.map((p, i) => (
                    <Ficha
                      key={`${p}-${i}`}
                      type="button"
                      disabled={respondida || puestas.includes(i)}
                      aria-label={`Poner ${p}`}
                      onClick={() => poner(i)}
                    >
                      {p}
                    </Ficha>
                  ))}
                </Fichas>
              </Visual>
            </>
          ) : (
            <>
              <Enunciado>Elige la respuesta correcta</Enunciado>
              {regla && <Regla>{regla}</Regla>}
              <Visual>
                <Frase>{ronda.enunciado}</Frase>
              </Visual>
              <Opciones>
                {ronda.opciones.map((opcion, i) => (
                  <Opcion
                    key={`${opcion}-${i}`}
                    type="button"
                    disabled={respondida}
                    $acierto={respondida && opcion === ronda.correcta}
                    $fallo={respondida && elegida === opcion && opcion !== ronda.correcta}
                    onClick={() => responder(opcion)}
                  >
                    {opcion}
                  </Opcion>
                ))}
              </Opciones>
            </>
          )}

          {ordenar && !respondida && (
            <Accion type="button" onClick={comprobar}>
              Comprobar
            </Accion>
          )}

          <Feedback
            aria-live="polite"
            $color={respondida ? (elegida === respuesta ? VERDE : ROJO) : '#5b7286'}
          >
            {respondida
              ? (elegida === respuesta
                ? '¡Correcto! 🎉'
                : `Era "${respuesta}".`)
              : ''}
          </Feedback>

          {respondida && <Explicacion>{ronda.explicacion}</Explicacion>}

          {respondida && (
            <Accion type="button" onClick={siguienteRonda}>
              {indice + 1 >= rondas.length ? 'Ver resultado' : 'Siguiente'}
            </Accion>
          )}
        </Tarjeta>
      )}

      {terminada && (
        <PantallaFinal
          puntos={puntos}
          aciertos={aciertos}
          rondas={rondas.length}
          mejorRacha={mejorRacha}
          ranking={ranking}
          onReiniciar={reiniciarPartida}
          onVolver={onBack}
        />
      )}
    </Page>
  );
};

export default FabricaFrasesGame;

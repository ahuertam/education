// El Libro Mágico: leer en inglés.
//
// Dos tipos de ronda: completar una frase con un hueco y leer un texto corto
// para responder a una pregunta. Los dos necesitan leer la frase entera, así
// que el niño no puede ir adivinando.
//
// El texto va en inglés; las preguntas y las explicaciones, en español.

import React, { useState } from 'react';
import styled from 'styled-components';
import {
  Page, Tarjeta, Enunciado, Ayuda, Visual, Opciones, Opcion, Feedback,
  Explicacion, Accion, BarraJuego, PantallaFinal, Progreso, ProgresoBarra,
  NAVY, VERDE, ROJO,
} from './ui/JuegoBase';
import { usePartida } from './ui/usePartida';
import { LECTURA } from './data/inglesLectura';
import { barajar, bandaDe } from './data/inglesComun';
import { cursoIngles } from '../utils/ajustes';

// El texto inglés, un poco más grande y con aire: es lo que hay que leer.
const TextoIngles = styled.div`
  font-size: clamp(1.1rem, 3.4vw, 1.5rem);
  line-height: 1.7;
  color: ${NAVY};
  background: #fffdf5;
  border: 2px dashed rgba(11, 43, 69, 0.22);
  border-radius: 16px;
  padding: 1rem 1.2rem;
  max-width: 640px;
  text-align: left;
`;

const Frase = styled.div`
  font-size: clamp(1.4rem, 5vw, 2.2rem);
  font-weight: 800;
  color: ${NAVY};
  text-align: center;
  line-height: 1.5;
`;

const LibroMagicoGame = ({ onBack }) => {
  const curso = cursoIngles();
  const {
    rondas, indice, ronda, puntos, racha, mejorRacha, aciertos, ranking, terminada,
    anotar, siguiente, reiniciar,
  } = usePartida({
    gameKey: 'libromagico',
    crearRondas: () => barajar(bandaDe(LECTURA, curso)),
  });

  const [elegida, setElegida] = useState(null);
  const respondida = elegida !== null;

  const responder = (opcion) => {
    if (respondida || !ronda) return;
    setElegida(opcion);
    anotar(opcion === ronda.correcta);
  };

  const siguienteRonda = () => {
    setElegida(null);
    siguiente();
  };

  const reiniciarPartida = () => {
    setElegida(null);
    reiniciar();
  };

  return (
    <Page>
      <BarraJuego
        onBack={onBack}
        titulo="📖 El Libro Mágico"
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
          {ronda.tipo === 'texto' ? (
            <>
              <Enunciado>{ronda.enunciado}</Enunciado>
              <Ayuda>Lee el texto y busca la respuesta.</Ayuda>
              <Visual>
                <TextoIngles>{ronda.texto}</TextoIngles>
              </Visual>
            </>
          ) : (
            <>
              <Enunciado>Elige la palabra que falta</Enunciado>
              <Ayuda>{ronda.pista}</Ayuda>
              <Visual>
                <Frase>{ronda.enunciado}</Frase>
              </Visual>
            </>
          )}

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

          <Feedback
            aria-live="polite"
            $color={respondida ? (elegida === ronda.correcta ? VERDE : ROJO) : '#5b7286'}
          >
            {respondida
              ? (elegida === ronda.correcta ? '¡Correcto! 🎉' : `La respuesta correcta era "${ronda.correcta}".`)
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

export default LibroMagicoGame;

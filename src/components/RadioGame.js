// La Radio: escuchar en inglés.
//
// El niño oye una palabra o una frase y tiene que elegir cómo se escribe. Si
// el dispositivo no tiene voz inglesa, el juego avisa y la ronda se convierte
// en "lee la palabra y elige": nunca se queda bloqueado.
//
// La voz sale de src/utils/voz.js, que también sabe tocar un fichero grabado
// si el item lo trae (item.audio).

import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import {
  Page, Tarjeta, Enunciado, Ayuda, Visual, Opciones, Opcion, Feedback,
  Explicacion, Accion, BarraJuego, PantallaFinal, Progreso, ProgresoBarra,
  Pastilla, NAVY, VERDE, ROJO, NARANJA,
} from './ui/JuegoBase';
import { usePartida } from './ui/usePartida';
import { ESCUCHA } from './data/inglesEscucha';
import { barajar, bandaDe } from './data/inglesComun';
import { cursoIngles } from '../utils/ajustes';
import { iniciarVoz, hayVozInglesa, hablar, callar } from '../utils/voz';

const BotonEscuchar = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font: inherit;
  font-weight: 800;
  font-size: 1.3rem;
  color: #ffffff;
  background: ${(props) => (props.$secundario ? '#5b7286' : '#12b3b0')};
  border: none;
  border-radius: 30px;
  padding: 0.8rem 1.8rem;
  cursor: pointer;

  &:hover { background: ${(props) => (props.$secundario ? '#41576b' : '#0f9a97')}; }
`;

const FilaBotones = styled.div`
  display: flex;
  gap: 0.8rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 1.1rem;
`;

const PalabraEscuchada = styled.div`
  font-size: clamp(1.6rem, 6vw, 2.6rem);
  font-weight: 900;
  color: ${NAVY};
  letter-spacing: 0.02em;
`;

const RadioGame = ({ onBack }) => {
  const curso = cursoIngles();
  const {
    rondas, indice, ronda, puntos, racha, mejorRacha, aciertos, ranking, terminada,
    anotar, siguiente, reiniciar,
  } = usePartida({
    gameKey: 'laradio',
    crearRondas: () => barajar(bandaDe(ESCUCHA, curso)),
  });

  const [elegida, setElegida] = useState(null);
  const [sinVoz, setSinVoz] = useState(false);
  const [oyendo, setOyendo] = useState(false);
  const respondida = elegida !== null;

  // Se prepara la voz al entrar. Si el dispositivo no tiene voz inglesa, la
  // partida sigue: se verá el texto escrito.
  useEffect(() => {
    let vivo = true;
    iniciarVoz().then(() => {
      if (vivo) setSinVoz(!hayVozInglesa());
    });
    return () => {
      vivo = false;
      // Safari corta la locución al desmontar: mejor callarla aquí.
      callar();
    };
  }, []);

  const escuchar = () => {
    if (!ronda) return;
    if (!hayVozInglesa()) {
      setSinVoz(true);
      return;
    }
    setOyendo(true);
    hablar(ronda.texto, { audio: ronda.audio }).finally(() => setOyendo(false));
  };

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
        titulo="📻 La Radio"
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
          <Enunciado>
            {ronda.tipo === 'frase' ? 'Escucha la frase' : 'Escucha la palabra'}
          </Enunciado>
          <Ayuda>Pulsa "Escuchar" y elige lo que has oído.</Ayuda>

          <FilaBotones>
            <BotonEscuchar type="button" onClick={escuchar}>
              📻 {oyendo ? 'Sonando…' : 'Escuchar'}
            </BotonEscuchar>
            {sinVoz && (
              <BotonEscuchar type="button" $secundario onClick={escuchar}>
                👀 Volver a intentarlo
              </BotonEscuchar>
            )}
          </FilaBotones>

          {sinVoz && (
            <Visual>
              <Pastilla $tono={NARANJA}>
                🔇 Este dispositivo no tiene voz inglesa: verás el texto escrito.
              </Pastilla>
            </Visual>
          )}

          {sinVoz && (
            <Visual>
              <PalabraEscuchada>{ronda.texto}</PalabraEscuchada>
            </Visual>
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
              ? (elegida === ronda.correcta ? '¡Correcto! 🎉' : `Era "${ronda.correcta}".`)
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

export default RadioGame;

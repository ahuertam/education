// El motor de una partida de rondas.
//
// Cada juego decide qué enseña en cada ronda, pero el marcador, la racha, el
// ranking local, los sonidos y el "otra partida" son siempre lo mismo. Aquí
// viven una vez: los tres juegos de inglés usan este hook.

import { useEffect, useRef, useState } from 'react';
import { loadGameRanking, recordGameRun, updateGameBestStreak } from '../../utils/rankings';
import { sonidoActivado } from '../../utils/ajustes';

/**
 * @param gameKey      clave del ranking local (src/utils/rankings.js)
 * @param crearRondas  función que devuelve las rondas de la partida
 */
export const usePartida = ({ gameKey, crearRondas }) => {
  const [rondas, setRondas] = useState(crearRondas);
  const [indice, setIndice] = useState(0);
  const [puntos, setPuntos] = useState(0);
  const [racha, setRacha] = useState(0);
  const [aciertos, setAciertos] = useState(0);
  const [terminada, setTerminada] = useState(false);
  const [mejorRacha, setMejorRacha] = useState(0);
  const [ranking, setRanking] = useState(() => loadGameRanking(gameKey));
  const mejorRachaRef = useRef(0);
  const registradaRef = useRef(false);
  const okRef = useRef(null);
  const malRef = useRef(null);

  useEffect(() => {
    okRef.current = new Audio(`${process.env.PUBLIC_URL}/beep.mp3`);
    okRef.current.volume = 0.15;
    malRef.current = new Audio(`${process.env.PUBLIC_URL}/explosion.mp3`);
    malRef.current.volume = 0.12;
  }, []);

  useEffect(() => {
    // La mejor racha es la más larga de la partida, no la de este momento: si
    // la última respuesta falla, la racha vuelve a cero pero la mejor no.
    if (racha > mejorRachaRef.current) {
      mejorRachaRef.current = racha;
      setMejorRacha(racha);
    }
    if (racha > ranking.bestStreak) setRanking(updateGameBestStreak(gameKey, racha));
  }, [gameKey, racha, ranking.bestStreak]);

  // La partida terminada se apunta una vez, aunque el niño le dé a reiniciar.
  useEffect(() => {
    if (!terminada || registradaRef.current) return;
    registradaRef.current = true;
    setRanking(recordGameRun(gameKey, { score: puntos, bestStreak: mejorRachaRef.current }));
  }, [gameKey, terminada, puntos]);

  const sonar = (ref) => {
    if (!sonidoActivado() || !ref.current) return;
    try {
      ref.current.currentTime = 0;
      ref.current.play().catch(() => {});
    } catch {
      // sin sonido, pero el juego sigue
    }
  };

  // Anota un acierto o un fallo: suma puntos, mueve la racha y suena.
  const anotar = (ok) => {
    if (ok) {
      setAciertos((a) => a + 1);
      setRacha((r) => r + 1);
      setPuntos((p) => p + 10 + racha);
      sonar(okRef);
    } else {
      setRacha(0);
      sonar(malRef);
    }
  };

  const siguiente = () => {
    if (indice + 1 >= rondas.length) {
      setTerminada(true);
      return;
    }
    setIndice((i) => i + 1);
  };

  const reiniciar = () => {
    setRondas(crearRondas());
    setIndice(0);
    setPuntos(0);
    setRacha(0);
    setAciertos(0);
    setTerminada(false);
    setMejorRacha(0);
    registradaRef.current = false;
    mejorRachaRef.current = 0;
  };

  return {
    rondas,
    indice,
    ronda: rondas[indice] || null,
    puntos,
    racha,
    mejorRacha,
    aciertos,
    ranking,
    terminada,
    anotar,
    siguiente,
    reiniciar,
  };
};

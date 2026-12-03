import { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import OfficeScene from '../game/OfficeScene';

function GameCanvas() {
  const gameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!gameRef.current) return;

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 800,
      height: 600,
      parent: gameRef.current,
      backgroundColor: '#e2e8f0',
      scene: [OfficeScene],
    };

    const game = new Phaser.Game(config);

    return () => {
      game.destroy(true);
    };
  }, []);

  return <div ref={gameRef} />;
}

export default GameCanvas;
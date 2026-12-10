import Phaser from 'phaser';
import { COLOURS, COLOUR_HEX, FONTS } from '../config';

export interface TitleLogoOptions {
  /** Main line size in px. */
  fontSize?: number;
  /** APOCALYPSE line size in px. */
  subSize?: number;
  /** Smaller shadow and bar for the preload screen. */
  compact?: boolean;
  depth?: number;
}

/**
 * TitleLogo — the DoorPeach wordmark. Three offset text layers, a hard shadow
 * and a hazard-striped rule. It replaces the two plain title lines in MenuScene
 * and PreloadScene so the first screen and loading screen share one mark.
 */
export class TitleLogo {
  readonly container: Phaser.GameObjects.Container;

  constructor(scene: Phaser.Scene, x: number, y: number, options: TitleLogoOptions = {}) {
    const mainSize = options.fontSize ?? (options.compact ? 26 : 36);
    const subSize = options.subSize ?? (options.compact ? 10 : 16);
    const offset = options.compact ? 2 : 3;

    const container = scene.add.container(x, y).setDepth(options.depth ?? 0);

    const magenta = scene.add
      .text(offset, offset, 'DOORPEACH', {
        fontFamily: FONTS.title,
        fontSize: `${mainSize}px`,
        color: COLOUR_HEX.magenta,
        align: 'center',
      })
      .setOrigin(0.5);

    const cyan = scene.add
      .text(-offset, -offset, 'DOORPEACH', {
        fontFamily: FONTS.title,
        fontSize: `${mainSize}px`,
        color: COLOUR_HEX.cyan,
        align: 'center',
      })
      .setOrigin(0.5)
      .setAlpha(0.55);

    const main = scene.add
      .text(0, 0, 'DOORPEACH', {
        fontFamily: FONTS.title,
        fontSize: `${mainSize}px`,
        color: COLOUR_HEX.text,
        align: 'center',
        stroke: COLOUR_HEX.textDark,
        strokeThickness: Math.max(2, Math.round(mainSize / 12)),
      })
      .setOrigin(0.5);

    const subY = mainSize * 0.78;
    const sub = scene.add
      .text(0, subY, 'APOCALYPSE', {
        fontFamily: FONTS.title,
        fontSize: `${subSize}px`,
        color: COLOUR_HEX.hazard,
        align: 'center',
        stroke: COLOUR_HEX.textDark,
        strokeThickness: 2,
      })
      .setOrigin(0.5);

    const barW = Math.max(100, Math.min(220, main.width * 0.72));
    const barY = subY + subSize * 0.95;
    const bar = scene.add.graphics();
    const segments = 12;
    const segmentW = barW / segments;
    for (let i = 0; i < segments; i++) {
      bar.fillStyle(i % 2 === 0 ? COLOURS.hazard : COLOURS.textDark, 1);
      bar.fillRect(-barW / 2 + i * segmentW, barY, segmentW, 3);
    }

    container.add([magenta, cyan, main, sub, bar]);
    this.container = container;

    // A short, rare RGB shift. Keep it subtle so the logo stays readable.
    scene.tweens.add({
      targets: magenta,
      x: offset + 2,
      duration: 70,
      yoyo: true,
      repeat: -1,
      repeatDelay: 2600,
      ease: 'Sine.easeInOut',
    });
  }
}

import { Application, Assets, Sprite, Ticker } from 'pixi.js';
import React, { useEffect, useRef } from 'react';

const StarField: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let app: Application | null = null;
    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    (async () => {
      app = new Application();
      await app.init({ resizeTo: window });

      if (cancelled) {
        app.destroy(true);
        return;
      }

      if (containerRef.current) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        containerRef.current.appendChild(app.view as any);
      }

      const starTexture = await Assets.load('https://pixijs.com/assets/star.png');

      if (cancelled) {
        app.destroy(true);
        return;
      }

      const starAmount = 1000;
      let cameraZ = 0;
      const fov = 20;
      const baseSpeed = 0.025;
      let speed = 0;
      const starStretch = 5;
      const starBaseSize = 0.05;

      type Star = { sprite: Sprite; z: number; x: number; y: number };
      const stars: Star[] = [];

      function randomizeStar(star: Star, initial: boolean) {
        star.z = initial ? Math.random() * 2000 : cameraZ + Math.random() * 1000 + 2000;
        const deg = Math.random() * Math.PI * 2;
        const distance = Math.random() * 50 + 1;
        star.x = Math.cos(deg) * distance;
        star.y = Math.sin(deg) * distance;
      }

      for (let i = 0; i < starAmount; i++) {
        const star: Star = { sprite: new Sprite(starTexture), z: 0, x: 0, y: 0 };
        star.sprite.anchor.x = 0.5;
        star.sprite.anchor.y = 0.7;
        randomizeStar(star, true);
        app.stage.addChild(star.sprite);
        stars.push(star);
      }

      let warpSpeed = 1;

      app.ticker.add((ticker: Ticker) => {
        const delta = ticker.deltaTime;
        const currentApp = app!;
        speed += (warpSpeed - speed) / 20;
        cameraZ += delta * 10 * (speed + baseSpeed);

        for (const star of stars) {
          if (star.z < cameraZ) randomizeStar(star, false);
          const z = star.z - cameraZ;
          star.sprite.x = (star.x * fov) / z * currentApp.renderer.screen.width + currentApp.renderer.screen.width / 2;
          star.sprite.y = (star.y * fov) / z * currentApp.renderer.screen.height + currentApp.renderer.screen.height / 2;
          const dxCenter = star.sprite.x - currentApp.renderer.screen.width / 2;
          const dyCenter = star.sprite.y - currentApp.renderer.screen.height / 2;
          const distanceCenter = Math.sqrt(dxCenter * dxCenter + dyCenter * dyCenter);
          const distanceScale = Math.max(0, (2000 - z) / 2000);
          star.sprite.scale.x = distanceScale * starBaseSize;
          star.sprite.scale.y = distanceScale * starBaseSize + (distanceScale * speed * starStretch * distanceCenter) / currentApp.renderer.screen.width;
          star.sprite.rotation = Math.atan2(dyCenter, dxCenter) + Math.PI / 2;
        }
      });

      timeoutId = setTimeout(() => {
        warpSpeed = 0;
      }, 500);
    })();

    return () => {
      cancelled = true;
      if (timeoutId !== undefined) clearTimeout(timeoutId);
      if (app) {
        app.destroy(true);
        app = null;
      }
    };
  }, []);

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
};

export default StarField;

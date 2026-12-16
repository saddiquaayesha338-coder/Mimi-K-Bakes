import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";

type GamePhase = "TITLE_MENU" | "PLAYING" | "GAME_OVER";

interface FallingTreat {
  id: number;
  x: number;
  y: number;
  speed: number;
  radius: number;
  flavourIndex: number;
  rotation: number;
  rotSpeed: number;
  points: number;
}

interface CatchSpark {
  x: number;
  y: number;
  text: string;
  alpha: number;
}

const CUPCAKE_STYLES = [
  { name: "Biscoff", frosting: "#D8AE84", liner: "#B99A7B", topping: "#76513B" },
  { name: "Red Velvet", frosting: "#F5EFE5", liner: "#7A2D2A", topping: "#8C3D3D" },
  { name: "Dubai Chocolate", frosting: "#6D4A35", liner: "#382419", topping: "#9CA871" },
  { name: "Salted Caramel", frosting: "#EEDCC3", liner: "#B99A7B", topping: "#9E6637" },
  { name: "Gold Cake Pop", frosting: "#F5EFE5", liner: "#E5D5C1", topping: "#C99A49" },
];

const HIGH_SCORE_KEY = "mimi_k_bakes_catch_high_score";

export const CatchCupcakesGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<GamePhase>("TITLE_MENU");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [caughtCount, setCaughtCount] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(HIGH_SCORE_KEY);
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const phaseRef = useRef<GamePhase>("TITLE_MENU");
  const scoreRef = useRef(0);
  const livesRef = useRef(3);
  const caughtRef = useRef(0);
  const boxXRef = useRef(320);
  const keysRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const treatsRef = useRef<FallingTreat[]>([]);
  const sparksRef = useRef<CatchSpark[]>([]);
  const nextIdRef = useRef(1);
  const lastSpawnRef = useRef(0);
  const soundRef = useRef(true);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  const playChime = useCallback((frequency: number, duration = 0.09) => {
    if (!soundRef.current) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Audio unavailable
    }
  }, []);

  const startGame = useCallback(() => {
    scoreRef.current = 0;
    livesRef.current = 3;
    caughtRef.current = 0;
    treatsRef.current = [];
    sparksRef.current = [];
    boxXRef.current = 320;
    lastSpawnRef.current = 0;
    phaseRef.current = "PLAYING";

    setScore(0);
    setLives(3);
    setCaughtCount(0);
    setPhase("PLAYING");
    playChime(523.25, 0.12);
  }, [playChime]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        keysRef.current.left = true;
      }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        keysRef.current.right = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        keysRef.current.left = false;
      }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        keysRef.current.right = false;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 640;
    const H = 400;
    const boxWidth = 104;
    const boxHeight = 42;
    const boxY = H - 56;

    let rafId = 0;
    let lastTime = performance.now();

    const drawCupcake = (treat: FallingTreat) => {
      const style = CUPCAKE_STYLES[treat.flavourIndex];
      ctx.save();
      ctx.translate(treat.x, treat.y);
      ctx.rotate(treat.rotation);

      if (style.name === "Gold Cake Pop") {
        // White-chocolate gold-dusted cake pop
        ctx.strokeStyle = "#E5D5C1";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 10);
        ctx.lineTo(0, 28);
        ctx.stroke();

        ctx.fillStyle = style.frosting;
        ctx.strokeStyle = "#382419";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = style.topping;
        ctx.beginPath();
        ctx.arc(-4, -4, 2, 0, Math.PI * 2);
        ctx.arc(4, -2, 2, 0, Math.PI * 2);
        ctx.arc(0, 4, 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Fluted Cupcake Liner
        ctx.fillStyle = style.liner;
        ctx.strokeStyle = "#382419";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-16, 2);
        ctx.lineTo(16, 2);
        ctx.lineTo(12, 20);
        ctx.lineTo(-12, 20);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Buttercream Swirl
        ctx.fillStyle = style.frosting;
        ctx.beginPath();
        ctx.moveTo(-18, 2);
        ctx.bezierCurveTo(-19, -12, -8, -16, 0, -21);
        ctx.bezierCurveTo(8, -16, 19, -12, 18, 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Topping accent
        ctx.fillStyle = style.topping;
        ctx.beginPath();
        ctx.arc(-4, -9, 2.5, 0, Math.PI * 2);
        ctx.arc(4, -7, 2.5, 0, Math.PI * 2);
        ctx.arc(0, -15, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const drawBakeryBox = (cx: number) => {
      const left = cx - boxWidth / 2;
      ctx.save();

      // Box shadow
      ctx.fillStyle = "rgba(56, 36, 25, 0.14)";
      ctx.beginPath();
      ctx.roundRect(left + 3, boxY + 6, boxWidth, boxHeight, 8);
      ctx.fill();

      // Ivory Box Body
      ctx.fillStyle = "#F5EFE5";
      ctx.strokeStyle = "#382419";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(left, boxY, boxWidth, boxHeight, 8);
      ctx.fill();
      ctx.stroke();

      // Latte Satin Ribbon Stripe
      ctx.fillStyle = "#B99A7B";
      ctx.fillRect(left + 2, boxY + 14, boxWidth - 4, 8);

      // Ribbon Bow Notch
      ctx.fillStyle = "#76513B";
      ctx.beginPath();
      ctx.arc(cx, boxY + 18, 4, 0, Math.PI * 2);
      ctx.fill();

      // Subtle Brand Label
      ctx.fillStyle = "#382419";
      ctx.font = "600 9px 'Plus Jakarta Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("MIMI K. BAKES", cx, boxY + 35);

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Clear stage with warm ivory-beige canvas
      ctx.fillStyle = "#EFE5D6";
      ctx.fillRect(0, 0, W, H);

      // Subtle patisserie pinstripe grid
      ctx.strokeStyle = "rgba(185, 154, 123, 0.18)";
      ctx.lineWidth = 1;
      for (let x = 40; x < W; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }

      if (phaseRef.current === "PLAYING") {
        // Move box via keyboard
        const speed = 390;
        if (keysRef.current.left) boxXRef.current -= speed * dt;
        if (keysRef.current.right) boxXRef.current += speed * dt;
        boxXRef.current = Math.max(boxWidth / 2 + 10, Math.min(W - boxWidth / 2 - 10, boxXRef.current));

        // Spawn treats progressively faster as score climbs
        const spawnInterval = Math.max(460, 1080 - scoreRef.current * 14);
        if (now - lastSpawnRef.current >= spawnInterval) {
          lastSpawnRef.current = now;
          const isBonus = Math.random() < 0.16;
          treatsRef.current.push({
            id: nextIdRef.current++,
            x: 36 + Math.random() * (W - 72),
            y: -26,
            speed: 145 + Math.min(185, scoreRef.current * 4.5) + Math.random() * 45,
            radius: 20,
            flavourIndex: isBonus ? 4 : Math.floor(Math.random() * 4),
            rotation: (Math.random() - 0.5) * 0.2,
            rotSpeed: (Math.random() - 0.5) * 1.1,
            points: isBonus ? 2 : 1,
          });
        }

        // Update falling treats
        const remaining: FallingTreat[] = [];
        for (const t of treatsRef.current) {
          t.y += t.speed * dt;
          t.rotation += t.rotSpeed * dt;

          const caughtHorizontally = Math.abs(t.x - boxXRef.current) <= boxWidth / 2 + 12;
          const caughtVertically = t.y + 18 >= boxY && t.y - 12 <= boxY + boxHeight;

          if (caughtHorizontally && caughtVertically) {
            scoreRef.current += t.points;
            caughtRef.current += 1;
            setScore(scoreRef.current);
            setCaughtCount(caughtRef.current);
            sparksRef.current.push({
              x: t.x,
              y: boxY - 8,
              text: t.points > 1 ? "+2 Gold Pop" : "+1",
              alpha: 1,
            });
            playChime(t.points > 1 ? 784 : 620, 0.08);
            continue;
          }

          if (t.y > H + 24) {
            livesRef.current -= 1;
            setLives(Math.max(0, livesRef.current));
            playChime(220, 0.14);
            if (livesRef.current <= 0) {
              phaseRef.current = "GAME_OVER";
              setPhase("GAME_OVER");
              setHighScore((prev) => {
                const updated = Math.max(prev, scoreRef.current);
                try {
                  localStorage.setItem(HIGH_SCORE_KEY, String(updated));
                } catch {
                  // Ignore storage failure
                }
                return updated;
              });
            }
            continue;
          }

          remaining.push(t);
        }
        treatsRef.current = remaining;
      }

      // Draw treats and bakery box
      for (const t of treatsRef.current) {
        drawCupcake(t);
      }
      drawBakeryBox(boxXRef.current);

      // Floating score feedback
      sparksRef.current = sparksRef.current
        .map((s) => ({ ...s, y: s.y - 36 * dt, alpha: s.alpha - 1.5 * dt }))
        .filter((s) => s.alpha > 0.05);

      for (const s of sparksRef.current) {
        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = "#382419";
        ctx.font = "600 13px 'Plus Jakarta Sans', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(s.text, s.x, s.y);
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playChime]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (phaseRef.current !== "PLAYING") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const x = (e.clientX - rect.left) * scaleX;
    boxXRef.current = Math.max(62, Math.min(canvas.width - 62, x));
  };

  const nudgeBox = (delta: number) => {
    if (phaseRef.current !== "PLAYING") return;
    boxXRef.current = Math.max(62, Math.min(578, boxXRef.current + delta));
  };

  return (
    <div className="bg-[#382419] text-[#F5EFE5] rounded-2xl p-6 lg:p-10 border border-[#76513B]/50">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#B99A7B]/25">
        <div>
          <p className="text-xs tracking-[0.18em] uppercase text-[#E5D5C1] mb-1.5">
            Patisserie Arcade Interlude
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F5EFE5]">
            Catch the Cupcakes
          </h2>
          <p className="text-sm text-[#E5D5C1]/85 mt-1 max-w-xl">
            Slide the Mimi K. Bakes gift box to catch freshly piped cupcakes and golden cake pops before they reach the floor.
          </p>
        </div>

        {/* Clean Unobtrusive HUD */}
        <div className="flex flex-wrap items-center gap-5 text-sm shrink-0">
          <div>
            <span className="text-xs text-[#B99A7B] block">Score</span>
            <span className="font-mono text-xl font-medium tabular-nums text-[#F5EFE5]">
              {score}
            </span>
          </div>
          <div>
            <span className="text-xs text-[#B99A7B] block">Best</span>
            <span className="font-mono text-xl font-medium tabular-nums text-[#E5D5C1]">
              {Math.max(highScore, score)}
            </span>
          </div>
          <div>
            <span className="text-xs text-[#B99A7B] block">Lives ({lives}/3)</span>
            <div className="flex items-center gap-1 mt-1" aria-label={`${lives} of 3 lives remaining`}>
              {[0, 1, 2].map((idx) => (
                <Heart
                  key={idx}
                  className={`w-4 h-4 ${
                    idx < lives ? "fill-[#E5D5C1] text-[#E5D5C1]" : "text-[#76513B]"
                  }`}
                />
              ))}
            </div>
          </div>
          <button
            type="button"
            aria-label={soundEnabled ? "Mute game sounds" : "Enable game sounds"}
            onClick={() => setSoundEnabled((prev) => !prev)}
            className="p-2.5 rounded-lg bg-[#76513B]/45 text-[#F5EFE5] hover:bg-[#76513B] transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Canvas Stage */}
      <div className="mt-6 relative rounded-xl overflow-hidden border border-[#B99A7B]/40 bg-[#EFE5D6]">
        <canvas
          ref={canvasRef}
          width={640}
          height={400}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerMove}
          className="w-full h-auto block touch-none cursor-ew-resize"
        />

        {phase === "TITLE_MENU" && (
          <div className="absolute inset-0 bg-[#382419]/75 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[#E5D5C1] mb-2">
              Mini-Game
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#F5EFE5] mb-3">
              Ready to Fill the Gift Box?
            </h3>
            <p className="text-sm text-[#E5D5C1]/90 max-w-md mb-6">
              Move with your mouse, finger, or Left / Right arrow keys. Gold cake pops award 2 points; missing 3 treats ends the round.
            </p>
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F5EFE5] text-[#382419] text-sm font-semibold hover:bg-[#E5D5C1] transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Start Game
            </button>
          </div>
        )}

        {phase === "GAME_OVER" && (
          <div className="absolute inset-0 bg-[#382419]/85 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[#B99A7B] mb-2">
              Box Complete
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#F5EFE5] mb-2">
              Game Over
            </h3>
            <p className="text-sm text-[#E5D5C1] mb-5">
              You caught <span className="font-mono font-semibold tabular-nums">{caughtCount}</span> treats for a final score of{" "}
              <span className="font-mono font-semibold tabular-nums">{score}</span>.
            </p>
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F5EFE5] text-[#382419] text-sm font-semibold hover:bg-[#E5D5C1] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Play Again
            </button>
          </div>
        )}
      </div>

      {/* Touch & Keyboard Helper Bar */}
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-xs text-[#E5D5C1]/80">
          Desktop: Arrow keys or drag cursor · Mobile: Swipe on board or tap arrows
        </p>
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            aria-label="Move box left"
            onClick={() => nudgeBox(-56)}
            className="w-11 h-11 rounded-lg bg-[#76513B] text-[#F5EFE5] flex items-center justify-center active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Move box right"
            onClick={() => nudgeBox(56)}
            className="w-11 h-11 rounded-lg bg-[#76513B] text-[#F5EFE5] flex items-center justify-center active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

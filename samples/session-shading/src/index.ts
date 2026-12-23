// Chart overlay sample: shades each bar by the trading session its open time falls in (UTC).
import { defineExtension, type OverlayFrame } from "@tradeglotnpm/extension-api";

/** Sessions in UTC hours [start, end). Overlaps keep the later session. */
export const SESSIONS = [
  { name: "Asia", start: 0, end: 8, alpha: 0.06 },
  { name: "London", start: 7, end: 16, alpha: 0.08 },
  { name: "New York", start: 12, end: 21, alpha: 0.1 },
] as const;

export function sessionAt(time: number): (typeof SESSIONS)[number] | null {
  const hour = new Date(time).getUTCHours();
  let found: (typeof SESSIONS)[number] | null = null;
  for (const s of SESSIONS) if (hour >= s.start && hour < s.end) found = s;
  return found;
}

export function drawSessions(frame: OverlayFrame): void {
  const { surface, bars, firstIndex } = frame;
  const half = bars.length > 1 ? (frame.x(firstIndex + 1) - frame.x(firstIndex)) / 2 : 4;
  surface.save();
  surface.fillStyle = frame.theme === "dark" ? "#ECEEF8" : "#14152B";
  bars.forEach((bar, i) => {
    const s = sessionAt(bar.time);
    if (!s) return;
    surface.globalAlpha = s.alpha;
    const x = frame.x(firstIndex + i);
    surface.fillRect(x - half, 0, half * 2, frame.height);
  });
  surface.restore();
}

export default defineExtension({
  activate(ctx) {
    ctx.chart.registerOverlay("sessions", { draw: drawSessions });
  },
});

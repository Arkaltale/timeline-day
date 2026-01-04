export function toMinutes(hhmm: string): number {
    const [hStr, mStr] = hhmm.split(":");
    const h = Number(hStr);
    const m = Number(mStr);
    if (!Number.isFinite(h) || !Number.isFinite(m)) return 0;
    return h * 60 + m;
  }
  
  export function clamp(n: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, n));
  }
  
  export function minutesToHHMM(totalMin: number): string {
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    const hh = String(h).padStart(2, "0");
    const mm = String(m).padStart(2, "0");
    return `${hh}:${mm}`;
  }
  
import { minutesToHHMM } from "../utils/time";

type Props = {
  startHour: number;
  endHour: number;
  pixelsPerMinute: number;
};

export function TimeAxis({ startHour, endHour, pixelsPerMinute }: Props) {
  const startMin = startHour * 60;
  const endMin = endHour * 60;
  const height = (endMin - startMin) * pixelsPerMinute;

  // 30분 라인
  const lines: number[] = [];
  for (let t = startMin; t <= endMin; t += 30) lines.push(t);

  // 라벨은 "각 시간 구간 중앙"에 배치 (hourStart + 30min)
  const hourStarts: number[] = [];
  for (let h = startHour; h < endHour; h++) hourStarts.push(h * 60);

  return (
    <div className="timelineBody" style={{ height }}>
      {/* grid lines */}
      {lines.map((t) => {
        const isHour = t % 60 === 0;
        const top = (t - startMin) * pixelsPerMinute;

        return (
          <div
            key={t}
            className={isHour ? "hourRow" : "halfRow"}
            style={{ position: "absolute", top, left: 0, right: 0 }}
          />
        );
      })}

      {/* labels (centered in each hour block) */}
      {hourStarts.map((t) => {
        const centerTop = (t + 30 - startMin) * pixelsPerMinute; // hour block center
        return (
          <div
            key={t}
            className="axisLabel"
            style={{ top: centerTop }}
          >
            {minutesToHHMM(t)}
          </div>
        );
      })}
    </div>
  );
}

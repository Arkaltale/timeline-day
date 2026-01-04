import type { TimelineEvent } from "../data/sampleDay";
import { toMinutes, clamp } from "../utils/time";
import { EventBlock } from "./EventBlock";

type Props = {
  title: string;
  subtitle?: string;
  events: TimelineEvent[];
  startHour: number;
  endHour: number;
  pixelsPerMinute: number;
};

export function TimelineColumn({
  title,
  subtitle,
  events,
  startHour,
  endHour,
  pixelsPerMinute,
}: Props) {
  const startMin = startHour * 60;
  const endMin = endHour * 60;
  const height = (endMin - startMin) * pixelsPerMinute;

  // (MVP) 시간이 빠른 순 정렬
  const sorted = [...events].sort(
    (a, b) => toMinutes(a.start) - toMinutes(b.start)
  );

  // 배경 라인(30분)
  const gridLines: number[] = [];
  for (let t = startMin; t <= endMin; t += 30) gridLines.push(t);

  return (
    <div className="col">
      <div className="colHeader">
        <b>{title}</b>
        <span>{subtitle ?? ""}</span>
      </div>

      <div className="timelineBody" style={{ height }}>
        {gridLines.map((t) => {
          const isHour = t % 60 === 0;
          const top = (t - startMin) * pixelsPerMinute;
          return (
            <div
              key={t}
              className={isHour ? "hourRow" : "halfRow"}
              style={{
                position: "absolute",
                top,
                left: 0,
                right: 0,
                zIndex: 0,
              }}
            />
          );
        })}

        {sorted.map((e) => {
          const s = toMinutes(e.start);
          const ed = toMinutes(e.end);

          // 표시 구간 밖은 잘라냄(최소한의 클램프)
          const topMin = clamp(s, startMin, endMin);
          const bottomMin = clamp(ed, startMin, endMin);

          const top = (topMin - startMin) * pixelsPerMinute;
          const h = Math.max(8, (bottomMin - topMin) * pixelsPerMinute);

          // 완전히 화면 밖이면 렌더 스킵
          if (ed <= startMin || s >= endMin) return null;

          return (
            <EventBlock
              key={e.id}
              event={e}
              top={top}
              height={h}
            />
          );
        })}
      </div>
    </div>
  );
}

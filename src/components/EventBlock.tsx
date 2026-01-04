import type { TimelineEvent } from "../data/sampleDay";

type Props = {
  event: TimelineEvent;
  top: number;
  height: number;
};

export function EventBlock({ event, top, height }: Props) {
  const bg = event.color ?? "#E5E7EB";

  return (
    <div
      className="eventBlock"
      style={{
        top,
        height,
        background: bg,
        zIndex: 2,
      }}
      title={`${event.start} - ${event.end}`}
    >
      <div className="eventTitle">{event.title}</div>
      {event.note && <div className="eventNote">{event.note}</div>}
      <div className="eventTime">
        {event.start} - {event.end}
      </div>
    </div>
  );
}

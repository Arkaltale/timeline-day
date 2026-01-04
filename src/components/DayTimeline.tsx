import type { DayData } from "../data/sampleDay";
import { TimeAxis } from "./TimeAxis";
import { TimelineColumn } from "./TimelineColumn";
import { toMinutes } from "../utils/time";

type Props = { day: DayData };

export function DayTimeline({ day }: Props) {
    const pixelsPerMinute = 2;

    const { startHour, endHour } = calcAutoRange(day);

    return (
        <div className="card">
            <div className="header">
                <div>
                    <div className="title">공부 화이팅!!</div>
                    <div className="sub">{day.date}</div>
                </div>
                <div className="legend">
                    <span className="pill">좌측 시간축</span>
                    <span className="pill">Plan / Execution</span>
                    <span className="pill">블록 시각화</span>
                </div>
            </div>

            <div className="gridWrap">
                <div className="axisCol">
                    {/* ✅ Plan/Execution과 동일한 헤더 높이로 맞추기 */}
                    <div className="colHeader">
                        <b>시간</b>
                        <span />
                    </div>

                    <TimeAxis
                        startHour={startHour}
                        endHour={endHour}
                        pixelsPerMinute={pixelsPerMinute}
                    />
                </div>


                <div className="columns">
                    <TimelineColumn
                        title="계획"
                        subtitle={`총 ${calcTotalHours(day.plan)}h`}
                        events={day.plan}
                        startHour={startHour}
                        endHour={endHour}
                        pixelsPerMinute={pixelsPerMinute}
                    />
                    <TimelineColumn
                        title="실행"
                        subtitle={`총 ${calcTotalHours(day.execution)}h`}
                        events={day.execution}
                        startHour={startHour}
                        endHour={endHour}
                        pixelsPerMinute={pixelsPerMinute}
                    />
                </div>
            </div>
        </div>
    );
}

function calcAutoRange(day: DayData) {
    const all = [...day.plan, ...day.execution];
    const starts = all.map(e => toMinutes(e.start));
    const ends = all.map(e => toMinutes(e.end));

    const minStart = Math.min(...starts);
    const maxEnd = Math.max(...ends);

    // 여유(앞뒤 1시간 버퍼) + 시간 단위로 반올림
    const startHour = Math.max(0, Math.floor((minStart - 60) / 60));
    const endHour = Math.min(24, Math.ceil((maxEnd + 60) / 60));

    // 최소 2시간은 보이도록
    return {
        startHour,
        endHour: Math.max(endHour, startHour + 2),
    };
}

function calcTotalHours(events: { start: string; end: string }[]) {
    const toMin = (s: string) => {
        const [h, m] = s.split(":").map(Number);
        return h * 60 + m;
    };
    const totalMin = events.reduce((acc, e) => acc + Math.max(0, toMin(e.end) - toMin(e.start)), 0);
    return Math.round((totalMin / 60) * 10) / 10;
}

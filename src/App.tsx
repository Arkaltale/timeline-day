import { DayTimeline } from "./components/DayTimeline";
import { sampleDay } from "./data/sampleDay";

export default function App() {
  return (
    <div className="app">
      <DayTimeline day={sampleDay} />
    </div>
  );
}

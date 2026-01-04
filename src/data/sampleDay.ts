export type TimelineEvent = {
    id: string;
    title: string;
    note?: string;
    start: string; // "HH:MM"
    end: string;   // "HH:MM"
    color?: string;
  };
  
  export type DayData = {
    date: string; // "YYYY-MM-DD"
    plan: TimelineEvent[];
    execution: TimelineEvent[];
  };
  
  export const sampleDay: DayData = {
    date: "2025-09-10",
    plan: [
      {
        id: "p1",
        title: "화학1",
        note: "원자 기출 Pick 화학 1\n32~38",
        start: "16:10",
        end: "17:05",
        color: "#F7B7D2",
      },
      {
        id: "p2",
        title: "사회문화 수행\n평가 준비",
        start: "17:10",
        end: "18:00",
        color: "#B9F6CA",
      },
      {
        id: "p3",
        title: "수능특강 문학",
        note: "6, 7강",
        start: "18:10",
        end: "19:20",
        color: "#FFD6A5",
      },
      {
        id: "p4",
        title: "영어",
        note: "경선식 수능 영단어\nDay31~32",
        start: "19:25",
        end: "20:05",
        color: "#FFF59D",
      },
      {
        id: "p5",
        title: "공통수학1",
        note: "쎈 공통수학1 20~28",
        start: "20:10",
        end: "21:20",
        color: "#BBDEFB",
      },
    ],
    execution: [
      {
        id: "e1",
        title: "슈퍼에서 우유\n사기",
        start: "16:20",
        end: "16:45",
        color: "#E5E7EB",
      },
      {
        id: "e2",
        title: "영어",
        start: "18:10",
        end: "18:50",
        color: "#FFF59D",
      },
      {
        id: "e3",
        title: "공통수학1",
        note: "쎈 공통수학1",
        start: "18:55",
        end: "19:35",
        color: "#BBDEFB",
      },
      {
        id: "e4",
        title: "저녁만 먹음",
        start: "19:35",
        end: "19:55",
        color: "#E5E7EB",
      },
      {
        id: "e5",
        title: "국어",
        note: "수능특강 문학\n6~8강",
        start: "20:05",
        end: "21:05",
        color: "#FFCCBC",
      },
    ],
  };
  
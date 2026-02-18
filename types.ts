
export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AllahName {
  arabic: string;
  meaning: string;
  translation: string;
}

export interface DailyData {
  day: number;
  ayat: {
    arabic: string;
    translation: string;
    reference: string;
  };
  hadith: {
    text: string;
    reference: string;
  };
  dua: {
    arabic: string;
    translation: string;
    reference: string;
  };
  task: string;
  allahNames: AllahName[];
}

export interface UserProgress {
  [day: number]: {
    salat: {
      [key: string]: { farz: boolean; sunnah: boolean };
    };
    quran: {
      ayat: string;
      page: string;
      para: string;
    };
    checklist: {
      [key: string]: boolean;
    };
    specialAchievement: string;
  };
}

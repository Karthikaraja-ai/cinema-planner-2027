export interface VisionSlot {
  id: number;
  caption: string;
  imageDataUrl?: string;
  accent: string;
}

export interface BigGoal {
  id: number;
  goal: string;
  why: string;
  q1: boolean;
  q2: boolean;
  q3: boolean;
  q4: boolean;
  done: boolean;
}

export interface BucketItem {
  id: number;
  text: string;
  done: boolean;
}

export type TargetStatus = 'done' | 'doing' | 'not_yet';

export interface MonthlyTargetRow {
  id: string;
  text: string;
  deadline: string;
  status: TargetStatus;
}

export interface TodoItem {
  id: string;
  text: string;
  done: boolean;
}

export interface HabitItem {
  id: string;
  name: string;
  days: Record<number, boolean>;
  rating: number;
}

export interface WeeklyCheckInRow {
  healthy: number;
  productive: number;
  mood: number; // 0..5 (0 = unset)
}

export interface MonthDataState {
  mainPlot: string;
  keyScenes: string;
  budget: string;
  calendarNotes: Record<number, string>;
  bigTarget: string;
  bigProgress: number; // 0..10
  targets: MonthlyTargetRow[];
  monthlyTodos: TodoItem[];
  healthTarget: string;
  healthProgress: number; // 0..10
  moneyTarget: string;
  moneyProgress: number; // 0..10
  learningTarget: string;
  learningProgress: number; // 0..10
  habits: HabitItem[];
  weeklyCheckin: WeeklyCheckInRow[];
  monthHealthy: number; // 0..10
  monthProductive: number; // 0..10
  streakReward: string;
  habitNotes: string;
  wrap: {
    moneySaved: string;
    heroMoments: string;
    plotTwists: string;
    didntFinish: string;
    sequel: string;
    rating: number; // 0..5
    song: string;
    movie: string;
    bestDay: string;
    people: string;
  };
  diary: {
    date: string;
    mood: number; // 0..5
    threeWords: string;
    grateful: [string, string, string];
    entry: string;
  };
  notebook: {
    notes: string;
    ticketImage?: string;
    sketchDataUrl?: string;
  };
}

export interface DayEntry {
  todos: TodoItem[];
  schedule: string;
  healthy: number; // 0..5
  productive: number; // 0..5
  habits: number; // 0..5
  mood: number; // 0..5
  water: number; // 0..8
  allDone: 'yes' | 'no' | null;
}

export interface WeekEntry {
  days: Record<string, DayEntry>;
  weekendWrap: string;
}

export type DailyTaskCategory =
  | 'Academic'
  | 'AI/ML Career'
  | 'Coding Practice'
  | 'Projects'
  | 'Personal'
  | 'Health'
  | 'Finance'
  | 'Other';

export type DailyTaskPriority = 'High' | 'Medium' | 'Low';

export type DailyTimeSlot = 'Morning' | 'Afternoon' | 'Evening';

export interface DailyTaskItem {
  id: string;
  title: string;
  description: string;
  category: DailyTaskCategory;
  priority: DailyTaskPriority;
  timeSlot: DailyTimeSlot;
  completed: boolean;
  isTop3: boolean;
  createdAt: string;
  carriedFrom?: string;
}

export interface DailyTodoDayState {
  tasks: DailyTaskItem[];
  reviewNotes: string;
}

export interface PlannerState {
  cover: {
    productionTitle: string;
    directorName: string;
    roll: string;
  };
  visionBoard: VisionSlot[];
  script2027: {
    logline: string;
    act1Health: string;
    act2Career: string;
    act3Money: string;
    climaxJoy: string;
  };
  bigGoals: BigGoal[];
  habitsToStart: string;
  habitsToQuit: string;
  bucket27: BucketItem[];
  months: Record<number, MonthDataState>;
  weeks: Record<string, WeekEntry>;
  dailyTodos?: Record<string, DailyTodoDayState>;
  wrap2027: {
    credits: string;
    biggestWin: string;
    nextChapter: string;
  };
  lastSavedAt?: string;
}

export type PlannerRoute =
  | { view: 'cover' }
  | { view: 'vision' }
  | { view: 'year' }
  | { view: 'script' }
  | { view: 'goals' }
  | { view: 'bucket' }
  | { view: 'dailyTodo'; date?: string }
  | { view: 'month'; month: number; tab: MonthTab }
  | { view: 'wrap' };

export type MonthTab =
  | 'chapter'
  | 'calendar'
  | 'targets'
  | 'weekly'
  | 'habits'
  | 'review'
  | 'diary'
  | 'notebook';

export interface WeekData {
  monthIndex: number;
  monthName: string;
  header: string;
  days: {
    day: number;
    dow: string;
    holiday: string;
    quote: string;
  }[];
}

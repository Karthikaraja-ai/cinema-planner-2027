import weeksRaw from './weeks.json';
import type { WeekData } from '../types';

export interface MonthMeta {
  index: number; // 1..12
  chapter: string; // "01".."12"
  name: string;
  short: string;
  tamil: string;
  bgColor: string;
  accentColor: string;
  tagline: string;
  kuralTamil: string[];
  kuralEnglish: string;
  kuralRef: string;
  daysInMonth: number;
  firstWeekdayMon0: number; // 0=Mon .. 6=Sun
  holidays: Record<number, string>;
  diaryPrompt: string;
  motif: 'boat' | 'compass' | 'sunset' | 'cpu' | 'road' | 'wave' | 'umbrella' | 'flame' | 'mountain' | 'anchor' | 'cloud' | 'coffee';
}

export const MONTHS: MonthMeta[] = [
  {
    index: 1,
    chapter: '01',
    name: 'January',
    short: 'Jan',
    tamil: 'ஜனவரி',
    bgColor: '#A8D5E4',
    accentColor: '#1D7D4E',
    tagline: 'Begin like an empire is waiting for you!',
    kuralTamil: ['அகர முதல எழுத்தெல்லாம் ஆதி', 'பகவன் முதற்றே உலகு'],
    kuralEnglish: 'Every great thing has a first letter. Write yours.',
    kuralRef: 'திருக்குறள் 1',
    daysInMonth: 31,
    firstWeekdayMon0: 4, // Jan 1, 2027 is Friday
    holidays: { 1: 'New Year', 26: 'Republic Day' },
    diaryPrompt: 'What would make 2027 legendary?',
    motif: 'boat',
  },
  {
    index: 2,
    chapter: '02',
    name: 'February',
    short: 'Feb',
    tamil: 'பிப்ரவரி',
    bgColor: '#FAE9A0',
    accentColor: '#D97DA9',
    tagline: 'Into the unknown — be one in a thousand.',
    kuralTamil: ['எண்ணித் துணிக கருமம் துணிந்தபின்', 'எண்ணுவம் என்பது இழுக்கு'],
    kuralEnglish: 'Think, then leap. No second-guessing mid-air!',
    kuralRef: 'திருக்குறள் 467',
    daysInMonth: 28,
    firstWeekdayMon0: 0, // Feb 1, 2027 is Monday
    holidays: {},
    diaryPrompt: 'Describe a moment you felt truly brave.',
    motif: 'compass',
  },
  {
    index: 3,
    chapter: '03',
    name: 'March',
    short: 'Mar',
    tamil: 'மார்ச்',
    bgColor: '#F7ECE7',
    accentColor: '#E97A50',
    tagline: 'Sunsets, loyalty & friends who stay.',
    kuralTamil: ['இனிய உளவாக இன்னாத கூறல்', 'கனியிருப்பக் காய்கவர்ந் தற்று'],
    kuralEnglish: 'Why pick sour words when sweet ones hang right there?',
    kuralRef: 'திருக்குறள் 100',
    daysInMonth: 31,
    firstWeekdayMon0: 0, // Mar 1, 2027 is Monday
    holidays: {},
    diaryPrompt: 'Who is your ride-or-die, and why?',
    motif: 'sunset',
  },
  {
    index: 4,
    chapter: '04',
    name: 'April',
    short: 'Apr',
    tamil: 'ஏப்ரல்',
    bgColor: '#A8D5E4',
    accentColor: '#1D7D4E',
    tagline: 'Upgrade the machine. Keep the heart.',
    kuralTamil: ['கற்க கசடறக் கற்பவை கற்றபின்', 'நிற்க அதற்குத் தக'],
    kuralEnglish: 'Learn it properly — then actually live it.',
    kuralRef: 'திருக்குறள் 391',
    daysInMonth: 30,
    firstWeekdayMon0: 3, // Apr 1, 2027 is Thursday
    holidays: { 14: 'Tamil New Year' },
    diaryPrompt: "What's one skill you want to master — and why?",
    motif: 'cpu',
  },
  {
    index: 5,
    chapter: '05',
    name: 'May',
    short: 'May',
    tamil: 'மே',
    bgColor: '#FAE9A0',
    accentColor: '#E97A50',
    tagline: 'One night. One road. No brakes.',
    kuralTamil: ['இடுக்கண் வருங்கால் நகுக அதனை', 'அடுத்தூர்வது அஃதொப்ப தில்'],
    kuralEnglish: 'When trouble shows up, laugh at it. Works every time.',
    kuralRef: 'திருக்குறள் 621',
    daysInMonth: 31,
    firstWeekdayMon0: 5, // May 1, 2027 is Saturday
    holidays: { 1: 'May Day' },
    diaryPrompt: "Write about a night you'll never forget.",
    motif: 'road',
  },
  {
    index: 6,
    chapter: '06',
    name: 'June',
    short: 'Jun',
    tamil: 'ஜூன்',
    bgColor: '#CFE7D3',
    accentColor: '#1D7D4E',
    tagline: 'Wild water, wild forest, wild will.',
    kuralTamil: ['வெள்ளத் தனைய மலர்நீட்டம் மாந்தர்தம்', 'உள்ளத் தனையது உயர்வு'],
    kuralEnglish: 'The lotus rises with the water — you rise with your spirit.',
    kuralRef: 'திருக்குறள் 595',
    daysInMonth: 30,
    firstWeekdayMon0: 1, // Jun 1, 2027 is Tuesday
    holidays: {},
    diaryPrompt: 'Where does your mind go to feel free?',
    motif: 'wave',
  },
  {
    index: 7,
    chapter: '07',
    name: 'July',
    short: 'Jul',
    tamil: 'ஜூலை',
    bgColor: '#A8D5E4',
    accentColor: '#D97DA9',
    tagline: 'Rain on the city, dreams in the pocket.',
    kuralTamil: ['இன்னாசெய் தாரை ஒறுத்தல் அவர்நாண', 'நன்னயஞ் செய்து விடல்'],
    kuralEnglish: 'Best revenge? Be kind. Let them blush.',
    kuralRef: 'திருக்குறள் 314',
    daysInMonth: 31,
    firstWeekdayMon0: 3, // Jul 1, 2027 is Thursday
    holidays: {},
    diaryPrompt: 'What did a rainy day teach you?',
    motif: 'umbrella',
  },
  {
    index: 8,
    chapter: '08',
    name: 'August',
    short: 'Aug',
    tamil: 'ஆகஸ்ட்',
    bgColor: '#F7ECE7',
    accentColor: '#E97A50',
    tagline: 'The comeback is louder than the fall!',
    kuralTamil: ['எண்ணிய எண்ணியாங்கு எய்துப எண்ணியார்', 'திண்ணியர் ஆகப் பெறின்'],
    kuralEnglish: "Stay firm and you'll get exactly what you aimed for.",
    kuralRef: 'திருக்குறள் 666',
    daysInMonth: 31,
    firstWeekdayMon0: 6, // Aug 1, 2027 is Sunday
    holidays: { 15: 'Independence Day' },
    diaryPrompt: 'Write your comeback story.',
    motif: 'flame',
  },
  {
    index: 9,
    chapter: '09',
    name: 'September',
    short: 'Sep',
    tamil: 'செப்டம்பர்',
    bgColor: '#FAE9A0',
    accentColor: '#1D7D4E',
    tagline: 'Earth, fire & the courage to stand.',
    kuralTamil: ['தெய்வத்தான் ஆகா தெனினும் முயற்சிதன்', 'மெய்வருத்தக் கூலி தரும்'],
    kuralEnglish: 'Even if luck says no, effort always gets paid.',
    kuralRef: 'திருக்குறள் 619',
    daysInMonth: 30,
    firstWeekdayMon0: 2, // Sep 1, 2027 is Wednesday
    holidays: {},
    diaryPrompt: 'What are you standing up for?',
    motif: 'mountain',
  },
  {
    index: 10,
    chapter: '10',
    name: 'October',
    short: 'Oct',
    tamil: 'அக்டோபர்',
    bgColor: '#A8D5E4',
    accentColor: '#D97DA9',
    tagline: 'The harbour keeps secrets. Keep goals.',
    kuralTamil: ['சொல்லுதல் யார்க்கும் எளிய அரியவாம்', 'சொல்லிய வண்ணம் செயல்'],
    kuralEnglish: "Talking is easy. Doing what you said? That's rare.",
    kuralRef: 'திருக்குறள் 664',
    daysInMonth: 31,
    firstWeekdayMon0: 4, // Oct 1, 2027 is Friday
    holidays: { 2: 'Gandhi Jayanti' },
    diaryPrompt: 'What secret dream are you protecting?',
    motif: 'anchor',
  },
  {
    index: 11,
    chapter: '11',
    name: 'November',
    short: 'Nov',
    tamil: 'நவம்பர்',
    bgColor: '#CFE7D3',
    accentColor: '#1D7D4E',
    tagline: 'Calm on the outside. Storm on call.',
    kuralTamil: ['முயற்சி திருவினை ஆக்கும் முயற்றின்மை', 'இன்மை புகுத்தி விடும்'],
    kuralEnglish: 'Effort makes fortune. Laziness invites the opposite.',
    kuralRef: 'திருக்குறள் 616',
    daysInMonth: 30,
    firstWeekdayMon0: 0, // Nov 1, 2027 is Monday
    holidays: {},
    diaryPrompt: 'How do you stay calm under pressure?',
    motif: 'cloud',
  },
  {
    index: 12,
    chapter: '12',
    name: 'December',
    short: 'Dec',
    tamil: 'டிசம்பர்',
    bgColor: '#F7ECE7',
    accentColor: '#E97A50',
    tagline: 'Snow, coffee & one final stand.',
    kuralTamil: ['உள்ளுவ தெல்லாம் உயர்வுள்ளல் மற்றது', 'தள்ளினுந் தள்ளாமை நீர்த்து'],
    kuralEnglish: 'Always aim high — even if you miss, keep the aim.',
    kuralRef: 'திருக்குறள் 596',
    daysInMonth: 31,
    firstWeekdayMon0: 2, // Dec 1, 2027 is Wednesday
    holidays: { 25: 'Christmas' },
    diaryPrompt: 'If 2027 had a movie trailer, what would it show?',
    motif: 'coffee',
  },
];

export const DEFAULT_HABITS = [
  'wake up early',
  'move my body',
  'read 20 pages',
  'drink 3L water',
  'no junk food',
  '2h deep work',
  'journal',
  'meditate',
  'bed by 11',
  'no phone after 10',
];

export const WEEKS: WeekData[] = weeksRaw as WeekData[];

export function getWeeksForMonth(monthIndex: number): WeekData[] {
  return WEEKS.filter((w) => w.monthIndex === monthIndex);
}

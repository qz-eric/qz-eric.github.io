// One tuple per complete kilometre, in order. Omit unavailable heart rates.
type Split = [time: string, bpm?: number];

// Keep's lower limits for zones 2–6, in ascending order.
export type HeartRateLimits = [number, number, number, number, number];
export const defaultLimits: HeartRateLimits = [133, 152, 165, 170, 179];

export type Run = {
  suffix?: string; // Stable URL suffix for same-day or undated runs.
  splits?: Split[];
  tail?: { km: number; time: string; pace: string; bpm?: number };
  date: string; // YYYY-MM-DD, or YYYY-MM for an undated session
  when?: string;
  km: number;
  time: string;
  pace: string; // Keep's displayed pace, before distance rounding
  bpm?: number;
  heartRateLimits?: HeartRateLimits;
  title: string;
  note?: string;
};

// Benchmarks and splits are not additional workouts.
export const bests = [
  { event: '1500 m', time: '5:19', date: '2017-10', source: '高中校运会决赛' },
  { event: '3 km', time: '19:39', date: '2026-12-01', source: 'Keep' },
  { event: '5 km', time: '28:21', date: '2021-10-06', source: 'Keep' },
  { event: '10 km', time: '1:04:36', date: '2021-10-05', source: 'Keep' },
  { event: '半马', time: null },
  { event: '全马', time: null }
];

export const runs: Run[] = [
  {
    date: '2027-01-02', km: 5.05, time: '41:21', pace: '8:11', bpm: 147, title: '轻松慢跑',
    splits: [['8:17',143], ['8:09',149], ['8:07',149], ['8:04',148], ['8:14',149]],
    note: '新年首跑。前 5 公里用时 40:51，平均配速 8′10″/km，最快和最慢的一公里只差 13 秒。最后 0.05 公里已计入训练总时长。'
  },
  {
    date: '2026-12-29', km: 5.04, time: '34:46', pace: '6:53', bpm: 165, title: '5 公里计时跑',
    splits: [['7:36',150], ['6:29',168], ['6:34',175], ['6:56',175], ['6:38',163]],
    note: '前 5 公里用时 34:13，平均配速 6′50″/km，平均心率 165 次/分。最后 0.04 公里已计入训练总时长。'
  },
  {
    date: '2026-12-25', km: 5, time: '44:18', pace: '8:51', bpm: 151, title: '户外跑步',
    splits: [['8:38',148], ['9:05',148], ['8:48',151], ['9:05',151], ['8:35',154]],
    note: 'Keep 的 5 公里分段用时为 44:11，平均配速 8′50″/km，平均心率 150 次/分。训练总览用时 44:18，相差 7 秒。'
  },
  {
    splits: [
      ['8:01',147], ['8:34',150], ['8:55',149], ['8:49',149], ['8:28',150],
      ['8:33',151], ['8:31',151], ['8:30',151], ['8:16',150], ['5:59',175]
    ],
    date: '2026-12-21', km: 10.06, time: '1:23:09', pace: '8:15', bpm: 152, title: '轻松跑', note: '前 5 公里 42:47，后 5 公里 39:49。10 公里分段 1:22:36。' },
  {
    date: '2026-12-19', km: 3, time: '25:53', pace: '8:37', bpm: 145, title: '轻松跑',
    heartRateLimits: [139, 156, 167, 172, 180],
    splits: [['8:40',143], ['8:27',145], ['8:48',147]],
    note: '分段用时之和与设备总用时相差 2 秒，均保留原始读数。'
  },
  {
    date: '2026-12-17', km: 5.05, time: '39:38', pace: '7:50', bpm: 153, title: '强度阈值跑',
    heartRateLimits: [134, 153, 166, 171, 179],
    splits: [['8:39',139], ['6:36',159], ['6:49',166], ['7:46',162], ['9:16',148]],
    note: '有氧跑后完成 4 组训练，每组按目标配速跑 3 分钟，再轻松跑 2 分钟，最后以有氧跑收尾。'
  },
  {
    splits: [['8:40',149], ['8:44',150], ['8:51',150], ['8:40',150], ['8:26',151]],
    note: '分段用时之和与设备总用时相差 2 秒，均保留原始读数。',
    date: '2026-12-14', km: 5, time: '43:23', pace: '8:40', bpm: 150, title: '轻松跑' },
  {
    splits: [['8:40',147], ['8:43',149], ['8:37',149], ['8:24',152], ['8:42',152]],
    date: '2026-12-11', km: 5.02, time: '43:24', pace: '8:37', bpm: 150, title: '轻松跑' },
  {
    date: '2026-12-07', km: 1.77, time: '14:44', pace: '8:17', bpm: 95, title: '户外跑步',
    splits: [['7:53',146]],
    tail: { km: 0.77, time: '6:51', pace: '8:48' },
    note: '训练时长 14:44，总时长 33:01。Keep 总览显示平均心率 95 次/分，最后 0.77 公里未显示心率。'
  },
  {
    splits: [['6:51',164], ['7:28',173], ['8:08',174], ['7:33',178], ['7:20',183]],
    date: '2026-12-05', km: 5, time: '37:20', pace: '7:28', bpm: 174, title: '校园马拉松', note: '大风缩程，取 5 公里分段成绩。' },
  {
    date: '2026-12-03', km: 2.04, time: '16:23', pace: '7:59', bpm: 149, title: '轻松跑',
    heartRateLimits: [133, 152, 165, 170, 179],
    splits: [['7:53',145], ['8:04',152]],
    note: '前 2 公里用时 15:57，最后 0.04 公里计入总用时。'
  },
  {
    date: '2026-12-01', km: 3, time: '19:39', pace: '6:33', bpm: 174, title: '冲刺跑',
    splits: [['6:24',163], ['6:37',178], ['6:32',182]],
    note: '3 公里个人最佳成绩为 19:39。分段累计为 19:33，相差 6 秒，均保留原始读数。'
  },
  {
    splits: [['8:35',143], ['8:37',151], ['8:53',152]],
    date: '2026-11-28', km: 3, time: '26:05', pace: '8:44', bpm: 149, title: '轻松跑', note: '用时为三个公里分段之和，配速取自原记录。' },
  {
    date: '2026-11-26', km: 5.25, time: '43:34', pace: '8:17', bpm: 162, title: '轻松跑',
    splits: [['8:06',156], ['8:34',160], ['8:20',163], ['7:42',168], ['8:22',165]],
    tail: { km: 0.25, time: '2:30', pace: '9:39', bpm: 169 }
  },
  {
    date: '2026-11-19', km: 3.12, time: '22:20', pace: '7:08', bpm: 173, title: '轻松跑',
    heartRateLimits: [135, 154, 166, 171, 179],
    splits: [['6:11',171], ['7:14',174], ['7:31',174]],
    tail: { km: 0.12, time: '1:24', pace: '11:12', bpm: 175 }
  },
  {
    heartRateLimits: [137, 155, 166, 171, 180],
    splits: [['7:04',171], ['7:35',180], ['7:53',175]],
    date: '2026-11-11', km: 3.07, time: '23:19', pace: '7:34', bpm: 176, title: '轻松跑' },
  {
    splits: [['6:52',157], ['8:25',158], ['9:18',159], ['8:21',154], ['8:48',159]],
    tail: { km: 0.15, time: '1:40', pace: '10:53', bpm: 156 },
    date: '2026-11-06', km: 5.15, time: '43:24', pace: '8:25', bpm: 157, title: '轻松跑' }
];

export const months = [...new Set(runs.map(run => run.date.slice(0, 7)))];

export function runSlug(run: Run) {
  return [run.date, run.suffix].filter(Boolean).join('-');
}

export function secondsOf(time: string) {
  return time.split(':').reduce((total, part) => 60 * total + Number(part), 0);
}

export function duration(seconds: number) {
  const pad = (n: number) => String(n).padStart(2, '0');
  const hours = Math.floor(seconds / 3600);
  return (hours ? hours + ':' : '') + pad(Math.floor(seconds / 60) % 60) + ':' + pad(seconds % 60);
}

export function formatPace(pace: string) {
  return pace.replace(/^0(?=\d:)/, '');
}

export function summarize(entries: Run[]) {
  const km = entries.reduce((n, run) => n + run.km, 0);
  const seconds = entries.reduce((n, run) => n + secondsOf(run.time), 0);
  return { distance: km.toFixed(2), time: duration(seconds) };
}

export function runDate(run: Run) {
  return run.when ? run.date.slice(5) + '月' + run.when : run.date.slice(5).replace('-', '/');
}

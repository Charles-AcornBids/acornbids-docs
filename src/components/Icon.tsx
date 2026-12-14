const shapes = {
  search: 'M21 21l-5-5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  diagonal: 'M5 19 19 5M7 5h12v12',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16.5 7.5l-3 6-6 3 3-6 6-3Z',
  briefcase:
    'M4 7h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V9q0-2 2-2Zm4 0V5q0-2 2-2h4q2 0 2 2v2M2 12q10 4 20 0m-10 0v3',
  message: 'M5 3h14q2 0 2 2v11q0 2-2 2H9l-6 4V5q0-2 2-2Zm4 7 2 2 4-4',
  chart: 'M3 3v18h18M7 17v-5m5 5V8m5 9V4',
  users:
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m11-14a4 4 0 1 1-8 0 4 4 0 1 1 8 0m3-3.8a4 4 0 0 1 0 7.6m2 4.4q4 1 4 5.8',
  book: 'M12 6C9 3 5 3 2 4v15q6-2 10 1 4-3 10-1V4c-3-1-7-1-10 2v14',
  close: 'M5 5l14 14M19 5 5 19',
  zoom: 'M21 21l-5-5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M7 10.5h7m-3.5-3.5v7',
  copy: 'M6 15H4q-1 0-1-1V4q0-1 1-1h10q1 0 1 1v2M10 9h10q1 0 1 1v10q0 1-1 1H10q-1 0-1-1V10q0-1 1-1Z',
  check: 'M4 13l5 5L20 6',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21q2 2 4 0',
  plus: 'M4 12h16M12 4v16',
  chevron: 'M9 5l7 7-7 7',
};
export type IconName = keyof typeof shapes;
export default function Icon({name, size = 20}: {name: IconName; size?: number}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={shapes[name]} />
    </svg>
  );
}

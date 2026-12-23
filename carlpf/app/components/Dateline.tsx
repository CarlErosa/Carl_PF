'use client';

import { useSyncExternalStore } from 'react';

const formatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Manila',
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 1000);
  return () => clearInterval(id);
};

export default function Dateline() {
  // Empty on the server: the page is static, so a build-time clock would be wrong.
  const now = useSyncExternalStore(subscribe, () => formatter.format(new Date()), () => '');
  return <span className="tabular-nums">{now || '\u00a0'}</span>;
}

import { memo, useEffect, useState } from 'react';
import { Globe } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

function getFormattedTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: SITE_CONFIG.identity.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  }
}

export const LiveClock = memo(function LiveClock({ inverted = false }: { inverted?: boolean }) {
  const [time, setTime] = useState(getFormattedTime);

  useEffect(() => {
    const id = window.setInterval(() => setTime(getFormattedTime()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className={`live-clock ${inverted ? 'live-clock--inverted' : ''}`} aria-label="Local time in Mumbai">
      <span className="live-clock__row">
        <Globe size={12} strokeWidth={1.5} aria-hidden="true" />
        <span>{SITE_CONFIG.identity.locationLabel}</span>
      </span>
      <span className="live-clock__time">
        {time} {SITE_CONFIG.identity.timezoneAbbr}
      </span>
    </div>
  );
});

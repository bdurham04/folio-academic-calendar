import { Scheduler } from 'calendarkit-pro';

export function MyCalendar() {
  return (
    <div style={{ height: 720 }}>
      <Scheduler defaultEvents={events} onEventsChange={save} />
    </div>
  );
}

// The calendar fills its parent and keeps its events.
// onEventsChange gets the full list after every change.

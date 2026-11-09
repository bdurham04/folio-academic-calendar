
import { useState } from 'react';
import { Scheduler } from 'calendarkit-pro';

const sampleEvents = [
  {id: '1', 
   title: 'HCI Project Due',
   start: new Date(2026, 10, 12),
   end: new Date(2026, 10, 13),
   allDay: true,
   priority: 'Critical',
  },
  {
    id: '2',
    title: 'Networking Exam',
    start: new Date(2026, 10, 16),
    end: new Date(2026, 10, 17),
    allDay: true,
    priority: 'Critical',
  },
  {
    id: '1',
    title: 'HCI Project Due',
    start: new Date(2026, 10, 12),
    end: new Date(2026, 10, 13),
    allDay: true,
  },
  {
    id: '3',
    title: 'Game Programming Assignment',
    start: new Date(2026, 10, 19),
    end: new Date(2026, 10, 20),
    allDay: true,
    priority: 'Standard',
  },
  {
    id: '2',
    title: 'Networking Exam',
    start: new Date(2026, 10, 16),
    end: new Date(2026, 10, 17),
    allDay: true,
  },
  {
    id: '3',
    title: 'Game Programming Assignment',
    start: new Date(2026, 10, 19),
    end: new Date(2026, 10, 20),
    allDay: true,
  },
]; 

function App() {
  const [view, setView] = useState('student');
  const [events, setEvents] = useState(sampleEvents);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Folio Academic Calendar</h1>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setView('student')}>
          Student View
        </button>

        <button
          onClick={() => setView('professor')}
          style={{ marginLeft: '10px' }}
        >
          Professor View
        </button>
      </div>

      <h2>
        {view === 'student'
          ? 'Student Calendar'
          : 'Professor Calendar'}
      </h2>

      <div style={{ height: '700px' }}>
        <Scheduler
          key={view}
          defaultEvents={events}
          onEventsChange={(nextEvents) => {
            if (view === 'professor') {
              setEvents(nextEvents);
            }
          }}
        />
      </div>
    </div>
    <div style={{
  display: 'flex',
  gap: '15px',
  marginBottom: '20px',
  alignItems: 'center'
}}>
  <strong>Assignment Priority:</strong>

  <span style={{ color: '#dc2626' }}>
     Critical
  </span>

  <span style={{ color: '#d97706' }}>
     Standard
  </span>

  <span style={{ color: '#16a34a' }}>
     Minor
  </span>
</div>
  );
}

export default App;


import { useState } from 'react';
import { Scheduler } from 'calendarkit-pro';

// Sample assignment data
const sampleEvents = [

  //CSCI 4439 
  {
    id: '1',
    title: 'HCI Project Due',
    course: 'CSCI 4439',
    start: new Date(2026, 10, 12),
    end: new Date(2026, 10, 13),
    allDay: true,
    priority: 'Critical',
  },
  {
    id: '2',
    title: 'Networking Exam',
    course: 'CSCI 4439',
    start: new Date(2026, 10, 16),
    end: new Date(2026, 10, 17),
    allDay: true,
    priority: 'Critical',
  },
  {
    id: '3',
    title: 'Standards Paper',
    course: 'CSCI 4439',
    start: new Date(2026, 10, 19),
    end: new Date(2026, 10, 20),
    allDay: true,
    priority: 'Standard',
  },

  //CSCI 5332
  {
    id: '4',
    title: 'Exam 3',
    course: 'CSCI 5332',
    start: new Date(2026, 10, 16),
    end: new Date(2026, 10, 17),
    allDay: true,
    priority: 'Critical',
  },
  {
    id: '5',
    title: 'Quiz 2',
    course: 'CSCI 5332',
    start: new Date(2026, 10, 20),
    end: new Date(2026, 10, 21),
    allDay: true,
    priority: 'Standard',
  },
  {
    id: '6',
    title: 'Homework 2',
    course: 'CSCI 5332',
    start: new Date(2026, 10, 25),
    end: new Date(2026, 10, 26),
    allDay: true,
    priority: 'Minor',
  },
  
  //CSCI 5431
  {
    id: '7',
    title: 'Final Game Project',
    course: 'CSCI 5431',
    start: new Date(2026, 11, 3),
    end: new Date(2026, 11, 4),
    allDay: true,
    priority: 'Critical',
  },
  {
    id: '8',
    title: 'Game Assignment 2',
    course: 'CSCI 5431',
    start: new Date(2026, 10, 19),
    end: new Date(2026, 10, 20),
    allDay: true,
    priority: 'Standard',
  },
  {
    id: '9',
    title: 'Learning Outcomes',
    course: 'CSCI 5431',
    start: new Date(2026, 10, 27),
    end: new Date(2026, 10, 28),
    allDay: true,
    priority: 'Standard',
  },

  //CSCI 2120
  {
    id: '10',
    title: 'Ethics Paper',
    course: 'CSCI 2120',
    start: new Date(2026, 11, 1),
    end: new Date(2026, 11, 2),
    allDay: true,
    priority: 'Critical',
  },
  {
    id: '11',
    title: 'Coding Assignment',
    course: 'CSCI 2120',
    start: new Date(2026, 10, 24),
    end: new Date(2026, 10, 25),
    allDay: true,
    priority: 'Standard',
  },
  {
    id: '12',
    title: 'Discussion Post',
    course: 'CSCI 2120',
    start: new Date(2026, 10, 14),
    end: new Date(2026, 10, 15),
    allDay: true,
    priority: 'Minor',
  },
];

const classdropdown = [
    {
    id:0,
    classname:"All Classes",
    code:"",

  },
  {
    id:1,
    classname:"CSCI 4439-HCI",
    code:"CSCI 4439",


  },

  {
    id:2,
    classname:"CSCI 5431 - Data Communications",
    code:"CSCI 5322",

  },

  {
    id:3,
    classname:"CSCI 5431 - Game Programming",
    code:"CSCI 5431",

  },

  {
    id:4,
    classname:"CSCI 2120 - Computer Ethics",
    code:"CSCI 2120",

  },

]

// Student calendar

function StudentView({ events }) {
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [showColorSettings, setShowColorSettings] = useState(false);
  const [showAgenda, setShowAgenda] = useState(true);
  
  // Default priority colors
  const [priorityColors, setPriorityColors] = useState({
    Critical: '#dc2626',
    Standard: '#f97316',
    Minor: '#eab308',
  });

  // Update a priority color
  const changePriorityColor = (priority, color) => {
    setPriorityColors((previous) => ({
      ...previous,
      [priority]: color,
    }));
  };

  // Filter assignments by class and apply priority colors
  const filteredEvents = events
    .filter(
      (event) =>
        selectedCourse === 'all' ||
        event.course === selectedCourse
    )
    .map((event) => ({
      ...event,
      color: priorityColors[event.priority] || priorityColors.Standard,
    }));

  // Upcoming assignments
  const upcomingEvents = filteredEvents
    .filter((event) => event.start >= new Date())
    .sort((a, b) => a.start - b.start);

  return (
    <div>
      <h2>Student Calendar</h2>

      <div style={{ marginBottom: '15px' }}>
        <label htmlFor="course-filter">
          Select Class:{' '}
        </label>

        <select
          id="course-filter"
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
        >
          <option value="all">All Classes</option>
          <option value="CSCI 4439">CSCI 4439 - HCI</option>
          <option value="CSCI 5332">CSCI 5332 - Data Communications</option>
          <option value="CSCI 5431">CSCI 5431 - Game Programming</option>
          <option value="CSCI 2120">CSCI 2120 - Computer Ethics</option>
        </select>
      </div>
      
      
{/* Calendar and upcoming assignments */}
<div
  style={{
    display: 'flex',
    gap: '20px',
    height: '700px',
    width: '100%',
    minWidth: 0,
    alignItems: 'stretch',
  }}
>

{/* Main calendar */}
<div
  style={{
    flex: 1,
    minWidth: 0,
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: '12px',
    boxShadow: '0 1px 3px rgba(18,39,74,0.12)',
  }}
>

  <div style={{ height: '100%', width: '100%' }}>
    <Scheduler
      events={filteredEvents}
      readOnly={true}
      layout="focus"
    />
  </div>
</div>
  
{/* Collapsible upcoming assignments sidebar */}
<div
  style={{
    width: showAgenda ? '260px' : '40px',
    flexShrink: 0,
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: showAgenda ? '12px' : '6px',
    boxShadow: '0 1px 3px rgba(18,39,74,0.12)',
    overflowY: 'auto',
    transition: 'width 0.2s ease',
}}
>
  {/* Header with collapse/expand arrow */}
  <div
    style={{
      display: 'flex',
      justifyContent: showAgenda ? 'space-between' : 'center',
      alignItems: 'center',
      marginBottom: showAgenda ? '15px' : '0',
      gap: '8px',
    }}
  >
    {showAgenda && (
      <h3 style={{ margin: 0, fontSize: '16px' }}>
        Upcoming Assignments
      </h3>
    )}

    <button
      type="button"
      onClick={() => setShowAgenda(!showAgenda)}
      title={showAgenda ? 'Collapse sidebar' : 'Expand sidebar'}
      aria-label={showAgenda ? 'Collapse sidebar' : 'Expand sidebar'}
      style={{
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        fontSize: '20px',
        padding: '2px',
        color: '#475569',
      }}
    >
      {showAgenda ? '❯' : '❮'}
    </button>
  </div>

  {/* Assignment list */}
  {showAgenda && (
    <>
      {upcomingEvents.length === 0 ? (
        <p style={{ color: '#64748b' }}>
          No upcoming assignments.
        </p>
      ) : (
        upcomingEvents.map((event) => (
          <div
            key={event.id}
            style={{
              backgroundColor: '#ffffff',
              borderLeft: `5px solid ${event.color}`,
              padding: '10px',
              marginBottom: '10px',
              borderRadius: '5px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            }}
          >
            <strong>{event.title}</strong>

            <div
              style={{
                fontSize: '13px',
                color: '#64748b',
                marginTop: '5px',
              }}
            >
              {event.course}
            </div>

            <div style={{ fontSize: '13px', marginTop: '5px' }}>
              Due: {event.start.toLocaleDateString()}
            </div>

            <div
              style={{
                fontSize: '12px',
                color: event.color,
                marginTop: '5px',
                fontWeight: 'bold',
              }}
            >
              {event.priority}
            </div>
          </div>
          ))
      )}
    </>
  )}
</div> {/* End of upcoming assignments sidebar */}

</div> {/* End of calendar and sidebar container */}

{/* legend for priority */}
      <div
        style={{
          display: 'flex',
          gap: '20px',
          alignItems: 'center',
          marginTop: '20px',
          flexWrap: 'wrap',
        }}
      >
        <strong>Assignment Priority:</strong>

        {Object.entries(priorityColors).map(([priority, color]) => (
          <span
            key={priority}
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <span
              style={{
                backgroundColor: color,
                width: '14px',
                height: '14px',
                borderRadius: '4px',
                display: 'inline-block',
              }}
            />
            {priority}
          </span>
        ))}

        <button
          type="button"
          onClick={() => setShowColorSettings(!showColorSettings)}
        >
          {showColorSettings ? 'Close Settings' : 'Customize Colors'}
        </button>
      </div>

      {/* Custom color settings */}
      {showColorSettings && (
        <div
          style={{
            marginTop: '15px',
            padding: '20px',
            border: '1px solid #ccc',
            borderRadius: '8px',
            maxWidth: '400px',
          }}
        >
          <h3>Priority Color Settings</h3>

          {Object.entries(priorityColors).map(([priority, color]) => (
            <div
              key={priority}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px',
              }}
            >
              <label htmlFor={`color-${priority}`}>
                {priority}
              </label>

              <input
                id={`color-${priority}`}
                type="color"
                value={color}
                onChange={(e) =>
                  changePriorityColor(priority, e.target.value)
                }
              />
            </div>
          ))}

          <button
            type="button"
            onClick={() =>
              setPriorityColors({
                Critical: '#dc2626',
                Standard: '#f97316',
                Minor: '#eab308',
              })
            }
          >
            Reset to Default
          </button>
        </div>
      )}
    </div>
  );
}

const priorityOptions = {
  Critical:'#dc2626',
  Standard:'#e2df1a',
  Minor:'#047e33',
}


// Professor calendar
function ProfessorView({ events, setEvents }) {
  const [classoption,setoption]= useState("");
  const [selectevent,setselectevent] = useState(null); //store the selected event store id

  const visiblecourses = events
  .filter((event)=> classoption=== "" || classoption === event.course)
  .map((event) => ({...event,color:priorityOptions[event.priority]}));

  const changePriority = (priority) => {
    setEvents((previous)=> 
    previous.map((event)=>
      event.id === selectevent.id ? {...event,priority} :event
    )); 
    setselectevent({...selectevent,priority});
  }

  const notificaitonstudents = () => {
    const thecount = (selectevent.notifcation || 0) + 1;
    setEvents((previous) =>
      previous.map((event) => 
        event.id === selectevent.id 
        ?{...event,notficationis:true,notfication: thecount} : event
      )
  );
      setselectevent({...selectevent,notficationis:true,notfication:count});

  };



 


  return (
    <div>
      <h2>Professor Calendar</h2>

      <select onChange={(event) => setoption(event.target.value) }>
       { classdropdown.map((item) =>  (
        <option key ={item.id} value={item.code}>
          {item.classname}
        </option>
       ))}
      </select>





      <div style={{ height: '700px' }}>
        <Scheduler
          events={visiblecourses}
          onEventClick={(informationclicked) => setselectevent(informationclicked)}
          onEventsChange={(otherEvents) =>
            setEvents((previous) =>
              classoption == ""
              ? otherEvents : [...previous.filter((event) => event.course !== classoption),...otherEvents]
            
          )}
        />
      </div>
      <div>
       {selectevent ? (
          <>
            <h3>Selected {selectevent.title}</h3>
            <p>{selectevent.course}</p>
            <select
              value={selectevent.priority}
              onChange={(e) => changePriority(e.target.value)}
            >
              {Object.entries(priorityOptions).map(([name, color]) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </>
        ) : (
          ''
        )}
      </div>


    </div>
  );
}

// Assignment priority legend
function PriorityLegend() {
  return (
    <div
      style={{
        display: 'flex',
        gap: '15px',
        marginTop: '20px',
        marginBottom: '20px',
        alignItems: 'center',
      }}
    >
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

// Main application
function App() {
  const [view, setView] = useState('student');
  const [events, setEvents] = useState(sampleEvents);
  const [classoption,setoption]= useState("");
  const [priorityOption,setpriorityOption] = useState("");
  const [selectevent,setselectevent] = useState(null); //store the selected event store id



  return (
    <div
      style={{
        width: '100%',
        minWidth: 0,
      }}
    >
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

      {view === 'student' ? (
        <StudentView events={events} />
      ) : (
        <ProfessorView
          events={events}
          setEvents={setEvents}
        />
      )}

    </div>
  );
}

export default App;

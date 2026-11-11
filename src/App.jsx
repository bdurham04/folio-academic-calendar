
import { useState } from 'react';
import { Scheduler } from 'calendarkit-pro';

const sampleEvents = [
  {
    id: '1',
    title: 'HCI Project Due',
    start: new Date(2026, 10, 12),
    end: new Date(2026, 10, 13),
    allDay: true,
    course:"HCI",
    priority:"High",
    visibility:"",
   
  },
  {
    id: '2',
    title: 'Networking Exam',
    start: new Date(2026, 10, 16),
    end: new Date(2026, 10, 17),
    allDay: true,
    course:"Networking",
    priority:"Moderate",
    visibility:"",
   
  },
  {
    id: '3',
    title: 'Game Programming Assignment',
    start: new Date(2026, 10, 19),
    end: new Date(2026, 10, 20),
    allDay: true,
    course:"Game Programming",
    priority:"Low",
    visibility:"",
    
  },
];

const classdropdown =[

  {
    id:0,
    classname:"All Classes"

  },
  {
    id:1,
    classname:"HCI",


  },
  {
    id:2,
    classname:"Game Programming"

  },

  {
    id:3,
    classname:"Networking"

  },


];

const priorityOptions = {
  High:"Red",
  Moderate:"Yellow",
  Low:"Green",
}

const visibilityOptions = {
  Visible:"",
  Invisible:"",
}

function App() {
  const [view, setView] = useState('student');
  const [events, setEvents] = useState(sampleEvents);
  const [classoption,setoption]= useState("");
  const [priorityOption,setpriorityOption] = useState("");
  const [selectevent,setselectevent] = useState(null); //store the selected event store id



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

      <div>
        {view === 'professor'? 
          <select
          onChange={(event)=> setoption(event.target.value)}>
          {classdropdown.map((classname)=>(
            <option key={classname.id} value={classname.classname}>
              {classname.classname}
            </option>

          ))}
          
          </select>
              : ""}
          </div>

          <div>
          

          </div>
      

      <div style={{ height: '700px' }}>
        <Scheduler
          key={view}
          events={view == 'professor'? events.filter((event) => classoption === ""||classoption === event.course) : events }
          onEventClick={(informationclicked) => setselectevent(informationclicked)} // change the event state to display information.
          onEventsChange={(nextEvents) => {
            if (view === 'professor') {
              setEvents(nextEvents);
            }
            
          }}
        />
      </div>

      <div>
        {selectevent ? 
        <>
        <h2>{selectevent.title}</h2>
        <h3>{selectevent.course}</h3>
        <p>{selectevent.start.toLocaleDateString()}</p>
        <p>{selectevent.end.toLocaleDateString()}</p>
        <p>{selectevent.priority}</p>
        <select
          value={selectevent.priority}
          onChange={(e) => setselectevent({...selectevent, priority:e.target.value,color: priorityOptions[e.target.value]})} >
            {Object.entries(priorityOptions).map(([name,color]) => (
              <option key={name} value={color}>
                {name}

              </option>

            ))}

            </select>
      </>
        :""}
        
      </div>


    </div>
  );
}

export default App;

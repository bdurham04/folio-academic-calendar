import { useState } from "react";
import { Scheduler } from "calendarkit-pro";
import "./App.css";
import FolioPage from "./FolioPage.jsx";

const sampleEvents = [
  // CSCI 4439 - HCI
  {
    id: "1",
    title: "HCI Project Due",
    course: "CSCI 4439",
    start: new Date(2026, 10, 12),
    end: new Date(2026, 10, 13),
    allDay: true,
    priority: "Critical",
  },
  {
    id: "2",
    title: "Networking Exam",
    course: "CSCI 4439",
    start: new Date(2026, 10, 16),
    end: new Date(2026, 10, 17),
    allDay: true,
    priority: "Critical",
  },
  {
    id: "3",
    title: "Standards Paper",
    course: "CSCI 4439",
    start: new Date(2026, 10, 19),
    end: new Date(2026, 10, 20),
    allDay: true,
    priority: "Standard",
  },

  // CSCI 5332 - Data Communications
  {
    id: "4",
    title: "Exam 3",
    course: "CSCI 5332",
    start: new Date(2026, 10, 16),
    end: new Date(2026, 10, 17),
    allDay: true,
    priority: "Critical",
  },
  {
    id: "5",
    title: "Quiz 2",
    course: "CSCI 5332",
    start: new Date(2026, 10, 20),
    end: new Date(2026, 10, 21),
    allDay: true,
    priority: "Standard",
  },
  {
    id: "6",
    title: "Homework 2",
    course: "CSCI 5332",
    start: new Date(2026, 10, 25),
    end: new Date(2026, 10, 26),
    allDay: true,
    priority: "Minor",
  },

  // CSCI 5431 - Game Programming
  {
    id: "7",
    title: "Final Game Project",
    course: "CSCI 5431",
    start: new Date(2026, 11, 3),
    end: new Date(2026, 11, 4),
    allDay: true,
    priority: "Critical",
  },
  {
    id: "8",
    title: "Game Assignment 2",
    course: "CSCI 5431",
    start: new Date(2026, 10, 19),
    end: new Date(2026, 10, 20),
    allDay: true,
    priority: "Standard",
  },
  {
    id: "9",
    title: "Learning Outcomes",
    course: "CSCI 5431",
    start: new Date(2026, 10, 27),
    end: new Date(2026, 10, 28),
    allDay: true,
    priority: "Standard",
  },

  // CSCI 2120 - Computer Ethics
  {
    id: "10",
    title: "Ethics Paper",
    course: "CSCI 2120",
    start: new Date(2026, 11, 1),
    end: new Date(2026, 11, 2),
    allDay: true,
    priority: "Critical",
  },
  {
    id: "11",
    title: "Coding Assignment",
    course: "CSCI 2120",
    start: new Date(2026, 10, 24),
    end: new Date(2026, 10, 25),
    allDay: true,
    priority: "Standard",
  },
  {
    id: "12",
    title: "Discussion Post",
    course: "CSCI 2120",
    start: new Date(2026, 10, 14),
    end: new Date(2026, 10, 15),
    allDay: true,
    priority: "Minor",
  },
];

const defaultPriorityColors = {
  Critical: "#dc2626",
  Standard: "#f97316",
  Minor: "#eab308",
};

function getPriorityColor(priority, colors) {
  return colors[priority] || colors.Standard;
}

function filterEvents(events, course, colors) {
  return events
    .filter((event) => !course || event.course === course)
    .map((event) => ({
      ...event,
      color: getPriorityColor(event.priority, colors),
    }));
}

const classdropdown = [
  { id: 0, classname: "All Classes", code: "" },
  { id: 1, classname: "CSCI 4439 - HCI", code: "CSCI 4439" },
  { id: 2, classname: "CSCI 5332 - Data Communications", code: "CSCI 5332" },
  { id: 3, classname: "CSCI 5431 - Game Programming", code: "CSCI 5431" },
  { id: 4, classname: "CSCI 2120 - Computer Ethics", code: "CSCI 2120" },
];

// Student calendar
function StudentView({ events, priorityColors, setPriorityColors }) {
  const [selectedCourse, setSelectedCourse] = useState("");
  const [showColorSettings, setShowColorSettings] = useState(false);
  const [showAgenda, setShowAgenda] = useState(true);

  // Update a priority color
  const changePriorityColor = (priority, color) => {
    setPriorityColors((previous) => ({
      ...previous,
      [priority]: color,
    }));
  };

  const filteredEvents = filterEvents(events, selectedCourse, priorityColors);

  // Upcoming assignments
  const upcomingEvents = filteredEvents
    .filter((event) => event.start >= new Date())
    .sort((a, b) => a.start - b.start);

  return (
    <div>
      <h2>Student Calendar</h2>
      <div className="course-selector">
        <label htmlFor="course-filter">Select Class: </label>

        <select
          id="course-filter"
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
        >
          {classdropdown.map((course) => (
            <option key={course.id} value={course.code}>
              {course.classname}
            </option>
          ))}
        </select>
      </div>
      {/* Calendar and upcoming assignments */}
      <div className="student-calendar-layout">
        {/* Main calendar */}
        <div className="calendar-card">
          <div className="calendar-content">
            <Scheduler events={filteredEvents} readOnly={true} layout="focus" />
          </div>
        </div>
        {/* Collapsible upcoming assignments sidebar */}
        <div
          className="upcoming-sidebar"
          style={{
            width: showAgenda ? "260px" : "40px",
            padding: showAgenda ? "12px" : "6px",
          }}
        >
          {/* Header with collapse/expand arrow */}
          <div
            className="sidebar-header"
            style={{
              justifyContent: showAgenda ? "space-between" : "center",
              marginBottom: showAgenda ? "15px" : "0",
            }}
          >
            {showAgenda && (
              <h3 className="sidebar-title">Upcoming Assignments</h3>
            )}

            <button
              type="button"
              onClick={() => setShowAgenda(!showAgenda)}
              title={showAgenda ? "Collapse sidebar" : "Expand sidebar"}
              aria-label={showAgenda ? "Collapse sidebar" : "Expand sidebar"}
              className="sidebar-toggle"
            >
              {showAgenda ? "❯" : "❮"}
            </button>
          </div>

          {/* Assignment list */}
          {showAgenda && (
            <>
              {upcomingEvents.length === 0 ? (
                <p style={{ color: "#64748b" }}>No upcoming assignments.</p>
              ) : (
                upcomingEvents.map((event) => (
                  <div
                    key={event.id}
                    className="assignment-card"
                    style={{ borderLeft: `5px solid ${event.color}` }}
                  >
                    <strong>{event.title}</strong>

                    <div className="assignment-course">{event.course}</div>

                    <div className="assignment-date">
                      Due: {event.start.toLocaleDateString()}
                    </div>

                    <div
                      className="assignment-priority"
                      style={{ color: event.color }}
                    >
                      {event.priority}
                    </div>
                  </div>
                ))
              )}
            </>
          )}
        </div>{" "}
        {/* End of upcoming assignments sidebar */}
      </div>{" "}
      {/* End of calendar and sidebar container */}
      {/* legend for priority */}
      <div className="priority-legend">
        <strong>Assignment Priority:</strong>

        {Object.entries(priorityColors).map(([priority, color]) => (
          <span key={priority} className="priority-item">
            <span
              className="priority-color"
              style={{ backgroundColor: color }}
            />
            {priority}
          </span>
        ))}

        <button
          type="button"
          onClick={() => setShowColorSettings(!showColorSettings)}
        >
          {showColorSettings ? "Close Settings" : "Customize Colors"}
        </button>
      </div>
      {/* Custom color settings */}
      {showColorSettings && (
        <div className="color-settings">
          <h3>Priority Color Settings</h3>

          {Object.entries(priorityColors).map(([priority, color]) => (
            <div key={priority} className="color-setting-row">
              <label htmlFor={`color-${priority}`}>{priority}</label>

              <input
                id={`color-${priority}`}
                type="color"
                value={color}
                onChange={(e) => changePriorityColor(priority, e.target.value)}
              />
            </div>
          ))}

          <button
            type="button"
            onClick={() => setPriorityColors({ ...defaultPriorityColors })}
          >
            Reset to Default
          </button>
        </div>
      )}
    </div>
  );
}

// Professor calendar
function ProfessorView({ events, setEvents, priorityColors }) {
  const [classoption, setoption] = useState("");
  const [selectevent, setselectevent] = useState(null); //store the selected event store id

  const visiblecourses = filterEvents(events, classoption, priorityColors);

  const changePriority = (priority) => {
    setEvents((previous) =>
      previous.map((event) =>
        event.id === selectevent.id ? { ...event, priority } : event,
      ),
    );
    setselectevent({ ...selectevent, priority });
  };

  return (
    <div>
      <h2>Professor Calendar</h2>

      <select onChange={(event) => setoption(event.target.value)}>
        {classdropdown.map((item) => (
          <option key={item.id} value={item.code}>
            {item.classname}
          </option>
        ))}
      </select>

      <div className="professor-calendar">
        {" "}
        <Scheduler
          events={visiblecourses}
          layout="focus"
          onEventClick={(informationclicked) =>
            setselectevent(informationclicked)
          }
          onEventsChange={(otherEvents) =>
            setEvents((previous) =>
              classoption === ""
                ? otherEvents
                : [
                    ...previous.filter((event) => event.course !== classoption),
                    ...otherEvents,
                  ],
            )
          }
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
              {Object.keys(priorityColors).map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}

// Main application
function App() {
  const [view, setView] = useState("student");
  const [events, setEvents] = useState(sampleEvents);
  const [priorityColors, setPriorityColors] = useState(defaultPriorityColors);

  return (
    <FolioPage role={view}>
      <div className="calendar-app">
        <div className="view-buttons" role="group" aria-label="Choose calendar view">
          <button
            type="button"
            className={`view-button${view === "student" ? " active" : ""}`}
            aria-pressed={view === "student"}
            onClick={() => setView("student")}
          >
            Student View
          </button>

          <button
            type="button"
            className={`view-button${view === "professor" ? " active" : ""}`}
            aria-pressed={view === "professor"}
            onClick={() => setView("professor")}
          >
            Professor View
          </button>
        </div>

        {view === "student" ? (
          <StudentView
            events={events}
            priorityColors={priorityColors}
            setPriorityColors={setPriorityColors}
          />
        ) : (
          <ProfessorView
            events={events}
            setEvents={setEvents}
            priorityColors={priorityColors}
          />
        )}
      </div>
    </FolioPage>
  );
}

export default App;
import { useState } from 'react';
import "./Professor.css";

const TERMS = ["All" , "Fall 2026", "Spring 2026", "Spring 2027", "Summer 2026"];

const COURSES = [
    { id: "net", cls: "i1", title: "Fall 2026 - Data Communications and Networking (CSCI-5332-A-B", meta: "X2688372083721 • Fall 2026" },
    { id: "net", cls: "i1", title: "Fall 2026 - Computer Ethics (CSCI-2120-A-B", meta: "X2688370783708 • Fall 2026" },
    { id: "net", cls: "i1", title: "Fall 2026 - Human Computer Interaction (CSCI-4235-O1E", meta: "202608 CSCI-4235-O1E • Fall 2026" },
    { id: "net", cls: "i1", title: "Fall 2026 - Game Programming (CSCI-5431-O1E", meta: "202608 CSCI-5431-O1E • Fall 2026" }
];

const NAV_LINKS = ["Help and Support", "Email", "Discover Search", "My Media", "Virtual Lab"];

// The whole page is "cloned" to go between the student and the professor view. Other than the professor's features, the rest of the page is identical to the student view.
export default function FolioPage({ role = "student", children }) {
    const isProf = role === "professor";
    const [term, setTerm] = useState("Fall 2026");

    return (
         <>
           <header className="topbar">
             <div className="topbar-inner">
               <div className="logo">folio</div>
               <div className="user">
                 {isProf && <span className="role-pill">Instructor</span>}
                 <span className="avatar">{isProf ? "PN" : "SN"}</span>
                 <span>{isProf ? "Professor Name" : "Student Name"}</span>
               </div>
             </div>
           </header>

           <nav className="nav">
             <div className="nav-inner">
               {NAV_LINKS.map((l) => (
                 <a key={l} href="#">{l}</a>
               ))}
             </div>
           </nav>

           <main className="content">
             <section className="card">
               <h2 className="card-title">My Courses</h2>
               <div className="tabs">
                 {TERMS.map((t) => (
                   <button
                     key={t}
                     type="button"
                     className={term === t ? "tab active" : "tab"}
                     onClick={() => setTerm(t)}
                   >
                     {t}
                   </button>
                 ))}
               </div>

               <div className="course-grid">
                 {COURSES.map((c) => (
                   <a key={c.id} className="course" href="#">
                     <div className={`course-img ${c.cls}`} />
                     <div className="course-body">
                       <div className="course-title">{c.title}</div>
                       <div className="course-meta">{c.meta}</div>
                       {isProf && <div className="course-manage">Manage course</div>}
                     </div>
                   </a>
                 ))}
               </div>
               <a className="view-all" href="#">View All Courses (4)</a>
             </section>

             <section className="card">{children}</section>

             <div className="two-col">
               <section className="card">
                 <h2 className="card-title">Announcements</h2>
                 <h3 className="ann-title">YuJa’s Panorama LMS Accessibility Platform Now Available in Folio</h3>
                 <p className="muted">Posted Feb 17, 2026 11:59 AM</p>
                 <p>
                   YuJa’s Panorama LMS Accessibility Platform has been integrated into Folio course
                   spaces to offer students alternative formats to support different learning styles.
                 </p>
               </section>
               <section className="card">
                 <h2 className="card-title">{isProf ? "Instructor Resources" : "Student Resources"}</h2>
                 <h3 className="res-title" style={{ marginTop: 0 }}>Get Help with Folio:</h3>
                 <a href="#">MyHelp Support</a><br />
                 <a href="#">helpdesk@georgiasouthern.edu</a>
                 <h3 className="res-title">Other Resources:</h3>
                 <a href="#">Training and Support</a><br />
                 <a href="#">Online Library Resources</a><br />
                 <a href="#">Discover Search</a>
               </section>
             </div>
           </main>
         </>
    );
}
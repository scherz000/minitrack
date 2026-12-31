import { useState } from 'react'
import './App.css'

type Screen = "main" | "schedule" | "events" | "timer" | "appearance";

// Images / Assets
import guestPhoto from "./assets/guest.jpg"

// Screen
import TabMain from "./screens/tab_main.tsx"
import TabSchedule from "./screens/tab_schedule.tsx"
import TabEvents from "./screens/tab_events.tsx"
import TabTimer from "./screens/tab_timer.tsx"


function App() {
  const [screen, setScreen] = useState<Screen>("main");

  return (
    <main>
      <div className="leftSide">
        <div className="logo">
          <div className="logo-title">MiniTrack</div>
          <div className="logo-slogan">Your minimalist tracker</div>
        </div>
        <div className="navbar">
          <div className={`nav-element ${screen === 'main' ? 'nav-active' : ''}`} onClick ={()=>{setScreen("main")}}>Main</div>
          <div className={`nav-element ${screen === 'schedule' ? 'nav-active' : ''}`} onClick={()=>{setScreen("schedule")}}>Schedule</div>
          <div className={`nav-element ${screen === 'events' ? 'nav-active' : ''}`} onClick={()=>{setScreen("events")}}>Events</div>
          <div className={`nav-element ${screen === 'timer' ? 'nav-active' : ''}`} onClick={()=>{setScreen("timer")}}>Timer</div>
          <hr></hr>
          <div className={`nav-element ${screen === 'appearance' ? 'nav-active' : ''}`} onClick={()=>{setScreen("appearance")}}>Appearance</div>
        </div>
        <div className="account">
          <img className="account-pfp" src={guestPhoto}></img>
          <div className="account-name-container">
            <div className="account-name">Guest User</div>
            <div className="account-username">@guestuser</div>
          </div>
        </div>
      </div>
      <div className="rightSide">
        {screen === "main" && <TabMain />}
        {screen === "schedule" && <TabSchedule />}
        {screen === "events" && <TabEvents />}
        {screen === "timer" && <TabTimer />}
        <div className="trackbot-chat"></div>
        <div className="trackbot-logo"></div>
      </div>
    </main>
  )
}

export default App

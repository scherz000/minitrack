import { useState } from 'react'
import './App.css'

type Screen = "main" | "schedule" | "events" | "timer";

// Images / Assets
import guestPhoto from "./assets/guest.jpg"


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
          <div className="nav-element nav-active">Main</div>
          <div className="nav-element">Schedule</div>
          <div className="nav-element">Events</div>
          <div className="nav-element">Timer</div>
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

        <div className="trackbot-chat"></div>
        <div className="trackbot-logo"></div>
      </div>
    </main>
  )
}

export default App

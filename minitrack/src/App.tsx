import { useState } from 'react'
import './App.css'

type Screen = "main" | "schedule" | "events" | "timer";


function App() {
  const [screen, setScreen] = useState<Screen>("main");

  return (
    <main>
      <div className="leftSide">
        <div>
          <div className="nav-element nav-active">Main</div>
          <div className="nav-element">Schedule</div>
          <div className="nav-element">Events</div>
          <div className="nav-element">Timer</div>
        </div>
      </div>
      <div className="rightSide">
        
      </div>
    </main>
  )
}

export default App

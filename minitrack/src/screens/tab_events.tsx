import { useState } from "react";
import styles from "./tab_events.module.css";

const LISTS = ["Assignments", "Examinations", "Personal", "Other"] as const;
type ListName = (typeof LISTS)[number];

type Event = {
  id: number;
  title: string;
  note: string;
  date: string;
  time: string;
  done: boolean;
  list: ListName;
};

const initialEvents: Event[] = [
  { id: 1, title: "Exam", note: "Note 1 here", date: "2027-01-14", time: "13:00", done: false, list: "Examinations" },
  { id: 2, title: "Essay", note: "Note 2 here", date: "2027-01-14", time: "12:00", done: false, list: "Assignments" },
  { id: 3, title: "Gym", note: "Note 3 here", date: "2027-01-15", time: "09:00", done: false, list: "Personal" },
];

function formatWhen(event: Event) {
  return new Date(`${event.date}T${event.time}`).toLocaleString("en-US", {
    weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
  });
}

function TabEvents() {
  const [events, setEvents] = useState(initialEvents);
  const [selectedList, setSelectedList] = useState<ListName | "All">("All");
  
  const [list, setList] = useState<ListName>("Assignments");

  const visibleEvents = events
    .filter((e) => selectedList === "All" || e.list === selectedList)
    .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));

  const toggleDone = (id: number) =>
    setEvents(events.map((e) => (e.id === id ? { ...e, done: !e.done } : e)));

  const deleteEvent = (id: number) =>
    setEvents(events.filter((e) => e.id !== id));

  const addEvent = (newEvent: Omit<Event, "id" | "done">) => {
    setEvents((current) => [...current, {...newEvent, id: Date.now(), done: false}]);
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    addEvent({
      title: data.get("title") as string,
      note: data.get("note") as string,
      date: data.get("date") as string,
      time: data.get("time") as string,
      list: data.get("list") as ListName, 
    })
    e.currentTarget.reset();
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Events</h1>
      <p className={styles.subtitle}>{visibleEvents.filter((e) => !e.done).length} left to do</p>

      <form className={styles.newEvent} onSubmit={handleSubmit}>
        <input name="title" type="text" placeholder="Event name" className={styles.newEventName} required/>
        <input name="date" type="date" placeholder="Event Date" className={styles.newEventDate} required/>
        <input name="time" type="time" placeholder="Event Time" className={styles.newEventTime} required/>
        <input name="note" type="text" placeholder="Event Note" className={styles.newEventNote}/>
        <label>
          <select name="list" value={list} onChange={(e) => setList(e.target.value as ListName)}>
            {LISTS.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </label>
        <button type="submit" className={styles.newEventButton}>Add Event</button>
      </form>

      <div className={styles.tabs}>
        {(["All", ...LISTS] as const).map((name) => (
          <button
            key={name}
            className={`${styles.tab} ${selectedList === name ? styles.activeTab : ""}`}
            onClick={() => setSelectedList(name)}
          >
            {name}
          </button>
        ))}
      </div>

      {visibleEvents.length === 0 && <p className={styles.empty}>Nothing here yet.</p>}

      <ul className={styles.list}>
        {visibleEvents.map((event) => (
          <li key={event.id} className={`${styles.card} ${event.done ? styles.done : ""}`}>
            <input
              type="checkbox"
              className={styles.check}
              checked={event.done}
              onChange={() => toggleDone(event.id)}
              aria-label={`Mark ${event.title} as done`}
            />
            <div className={styles.details}>
              <div className={styles.eventTitle}>{event.title}</div>
              <div className={styles.eventTime}>{formatWhen(event)} · {event.list}</div>
              <div className={styles.eventNote}>{event.note}</div>
            </div>
            <button className={styles.iconButton} aria-label="Edit">✎</button>
            <button
              className={`${styles.iconButton} ${styles.delete}`}
              onClick={() => deleteEvent(event.id)}
              aria-label="Delete"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TabEvents;
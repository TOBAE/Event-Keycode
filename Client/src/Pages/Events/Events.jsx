import { useEffect, useState } from 'react';
import { get, del } from '../../api/api';
import { Link } from 'react-router-dom';
import './Events.css';

export default function EventsPage(){
  const [events, setEvents] = useState([]);

  useEffect(()=>{ fetchEvents(); }, []);

  async function fetchEvents(){
    // setEvents(res.events || []);
    try {
      const res = await get('/api/events');

      if (!res.ok) {
         console.error("Unauthorized or failed", res.status);
        setEvents([]);
        return;
      }

      setEvents(Array.isArray(res.data) ? res.data : []);
      console.log(res.data)
      // setEvents(Array.isArray(res) ? res : res.events ?? []);
    } catch (err) {
      console.error('Failed to fetch events', err);
      setEvents([]);
    }
  }

  async function handleDelete(id){
    if(!confirm('Delete event?')) return;
    await del(`/api/events/${id}`);
    fetchEvents();
  }

    function formatDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = String(d.getFullYear());
    return `${day} / ${month} / ${year}`;
  }

  function formatTime(timeStr) {
    if (!timeStr) return '';
    let [hours, minutes] = timeStr.split(':').map(Number);

    const period = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;

    return `${hours}:${String(minutes).padStart(2, '0')} ${period}`;
  }

  function formatDuration(minutes) {
    if (!minutes && minutes !== 0) return '';
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;

    if (h && m) return `${h}h ${m}m`;
    if (h) return `${h}h`;
    return `${m}m`;
  }

  return (
    <div className="event_container">
      <h2>All Events</h2>
      <div className="event_list">
        {events.map(ev => (
          <div className="event_row" key={ev._id}>
            <div>
              <Link to={`/events/${ev._id}`} className="event_title">{ev.title}</Link>
              <div className="muted event_details">
                <p>venue: {ev.venue}</p>
                <p>date: {formatDate(ev.date)}</p>
                <p>time: {formatTime(ev.time)}</p>
                <p>duration: {formatDuration(ev.duration)}</p>
              </div>
            </div>
            <div className="row_actions">
              <Link to={`/events/${ev._id}`} className="button">Open</Link>
              <button onClick={()=>handleDelete(ev._id)} className="button danger">Delete</button>
            </div>
          </div>
        ))}
        {events.length===0 && <div className="no_event">No events yet</div>}
      </div>
    </div>
  );
}
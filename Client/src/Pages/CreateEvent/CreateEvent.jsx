import { useState } from 'react';
import { post } from '../../api/api';
import { useNavigate } from 'react-router-dom';
import './CreateEvent.css'


export default function CreateEvent(){
  const [title, setTitle] = useState('');
  const [venue, setVenue] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [durationDisplay, setDurationDisplay] = useState('');
  const [duration, setDuration] = useState(0);

  const navigate = useNavigate();

  async function handleCreate(e){
    e.preventDefault();

    const body = { title, venue, date, time, duration };
    const res = await post('/api/events', body);
    if(res && res._id) {
      navigate(`/events/${res._id}`);
    } else {
      alert('Create failed');
    }
  }

  const formatDuration = (digits) => {
    if (!digits) return {text: "", minutes: 0};

    // Last 2 digits = minutes
    const len = digits.length;
    let hours = 0;
    let minutes = 0;

    if (len <= 2) {
      minutes = parseInt(digits, 10);
    } else {
      hours = parseInt(digits.slice(0, -2), 10);
      minutes = parseInt(digits.slice(-2), 10);
    }

    // Normalize: convert 90m → 1h 30m
    hours += Math.floor(minutes / 60);
    minutes = minutes % 60;

    // Final format
    return {
      text: `${hours > 0 ? hours + "h " : ""}${minutes}m`,
      minutes: hours * 60 + minutes
    }  
  };

  const handleChange = (e) => {
    // Remove formatting + keep only digits from typed/edited value
    const digits = e.target.value.replace(/\D/g, "");
    const formatted = formatDuration(digits);

    setDurationDisplay(formatted.text);
    setDuration(formatted.minutes);
  };


  return (
    <div className="ce_container">
      <div className="ce_wrapper">
        <h2>Create Event</h2>
        <form className="ce_form" onSubmit={handleCreate}>
          <div>
            <label>Title</label>
            <input value={title} onChange={e=>setTitle(e.target.value)} required />
          </div>

          <div className="ce_row">
            <div className="ce_row_item">
              <label>Date</label>
              <input type="date" value={date} onChange={e=>setDate(e.target.value)} required />
            </div>

            <div className="ce_row_item">
              <label>Time</label>
              < input type="time" value={time} onChange={e=>setTime(e.target.value)} required />
            </div>

            <div className="ce_row_item">   
              <label>Duration</label>
              <input type="text" value={durationDisplay} onChange={handleChange} required />
            </div>

          </div>

          <div>
            <label>Venue</label>
            <input value={venue} onChange={e=>setVenue(e.target.value)} required />
          </div> 

          <button type="submit">Create Event</button>
        </form>
      </div>
    </div>
  );
}
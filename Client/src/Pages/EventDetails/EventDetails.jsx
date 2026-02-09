import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaDownload,FaPrint, FaPaperPlane } from "react-icons/fa";
import { get, post, del } from '../../api/api';
import './eventdetails.css';


export default function EventDetails(){
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [guests, setGuests] = useState([]);
  const [actionStatus, setActionStatus] = useState({});

  // guest form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('');
  const [race, setRace] = useState('');
  const [age, setAge] = useState('');
  const [address, setAddress] = useState('');


  async function fetchEvent(){
    try{
      const res = await get(`/api/events/${id}`);
      // setEvent(res);

      if (!res.ok) {
      console.error("Failed to fetch event");
      setEvent(null);
      return;
    }

     const event = res.data ?? res;

    setEvent({
      _id: event._id,
      title: event.title,
      venue: event.venue,
      date: event.date,
      time: event.time,
      duration: event.duration
    });

    } catch(err) {
      console.error("failed to fetch event", err)
    }
  }
 
  async function fetchGuest() {
    try{
      const res = await get(`/api/events/${id}/guests`);

      if (!res.ok) {
        setGuests([]);
        return;
      }

    const data = res.data ?? res;
    setGuests(Array.isArray(data.guests) ? data.guests : []);

    } catch(err) {
      console.error("failed to fetch guest", err)
      setGuests([]);
    }
  }

  useEffect(()=>{ 
    fetchEvent(); 
    fetchGuest()
  }, [id]);


  function isPast(){
    if (!event || !event.date || !event.time) return false;

    const eventDate = new Date(event.date);
    const [hours, minutes] = event.time.split(":");

    eventDate.setHours(Number(hours), Number(minutes), 0, 0);

    return eventDate < new Date();
  } 

  async function addGuest(e){
    e.preventDefault();
    if(isPast()) return toast.error('Event already held — guest list locked');

    try {
      const body = { name, email, phone, gender, race, age, address };
      const res = await post(`/api/events/${id}/guests`, body);
      if (!res.ok) {
        alert(res.msg || res.message || "Failed to add guest");
        return;
      }
      
      setName(''); setEmail(''); setPhone(''); setGender(''); 
      setRace(''); setAge(''); setAddress('');
      fetchGuest();
    } catch (err) {
      if (err.status === 409) {
      toast.error("Guest already added to this event");
      } else {
      toast.error("Failed to add guest");
      }
    }
  }

  async function removeGuest(guestId){
    if(isPast()) return toast.error('Event already held, guest list locked');
    await del(`/api/guests/${guestId}`);
    fetchGuest();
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
    <>
     {!event ? <div style={{color: '#fff'}}>Loading event...</div> : (
      <div className="details_container">
        <h2>{event.title}</h2>
        <div className="muted">
          <span>📍 {event.venue}</span>
          <span>📅 {formatDate(event.date)}</span>
          <span>⏰ {formatTime(event.time)}</span>
          <span>⏳ {formatDuration(event.duration)}</span>
          {/* <p><strong>Venue:</strong> {event.venue}</p>
          <p><strong>Date:</strong> {formatDate(event.date)}</p>
          <p><strong>Time:</strong> {formatTime(event.time)}</p>
          <p><strong>Duration:</strong> {formatDuration(event.duration)}</p> */}
        </div>

        <div className="details_card">
          <h3>Guests ({guests?.length ?? 0})</h3>

          {!isPast() && (
            <form onSubmit={addGuest} className="form dc_form">
              <div className="form_row">
                <input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} required />
                <input placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
              </div>

              <div className="form_row">
                <input placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)} />
                <input placeholder="Age" value={age} onChange={e=>setAge(e.target.value)} />
              </div>

              <div className="form_row">
                <select value={gender} onChange={e=>setGender(e.target.value)} required>
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                </select>

                <select value={race} onChange={e=>setRace(e.target.value)} required>
                  <option value="">Select Race</option>
                  <option>Asian</option>
                  <option>Black</option>
                  <option>White</option>
                  <option>Hispanic</option>
                  <option>Native American</option>
                  <option>Other</option>
                </select>

                <textarea placeholder="Address" value={address} onChange={e=>setAddress(e.target.value)} />
              </div>


              <button type="submit">Add Guest</button>
            </form>
          )}

            <ul className='card_ul'>
             {Array.isArray(guests) && guests.map(g => (
                <li key={g._id} className="guest_row">
                    <div className='li_div'>
                      <div className="font-medium muted guest_details">
                        <h3>Name:</h3> 
                        <span>{g.name}</span>
                      </div>

                      <div className="muted guest_details">
                        <h3>Email:</h3> 
                        <span>{g.email}</span>
                      </div>

                      <div className="muted guest_details">
                        <h3>Number:</h3> 
                        <span>{g.phone}</span>
                      </div>

                      <div className="muted guest_details">
                        <h3>Gender:</h3> 
                        <span>{g.gender}</span>
                      </div>

                      <div className="muted guest_details">
                        <h3>Race:</h3> 
                        <span>{g.race}</span>
                      </div>

                      <div className="muted guest_details">
                        <h3>Age:</h3> 
                        <span>{g.age}</span>
                      </div>                      

                      <div className="muted guest_details">
                        <h3>Address:</h3> 
                        <span>{g.address}</span>
                      </div>

                    </div>

                    <div className='qrCode'>
                      {g.qrImage && (
                          <div className='qrCodeImage'>
                            <img src={g.qrImage} width="100" alt="QR" style={{display:'block', marginBottom:10}} />
                            <button type="button"
                              onClick={() => {
                                const printWindow = window.open('', '_blank');
                                printWindow.document.write(`
                                  <html>
                                    <head>
                                      <title>Print QR Code</title>
                                      <style>
                                        body {
                                          display: flex;
                                          justify-content: center;
                                          align-items: center;
                                          height: 100vh;
                                        }
                                        img {
                                          width: 300px;
                                        }
                                      </style>
                                    </head>
                                    <body>
                                      <img src="${g.qrImage}" />
                                      <script>
                                        window.onload = function() {
                                          window.print();
                                          window.onafterprint = window.close;
                                        };
                                      </script>
                                    </body>
                                  </html>
                                `);
                                printWindow.document.close();
                              }}
                            >
                              <FaPrint />
                            </button>

                            <button type="button"
                              disabled={actionStatus[g._id]?.downloaded}
                              onClick={() => {
                                const link = document.createElement('a');
                                link.href = g.qrImage;
                                link.download = `qr-${g._id}.png`;
                                document.body.appendChild(link);
                                link.click();
                                document.body.removeChild(link);
                                  setActionStatus(prev => ({
                                    ...prev,
                                    [g._id]: { ...prev[g._id], downloaded: true }
                                  }));

                                  setTimeout(() => {
                                    setActionStatus(prev => ({
                                      ...prev,
                                      [g._id]: { ...prev[g._id], downloaded: false }
                                    }));
                                  }, 3000);

                                toast.success('QR Code downloaded');

                              }}
                            >
                              {actionStatus[g._id]?.downloaded ? 'Downloaded ✅' : <FaDownload />}
                            </button>

                            <button type="button"
                              disabled={actionStatus[g._id]?.loading || g.sentQr}
                              onClick={async () => {
                                try {
                                  setActionStatus(prev => ({
                                    ...prev,
                                    [g._id]: { loading: true }
                                  }));

                                  const res = await post('/api/send-qr', {
                                    guestId: g._id,
                                    email: g.email,
                                    qrImage: g.qrImage,
                                    name: g.name
                                  });

                                  if (!res || res.message !== 'Email sent successfully') {
                                    throw new Error('Send failed');
                                  }

                                  toast.success('QRcode sent to successfully');

                                  fetchGuest();

                                } catch (err) {
                                  toast.error('Failed to send QRcode');
                                } finally {  
                                  setActionStatus(prev => ({
                                    ...prev,
                                    [g._id]: { loading: false }
                                  }));
                                }
                              }}
                            >
                              {g.sentQr ? 'Sent ✅' : <FaPaperPlane />}
                            </button>
                         
                          </div>
                      )}
                     {!isPast() && <button onClick={()=>removeGuest(g._id)} className="button danger" style={{marginTop:8}}>Remove</button>}
                    </div>
                </li>
              ))}

              {guests.length===0 && <li style={{textAlign: 'center'}} className="muted">No guests yet</li>}
            </ul>
        </div>
      </div>
     )}
    </>

  );
}
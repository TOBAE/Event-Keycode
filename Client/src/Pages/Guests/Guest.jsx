// import { useState } from "react";
// import { post, get } from "../../api/api";
// import { useSearchParams } from "react-router-dom";

// export default function Guests() {
//   const [search] = useSearchParams();
//   const eventId = search.get("eventId");
//   const [form, setForm] = useState({ name: "", email: "" });
//   const [guest, setGuest] = useState(null);

//   const addGuest = async (e) => {
//     e.preventDefault();
//     const res = await post(`/api/guests/${eventId}`, form);
//     if (res.guest) setGuest(res.guest);
//     else alert(res.message || "Error");
//   };

//   return (
//     <div>
//       <h3>Guests for {eventId}</h3>
//       <form onSubmit={addGuest}>
//         <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
//         <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
//         <button type="submit">Add Guest</button>
//       </form>

//       {guest && (
//         <div>
//           <h4>Guest created</h4>
//           <p>{guest.name} — {guest.email}</p>
//           {guest.qrImage && <img src={guest.qrImage} alt="QR" style={{width:200}} />}
//           <a href={guest.qrImage} download={`${guest.name}-qr.png`}>Download QR</a>
//         </div>
//       )}
//     </div>
//   );
// }
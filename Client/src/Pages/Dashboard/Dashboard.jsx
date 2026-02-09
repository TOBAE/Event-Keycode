import { Link } from "react-router-dom";
import { FaUserGroup, FaQrcode, FaCalendarCheck } from "react-icons/fa6";
import {FaUserCog, FaUndo} from "react-icons/fa";
import "./dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <Link to="/" className="return_link">
        <FaUndo className="dash_icon" />
        <p>back home</p>
      </Link>

      <h1>Event Dashboard</h1>

      <div className="nav-grid">
        <Link to="/createevent" className="card">
          <FaUserGroup className="dash_icon" />
          <p>Create Event</p> 
        </Link>

        <Link to="/scanner" className="card">
          <FaQrcode className="dash_icon" /> 
          <p>Scan Guest Barcode</p>
        </Link>

        <Link to="/events" className="card">
          <FaCalendarCheck className="dash_icon" /> 
          <p>My Events</p>
        </Link>

        <Link to="/account" className="card">
          <FaUserCog className="dash_icon" /> 
          <p>Account Profile</p>
        </Link>

      </div>
    </div>
  );
}
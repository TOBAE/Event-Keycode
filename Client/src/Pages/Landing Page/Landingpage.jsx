import { useState } from "react";
import { Link } from 'react-router-dom';
import { FaBarsStaggered, FaXmark } from 'react-icons/fa6';
import Demo from '../assets/demo.mp4';
import { LuQrCode, LuTicketCheck, LuSmartphone } from "react-icons/lu";
import Appdownload from '../assets/apple0.png';
import Googledownload from '../assets/google0.png';
import './LandingPage.css';


function Home() { 
    const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
  <>  
  <section className='home_container'>
    <nav>
      <h1>Logo</h1>
      <div className={`nav_item ${isMenuOpen ? "open" : ""}`}>
        <a href="#feature">feature</a>
        <a href="#hiw">how it works</a>
        <a href="#cta">download</a>
      </div>
      <div className="account">
        <Link to='/login'>Login</Link>
        <Link to='/register'>Create Account</Link>
      </div>

      <button 
        onClick={() => setIsMenuOpen(prev => !prev)}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
      >
        {isMenuOpen ? <FaXmark className="close" /> : <FaBarsStaggered className="bars" />}
      </button>
    </nav>

    <div className="main_text">
      <h2>Scan, Track & Manage Your <span>Events  Seamlessly.</span></h2>

      <h4>Simplify entry management with our fast and secure 
        event QR code app. Designed for organizers who value speed, 
        accuracy, and a seamless experience.
      </h4>

      <div className="action_btn">
        <button className="a_btn1"><Link to='/login' className='link'>Get Started</Link></button>
        <button className="a_btn2"><a href='#hiw'>Live Demo</a></button>
      </div>
    </div>
  
  </section>

    {/* Features Section */}
  <section id="feature" className="feature_section">
    <div className="feature_box">
      <div className='feature_text'>
        <LuQrCode className="lu_icon"/>
        <h3>Instant QR code Scanning</h3>
        <p>
          Scan tickets instantly with accuracy using your phone camera.
        </p>
      </div>

      <div className='feature_text'>
        <LuTicketCheck className="lu_icon"/>
        <h3>Real-time Attendee Check-in</h3>
        <p>
          Track who’s coming in and out of your event in real-time.
        </p>
      </div>

      <div className='feature_text'>
        <LuSmartphone className="lu_icon"/>
        <h3>Mobile Friendly</h3>
        <p>
          Built for organizers and staff on the go. 100% mobile responsive.
        </p>
      </div>
    </div>
  </section>

    {/* How it Works Section */}
  <section id='hiw'>
        <div className="hiw_box">
          <video className="hiw_vid" src={Demo} width="400" height="300" controls="controls" autoPlay="true" />

          <div className='hiw_list'>
            <h2>How It Works</h2>
            <ul>
              <li>
                 Upload or generate attendee QR codes.
              </li>
              <li>
                Staff scans barcodes at entry points.
              </li>
              <li>
                Get real-time reports of checked-in guests.
              </li>
            </ul>
            <button className="hiw_btn">
              Try It Now
            </button>
          </div>
        </div>
  </section>

    {/* CTA Section */}
  <section id="cta" className='cta'>
        <h2>Start Managing Your Events Better Today</h2>
        <p>Sign up now or download the app to get started in minutes.</p>
        <div className='cta_img'>
          <img src={Googledownload} alt="" />
          <img src={Appdownload} alt="" />
        </div>
  </section>
    
  <section className="footer">
        <p>Copyright &copy; 2025 All right reserved | Powered by Tobae</p>
  </section>
  </>
  )
}

export default Home
import { useEffect, useRef, useState } from 'react';
import { API } from '../../api/api';
import './Scanner.css';

export default function Scan(){
  const readerRef = useRef(null);
  const [scanning, setScanning] = useState(false);
  const [logs, setLogs] = useState([]);

  useEffect(()=>{ 
    return ()=>{
      // cleanup if component unmounts while scanning
      if(readerRef.current){
        readerRef.current.stop().catch(()=>{});
        try{ readerRef.current.clear(); }catch(e){}
        readerRef.current = null;
      }
    };
  }, []);

  async function startScan(){
    setScanning(true);
    try{
      const { Html5Qrcode } = await import('html5-qrcode');
      const html5Qr = new Html5Qrcode('reader');
      // start scanning
      await html5Qr.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: 250 },
        async (decodedText, decodedResult) => {
          // decodedText expected to be JSON with guest data + eventId
          try{
            const data = JSON.parse(decodedText);
            // send decoded data to backend to try to match saved guest
            const res = await fetch(`${API}/scan`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ qrData: data })
            });
            const json = await res.json();
            // add to logs (most recent first)
            setLogs(l=>[ { ok: true, payload: json, time: new Date().toISOString() }, ...l ]);
          }catch(e){
            setLogs(l=>[ { ok: false, error: 'Invalid QR data', raw: decodedText, time: new Date().toISOString() }, ...l ]);
          }
        },
        // (errorMessage) => {
        //   // scan failure callback - ignore or log if needed
        // }
      );
      readerRef.current = html5Qr;
    }catch(e){
      console.error(e);
      alert('Scanner library failed to load or camera is blocked');
      setScanning(false);
    }
  }

  async function stopScan(){
    setScanning(false);
    if(readerRef.current){
      try{
        await readerRef.current.stop();
        readerRef.current.clear();
      }catch(e){}
      readerRef.current = null;
    }
  }

  return (
    <div className="scanner_container">
      <h2>Scan QR Code</h2>
      <div className="scanner_card">
        <div id="reader"></div>
        <div style={{ marginTop: 12 }}>
          {!scanning ? <button onClick={startScan}>Start Scan</button> : <button onClick={stopScan}>Stop Scan</button>}
        </div>

        <div style={{ marginTop: 12 }}>
          <h4>Recent scans</h4>
          <ul>
            {logs.map((l,i)=>(
              <li key={i} style={{ marginBottom: 12 }}>
                { !l.ok ? (
                  <div>
                    <div style={{ color: '#d9534f' }}>{l.error}</div>
                    <div className="muted">{l.raw}</div>
                    <div className="muted">{new Date(l.time).toLocaleString()}</div>
                  </div>
                ) : (
                  <div>
                    <div><strong>Event:</strong> {l.payload.event}</div>
                    <div><strong>Guest name:</strong> {l.payload.guest?.name}</div>
                    <div className="muted">{l.payload.venue} • {l.payload.date} {l.payload.time}</div>
                    <div className="muted">{JSON.stringify(l.payload.guest)}</div>
                    <div className="muted">{new Date(l.time).toLocaleString()}</div>
                  </div>
                )}
              </li>
            ))}
            {logs.length === 0 && <div className="muted">No scans yet</div>}
          </ul>
        </div>
      </div>
    </div>
  );
}
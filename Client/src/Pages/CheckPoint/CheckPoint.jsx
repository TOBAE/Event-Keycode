import { useState, useRef, useEffect } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";
import './CheckPoint.css'


const CheckPoint = () => {
  const [scannedData, setScannedData] = useState(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const codeReader = new BrowserMultiFormatReader();

    codeReader.decodeFromVideoDevice(null, videoRef.current, (result, err) => {
        if (result) {
          setScannedData(JSON.parse(result.text)); // Parse scanned JSON data
        }
    }).catch((err) => console.error(err));

    // return () => {
    //   codeReader.reset();
    // };
  }, []);


  return (
    <div className='checkpoint_container'>
      <h2>Scan QR Code</h2>
      <div className="checkpoint_wrap">
      <div className="barcode">
        <video ref={videoRef} />
      </div>

      <div className="check_box">
        {scannedData && (

          <div className="info_box">
            <div className="info_text">
              <h5>name:</h5>
              <p id='guest_name'>{scannedData.name}</p>
            </div>

            <div className="info_text">
              <h5>email:</h5>
              <p id='guest_email'>{scannedData.email}</p>
            </div>

            <div className="info_text">
              <h5>occupation:</h5>
              <p id='guest_occupation'>{scannedData.occupation}</p>
            </div>

            <div className="info_text">
              <h5>gender:</h5>
              <p id='guest_gender'>{scannedData.gender}</p>
            </div>

            <div className="info_text">
              <h5>race:</h5>
              <p id='guest_race'>{scannedData.race}</p>
            </div>

          </div>
        )}

      </div>
    </div>
    </div>
  )
}

export default CheckPoint


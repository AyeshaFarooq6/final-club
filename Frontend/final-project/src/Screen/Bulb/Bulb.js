import React, { useState } from 'react';
import '../../App.css'
import { Button } from 'react-bootstrap';
import turnOnImg from '../../assests/images/turnon/image_fd7564c1.jpg';
import turnOffImg from '../../assests/images/turnoff/image_d1094e64.jpg';

const Bulb = () => {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="text-center p-4">
       <img
        src={isOn ? turnOnImg : turnOffImg}
        alt="Bulb"
        style={{ width: '120px', display: 'block', margin: '0 auto 15px' }}
      />
      <Button variant="success" className="me-2" onClick={() => setIsOn(true)}>
        Turn On
      </Button>

      <Button variant="danger" onClick={() => setIsOn(false)}>
        Turn Off
      </Button>
    </div>
  );
};

export default Bulb;
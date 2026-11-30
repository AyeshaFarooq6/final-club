import React, { useState } from 'react';
import { Button, Spinner } from 'react-bootstrap';

export default function Myhome() {
  const [loading, setloading] = useState(true);

  const handleButtonClick = () => {
    alert("click me");
  };

  return (
    <div>
      <h1>Admission Form</h1>
      <input type="text" placeholder="First Name" /><br /><br />
      <input type="text" placeholder="Last Name" /><br /><br />
      <input type="email" placeholder="Email" /><br /><br />
      <input type="password" placeholder="Password" /><br /><br />

      <button onClick={handleButtonClick}>
        Submit Form
      </button>

      <Button variant="secondary">Click me</Button>

      {/* Ternary operator: condition ? true : false */}
      {loading ? (
        <Spinner animation="border" />
      ) : (
        <Button className="btn btn-primary" onClick={() => setloading(true)}>
          click me
        </Button>
      )}
    </div>
  );
}
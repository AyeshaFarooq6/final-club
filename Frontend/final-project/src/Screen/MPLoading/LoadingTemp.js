import React, { useState } from 'react';
import { Button, Spinner, Container, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function Loading() {
  // Active button ka number track karne ke liye state
  const [activeBtn, setActiveBtn] = useState(null);

  return (
    
    // Horizontal Gap/Padding ke liye container pe px-4 diya hai
    <Container className="p-0 m-0" style={{ maxWidth: '300px' }}> 
      {/* Button 1 */}
      <Row className="align-items-center mb-3">
        <Col className="pe-2">
          <Button variant="primary" className="w-100 py-2" onClick={() => setActiveBtn(1)}>
            button1
          </Button>
        </Col>
        <Col xs="auto" style={{ width: '40px' }}>
          {activeBtn === 1 ? <Spinner animation="border" variant="dark" size="sm" /> : null}
        </Col>
      </Row>

      {/* Button 2 */}
      <Row className="align-items-center mb-3">
        <Col className="pe-2">
          <Button variant="primary" className="w-100 py-2" onClick={() => setActiveBtn(2)}>
            button2
          </Button>
        </Col>
        <Col xs="auto" style={{ width: '40px' }}>
          {activeBtn === 2 ? <Spinner animation="border" variant="dark" size="sm" /> : null}
        </Col>
      </Row>

      {/* Button 3 */}
      <Row className="align-items-center mb-3">
        <Col className="pe-2">
          <Button variant="primary" className="w-100 py-2" onClick={() => setActiveBtn(3)}>
            button3
          </Button>
        </Col>
        <Col xs="auto" style={{ width: '40px' }}>
          {activeBtn === 3 ? <Spinner animation="border" variant="dark" size="sm" /> : null}
        </Col>
      </Row>

      {/* Button 4 */}
      <Row className="align-items-center mb-3">
        <Col className="pe-2">
          <Button variant="primary" className="w-100 py-2" onClick={() => setActiveBtn(4)}>
            button4
          </Button>
        </Col>
        <Col xs="auto" style={{ width: '40px' }}>
          {activeBtn === 4 ? <Spinner animation="border" variant="dark" size="sm" /> : null}
        </Col>
      </Row>

      {/* Button 5 */}
      <Row className="align-items-center mb-3">
        <Col className="pe-2">
          <Button variant="primary" className="w-100 py-2" onClick={() => setActiveBtn(5)}>
            button5
          </Button>
        </Col>
        <Col xs="auto" style={{ width: '40px' }}>
          {activeBtn === 5 ? <Spinner animation="border" variant="dark" size="sm" /> : null}
        </Col>
      </Row>

      {/* Button 6 */}
      <Row className="align-items-center mb-3">
        <Col className="pe-2">
          <Button variant="primary" className="w-100 py-2" onClick={() => setActiveBtn(6)}>
            button6
          </Button>
        </Col>
        <Col xs="auto" style={{ width: '40px' }}>
          {activeBtn === 6 ? <Spinner animation="border" variant="dark" size="sm" /> : null}
        </Col>
      </Row>

      {/* Button 7 */}
      <Row className="align-items-center mb-3">
        <Col className="pe-2">
          <Button variant="primary" className="w-100 py-2" onClick={() => setActiveBtn(7)}>
            button7
          </Button>
        </Col>
        <Col xs="auto" style={{ width: '40px' }}>
          {activeBtn === 7 ? <Spinner animation="border" variant="dark" size="sm" /> : null}
        </Col>
      </Row>

      {/* Button 8 */}
      <Row className="align-items-center mb-3">
        <Col className="pe-2">
          <Button variant="primary" className="w-100 py-2" onClick={() => setActiveBtn(8)}>
            button8
          </Button>
        </Col>
        <Col xs="auto" style={{ width: '40px' }}>
          {activeBtn === 8 ? <Spinner animation="border" variant="dark" size="sm" /> : null}
        </Col>
      </Row>

      {/* Button 9 */}
      <Row className="align-items-center mb-3">
        <Col className="pe-2">
          <Button variant="primary" className="w-100 py-2" onClick={() => setActiveBtn(9)}>
            button9
          </Button>
        </Col>
        <Col xs="auto" style={{ width: '40px' }}>
          {activeBtn === 9 ? <Spinner animation="border" variant="dark" size="sm" /> : null}
        </Col>
      </Row>

      {/* Button 10 */}
      <Row className="align-items-center mb-3">
        <Col className="pe-2">
          <Button variant="primary" className="w-100 py-2" onClick={() => setActiveBtn(10)}>
            button10
          </Button>
        </Col>
        <Col xs="auto" style={{ width: '40px' }}>
          {activeBtn === 10 ? <Spinner animation="border" variant="dark" size="sm" /> : null}
        </Col>
      </Row>

    </Container>
  );
}

export default Loading;
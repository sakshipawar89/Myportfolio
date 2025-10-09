import React from 'react';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import './Project.css';

// Importing images
import smartqueue from 'E:/myportfolioapp/myportfolio/src/components/smartqueue.png';
import Food from 'E:/myportfolioapp/myportfolio/src/components/Food.jpg';
import artgallery from 'E:/myportfolioapp/myportfolio/src/components/art gallery.png';

function Project() {
  return (
    <>
      <h1 className='text-center maintext1'>PROJECTS</h1>

      <Row className='m-2 d-flex justify-content-center py-5'>
        {/* Art Gallery Website */}
        <Col lg={4} sm={12} md={6} className='d-flex justify-content-center'>
          <Card className="text-white bg-dark projectcard mb-4">
            <Card.Img src={artgallery} alt="Art Gallery Website" className='imgofproj img-fluid' />
            <Card.Body>
              <Card.Title className="text-center">Art Studio Website</Card.Title>
              <div className="text-center">
                <Button
                  variant="outline-light"
                  className="m-2"
                  onClick={() =>
                    window.open(
                      'https://www.linkedin.com/posts/sakshi-pawar-bb8a0727b_internshipexperience-artstudiowebsite-webdevelopment-activity-7279486989454725121-5TCY',
                      '_blank'
                    )
                  }
                >
                  Learn More
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Smart Queue Website */}
        <Col lg={4} sm={12} md={6} className='d-flex justify-content-center'>
          <Card className="text-white bg-dark projectcard mb-4">
            <Card.Img src={smartqueue} alt="Smart Queue" className='imgofproj' />
            <Card.Body>
              <Card.Title className="text-center">Smart Queue (HTML CSS)</Card.Title>
              <div className="text-center">
                <Button
                  variant="outline-light"
                  className="m-2"
                  onClick={() => window.open('https://smartqueuemanagement.netlify.app/', '_blank')}
                >
                  Learn More
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* UI From Figma */}
        <Col lg={4} sm={12} md={6} className='d-flex justify-content-center'>
          <Card className="text-white bg-dark projectcard mb-4">
            <Card.Img src={Food} alt="UI From Figma" className='imgofproj' />
            <Card.Body>
              <Card.Title className="text-center">UI From Figma</Card.Title>
              <div className="text-center">
                <Button
                  variant="outline-light"
                  className="m-2"
                  onClick={() =>
                    window.open(
                      'https://www.linkedin.com/posts/sakshi-pawar-bb8a0727b_reactjs-uiux-webdesign-activity-7318143106342649856-E858',
                      '_blank'
                    )
                  }
                >
                  Learn More
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Experience Section */}
      <h1 className='text-center maintext1 py-3'>Experience</h1>

      <Row className='m-4 d-flex justify-content-center align-items-stretch gap-4'>
        {/* Experience 1 */}
        <Col lg={5} md={6} sm={12} className='d-flex justify-content-center'>
          <Card className='cardexp shadow-lg p-3 mb-4 bg-dark rounded w-100'>
            <h3 className='experience text-center mt-3 py-2 text-light'>
              Sumago Infotech Private Ltd
            </h3>
            <Card.Body>
              <Card.Title className='text-center fw-semibold'>
                MERN STACK DEVELOPER INTERN
              </Card.Title>
              <Card.Text className='text-center'>
                🗓 <strong>Duration:</strong> 6 Months<br />
                💻 <strong>Technologies:</strong> ReactJS, Node.js, MongoDB, Express<br />
                📍 <strong>Location:</strong> Pune, Maharashtra
              </Card.Text>
              <div className='text-center'>
                <Button
                  variant='outline-light's
                  onClick={() =>
                    window.open('https://www.linkedin.com/in/sakshi-pawar-bb8a0727b/details/experience/', '_blank')
                  }
                >
                  View on LinkedIn
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Experience 2 */}
        <Col lg={5} md={6} sm={12} className='d-flex justify-content-center'>
          <Card className='cardexp shadow-lg p-3 mb-4 bg-dark rounded w-100'>
            <h3 className='experience text-center mt-3 py-2 text-light'>
              Tech Sierra
            </h3>
            <Card.Body>
              <Card.Title className='text-center fw-semibold'>
               Software Developer Intern
              </Card.Title>
              <Card.Text className='text-center'>
                🗓 <strong>Duration:</strong> 3 Months<br />
                💻 <strong>Technologies:</strong>Zoho | Golang | Wordpress<br />
                📍 <strong>Location:</strong> Thane, Mumbai
              </Card.Text>
              <div className='text-center'>
                <Button
                  variant='outline-light'
                  onClick={() =>
                    window.open(
                      'https://www.linkedin.com/in/sakshi-pawar-bb8a0727b/details/experience/',
                      '_blank'
                    )
                  }
                >
                  View on LinkedIn
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
}

export default Project;

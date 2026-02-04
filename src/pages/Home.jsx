import { useNavigate } from 'react-router-dom';
import { Typography, Button } from '@mui/material';
import Typewriter from '../components/Typewriter';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const jobTitles = [
    'Software Engineer',
    'Web Developer',
    'Application Developer',
    'Full Stack Developer',
    'Backend Developer',
    'Frontend Developer'
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <Typography
                variant="h1"
                sx={{
                  color: '#FFFFFF',
                  fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
                  fontWeight: 700,
                  marginBottom: 2,
                  textAlign: 'center'
                }}
              >
                Hi, I'm Hardik Kumar
              </Typography>
              
              <Typography
                variant="h2"
                sx={{
                  color: '#FFFFFF',
                  fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' },
                  fontWeight: 500,
                  marginBottom: 3,
                  textAlign: 'center'
                }}
              >
                I'm a <Typewriter words={jobTitles} />
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#FFFFFF',
                  fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem' },
                  marginBottom: 4,
                  textAlign: 'center',
                  maxWidth: '800px',
                  margin: '0 auto',
                  marginBottom: 4,
                  lineHeight: 1.8
                }}
              >
                I'm a passionate student and developer who loves building innovative 
                solutions and exploring new technologies. I enjoy creating web applications 
                that make a difference and constantly learning new skills in the ever-evolving 
                world of software development.
              </Typography>

              <div style={{ textAlign: 'center' }}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={() => navigate('/contact')}
                  sx={{
                    backgroundColor: '#5BC0BE',
                    color: '#0B132B',
                    fontWeight: 600,
                    fontSize: '1.1rem',
                    padding: '12px 32px',
                    borderRadius: '8px',
                    textTransform: 'none',
                    '&:hover': {
                      backgroundColor: '#3A506B',
                      color: '#FFFFFF'
                    }
                  }}
                >
                  Get In Touch
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <Typography
                variant="h2"
                sx={{
                  color: '#0B132B',
                  fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                  fontWeight: 700,
                  marginBottom: 4,
                  textAlign: 'center'
                }}
              >
                About Me
              </Typography>

              <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                <Typography
                  variant="body1"
                  sx={{
                    color: '#1C2541',
                    fontSize: '1.1rem',
                    lineHeight: 1.8,
                    marginBottom: 3,
                    textAlign: 'justify'
                  }}
                >
                  I'm currently pursuing my degree in Computer Science, where I've developed 
                  a strong foundation in software engineering principles and modern development 
                  practices. My journey in tech started with curiosity about how things work, 
                  and has evolved into a passion for creating elegant solutions to complex problems.
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: '#1C2541',
                    fontSize: '1.1rem',
                    lineHeight: 1.8,
                    marginBottom: 3,
                    textAlign: 'justify'
                  }}
                >
                  I specialize in full-stack web development, with expertise in modern frameworks 
                  and technologies like React, Node.js, and various database systems. I'm particularly 
                  interested in building scalable applications, optimizing performance, and creating 
                  intuitive user experiences. Beyond coding, I enjoy collaborating with teams, 
                  contributing to open-source projects, and staying up-to-date with the latest 
                  industry trends.
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: '#1C2541',
                    fontSize: '1.1rem',
                    lineHeight: 1.8,
                    textAlign: 'justify'
                  }}
                >
                  My goal is to leverage technology to create meaningful impact. Whether it's 
                  developing user-friendly applications, solving challenging technical problems, 
                  or learning new programming paradigms, I'm always eager to grow as a developer 
                  and contribute to innovative projects. I believe in writing clean, maintainable 
                  code and following best practices to deliver high-quality software solutions.
                </Typography>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

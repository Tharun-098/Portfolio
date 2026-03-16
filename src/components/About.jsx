const About = () => {
  return (
    <div className="wrap" id="about">
      <div className="ey rev">About Me</div>
      <h2 className="rev">
        Building products <span className="lt">people love</span>
      </h2>
      <div className="about-g">
        <div className="rev">
          
            <p>
I'm a <strong>Computer Science graduate</strong> and a fresher specialized in 
<strong>MERN Stack development</strong>. I enjoy building modern and responsive 
web applications using <strong>MongoDB, Express.js, React.js, and Node.js</strong>.
</p>
          <p>
I am capable of working as a <strong>Software Developer</strong> and enjoy 
solving problems, learning new technologies, and building practical 
applications. I am looking forward to contributing to a team where I can 
apply my skills and grow as a developer.
</p>
        </div>
        <div className="rev d2">
          <div
            style={{
              fontSize: "12px",
              fontWeight: "600",
              color: "var(--muted)",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              marginBottom: "14px",
            }}
          >
            Technologies
          </div>
          <div className="sk-grid">
            <div className="sk-pill">MongoDB</div>
            <div className="sk-pill">Express.js</div>
            <div className="sk-pill">React.js</div>
            <div className="sk-pill">Node.js</div>
            <div className="sk-pill">TypeScript</div>
            <div className="sk-pill">SQL</div>
            <div className="sk-pill">Java</div>
            <div className="sk-pill">Pyhon</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

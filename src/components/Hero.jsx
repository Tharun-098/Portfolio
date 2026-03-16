import { useEffect, useState } from "react";

const roles = ["Software Developer", "Full Stack Developer", "Frontend Developer"];

const Hero = () => {
    const [text, setText] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];

    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIdx + 1));
        setCharIdx(charIdx + 1);

        if (charIdx + 1 === current.length) {
          setDeleting(true);
        }
      } else {
        setText(current.slice(0, charIdx - 1));
        setCharIdx(charIdx - 1);

        if (charIdx - 1 === 0) {
          setDeleting(false);
          setRoleIdx((roleIdx + 1) % roles.length);
        }
      }
    }, deleting ?100 : 100);

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx]);
    return (
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <div className="hero">
        <div className="hero-profile">
          <div className="hero-badge">
            <div className="sdot"></div>
            Available for work
          </div>

          <h1>
            Tharun
            <br />
            <div className="typing-wrapper">
              <span className="typed-role" id="typedRole">{text}</span>
              <span className="typed-cursor"></span>
            </div>
            </h1>

          <p className="hero-desc">
            Computer Science graduate and aspiring <strong>Full Stack Developer</strong> 
passionate about building responsive web applications with React, Node.js, 
and modern JavaScript. Currently seeking an opportunity to begin my career 
and contribute to real-world projects.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn-fill">See My Work</a>
            <a href="#contact" className="btn-out">Get in Touch</a>
          </div>
        </div>
        {/*  
        <div className="hero-card">
          <div className="sub">Software Developer · Full Stack · Frontend</div>

          <div className="hdiv"></div>

          <div className="chip-row">
            <span className="chip">MongoDB</span>
            <span className="chip">Express</span>
            <span className="chip">React</span>
            <span className="chip">Node.js</span>
            <span className="chip">TypeScript</span>
            <span className="chip">Java</span>
            <span className="chip">Python</span>
            <span className="chip">SQL</span>
          </div>
        </div> */}
      </div>
    </div>
  );
}
export default Hero;

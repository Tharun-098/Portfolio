import emailjs from "@emailjs/browser";
import { useRef } from "react";

const Contact = () => {
const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_6rma3ar",
      "template_qzpwle8",
      form.current,
      "T8uNgMOlhdV32hV7O"
    )
    .then(() => {
      alert("Message Sent Successfully!");
    })
    .catch(() => {
      alert("Failed to send message");
    });

    e.target.reset();
  };

  return (
    <div className="wrap" id="contact">
  <div className="ey rev">Contact</div>
  <h2 className="rev">Let's work <span className="lt">together</span></h2>
  <div className="contact-g">
    <div className="cl rev">
      <h3>Open to new<br/>opportunities.</h3>
      <p>Have a project in mind or looking for a senior MERN developer? I'm currently available for freelance work and full-time roles. Let's chat.</p>
      <div className="clinks">
                <a href="mailto:tharun211388@gmail.com" className="clink">✉️ <span className="__cf_email__" data-cfemail="a6ccc9d4c2c7c8e6ccc9d4c2c7c8cac3c388c2c3d0">tharun211388@gmail.com</span></a>
        <a href="https://github.com/Tharun-098" className="clink" target="_blank">🐙 github.com/Tharun-098</a>
    <a href="https://www.linkedin.com/in/tharun-m-48388b239" className="clink" target="_blank">💼 linkedin.com/in/tharun-m-48388b239</a>
        <a href="../../public/Tharun_mern.pdf" className="clink" target="_blank" download="resume.pdf">📄 Download Resume (.pdf)</a>
      </div>
    </div>
    <div className="rev d2">
      <form className="form" ref={form} onSubmit={sendEmail}>
        <div className="frow">
          <div className="field"><label>Name</label><input type="text" placeholder="Your name" name="name"/></div>
          <div className="field"><label>Email</label><input type="email" placeholder="your@email.com" name="email"/></div>
        </div>
        <div className="field"><label>Subject</label><input type="text" placeholder="Project enquiry" name="subject"/></div>
        <div className="field"><label>Message</label><textarea placeholder="Tell me about your project..." name="message"></textarea></div>
        <button className="fsub" type="submit">Send Message →</button>
      </form>
    </div>
  </div>
</div>
)
}

export default Contact
   
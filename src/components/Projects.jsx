const Projects = () => {
  return (
<div class="wrap" id="projects">
  <div class="ey rev">Projects</div>
  <h2 class="rev">Selected <span class="lt">work</span></h2>
  <div class="proj-grid">
    <div class="proj-card">
      <div class="picon po">🛒</div>
      <div class="proj-title">Groceries E-Commerce Website</div>
      <div class="proj-desc">A MERN stack grocery e-commerce platform that allows users to browse products,
add items to cart, and complete purchases securely. Includes JWT authentication,
Stripe payment integration, and an admin dashboard for managing products and stock.</div>
      <div class="proj-tech"><span  class="ttag">React</span><span class="ttag">Node.js</span><span class="ttag">MongoDB</span><span class="ttag">JWT Authentication</span><span class="ttag">Stripe</span><span class="ttag">Express.js</span><span class="ttag">Cloudinary</span><span class="ttag">Email Js</span><span class="ttag">Multer</span></div>
      <div class="proj-links"><a href="https://groceries-teal.vercel.app" class="pl">Live Demo →</a><a href="https://github.com/Tharun-098/groceries-website" class="pl sec">GitHub →</a></div>
    </div>
    <div class="proj-card ">
      <div class="picon pb">💬</div>
      <div class="proj-title">Real-Time Chat Application</div>
      <div class="proj-desc">A real-time chat application that allows users to register, log in, and
communicate instantly through a responsive messaging interface. Implements
WebSocket-based messaging for live message delivery and supports persistent
conversations across sessions.</div>
      <div class="proj-tech"><span class="ttag">Socket.io</span><span class="ttag">Express</span><span class="ttag">MongoDB</span><span class="ttag">Node.js</span><span class="ttag">React</span><span class="ttag">Tailwind</span></div>
      <div class="proj-links"><a href="https://real-chat-app-eosin.vercel.app" class="pl">Demo →</a><a href="https://github.com/Tharun-098/chat-app" class="pl sec">Code →</a></div>
    </div>
    <div class="proj-card">
      <div class="picon pg">❤️</div>
      <div class="proj-title">ECG Arrythmia Detection</div>
      <div class="proj-desc">A full-stack web application powered by deep learning to predict and classify ECG arrhythmia conditions from uploaded ECG images. Users receive real-time predictions and automatically generated medical-style reports via email.</div>
      <div class="proj-tech"><span class="ttag">React</span><span class="ttag">Django</span><span class="ttag">Firebase</span><span class="ttag">FastApi</span><span class="ttag">Numpy/pandas</span><span class="ttag">TensorFlow/Keras</span><span class="ttag">CNN/LSTM</span></div>
      <div class="proj-links"><a href="https://ecg-classification-main.vercel.app/" class="pl">Demo →</a><a href="https://github.com/Tharun-098/ECG_Classification-main" class="pl sec">Code →</a></div>
    </div>
    <div class="proj-card">
      <div class="picon pg">🔐</div>
      <div class="proj-title">Password Reset System with Email OTP Verification</div>
      <div class="proj-desc">A password reset system that allows users to securely update their
password using email-based OTP verification. Implements a complete
forgot-password flow with OTP validation and secure password update.</div>
      <div class="proj-tech">
  <span class="ttag">React</span>
  <span class="ttag">React Router</span>
  <span class="ttag">Axios</span>
  <span class="ttag">Tailwind CSS</span>
  <span class="ttag">Node.js</span>
  <span class="ttag">Express</span>
  <span class="ttag">MongoDB</span>
  <span class="ttag">JWT</span>
  <span class="ttag">Nodemailer</span>
  <span class="ttag">bcryptjs</span>
</div>
      <div class="proj-links"><a href="https://password-frontend-five.vercel.app/" class="pl">Demo →</a><a href="https://github.com/Tharun-098/password-reset-and-email-verification" class="pl sec">Code →</a></div>
    </div>
    <div class="proj-card">
      <div class="picon pp">📋</div>
      <div class="proj-title">Doctor Appointment Booking Platform</div>
      <div class="proj-desc">A MERN stack doctor appointment booking system where patients can schedule 
appointments and doctors can manage bookings through role-based dashboards. 
Includes JWT authentication, Google OAuth login, AI chatbot assistance, 
and secure payment tracking.</div>
      <div class="proj-tech">
  <span class="ttag">React</span>
  <span class="ttag">Node.js</span>
  <span class="ttag">Express</span>
  <span class="ttag">MongoDB</span>
  <span class="ttag">JWT</span>
  <span class="ttag">Google OAuth</span>
  <span class="ttag">Stripe</span>
  <span class="ttag">Cloudinary</span>
  <span class="ttag">Websocket</span>
  <span class="ttag">Open AI</span>
  <span class="ttag">Node-cron</span>
  <span class="ttag">Chart Js</span>
  <span class="ttag">Framer Motion</span>
</div>
      <div class="proj-links"><a href="https://booking-app-thhd.vercel.app" class="pl">Demo →</a><a href="https://github.com/Tharun-098/booking-app" class="pl sec">Code →</a></div>
    </div>
  </div>
</div>
)
}

export default Projects
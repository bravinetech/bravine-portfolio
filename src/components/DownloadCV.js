import React from 'react';
import { FiDownload } from 'react-icons/fi';

const DownloadCV = () => {
  const handleDownloadCV = () => {
    const cvContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Bravine Ochieng - CV</title>
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            font-family: 'Segoe UI', 'Poppins', Arial, sans-serif;
            max-width: 900px;
            margin: 0 auto;
            padding: 40px;
            line-height: 1.6;
            background: #f5f7fa;
            color: #333;
          }
          
          .cv-container {
            background: white;
            border-radius: 20px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
            overflow: hidden;
          }
          
          .cv-header {
            background: linear-gradient(135deg, #1e3c72, #2a5298);
            color: white;
            padding: 40px;
            text-align: center;
          }
          
          .cv-header h1 {
            font-size: 2.5rem;
            margin-bottom: 10px;
          }
          
          .cv-header p {
            font-size: 1.1rem;
            opacity: 0.9;
            font-weight: 500;
          }
          
          .contact-info {
            display: flex;
            justify-content: center;
            gap: 30px;
            flex-wrap: wrap;
            margin-top: 20px;
            font-size: 0.9rem;
          }
          
          .contact-info span {
            display: inline-flex;
            align-items: center;
            gap: 8px;
          }
          
          .cv-body {
            padding: 40px;
          }
          
          .section {
            margin-bottom: 30px;
          }
          
          .section-title {
            font-size: 1.5rem;
            color: #1e3c72;
            border-bottom: 3px solid #1e3c72;
            padding-bottom: 8px;
            margin-bottom: 20px;
            font-weight: 700;
          }
          
          .education-item, .experience-item, .project-item {
            margin-bottom: 25px;
          }
          
          .item-title {
            font-size: 1.2rem;
            font-weight: bold;
            color: #2a5298;
            margin-bottom: 5px;
          }
          
          .item-subtitle {
            font-weight: 600;
            color: #1e3c72;
            margin-bottom: 5px;
          }
          
          .item-date {
            color: #777;
            font-size: 0.85rem;
            margin-bottom: 10px;
          }
          
          .item-description {
            color: #555;
            margin-top: 5px;
          }
          
          .item-description ul {
            padding-left: 20px;
            margin-top: 5px;
          }
          
          .item-description li {
            margin-bottom: 5px;
          }
          
          .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 20px;
            margin-top: 15px;
          }
          
          .skill-cat {
            background: #f8f9fa;
            padding: 15px;
            border-radius: 10px;
            border-left: 4px solid #1e3c72;
          }
          
          .skill-cat h4 {
            color: #1e3c72;
            margin-bottom: 8px;
            font-size: 1rem;
          }
          
          .skill-cat p {
            font-size: 0.85rem;
            color: #555;
            line-height: 1.4;
          }
          
          .footer {
            text-align: center;
            padding: 20px;
            background: #f8f9fa;
            color: #999;
            font-size: 0.85rem;
            border-top: 1px solid #e0e0e0;
          }
          
          @media print {
            body {
              padding: 0;
              background: white;
            }
            .cv-container {
              box-shadow: none;
            }
          }
        </style>
      </head>
      <body>
        <div class="cv-container">
          <div class="cv-header">
            <h1>Bravine Ochieng</h1>
            <p>IT Assistant | IT Technician | Software Developer | Cybersecurity Enthusiast</p>
            <div class="contact-info">
              <span>📧 vinicious40@gmail.com</span>
              <span>📱 +254796170980</span>
              <span>📍 Nairobi, Kenya</span>
            </div>
          </div>
          
          <div class="cv-body">
            <!-- Professional Summary -->
            <div class="section">
              <h2 class="section-title">Professional Summary</h2>
              <p>Passionate Information Technology professional and Bachelor of Science in Information Technology student at Kirinyaga University, dedicated to building innovative software solutions, providing reliable IT support, and exploring artificial intelligence and cybersecurity. Skillfully transforming ideas into innovative, secure, and user-focused digital experiences.</p>
            </div>
            
            <!-- Education -->
            <div class="section">
              <h2 class="section-title">Education</h2>
              <div class="education-item">
                <div class="item-title">Bachelor of Science in Information Technology</div>
                <div class="item-subtitle">Kirinyaga University, Kenya</div>
                <div class="item-date">Ongoing</div>
              </div>
            </div>
            
            <!-- Core Projects -->
            <div class="section">
              <h2 class="section-title">Core Projects</h2>
              
              <div class="project-item">
                <div class="item-title">1. AI Personalized Learning System</div>
                <div class="item-subtitle">Python, Flask, MySQL, HTML, CSS, JavaScript</div>
                <div class="item-description">
                  Designed and developed an AI-powered learning platform that personalizes educational content and quizzes based on each student's learning progress, improving engagement and performance.
                </div>
              </div>
              
              <div class="project-item">
                <div class="item-title">2. School Management Website</div>
                <div class="item-subtitle">React, Tailwind CSS, JavaScript</div>
                <div class="item-description">
                  Built a responsive school website for Kerugoya Municipality Boarding School featuring admissions, academics, revision papers, past papers, and contact information.
                </div>
              </div>
              
              <div class="project-item">
                <div class="item-title">3. Bus Booking System</div>
                <div class="item-subtitle">HTML, CSS, JavaScript</div>
                <div class="item-description">
                  Developed a web-based bus booking platform that enables users to search routes, book seats, and manage reservations through an intuitive interface.
                </div>
              </div>
              
              <div class="project-item">
                <div class="item-title">4. Fingerprint Authentication System</div>
                <div class="item-subtitle">C#, .NET Framework</div>
                <div class="item-description">
                  Created a secure biometric login application using C# and .NET that authenticates users through fingerprint recognition for enhanced system security.
                </div>
              </div>
              
              <div class="project-item">
                <div class="item-title">5. WhatsApp Automation Bot</div>
                <div class="item-subtitle">Node.js, JavaScript, WhatsApp API</div>
                <div class="item-description">
                  Developed a WhatsApp bot capable of automating responses and executing custom commands, streamlining communication and repetitive tasks.
                </div>
              </div>
            </div>

            <!-- Technical Skills -->
            <div class="section">
              <h2 class="section-title">Technical Skills</h2>
              <div class="skills-grid">
                <div class="skill-cat">
                  <h4>Frontend</h4>
                  <p>React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS</p>
                </div>
                <div class="skill-cat">
                  <h4>Backend & Database</h4>
                  <p>Python (Flask), C#, Java, Node.js, MySQL, SQL</p>
                </div>
                <div class="skill-cat">
                  <h4>Networking & IT</h4>
                  <p>Windows Server, Linux, Cisco Packet Tracer, Computer Hardware & Maintenance, Network Troubleshooting, Printer Configuration</p>
                </div>
                <div class="skill-cat">
                  <h4>Cybersecurity</h4>
                  <p>Network Security Fundamentals, Secure Authentication, System Hardening (basic), Cybersecurity Fundamentals</p>
                </div>
                <div class="skill-cat">
                  <h4>Tools & Platforms</h4>
                  <p>Git, GitHub, VS Code, Visual Studio, Vite, EmailJS</p>
                </div>
                <div class="skill-cat">
                  <h4>Currently Learning</h4>
                  <p>Artificial Intelligence (AI), Cloud Computing, Advanced Cybersecurity, Machine Learning</p>
                </div>
              </div>
            </div>
            
            <!-- Availability -->
            <div class="section">
              <h2 class="section-title">Availability</h2>
              <p>Open to internship, part-time, full-time, remote, and project-based opportunities in IT and Software Engineering.</p>
            </div>
          </div>
          
          <div class="footer">
            <p>© ${new Date().getFullYear()} Bravine Ochieng | Professional CV</p>
          </div>
        </div>
      </body>
      </html>
    `;
    
    const blob = new Blob([cvContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Bravine_Ochieng_CV.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <button className="download-cv-btn" onClick={handleDownloadCV}>
      <FiDownload className="btn-icon" />
      Download CV
    </button>
  );
};

export default DownloadCV;

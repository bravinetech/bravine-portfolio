import React from 'react';
import { FiDownload } from 'react-icons/fi';

const DownloadCV = () => {
  const handleDownloadCV = () => {
    const cvContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Bravin Ochieng - CV</title>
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
            background: linear-gradient(135deg, #667eea, #764ba2);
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
            color: #667eea;
            border-bottom: 3px solid #667eea;
            padding-bottom: 8px;
            margin-bottom: 20px;
          }
          
          .education-item, .experience-item {
            margin-bottom: 25px;
          }
          
          .item-title {
            font-size: 1.2rem;
            font-weight: bold;
            color: #764ba2;
            margin-bottom: 5px;
          }
          
          .item-subtitle {
            font-weight: 600;
            color: #667eea;
            margin-bottom: 5px;
          }
          
          .item-date {
            color: #999;
            font-size: 0.85rem;
            margin-bottom: 10px;
          }
          
          .item-description {
            color: #555;
            margin-top: 10px;
          }
          
          .item-description ul {
            padding-left: 20px;
            margin-top: 5px;
          }
          
          .item-description li {
            margin-bottom: 5px;
          }
          
          .strengths-list {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 10px;
          }
          
          .strength-tag {
            background: linear-gradient(135deg, #667eea20, #764ba220);
            color: #667eea;
            padding: 5px 15px;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 500;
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
            <h1>Bravin Ochieng</h1>
            <div class="contact-info">
              <span>📧 vinicious40@gmail.com</span>
              <span>📱 +254796170980</span>
              <span>📍 Kenya</span>
            </div>
          </div>
          
          <div class="cv-body">
            <!-- Professional Summary -->
            <div class="section">
              <h2 class="section-title">Professional Summary</h2>
              <p>Analytical and detail-oriented Systems Design specialist, AI trainer, tutor, and professional writer with strong technical, research, and communication skills. Experienced in conversational AI evaluation, structured dialogue creation, and technical documentation. Skilled at identifying system weaknesses, adapting to changing requirements, and delivering clear, high-quality written and analytical work. Open to project-based AI testing, dialogue design, and evaluation roles.</p>
            </div>
            
            <!-- Education -->
            <div class="section">
              <h2 class="section-title">Education</h2>
              
              <div class="education-item">
                <div class="item-title">Master of Science in Systems Design</div>
                <div class="item-subtitle">United States International University (USIU), Kenya</div>
                <div class="item-date">2021 - 2024</div>
              </div>
              
              <div class="education-item">
                <div class="item-title">Bachelor's Degree in Information Technology</div>
                <div class="item-subtitle">United States International University (USIU), Kenya</div>
                <div class="item-date">2016 - 2020</div>
              </div>
            </div>
            
            <!-- Professional Experience -->
            <div class="section">
              <h2 class="section-title">Professional Experience</h2>
              
              <div class="experience-item">
                <div class="item-title">Freelance Writer</div>
                <div class="item-subtitle">Remote (Global Clients)</div>
                <div class="item-description">
                  <ul>
                    <li>Produced academic, technical, and creative content for international clients</li>
                    <li>Adjusted tone and structure based on audience and project goals</li>
                    <li>Consistently met deadlines while maintaining quality and originality</li>
                  </ul>
                </div>
              </div>
              
              <div class="experience-item">
                <div class="item-title">University Tutor</div>
                <div class="item-subtitle">Part-Time</div>
                <div class="item-description">
                  <ul>
                    <li>Tutored undergraduate students in IT, systems analysis, and research methods</li>
                    <li>Assisted with academic writing, documentation, and project supervision</li>
                    <li>Simplified complex technical concepts into clear, understandable lessons</li>
                  </ul>
                </div>
              </div>
              
              <div class="experience-item">
                <div class="item-title">AI Trainer / Data Annotator</div>
                <div class="item-subtitle">Remote</div>
                <div class="item-description">
                  <ul>
                    <li>Evaluated and improved AI model responses using structured guidelines and rubrics</li>
                    <li>Detected inconsistencies, logical gaps, and conversational weaknesses</li>
                    <li>Documented findings clearly and contributed to model quality improvement</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <!-- Additional Strengths -->
            <div class="section">
              <h2 class="section-title">Additional Strengths</h2>
              <div class="strengths-list">
                <span class="strength-tag">Strong analytical and storytelling ability</span>
                <span class="strength-tag">High attention to detail and consistency</span>
                <span class="strength-tag">Ability to work with structured rubrics and guidelines</span>
                <span class="strength-tag">Clear written and verbal communication</span>
                <span class="strength-tag">Adaptability to evolving project requirements</span>
              </div>
            </div>
            
            <!-- English Proficiency -->
            <div class="section">
              <h2 class="section-title">English Proficiency</h2>
              <p><strong>Level:</strong> C2 - Fluent / Professional Proficiency</p>
              <div class="item-description">
                <ul>
                  <li>Advanced reading, writing, listening, and speaking ability</li>
                  <li>Comfortable producing professional reports, creative content, and complex multi-turn conversations in English</li>
                </ul>
              </div>
            </div>
            
            <!-- Availability -->
            <div class="section">
              <h2 class="section-title">Availability</h2>
              <p>Open to part-time, remote, and project-based opportunities.</p>
            </div>
          </div>
          
          <div class="footer">
            <p>© ${new Date().getFullYear()} Bravin Ochieng | Professional CV</p>
          </div>
        </div>
      </body>
      </html>
    `;
    
    const blob = new Blob([cvContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Bravin_Ochieng_CV.html';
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
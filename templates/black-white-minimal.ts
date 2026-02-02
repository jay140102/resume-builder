import { Resume } from '../types/resume';
import { formatATSDate } from '../utils/atsRules';

export const generateBlackWhiteMinimalTemplate = (resume: Resume): string => {
  const { personalInfo, education, experience, projects, skills, certifications } = resume;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${personalInfo.fullName} - Resume</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: Arial, sans-serif;
      font-size: 10pt;
      line-height: 1.4;
      color: #2d3748;
      display: flex;
      max-width: 850px;
      margin: 0 auto;
    }
    
    .sidebar {
      width: 35%;
      background-color: #2d3748;
      color: #fff;
      padding: 40px 20px;
    }
    
    .main-content {
      width: 65%;
      background-color: #e2e8f0;
      padding: 40px 30px;
    }
    
    .profile-photo {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      border: 4px solid #fff;
      margin: 0 auto 20px;
      background-color: #4a5568;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 48px;
      font-weight: bold;
      overflow: hidden;
    }
    
    .profile-photo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .sidebar h1 {
      font-size: 11pt;
      font-weight: bold;
      text-transform: uppercase;
      margin-bottom: 15px;
      letter-spacing: 1px;
      border-bottom: 2px solid #4a5568;
      padding-bottom: 8px;
    }
    
    .sidebar-section {
      margin-bottom: 25px;
    }
    
    .contact-item {
      margin-bottom: 10px;
      font-size: 9pt;
      line-height: 1.5;
      word-wrap: break-word;
    }
    
    .contact-icon {
      display: inline-block;
      width: 16px;
      margin-right: 8px;
    }
    
    .skill-item {
      margin-bottom: 8px;
      font-size: 9pt;
    }
    
    .skill-bullet {
      margin-right: 8px;
    }
    
    .language-item {
      margin-bottom: 6px;
      font-size: 9pt;
    }
    
    .main-content h1 {
      font-size: 24pt;
      font-weight: bold;
      color: #2d3748;
      margin-bottom: 5px;
      text-transform: uppercase;
      letter-spacing: 2px;
    }
    
    .job-title {
      font-size: 12pt;
      color: #4a5568;
      margin-bottom: 20px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .main-content h2 {
      font-size: 13pt;
      font-weight: bold;
      color: #2d3748;
      margin-top: 20px;
      margin-bottom: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
      border-bottom: 2px solid #2d3748;
      padding-bottom: 5px;
    }
    
    .section-entry {
      margin-bottom: 15px;
    }
    
    .entry-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 5px;
    }
    
    .entry-title {
      font-weight: bold;
      font-size: 11pt;
      color: #2d3748;
    }
    
    .entry-date {
      font-size: 9pt;
      color: #4a5568;
      font-style: italic;
    }
    
    .entry-subtitle {
      font-size: 10pt;
      color: #4a5568;
      margin-bottom: 5px;
    }
    
    .entry-description {
      font-size: 9pt;
      color: #2d3748;
      line-height: 1.5;
      margin-bottom: 5px;
    }
    
    ul {
      margin-left: 18px;
      margin-top: 5px;
    }
    
    li {
      margin-bottom: 4px;
      font-size: 9pt;
      line-height: 1.4;
    }
    
    .tech-stack {
      font-size: 9pt;
      color: #4a5568;
      margin-top: 5px;
    }
    
    .summary-text {
      font-size: 10pt;
      line-height: 1.6;
      color: #2d3748;
      text-align: justify;
    }
  </style>
</head>
<body>
  <div class="sidebar">
    <div class="profile-photo">
      ${personalInfo.photo
      ? `<img src="${personalInfo.photo}" alt="${personalInfo.fullName}" />`
      : personalInfo.fullName.charAt(0).toUpperCase()
    }
    </div>
    
    <div class="sidebar-section">
      <h1>Contact</h1>
      ${personalInfo.phone ? `<div class="contact-item">📞 ${personalInfo.phone}</div>` : ''}
      ${personalInfo.email ? `<div class="contact-item">✉️ ${personalInfo.email}</div>` : ''}
      ${personalInfo.location ? `<div class="contact-item">📍 ${personalInfo.location}</div>` : ''}
      ${personalInfo.linkedin ? `<div class="contact-item">🔗 ${personalInfo.linkedin}</div>` : ''}
      ${personalInfo.portfolio ? `<div class="contact-item">🌐 ${personalInfo.portfolio}</div>` : ''}
    </div>
    
    ${skills.length > 0 ? `
    <div class="sidebar-section">
      <h1>Skills</h1>
      ${skills.map(skill => `
        <div style="margin-bottom: 12px;">
          <div style="font-weight: bold; margin-bottom: 6px; font-size: 10pt;">${skill.category}</div>
          ${skill.items.map(item => `<div class="skill-item"><span class="skill-bullet">•</span>${item}</div>`).join('')}
        </div>
      `).join('')}
    </div>
    ` : ''}
    
    ${certifications.length > 0 ? `
    <div class="sidebar-section">
      <h1>Certifications</h1>
      ${certifications.map(cert => `
        <div style="margin-bottom: 10px;">
          <div style="font-weight: bold; font-size: 9pt; margin-bottom: 3px;">${cert.name}</div>
          <div style="font-size: 8pt; color: #cbd5e0;">${cert.issuer}</div>
          <div style="font-size: 8pt; color: #cbd5e0;">${formatATSDate(cert.date)}</div>
        </div>
      `).join('')}
    </div>
    ` : ''}
  </div>
  
  <div class="main-content">
    <h1>${personalInfo.fullName}</h1>
    <div class="job-title">Full Stack Developer</div>
    
    ${personalInfo.summary ? `
    <div style="margin-bottom: 20px;">
      <h2>Professional Profile</h2>
      <p class="summary-text">${personalInfo.summary}</p>
    </div>
    ` : ''}
    
    ${experience.length > 0 ? `
    <div>
      <h2>Work Experience</h2>
      ${experience.map(exp => `
        <div class="section-entry">
          <div class="entry-header">
            <div class="entry-title">${exp.position}</div>
            <div class="entry-date">${formatATSDate(exp.startDate)} - ${exp.current ? 'Present' : formatATSDate(exp.endDate)}</div>
          </div>
          <div class="entry-subtitle">${exp.company}, ${exp.location}</div>
          ${exp.responsibilities.length > 0 ? `
            <ul>
              ${exp.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
            </ul>
          ` : ''}
        </div>
      `).join('')}
    </div>
    ` : ''}
    
    ${projects.length > 0 ? `
    <div>
      <h2>Personal Projects</h2>
      ${projects.map(proj => `
        <div class="section-entry">
          <div class="entry-title">${proj.title}</div>
          <p class="entry-description">${proj.description}</p>
          ${proj.technologies.length > 0 ? `<div class="tech-stack"><strong>Technologies:</strong> ${proj.technologies.join(', ')}</div>` : ''}
          ${proj.link ? `<div class="tech-stack"><strong>Link:</strong> ${proj.link}</div>` : ''}
        </div>
      `).join('')}
    </div>
    ` : ''}
    
    ${education.length > 0 ? `
    <div>
      <h2>Education</h2>
      ${education.map(edu => `
        <div class="section-entry">
          <div class="entry-header">
            <div class="entry-title">${edu.institution}</div>
            <div class="entry-date">${formatATSDate(edu.startDate)} - ${formatATSDate(edu.endDate)}</div>
          </div>
          <div class="entry-subtitle">${edu.degree} in ${edu.field}</div>
          ${edu.gpa ? `<div class="entry-description">GPA: ${edu.gpa}</div>` : ''}
          ${edu.achievements ? `<div class="entry-description">${edu.achievements}</div>` : ''}
        </div>
      `).join('')}
    </div>
    ` : ''}
  </div>
</body>
</html>
  `.trim();
};

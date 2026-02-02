import { Resume } from '../types/resume';
import { formatATSDate } from '../utils/atsRules';

export const generateMinimalATSTemplate = (resume: Resume): string => {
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
      font-size: 11pt;
      line-height: 1.5;
      color: #000;
      padding: 40px;
      max-width: 800px;
      margin: 0 auto;
    }
    
    h1 {
      font-size: 24pt;
      font-weight: bold;
      margin-bottom: 8px;
      color: #000;
    }
    
    h2 {
      font-size: 14pt;
      font-weight: bold;
      margin-top: 20px;
      margin-bottom: 10px;
      border-bottom: 1px solid #000;
      padding-bottom: 4px;
      text-transform: uppercase;
      color: #000;
    }
    
    h3 {
      font-size: 12pt;
      font-weight: bold;
      margin-top: 12px;
      margin-bottom: 4px;
      color: #000;
    }
    
    .contact-info {
      margin-bottom: 20px;
      font-size: 10pt;
    }
    
    .contact-info p {
      margin: 2px 0;
    }
    
    .section {
      margin-bottom: 20px;
    }
    
    .entry {
      margin-bottom: 12px;
    }
    
    .entry-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 4px;
    }
    
    .entry-title {
      font-weight: bold;
    }
    
    .entry-date {
      font-style: italic;
      color: #333;
    }
    
    .entry-subtitle {
      font-style: italic;
      margin-bottom: 4px;
    }
    
    ul {
      margin-left: 20px;
      margin-top: 4px;
    }
    
    li {
      margin-bottom: 4px;
    }
    
    .skills-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    
    .skill-item {
      margin-bottom: 8px;
    }
    
    .skill-category {
      font-weight: bold;
    }
  </style>
</head>
<body>
  <h1>${personalInfo.fullName}</h1>
  
  <div class="contact-info">
    <p>${personalInfo.email} | ${personalInfo.phone} | ${personalInfo.location}</p>
    ${personalInfo.linkedin ? `<p>LinkedIn: ${personalInfo.linkedin}</p>` : ''}
    ${personalInfo.portfolio ? `<p>Portfolio: ${personalInfo.portfolio}</p>` : ''}
  </div>
  
  ${personalInfo.summary ? `
  <div class="section">
    <h2>Professional Summary</h2>
    <p>${personalInfo.summary}</p>
  </div>
  ` : ''}
  
  ${education.length > 0 ? `
  <div class="section">
    <h2>Education</h2>
    ${education.map(edu => `
      <div class="entry">
        <div class="entry-header">
          <div>
            <div class="entry-title">${edu.institution}</div>
            <div class="entry-subtitle">${edu.degree} in ${edu.field}</div>
          </div>
          <div class="entry-date">${formatATSDate(edu.startDate)} - ${formatATSDate(edu.endDate)}</div>
        </div>
        ${edu.gpa ? `<p>GPA: ${edu.gpa}</p>` : ''}
        ${edu.achievements ? `<p>${edu.achievements}</p>` : ''}
      </div>
    `).join('')}
  </div>
  ` : ''}
  
  ${experience.length > 0 ? `
  <div class="section">
    <h2>Work Experience</h2>
    ${experience.map(exp => `
      <div class="entry">
        <div class="entry-header">
          <div>
            <div class="entry-title">${exp.position}</div>
            <div class="entry-subtitle">${exp.company}, ${exp.location}</div>
          </div>
          <div class="entry-date">${formatATSDate(exp.startDate)} - ${exp.current ? 'Present' : formatATSDate(exp.endDate)}</div>
        </div>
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
  <div class="section">
    <h2>Projects</h2>
    ${projects.map(proj => `
      <div class="entry">
        <h3>${proj.title}</h3>
        <p>${proj.description}</p>
        ${proj.technologies.length > 0 ? `<p><strong>Technologies:</strong> ${proj.technologies.join(', ')}</p>` : ''}
        ${proj.link ? `<p><strong>Link:</strong> ${proj.link}</p>` : ''}
      </div>
    `).join('')}
  </div>
  ` : ''}
  
  ${skills.length > 0 ? `
  <div class="section">
    <h2>Skills</h2>
    <div class="skills-list">
      ${skills.map(skill => `
        <div class="skill-item">
          <span class="skill-category">${skill.category}:</span> ${skill.items.join(', ')}
        </div>
      `).join('')}
    </div>
  </div>
  ` : ''}
  
  ${certifications.length > 0 ? `
  <div class="section">
    <h2>Certifications</h2>
    ${certifications.map(cert => `
      <div class="entry">
        <div class="entry-header">
          <div class="entry-title">${cert.name}</div>
          <div class="entry-date">${formatATSDate(cert.date)}</div>
        </div>
        <p>${cert.issuer}</p>
        ${cert.credentialId ? `<p>Credential ID: ${cert.credentialId}</p>` : ''}
      </div>
    `).join('')}
  </div>
  ` : ''}
</body>
</html>
  `.trim();
};

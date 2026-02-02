import { Resume } from '../types/resume';
import { formatATSDate } from '../utils/atsRules';

export const generateProfessionalTemplate = (resume: Resume): string => {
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
      font-family: 'Calibri', Arial, sans-serif;
      font-size: 11pt;
      line-height: 1.6;
      color: #1a1a1a;
      padding: 40px;
      max-width: 800px;
      margin: 0 auto;
    }
    
    h1 {
      font-size: 28pt;
      font-weight: bold;
      margin-bottom: 6px;
      color: #1e3a8a;
      letter-spacing: 0.5px;
    }
    
    h2 {
      font-size: 15pt;
      font-weight: bold;
      margin-top: 24px;
      margin-bottom: 12px;
      color: #1e3a8a;
      border-bottom: 2px solid #1e3a8a;
      padding-bottom: 6px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    h3 {
      font-size: 13pt;
      font-weight: bold;
      margin-top: 10px;
      margin-bottom: 4px;
      color: #1a1a1a;
    }
    
    .header {
      text-align: center;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 3px solid #1e3a8a;
    }
    
    .contact-info {
      margin-top: 8px;
      font-size: 10pt;
      color: #4a4a4a;
    }
    
    .contact-info p {
      margin: 3px 0;
    }
    
    .section {
      margin-bottom: 20px;
    }
    
    .entry {
      margin-bottom: 16px;
    }
    
    .entry-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 6px;
    }
    
    .entry-title {
      font-weight: bold;
      font-size: 12pt;
      color: #1a1a1a;
    }
    
    .entry-company {
      font-size: 11pt;
      color: #4a4a4a;
      margin-top: 2px;
    }
    
    .entry-date {
      font-style: italic;
      color: #666;
      font-size: 10pt;
      white-space: nowrap;
    }
    
    .entry-location {
      font-style: italic;
      color: #666;
      font-size: 10pt;
    }
    
    ul {
      margin-left: 24px;
      margin-top: 6px;
    }
    
    li {
      margin-bottom: 5px;
      color: #2a2a2a;
    }
    
    .skills-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 10px;
    }
    
    .skill-item {
      padding: 6px 0;
    }
    
    .skill-category {
      font-weight: bold;
      color: #1e3a8a;
      display: inline-block;
      min-width: 120px;
    }
    
    .summary {
      font-size: 11pt;
      line-height: 1.6;
      color: #2a2a2a;
      text-align: justify;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>${personalInfo.fullName}</h1>
    <div class="contact-info">
      <p>${personalInfo.email} | ${personalInfo.phone} | ${personalInfo.location}</p>
      ${personalInfo.linkedin || personalInfo.portfolio ? `
        <p>
          ${personalInfo.linkedin ? `LinkedIn: ${personalInfo.linkedin}` : ''}
          ${personalInfo.linkedin && personalInfo.portfolio ? ' | ' : ''}
          ${personalInfo.portfolio ? `Portfolio: ${personalInfo.portfolio}` : ''}
        </p>
      ` : ''}
    </div>
  </div>
  
  ${personalInfo.summary ? `
  <div class="section">
    <h2>Professional Summary</h2>
    <p class="summary">${personalInfo.summary}</p>
  </div>
  ` : ''}
  
  ${experience.length > 0 ? `
  <div class="section">
    <h2>Professional Experience</h2>
    ${experience.map(exp => `
      <div class="entry">
        <div class="entry-header">
          <div>
            <div class="entry-title">${exp.position}</div>
            <div class="entry-company">${exp.company} | ${exp.location}</div>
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
  
  ${education.length > 0 ? `
  <div class="section">
    <h2>Education</h2>
    ${education.map(edu => `
      <div class="entry">
        <div class="entry-header">
          <div>
            <div class="entry-title">${edu.degree} in ${edu.field}</div>
            <div class="entry-company">${edu.institution}</div>
          </div>
          <div class="entry-date">${formatATSDate(edu.startDate)} - ${formatATSDate(edu.endDate)}</div>
        </div>
        ${edu.gpa ? `<p>GPA: ${edu.gpa}</p>` : ''}
        ${edu.achievements ? `<p>${edu.achievements}</p>` : ''}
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
    <h2>Technical Skills</h2>
    <div class="skills-grid">
      ${skills.map(skill => `
        <div class="skill-item">
          <span class="skill-category">${skill.category}:</span>
          <span>${skill.items.join(', ')}</span>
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

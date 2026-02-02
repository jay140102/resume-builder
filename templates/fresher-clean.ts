import { Resume } from '../types/resume';
import { formatATSDate } from '../utils/atsRules';

export const generateFresherCleanTemplate = (resume: Resume): string => {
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
      font-family: 'Helvetica', Arial, sans-serif;
      font-size: 11pt;
      line-height: 1.5;
      color: #2d2d2d;
      padding: 40px;
      max-width: 800px;
      margin: 0 auto;
    }
    
    h1 {
      font-size: 26pt;
      font-weight: bold;
      margin-bottom: 8px;
      color: #2d2d2d;
    }
    
    h2 {
      font-size: 14pt;
      font-weight: bold;
      margin-top: 20px;
      margin-bottom: 10px;
      color: #2d2d2d;
      border-bottom: 2px solid #4a4a4a;
      padding-bottom: 4px;
    }
    
    h3 {
      font-size: 12pt;
      font-weight: bold;
      margin-top: 10px;
      margin-bottom: 4px;
      color: #2d2d2d;
    }
    
    .contact-info {
      margin-bottom: 20px;
      font-size: 10pt;
      color: #4a4a4a;
      line-height: 1.6;
    }
    
    .contact-info p {
      margin: 2px 0;
    }
    
    .section {
      margin-bottom: 18px;
    }
    
    .entry {
      margin-bottom: 14px;
    }
    
    .entry-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 4px;
    }
    
    .entry-title {
      font-weight: bold;
      font-size: 11.5pt;
    }
    
    .entry-subtitle {
      font-size: 10.5pt;
      color: #4a4a4a;
      margin-top: 2px;
    }
    
    .entry-date {
      font-style: italic;
      color: #666;
      font-size: 10pt;
    }
    
    ul {
      margin-left: 20px;
      margin-top: 6px;
    }
    
    li {
      margin-bottom: 4px;
    }
    
    .skills-container {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .skill-item {
      line-height: 1.6;
    }
    
    .skill-category {
      font-weight: bold;
      color: #2d2d2d;
    }
    
    .summary {
      font-size: 11pt;
      line-height: 1.6;
      color: #3a3a3a;
    }
    
    .tech-stack {
      font-size: 10pt;
      color: #4a4a4a;
      margin-top: 4px;
    }
  </style>
</head>
<body>
  <h1>${personalInfo.fullName}</h1>
  
  <div class="contact-info">
    <p>${personalInfo.email} | ${personalInfo.phone}</p>
    <p>${personalInfo.location}</p>
    ${personalInfo.linkedin ? `<p>LinkedIn: ${personalInfo.linkedin}</p>` : ''}
    ${personalInfo.portfolio ? `<p>Portfolio: ${personalInfo.portfolio}</p>` : ''}
  </div>
  
  ${personalInfo.summary ? `
  <div class="section">
    <h2>Objective</h2>
    <p class="summary">${personalInfo.summary}</p>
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
            <div class="entry-subtitle">${edu.institution}</div>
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
        ${proj.technologies.length > 0 ? `<p class="tech-stack"><strong>Tech Stack:</strong> ${proj.technologies.join(', ')}</p>` : ''}
        ${proj.link ? `<p class="tech-stack"><strong>Link:</strong> ${proj.link}</p>` : ''}
      </div>
    `).join('')}
  </div>
  ` : ''}
  
  ${skills.length > 0 ? `
  <div class="section">
    <h2>Skills</h2>
    <div class="skills-container">
      ${skills.map(skill => `
        <div class="skill-item">
          <span class="skill-category">${skill.category}:</span> ${skill.items.join(', ')}
        </div>
      `).join('')}
    </div>
  </div>
  ` : ''}
  
  ${experience.length > 0 ? `
  <div class="section">
    <h2>Experience</h2>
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
  
  ${certifications.length > 0 ? `
  <div class="section">
    <h2>Certifications</h2>
    ${certifications.map(cert => `
      <div class="entry">
        <div class="entry-header">
          <div class="entry-title">${cert.name}</div>
          <div class="entry-date">${formatATSDate(cert.date)}</div>
        </div>
        <p class="entry-subtitle">${cert.issuer}</p>
        ${cert.credentialId ? `<p class="tech-stack">Credential ID: ${cert.credentialId}</p>` : ''}
      </div>
    `).join('')}
  </div>
  ` : ''}
</body>
</html>
  `.trim();
};

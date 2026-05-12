import { Routine, RoutinePosture } from '@/data/types';
import { Posture } from '@/data/postures';

export async function generatePDF(routine: Routine, allPostures: Posture[]): Promise<Blob> {
  // Create a simple HTML document for PDF generation
  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${routine.name}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
    
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      color: #1f2937;
      padding: 40px;
      max-width: 800px;
      margin: 0 auto;
    }
    
    .header {
      text-align: center;
      margin-bottom: 40px;
      padding-bottom: 20px;
      border-bottom: 2px solid #f97316;
    }
    
    .emoji {
      font-size: 48px;
      margin-bottom: 10px;
    }
    
    h1 {
      font-size: 28px;
      color: #f97316;
      margin-bottom: 8px;
    }
    
    .meta {
      display: flex;
      justify-content: center;
      gap: 20px;
      margin-top: 16px;
      color: #6b7280;
      font-size: 14px;
    }
    
    .meta-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    
    .description {
      margin-top: 16px;
      color: #4b5563;
      font-size: 14px;
      font-style: italic;
    }
    
    .stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      margin: 30px 0;
      padding: 20px;
      background: #fff7ed;
      border-radius: 12px;
    }
    
    .stat {
      text-align: center;
    }
    
    .stat-value {
      font-size: 24px;
      font-weight: 700;
      color: #f97316;
    }
    
    .stat-label {
      font-size: 12px;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    h2 {
      font-size: 18px;
      color: #1f2937;
      margin: 30px 0 16px;
      padding-bottom: 8px;
      border-bottom: 1px solid #e5e7eb;
    }
    
    .pose-list {
      list-style: none;
    }
    
    .pose-item {
      display: flex;
      align-items: flex-start;
      padding: 16px;
      margin-bottom: 8px;
      background: #f9fafb;
      border-radius: 10px;
      border-left: 4px solid #f97316;
      page-break-inside: avoid;
    }
    
    .pose-number {
      width: 32px;
      height: 32px;
      background: #f97316;
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 14px;
      margin-right: 16px;
      flex-shrink: 0;
    }
    
    .pose-emoji {
      font-size: 28px;
      margin-right: 16px;
      flex-shrink: 0;
    }
    
    .pose-content {
      flex: 1;
    }
    
    .pose-name {
      font-weight: 600;
      font-size: 15px;
      color: #1f2937;
    }
    
    .pose-sanskrit {
      font-style: italic;
      color: #6b7280;
      font-size: 13px;
      margin-top: 2px;
    }
    
    .pose-meta {
      display: flex;
      gap: 12px;
      margin-top: 6px;
      font-size: 12px;
      color: #9ca3af;
    }
    
    .pose-notes {
      margin-top: 6px;
      padding: 8px;
      background: white;
      border-radius: 6px;
      font-size: 12px;
      color: #4b5563;
      border: 1px dashed #e5e7eb;
    }
    
    .pose-notes-label {
      font-weight: 500;
      color: #f97316;
      margin-right: 4px;
    }
    
    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #e5e7eb;
      text-align: center;
      color: #9ca3af;
      font-size: 12px;
    }
    
    .footer-logo {
      font-size: 24px;
      margin-bottom: 8px;
    }
    
    .print-instructions {
      display: none;
    }
    
    @media print {
      .print-instructions {
        display: block;
        text-align: center;
        padding: 20px;
        background: #f3f4f6;
        margin-bottom: 20px;
        border-radius: 8px;
      }
    }
  </style>
</head>
<body>
  <div class="print-instructions">
    Press Ctrl+P (Cmd+P on Mac) to print or save as PDF
  </div>
  
  <div class="header">
    <div class="emoji">🧘</div>
    <h1>${routine.name}</h1>
    <p class="description">${routine.description || 'A yoga sequence created with Yoga Flow Builder'}</p>
    <div class="meta">
      <span class="meta-item">📊 ${routine.difficulty}</span>
      <span class="meta-item">⏱️ ${routine.duration} minutes</span>
      <span class="meta-item">🧘 ${routine.postures.length} poses</span>
    </div>
  </div>
  
  <div class="stats">
    <div class="stat">
      <div class="stat-value">${routine.duration}</div>
      <div class="stat-label">Minutes</div>
    </div>
    <div class="stat">
      <div class="stat-value">${routine.postures.length}</div>
      <div class="stat-label">Poses</div>
    </div>
    <div class="stat">
      <div class="stat-value">${routine.difficulty.charAt(0).toUpperCase() + routine.difficulty.slice(1).replace('-', ' ')}</div>
      <div class="stat-label">Level</div>
    </div>
  </div>
  
  <h2>Sequence</h2>
  <ol class="pose-list">
    ${routine.postures.map((pose, index) => `
      <li class="pose-item">
        <span class="pose-number">${index + 1}</span>
        <span class="pose-emoji">${pose.image}</span>
        <div class="pose-content">
          <div class="pose-name">${pose.name}</div>
          <div class="pose-sanskrit">${pose.sanskrit}</div>
          <div class="pose-meta">
            <span>⏱️ ${pose.duration}s</span>
            <span>📍 ${pose.category.replace('_', ' ')}</span>
            <span>📊 ${pose.difficulty}</span>
          </div>
          ${pose.notes ? `<div class="pose-notes"><span class="pose-notes-label">Note:</span> ${pose.notes}</div>` : ''}
        </div>
      </li>
    `).join('')}
  </ol>
  
  <div class="footer">
    <div class="footer-logo">🧘</div>
    <p>Created with Yoga Flow Builder</p>
    <p style="margin-top: 4px;">www.yogaflow.app</p>
  </div>
</body>
</html>
  `;

  // Create blob and open print dialog
  const blob = new Blob([html], { type: 'text/html' });
  return blob;
}

export function openPrintDialog(routine: Routine, allPostures: Posture[]) {
  generatePDF(routine, allPostures).then(blob => {
    const url = URL.createObjectURL(blob);
    const printWindow = window.open(url, '_blank');
    
    if (printWindow) {
      printWindow.onload = () => {
        printWindow.print();
      };
    }
  });
}

import { Certificate } from '../types/lms';

function renderCertificateCanvas(certificate: Certificate): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1120;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#FFFDF9';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const topGrad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  topGrad.addColorStop(0, '#783BFA');
  topGrad.addColorStop(0.5, '#9D55FF');
  topGrad.addColorStop(1, '#783BFA');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, canvas.width, 24);
  ctx.fillRect(0, canvas.height - 24, canvas.width, 24);

  ctx.strokeStyle = '#1C1D1F';
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 56, canvas.width - 96, canvas.height - 112);

  ctx.strokeStyle = '#C99A3B';
  ctx.lineWidth = 2;
  ctx.strokeRect(64, 72, canvas.width - 128, canvas.height - 144);

  ctx.fillStyle = '#783BFA';
  ctx.fillRect(110, 118, 56, 56);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 34px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText('L', 127, 158);

  ctx.fillStyle = '#1C1D1F';
  ctx.font = 'bold 34px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText('LearnAble', 184, 157);

  ctx.fillStyle = '#595E63';
  ctx.font = '600 18px Inter, Arial, sans-serif';
  ctx.fillText('LEARN WITHOUT LIMITS • ACCESSIBLE ACADEMY', 184, 184);

  ctx.fillStyle = '#F3EEFC';
  ctx.fillRect(1130, 118, 360, 58);
  ctx.strokeStyle = '#9D55FF';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(1130, 118, 360, 58);
  ctx.fillStyle = '#6C2EF2';
  ctx.font = 'bold 18px Inter, Arial, sans-serif';
  ctx.fillText('VERIFIED CREDENTIAL', 1200, 144);
  ctx.fillStyle = '#1C1D1F';
  ctx.font = '600 16px monospace';
  ctx.fillText(certificate.verificationCode, 1188, 166);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#595E63';
  ctx.font = 'bold 22px Inter, Arial, sans-serif';
  ctx.fillText('CERTIFICATE OF COMPLETION', canvas.width / 2, 285);

  ctx.strokeStyle = '#D1D7DC';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(580, 310);
  ctx.lineTo(1020, 310);
  ctx.stroke();

  ctx.fillStyle = '#4A4E54';
  ctx.font = 'italic 26px "Source Serif 4", Georgia, serif';
  ctx.fillText('This is to proudly certify that', canvas.width / 2, 375);

  ctx.fillStyle = '#1C1D1F';
  ctx.font = 'bold 64px "Source Serif 4", Georgia, serif';
  ctx.fillText(certificate.studentName, canvas.width / 2, 460);

  ctx.strokeStyle = '#C99A3B';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(430, 486);
  ctx.lineTo(1170, 486);
  ctx.stroke();

  ctx.fillStyle = '#4A4E54';
  ctx.font = '26px Inter, Arial, sans-serif';
  ctx.fillText('has successfully completed 100% of the curriculum and assessments for', canvas.width / 2, 550);

  ctx.fillStyle = '#6C2EF2';
  ctx.font = 'bold 42px "Plus Jakarta Sans", Arial, sans-serif';
  const words = certificate.courseTitle.split(' ');
  const lines: string[] = [];
  let currentLine = '';
  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > 1180) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);

  lines.slice(0, 2).forEach((line, idx) => {
    ctx.fillText(line, canvas.width / 2, 625 + idx * 54);
  });

  const formattedDate = new Date(certificate.issuedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  ctx.fillStyle = '#4A4E54';
  ctx.font = '600 22px Inter, Arial, sans-serif';
  ctx.fillText(
    `${certificate.lessonCount} Lessons Completed  •  ${certificate.totalHours} Total Hours  •  WCAG 2.2 AA Accessible Curriculum`,
    canvas.width / 2,
    760
  );

  ctx.beginPath();
  ctx.arc(canvas.width / 2, 910, 68, 0, Math.PI * 2);
  ctx.fillStyle = '#F6E7C1';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#C99A3B';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(canvas.width / 2, 910, 56, 0, Math.PI * 2);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#8F6B1F';
  ctx.stroke();

  ctx.fillStyle = '#6B4D10';
  ctx.font = 'bold 16px Inter, Arial, sans-serif';
  ctx.fillText('LEARNABLE', canvas.width / 2, 902);
  ctx.font = 'bold 20px Inter, Arial, sans-serif';
  ctx.fillText('VERIFIED', canvas.width / 2, 928);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#1C1D1F';
  ctx.font = 'italic 30px "Source Serif 4", Georgia, serif';
  ctx.fillText(certificate.instructorName, 170, 915);
  ctx.strokeStyle = '#1C1D1F';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(170, 930);
  ctx.lineTo(520, 930);
  ctx.stroke();
  ctx.fillStyle = '#595E63';
  ctx.font = '600 18px Inter, Arial, sans-serif';
  ctx.fillText('Lead Course Instructor', 170, 960);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#1C1D1F';
  ctx.font = '600 26px Inter, Arial, sans-serif';
  ctx.fillText(formattedDate, 1430, 915);
  ctx.beginPath();
  ctx.moveTo(1080, 930);
  ctx.lineTo(1430, 930);
  ctx.stroke();
  ctx.fillStyle = '#595E63';
  ctx.font = '600 18px Inter, Arial, sans-serif';
  ctx.fillText('Date of Completion', 1430, 960);

  return canvas;
}

export function downloadCertificateAsPng(certificate: Certificate): boolean {
  const canvas = renderCertificateCanvas(certificate);
  if (!canvas) return false;
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `LearnAble-Certificate-${certificate.verificationCode}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}

/**
 * Generates a valid single-page landscape PDF directly in-browser from the certificate JPEG
 * so "Download PDF" works immediately with zero external library bloat.
 */
export function downloadCertificateAsPdf(certificate: Certificate): boolean {
  const canvas = renderCertificateCanvas(certificate);
  if (!canvas) return false;

  const dataUrl = canvas.toDataURL('image/jpeg', 0.94);
  const base64 = dataUrl.split(',')[1];
  if (!base64) return false;

  const binaryStr = atob(base64);
  const jpgBytes = new Uint8Array(binaryStr.length);
  for (let i = 0; i < binaryStr.length; i++) {
    jpgBytes[i] = binaryStr.charCodeAt(i);
  }

  // Landscape A4 in points: 842 x 595
  const pageW = 842;
  const pageH = 595;
  const contentStream = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;

  const enc = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [];
  let cursor = 0;

  const pushStr = (s: string) => {
    const b = enc.encode(s);
    chunks.push(b);
    cursor += b.length;
  };
  const pushBytes = (b: Uint8Array) => {
    chunks.push(b);
    cursor += b.length;
  };

  pushStr('%PDF-1.4\n');

  offsets[1] = cursor;
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  offsets[2] = cursor;
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  offsets[3] = cursor;
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );

  offsets[4] = cursor;
  pushStr(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpgBytes.length} >>\nstream\n`
  );
  pushBytes(jpgBytes);
  pushStr('\nendstream\nendobj\n');

  offsets[5] = cursor;
  pushStr(`5 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`);

  const xrefStart = cursor;
  pushStr('xref\n0 6\n0000000000 65535 f \n');
  for (let i = 1; i <= 5; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);

  const blob = new Blob(chunks as unknown as BlobPart[], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `LearnAble-Certificate-${certificate.verificationCode}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}

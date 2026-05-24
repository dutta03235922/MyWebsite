const express = require('express');
const path = require('path');
const fs = require('fs');
const PDFDocument = require('pdfkit');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Generate CV PDF on the fly
app.get('/cv.pdf', (req, res) => {
  const doc = new PDFDocument({ size: 'A4', margin: 50 });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="Avinash_Dutta_CV.pdf"');
  doc.pipe(res);

  doc.fontSize(20).text('Avinash Dutta', { align: 'center' });
  doc.moveDown();

  doc.fontSize(12).text('Contact: 9829099719');
  doc.text('Email: avinashdutta9719@gmail.com');
  doc.text('Address: 28-Kilo, Dhulikhel');
  doc.moveDown();

  doc.fontSize(14).text('Profile', { underline: true });
  doc.fontSize(12).text('Currently pursuing a Bachelor\'s degree in Geomatics Engineering at Kathmandu University. Passionate about geospatial analysis, remote sensing, and mapping solutions.');
  doc.moveDown();

  doc.fontSize(14).text('Education', { underline: true });
  doc.fontSize(12).text('B.Sc. Geomatics Engineering — Kathmandu University (expected)');
  doc.moveDown();

  doc.fontSize(14).text('Skills', { underline: true });
  doc.fontSize(12).list(['GIS & Remote Sensing', 'Surveying & GNSS', 'Python (data + geospatial)', 'QGIS / ArcGIS', 'Data visualization']);
  doc.moveDown();

  doc.fontSize(14).text('Projects', { underline: true });
  doc.fontSize(12).text('1. Terrain analysis project using DEMs to model flood risk.');
  doc.fontSize(12).text('2. Field surveying and GNSS data processing for campus mapping.');
  doc.moveDown();

  doc.fontSize(14).text('Interests', { underline: true });
  doc.fontSize(12).text('Open-source mapping, automation of geospatial workflows, and environmental monitoring.');

  doc.end();
});

// Basic health check for deployments
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// Contact form handler - store submissions in JSON
const SUBMISSIONS_FILE = path.join(__dirname, 'submissions.json');
function saveSubmission(sub) {
  let arr = [];
  try {
    if (fs.existsSync(SUBMISSIONS_FILE)) {
      const raw = fs.readFileSync(SUBMISSIONS_FILE, 'utf8');
      arr = JSON.parse(raw || '[]');
    }
  } catch (err) {
    console.error('Error reading submissions file', err);
  }
  arr.push(sub);
  fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(arr, null, 2), 'utf8');
}

app.post('/contact', (req, res) => {
  const { name, email, phone, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Name, email and message are required.' });
  }
  const submission = {
    name,
    email,
    phone: phone || '',
    message,
    receivedAt: new Date().toISOString()
  };
  try {
    saveSubmission(submission);
    res.json({ success: true });
  } catch (err) {
    console.error('Error saving submission', err);
    res.status(500).json({ success: false, error: 'Failed to save submission.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

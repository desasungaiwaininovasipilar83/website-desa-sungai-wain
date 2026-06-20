const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_DIR = path.join(__dirname, 'data');
const PUBLIC_DIR = path.join(__dirname, 'public');
const UPLOADS_DIR = path.join(PUBLIC_DIR, 'uploads');
const CONTENT_FILE = path.join(DATA_DIR, 'content.json');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(express.static(PUBLIC_DIR));

// Load or init content
function loadContent() {
  if (fs.existsSync(CONTENT_FILE)) {
    try { return JSON.parse(fs.readFileSync(CONTENT_FILE)); } catch (e) { }
  }
  const initial = {
    title: "Desa Sungai Wain",
    description: "Selamat datang di website resmi Desa Sungai Wain.",
    photos: [],
    news: [],
    org: [
      {"role":"Kepala Desa","name":"-"},
      {"role":"Sekretaris","name":"-"}
    ]
  };
  fs.writeFileSync(CONTENT_FILE, JSON.stringify(initial, null, 2));
  return initial;
}

function saveContent(data) {
  fs.writeFileSync(CONTENT_FILE, JSON.stringify(data, null, 2));
}

app.get('/api/content', (req, res) => {
  res.json(loadContent());
});

app.post('/api/content', (req, res) => {
  const data = req.body;
  if (!data) return res.status(400).json({ error: 'No content' });
  saveContent(data);
  res.json({ ok: true });
});

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, UPLOADS_DIR);
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + unique + ext);
  }
});
const upload = multer({ storage });

app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const rel = '/uploads/' + req.file.filename;
  res.json({ url: rel });
});

// API to get list of images for slider
app.get('/api/images', (req, res) => {
  try {
    const imageFormats = ['jpg', 'jpeg', 'png', 'webp'];
    const files = fs.readdirSync(UPLOADS_DIR);
    const images = files
      .filter(file => {
        const ext = path.extname(file).toLowerCase().slice(1);
        return imageFormats.includes(ext) && file !== 'LOGO.jpeg';
      })
      .sort();
    res.json(images);
  } catch (error) {
    console.error('Error reading uploads directory:', error);
    res.status(500).json({ error: 'Failed to read images' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

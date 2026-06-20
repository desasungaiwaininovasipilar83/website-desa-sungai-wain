# 🚀 Quick Start Deployment Guide

## Pre-Publication Checklist (5 minutes)

### Step 1: Add Featured News Images
Place these 5 images in `public/uploads/berita/`:
- `berita1.jpeg` - Kerja Bakti Bersih Lingkungan
- `berita2.jpeg` - Rapat Koordinasi Pengurus RT
- `berita3.jpeg` - Posyandu Balita
- `berita4.jpeg` - Pemasangan CCTV
- `berita5.jpeg` - Pelatihan Budidaya Tanaman

**Tip:** If images not available, system will fallback to `uploads/news/Opening.jpeg`

---

## Step 2: Install Dependencies (1 minute)
```bash
cd c:\desaSungaiWain
npm install
```

---

## Step 3: Test Admin Login Locally (2 minutes)

Start server:
```bash
npm start
```

Then open browser:
1. Go to: `http://localhost:3000/login.html`
2. Enter password: `admin123`
3. Verify: Redirects to `http://localhost:3000/admin.html`
4. Click "Logout" button
5. Verify: Redirects back to login

---

## Step 4: Quick Functionality Test (2 minutes)

Homepage:
- ✓ Hero slider shows images
- ✓ Icon bar scrolls on mobile
- ✓ Featured news displays
- ✓ Statistics count up

Navigation:
- ✓ Berita (News) page loads
- ✓ Galeri (Gallery) page loads
- ✓ Kontak (Contact) page loads
- ✓ Potensi (Commerce) page loads

---

## Deployment to Production

### Option 1: Windows Server (Recommended)
```bash
# Install Node.js on server
# Copy project folder

cd c:\desaSungaiWain
npm install
npm start
# Port: 3000
```

### Option 2: Linux/Ubuntu Server
```bash
# Copy project to: /home/user/desa-sungai-wain

cd /home/user/desa-sungai-wain
npm install

# Use PM2 for auto-restart
npm install -g pm2
pm2 start server.js --name "desa-portal"
pm2 save
pm2 startup
```

### Option 3: Docker (Optional)
```dockerfile
FROM node:20
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

---

## Admin Panel Features

### Login
- URL: `/login.html`
- Password: `admin123`
- Session: Expires after 1 hour of inactivity
- Logout: Returns to homepage

### Admin Panel
- URL: `/admin.html`  
- Protected: Auto-redirects if not logged in
- Session: Persists across page refreshes
- Logout: Clears session immediately

---

## Troubleshooting

### Problem: "Cannot find module 'express'"
**Solution:** Run `npm install` first

### Problem: Admin login not working
**Check:**
1. Browser DevTools → Application → Storage → Session Storage
2. Should have key: `admin_session` with timestamp
3. Try hard refresh (Ctrl+Shift+R)

### Problem: Images not loading
**Check:**
1. Verify files in `public/uploads/berita/`
2. Check browser console for 404 errors
3. Filenames must match exactly (case-sensitive on Linux)

### Problem: Slider shows empty
**Solution:**
1. Verify `public/uploads/dashboard/` has images
2. Or place image in `public/uploads/news/Opening.jpeg`

---

## File Locations Reference

```
c:\desaSungaiWain\
├── server.js                    (Main server)
├── package.json                 (Dependencies)
├── public/
│   ├── index.html              (Homepage)
│   ├── admin.html              (Admin panel - protected)
│   ├── login.html              (Admin login)
│   ├── berita.html             (News page)
│   ├── galeri.html             (Gallery)
│   ├── kontak.html             (Contact)
│   ├── potensi.html            (Commerce)
│   ├── app.js                  (Featured news + stats)
│   ├── slider.js               (Hero slider)
│   ├── navbar.js               (Mobile menu)
│   ├── style.css               (Global styling)
│   └── uploads/
│       ├── LOGO.jpeg           (Circular logo)
│       ├── dashboard/          (11 slider images)
│       ├── berita/             (5 featured news images)
│       └── news/               (3 fallback images)
└── data/
    └── content.json            (CMS data)
```

---

## Security Notes

### Change Admin Password (Recommended)
Edit `public/login.html`, find line:
```javascript
const ADMIN_PASSWORD = 'admin123';
```
Change to your secure password.

### Enable HTTPS (Production)
Use Nginx or Apache reverse proxy with SSL certificate.

### Backup Strategy
- Backup `public/uploads/` daily
- Backup `data/content.json` regularly
- Keep version control (Git) for code

---

## Support Contact
For issues or questions, check:
- Browser Console (F12) for JavaScript errors
- Server logs for Node/Express errors
- LAUNCH_CHECKLIST.md for full validation report

---

**Ready to deploy! 🚀**

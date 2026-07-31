import express from 'express';
import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Storage paths
const DATA_DIR = path.join(process.cwd(), 'data');
const UPLOADS_DIR = path.join(process.cwd(), 'uploads');
const DB_FILE = path.join(DATA_DIR, 'db.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, 'doc-' + uniqueSuffix + ext);
  },
});

const allowedExtensions = [
  '.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png',
  '.xls', '.xlsx', '.ppt', '.pptx'
];

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedExtensions.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error(`File type ${ext} is not allowed. Allowed: ${allowedExtensions.join(', ')}`));
    }
  },
});

// Database Interfaces & Persistence
interface ShopData {
  id: string;
  shop_name: string;
  owner_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  password: string;
  shop_code: string;
  is_active: boolean;
  created_at: string;
}

interface JobData {
  job_id: string;
  shop_id: string;
  shop_code: string;
  shop_name: string;
  file_path?: string;
  original_filename: string;
  file_size: number;
  file_type: string;
  copies: number;
  color_mode: 'color' | 'bw';
  print_side: 'single' | 'double';
  page_size: 'A4' | 'A3' | 'Letter' | 'Legal';
  page_range: string;
  customer_notes?: string;
  status: 'UPLOADED' | 'RECEIVED' | 'PRINTING' | 'COMPLETED' | 'EXPIRED' | 'DELETED' | 'CANCELLED';
  created_at: string;
  updated_at: string;
  completed_at?: string | null;
  expires_at: string;
  deleted_at?: string | null;
  is_file_deleted: boolean;
}

interface DeletionLogData {
  id: string;
  job_id: string;
  shop_id: string;
  filename: string;
  deleted_at: string;
  deletion_reason: 'COMPLETED_BY_SHOP' | 'EXPIRED_AUTO_CLEANUP' | 'MANUAL_CANCEL';
  status: 'SUCCESS' | 'FAILED';
}

interface DB {
  shops: ShopData[];
  jobs: JobData[];
  deletionLogs: DeletionLogData[];
}

function loadDB(): DB {
  if (fs.existsSync(DB_FILE)) {
    try {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(data);
    } catch (e) {
      console.error('Error reading db file, re-initializing:', e);
    }
  }

  const defaultDB: DB = {
    shops: [
      {
        id: 'shop-1',
        shop_name: 'Metro Print Solutions',
        owner_name: 'Rajesh Kumar',
        email: 'metro@secureprint.com',
        phone: '+1 555-0192',
        address: '104 Main Street, Suite 2B',
        city: 'Metropolis',
        password: 'password123',
        shop_code: 'A7K9P',
        is_active: true,
        created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
      },
      {
        id: 'shop-2',
        shop_name: 'QuickCopy Center',
        owner_name: 'Anita Desai',
        email: 'quickcopy@secureprint.com',
        phone: '+1 555-0144',
        address: '42 College Road, Near Library',
        city: 'Downtown',
        password: 'password123',
        shop_code: 'PR42X',
        is_active: true,
        created_at: new Date(Date.now() - 20 * 86400000).toISOString(),
      },
      {
        id: 'shop-3',
        shop_name: 'Alpha Digital Print',
        owner_name: 'Vikram Singh',
        email: 'alpha@secureprint.com',
        phone: '+1 555-0188',
        address: '88 Tech Park Boulevard',
        city: 'Cyber City',
        password: 'password123',
        shop_code: 'ABC12',
        is_active: true,
        created_at: new Date(Date.now() - 10 * 86400000).toISOString(),
      },
      {
        id: 'shop-4',
        shop_name: 'Express Print Hub',
        owner_name: 'Siddharth Roy',
        email: 'express@secureprint.com',
        phone: '+1 555-0111',
        address: '15 Station Road',
        city: 'Central',
        password: 'password123',
        shop_code: 'SHOP8',
        is_active: true,
        created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
      },
    ],
    jobs: [
      {
        job_id: 'SP-9281',
        shop_id: 'shop-1',
        shop_code: 'A7K9P',
        shop_name: 'Metro Print Solutions',
        file_path: '',
        original_filename: 'Project_Proposal_Draft.pdf',
        file_size: 2450000,
        file_type: 'PDF',
        copies: 2,
        color_mode: 'color',
        print_side: 'double',
        page_size: 'A4',
        page_range: 'All',
        customer_notes: 'Please staple on top left corner.',
        status: 'RECEIVED',
        created_at: new Date(Date.now() - 15 * 60000).toISOString(),
        updated_at: new Date(Date.now() - 10 * 60000).toISOString(),
        expires_at: new Date(Date.now() + 23.75 * 3600000).toISOString(),
        is_file_deleted: false,
      },
      {
        job_id: 'SP-9280',
        shop_id: 'shop-1',
        shop_code: 'A7K9P',
        shop_name: 'Metro Print Solutions',
        file_path: '',
        original_filename: 'Identity_Verification_Scan.jpg',
        file_size: 1120000,
        file_type: 'JPG',
        copies: 1,
        color_mode: 'bw',
        print_side: 'single',
        page_size: 'A4',
        page_range: '1',
        customer_notes: 'Black & white print for submission.',
        status: 'COMPLETED',
        created_at: new Date(Date.now() - 120 * 60000).toISOString(),
        updated_at: new Date(Date.now() - 60 * 60000).toISOString(),
        completed_at: new Date(Date.now() - 60 * 60000).toISOString(),
        expires_at: new Date(Date.now() + 22 * 3600000).toISOString(),
        deleted_at: new Date(Date.now() - 60 * 60000).toISOString(),
        is_file_deleted: true,
      },
    ],
    deletionLogs: [
      {
        id: 'del-101',
        job_id: 'SP-9280',
        shop_id: 'shop-1',
        filename: 'Identity_Verification_Scan.jpg',
        deleted_at: new Date(Date.now() - 60 * 60000).toISOString(),
        deletion_reason: 'COMPLETED_BY_SHOP',
        status: 'SUCCESS',
      },
    ],
  };

  saveDB(defaultDB);
  return defaultDB;
}

function saveDB(db: DB) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (e) {
    console.error('Error writing db file:', e);
  }
}

// Helper to generate shop code (4-5 char uppercase alphanumeric)
function generateShopCode(existingShops: ShopData[]): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // exclude confusing chars like I, O, 0, 1
  let code = '';
  let exists = true;

  while (exists) {
    const length = Math.random() > 0.5 ? 5 : 4;
    code = '';
    for (let i = 0; i < length; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    exists = existingShops.some((s) => s.shop_code === code);
  }

  return code;
}

// Cleanup Expired Files Service
function cleanupExpiredFiles(): number {
  const db = loadDB();
  const now = new Date();
  let cleanedCount = 0;

  db.jobs.forEach((job) => {
    const expDate = new Date(job.expires_at);
    if (!job.is_file_deleted && (job.status !== 'COMPLETED' && job.status !== 'DELETED') && expDate < now) {
      // Delete physical file if exists
      if (job.file_path && fs.existsSync(job.file_path)) {
        try {
          fs.unlinkSync(job.file_path);
        } catch (err) {
          console.error(`Failed to delete physical file ${job.file_path}:`, err);
        }
      }

      job.is_file_deleted = true;
      job.deleted_at = now.toISOString();
      job.status = 'EXPIRED';
      job.file_path = '';

      db.deletionLogs.push({
        id: 'del-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        job_id: job.job_id,
        shop_id: job.shop_id,
        filename: job.original_filename,
        deleted_at: now.toISOString(),
        deletion_reason: 'EXPIRED_AUTO_CLEANUP',
        status: 'SUCCESS',
      });

      cleanedCount++;
    }
  });

  if (cleanedCount > 0) {
    saveDB(db);
  }
  return cleanedCount;
}

// Run cleanup every 5 minutes
setInterval(() => {
  try {
    cleanupExpiredFiles();
  } catch (err) {
    console.error('Error in cleanupExpiredFiles interval:', err);
  }
}, 5 * 60 * 1000);

// API ROUTES

// 1. Healthcheck
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// 2. Verify Shop Code
app.get('/api/shops/verify/:code', (req, res) => {
  const db = loadDB();
  const code = req.params.code.trim().toUpperCase();

  const shop = db.shops.find((s) => s.shop_code.toUpperCase() === code);
  if (!shop) {
    return res.status(404).json({ error: 'That shop code is not valid. Please check the code and try again.' });
  }

  if (!shop.is_active) {
    return res.status(400).json({ error: 'This print shop is currently inactive. Please choose another shop.' });
  }

  res.json({
    id: shop.id,
    shop_name: shop.shop_name,
    city: shop.city,
    shop_code: shop.shop_code,
    is_active: shop.is_active,
  });
});

// 3. Register Print Shop
app.post('/api/shops/register', (req, res) => {
  const { shop_name, owner_name, email, phone, address, city, password } = req.body;

  if (!shop_name || !owner_name || !email || !password) {
    return res.status(400).json({ error: 'Please provide all required fields: Shop name, Owner name, Email, and Password.' });
  }

  const db = loadDB();
  const existingEmail = db.shops.find((s) => s.email.toLowerCase() === email.toLowerCase());
  if (existingEmail) {
    return res.status(400).json({ error: 'A print shop with this email address already exists. Please login.' });
  }

  const shop_code = generateShopCode(db.shops);
  const newShop: ShopData = {
    id: 'shop-' + Date.now(),
    shop_name: shop_name.trim(),
    owner_name: owner_name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone ? phone.trim() : '',
    address: address ? address.trim() : '',
    city: city ? city.trim() : '',
    password: password, // In production, hash with bcrypt
    shop_code: shop_code,
    is_active: true,
    created_at: new Date().toISOString(),
  };

  db.shops.push(newShop);
  saveDB(db);

  // Exclude password in response
  const { password: _, ...shopPublic } = newShop;
  res.status(201).json({
    message: 'Print shop registered successfully.',
    shop: shopPublic,
    token: 'token-' + newShop.id,
  });
});

// 4. Shop Login
app.post('/api/shops/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Please enter both email and password.' });
  }

  const db = loadDB();
  const shop = db.shops.find(
    (s) => s.email.toLowerCase() === email.trim().toLowerCase() && s.password === password
  );

  if (!shop) {
    return res.status(401).json({ error: 'Invalid email or password. Please try again.' });
  }

  const { password: _, ...shopPublic } = shop;
  res.json({
    message: 'Login successful',
    shop: shopPublic,
    token: 'token-' + shop.id,
  });
});

// 5. Submit Print Job (Customer Flow)
app.post('/api/printjobs', (req, res) => {
  upload.single('file')(req, res, (err) => {
    if (err) {
      if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ error: 'File size exceeds maximum allowed limit (50 MB).' });
      }
      return res.status(400).json({ error: err.message || 'File upload failed.' });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'Please select a document file to upload.' });
    }

    const { shop_code, copies, color_mode, print_side, page_size, page_range, customer_notes } = req.body;

    if (!shop_code) {
      // Clean up uploaded file if missing code
      if (req.file.path && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
      return res.status(400).json({ error: 'Shop code is required.' });
    }

    const db = loadDB();
    const shop = db.shops.find((s) => s.shop_code.toUpperCase() === shop_code.trim().toUpperCase());

    if (!shop || !shop.is_active) {
      if (req.file.path && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
      return res.status(400).json({ error: 'Invalid or inactive print shop code.' });
    }

    const jobId = 'SP-' + Math.floor(10000 + Math.random() * 90000);
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 24 Hours

    const newJob: JobData = {
      job_id: jobId,
      shop_id: shop.id,
      shop_code: shop.shop_code,
      shop_name: shop.shop_name,
      file_path: req.file.path,
      original_filename: req.file.originalname,
      file_size: req.file.size,
      file_type: path.extname(req.file.originalname).replace('.', '').toUpperCase() || 'FILE',
      copies: parseInt(copies, 10) || 1,
      color_mode: color_mode === 'color' ? 'color' : 'bw',
      print_side: print_side === 'double' ? 'double' : 'single',
      page_size: page_size || 'A4',
      page_range: page_range || 'All',
      customer_notes: customer_notes ? customer_notes.trim() : '',
      status: 'UPLOADED',
      created_at: now.toISOString(),
      updated_at: now.toISOString(),
      expires_at: expiresAt.toISOString(),
      is_file_deleted: false,
    };

    db.jobs.push(newJob);
    saveDB(db);

    const { file_path: _, ...jobPublic } = newJob;
    res.status(201).json({
      message: 'Your file has been securely sent to the print shop.',
      job: jobPublic,
    });
  });
});

// 6. Customer Track Job
app.get('/api/printjobs/track/:job_id', (req, res) => {
  const db = loadDB();
  const job = db.jobs.find((j) => j.job_id.toUpperCase() === req.params.job_id.trim().toUpperCase());

  if (!job) {
    return res.status(404).json({ error: 'Print job not found. Please verify your Job ID.' });
  }

  const { file_path: _, ...jobPublic } = job;
  res.json(jobPublic);
});

// 7. Get All Jobs for Shop
app.get('/api/shops/jobs', (req, res) => {
  const shopId = req.headers['x-shop-id'] as string;
  if (!shopId) {
    return res.status(401).json({ error: 'Unauthorized. Missing shop credentials.' });
  }

  const db = loadDB();
  const shopJobs = db.jobs
    .filter((j) => j.shop_id === shopId)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  // Return jobs without raw local disk file paths for security
  const safeJobs = shopJobs.map(({ file_path, ...j }) => ({
    ...j,
    has_file: !j.is_file_deleted && !!file_path && fs.existsSync(file_path),
  }));

  res.json(safeJobs);
});

// 8. Update Job Status & Handle Secure Deletion
app.put('/api/shops/jobs/:job_id/status', (req, res) => {
  const shopId = req.headers['x-shop-id'] as string;
  const { status } = req.body;

  if (!shopId) {
    return res.status(401).json({ error: 'Unauthorized.' });
  }

  const db = loadDB();
  const job = db.jobs.find((j) => j.job_id === req.params.job_id && j.shop_id === shopId);

  if (!job) {
    return res.status(404).json({ error: 'Job not found or does not belong to this shop.' });
  }

  const validStatuses = ['RECEIVED', 'PRINTING', 'COMPLETED', 'CANCELLED'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid job status.' });
  }

  const now = new Date().toISOString();
  job.status = status;
  job.updated_at = now;

  let fileDeletedMessage = '';

  // If marked COMPLETED or CANCELLED, execute physical file deletion immediately
  if ((status === 'COMPLETED' || status === 'CANCELLED') && !job.is_file_deleted) {
    if (job.file_path && fs.existsSync(job.file_path)) {
      try {
        fs.unlinkSync(job.file_path);
        fileDeletedMessage = 'File securely deleted after completion.';
      } catch (e) {
        console.error('Error unlinking file:', e);
      }
    }

    job.is_file_deleted = true;
    job.deleted_at = now;
    job.file_path = '';
    if (status === 'COMPLETED') job.completed_at = now;

    db.deletionLogs.push({
      id: 'del-' + Date.now(),
      job_id: job.job_id,
      shop_id: job.shop_id,
      filename: job.original_filename,
      deleted_at: now,
      deletion_reason: status === 'COMPLETED' ? 'COMPLETED_BY_SHOP' : 'MANUAL_CANCEL',
      status: 'SUCCESS',
    });
  }

  saveDB(db);

  const { file_path: _, ...jobPublic } = job;
  res.json({
    message: `Job status updated to ${status}.${fileDeletedMessage ? ' ' + fileDeletedMessage : ''}`,
    job: jobPublic,
  });
});

// 9. Raw File View for Active Job (Protected, Inline Content-Type)
app.get('/api/shops/jobs/:job_id/raw', (req, res) => {
  const shopId = (req.headers['x-shop-id'] as string) || (req.query.shop_id as string);
  if (!shopId) {
    return res.status(401).json({ error: 'Unauthorized access.' });
  }

  const db = loadDB();
  const job = db.jobs.find((j) => j.job_id === req.params.job_id && j.shop_id === shopId);

  if (!job) {
    return res.status(404).json({ error: 'Job not found or access denied.' });
  }

  if (job.is_file_deleted || !job.file_path || !fs.existsSync(job.file_path)) {
    return res.status(410).json({ error: 'File has been permanently deleted from storage after job completion.' });
  }

  const ext = path.extname(job.original_filename).toLowerCase();
  let contentType = 'application/octet-stream';
  if (ext === '.pdf') contentType = 'application/pdf';
  else if (ext === '.png') contentType = 'image/png';
  else if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg';
  else if (ext === '.gif') contentType = 'image/gif';
  else if (ext === '.webp') contentType = 'image/webp';
  else if (ext === '.svg') contentType = 'image/svg+xml';
  else if (ext === '.txt') contentType = 'text/plain';
  else if (ext === '.html') contentType = 'text/html';

  res.setHeader('Content-Type', contentType);
  res.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(job.original_filename)}"`);
  res.sendFile(path.resolve(job.file_path));
});

// 9b. Dedicated Print Page Handler (Triggers Native PC Print Dialog)
app.get('/api/shops/jobs/:job_id/print-page', (req, res) => {
  const shopId = (req.headers['x-shop-id'] as string) || (req.query.shop_id as string);
  if (!shopId) {
    return res.status(401).send('<h2>Unauthorized Access</h2>');
  }

  const db = loadDB();
  const job = db.jobs.find((j) => j.job_id === req.params.job_id && j.shop_id === shopId);

  if (!job || job.is_file_deleted || !job.file_path || !fs.existsSync(job.file_path)) {
    return res.status(410).send('<h2>File has been permanently purged or does not exist.</h2>');
  }

  const rawUrl = `/api/shops/jobs/${job.job_id}/raw?shop_id=${encodeURIComponent(shopId)}`;
  const ext = path.extname(job.original_filename).toLowerCase();
  const isImage = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'].includes(ext);

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Print Job ${job.job_id} - ${job.original_filename}</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 0; background: #0F172A; color: #F8FAFC; }
    .header-bar {
      position: sticky; top: 0; z-index: 100;
      background: #1E293B; padding: 14px 24px;
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;
      border-bottom: 3px solid #F97316; box-shadow: 0 4px 20px rgba(0,0,0,0.5);
    }
    .info-title { font-size: 18px; font-weight: 800; color: #F97316; margin: 0; }
    .info-sub { font-size: 13px; color: #94A3B8; margin-top: 2px; }
    .actions-group { display: flex; items-center; gap: 10px; flex-wrap: wrap; }
    .btn-print {
      background: #F97316; color: white; font-weight: 800; font-size: 14px;
      padding: 10px 22px; border: none; border-radius: 10px; cursor: pointer;
      display: inline-flex; align-items: center; gap: 8px; text-transform: uppercase;
      letter-spacing: 0.5px; transition: all 0.2s; box-shadow: 0 4px 12px rgba(249,115,22,0.4);
    }
    .btn-print:hover { background: #EA580C; transform: translateY(-1px); }
    .btn-secondary {
      background: #334155; color: white; font-weight: 700; font-size: 13px;
      padding: 10px 16px; border: 1px solid #475569; border-radius: 10px; cursor: pointer;
      text-decoration: none; display: inline-flex; align-items: center; gap: 6px; transition: all 0.2s;
    }
    .btn-secondary:hover { background: #475569; }
    .instructions-banner {
      background: #1E293B; border-bottom: 1px solid #334155; padding: 10px 24px; font-size: 12px; color: #CBD5E1;
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
    }
    .content-area { padding: 24px; display: flex; justify-content: center; align-items: center; min-height: calc(100vh - 120px); background: #0F172A; }
    .preview-frame { width: 100%; max-width: 1000px; height: 85vh; border: none; background: white; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.6); }
    .preview-img { max-width: 100%; max-height: 85vh; object-fit: contain; background: white; padding: 16px; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.6); }
    @media print {
      .header-bar, .instructions-banner { display: none !important; }
      body { background: white !important; color: black !important; }
      .content-area { padding: 0 !important; background: white !important; min-height: auto !important; }
      .preview-frame { height: 100vh !important; box-shadow: none !important; border-radius: 0 !important; width: 100% !important; }
      .preview-img { max-height: 100vh !important; box-shadow: none !important; border-radius: 0 !important; padding: 0 !important; margin: 0 auto !important; display: block !important; }
    }
  </style>
</head>
<body>
  <div class="header-bar">
    <div>
      <p class="info-title">🖨️ SecurePrint Work Order #${job.job_id}</p>
      <p class="info-sub">File: <strong>${job.original_filename}</strong> &bull; Copies: <strong>${job.copies}</strong> &bull; Color: <strong>${job.color_mode.toUpperCase()}</strong> &bull; Size: <strong>${job.page_size} (${job.print_side.toUpperCase()})</strong></p>
    </div>
    <div class="actions-group">
      <button class="btn-print" onclick="triggerSystemPrint()">
        🖨️ Open Printer Dialog / Save as PDF
      </button>
      <a class="btn-secondary" href="${rawUrl}" target="_blank" rel="noopener">
        📄 View Clean Raw Document
      </a>
    </div>
  </div>

  <div class="instructions-banner">
    <span>💡 <strong>Printer Selection & PDF Save Tip:</strong> In the browser dialog, select your physical printer under <em>Destination</em>. If no physical printer is connected, choose <strong>Save as PDF</strong> or <strong>Adobe Acrobat PDF</strong> to save directly to your PC.</span>
  </div>

  <div class="content-area">
    ${
      isImage
        ? `<img id="printTarget" class="preview-img" src="${rawUrl}" alt="${job.original_filename}" onload="autoTriggerSystemPrint()" />`
        : `<iframe id="printTarget" class="preview-frame" src="${rawUrl}" onload="autoTriggerSystemPrint()"></iframe>`
    }
  </div>

  <script>
    function triggerSystemPrint() {
      try {
        window.focus();
        window.print();
      } catch (e) {
        window.print();
      }
    }

    let printed = false;
    function autoTriggerSystemPrint() {
      if (printed) return;
      printed = true;
      setTimeout(function() {
        triggerSystemPrint();
      }, 500);
    }

    setTimeout(function() {
      if (!printed) {
        printed = true;
        triggerSystemPrint();
      }
    }, 1200);
  </script>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html');
  res.send(html);
});

// 10. Manual Trigger for Cleanup Command
app.post('/api/admin/cleanup-expired', (_req, res) => {
  const cleanedCount = cleanupExpiredFiles();
  res.json({ message: `Expired file cleanup completed. ${cleanedCount} files purged.`, purged_count: cleanedCount });
});

// 11. Platform Admin / Overview Stats
app.get('/api/admin/overview', (_req, res) => {
  const db = loadDB();
  res.json({
    total_shops: db.shops.length,
    active_shops: db.shops.filter((s) => s.is_active).length,
    total_jobs: db.jobs.length,
    pending_jobs: db.jobs.filter((j) => j.status === 'UPLOADED' || j.status === 'RECEIVED' || j.status === 'PRINTING').length,
    completed_jobs: db.jobs.filter((j) => j.status === 'COMPLETED').length,
    files_deleted: db.jobs.filter((j) => j.is_file_deleted).length,
    deletion_logs: db.deletionLogs,
  });
});

// Vite Middleware Integration
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SecurePrint Server running on http://localhost:${PORT}`);
  });
}

startServer();

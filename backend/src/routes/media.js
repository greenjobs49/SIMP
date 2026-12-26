import { Router } from 'express';
import multer from 'multer';
import crypto from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { requireRole } from '../middleware/auth.js';

const router = Router();
const upload = multer({ limits: { fileSize: 5 * 1024 * 1024, files: 1 } });

// Check the file's first bytes, not just its name
const detect = b =>
  b.subarray(0, 3).toString('hex') === 'ffd8ff' ? ['jpg', 'image/jpeg'] :
  b.subarray(0, 4).toString('hex') === '89504e47' ? ['png', 'image/png'] :
  b.toString('ascii', 8, 12) === 'WEBP' ? ['webp', 'image/webp'] : null;

router.post('/', requireRole('superadmin', 'editor'), upload.single('file'), async (req, res) => {
  const type = req.file && detect(req.file.buffer);
  if (!type) return res.status(400).json({ message: 'Upload a JPG, PNG or WebP image' });
  const name = `${crypto.randomUUID()}.${type[0]}`;
  const { S3_BUCKET, AWS_REGION, MEDIA_URL } = process.env;
  if (S3_BUCKET) {
    await new S3Client({ region: AWS_REGION }).send(new PutObjectCommand({
      Bucket: S3_BUCKET, Key: `media/${name}`, Body: req.file.buffer, ContentType: type[1]
    }));
    return res.status(201).json({ url: `${MEDIA_URL}/media/${name}` });
  }
  await mkdir('uploads', { recursive: true });
  await writeFile(`uploads/${name}`, req.file.buffer);
  res.status(201).json({ url: `/uploads/${name}` });
});
export default router;

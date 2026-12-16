import { createConnection } from 'mysql2/promise';
import { hashPassword } from './password.js';

const newPassword = process.argv[2] || process.env.ADMIN_PASSWORD;
if (!newPassword || newPassword.length < 8) {
  console.error('Penggunaan: npm run admin:password -- "<kata-sandi-minimal-8-karakter>"');
  process.exit(1);
}

for (const name of ['DB_HOST', 'DB_USER', 'DB_PASSWORD', 'DB_NAME']) {
  if (!process.env[name]) {
    console.error(`Environment variable ${name} wajib diatur.`);
    process.exit(1);
  }
}

const connection = await createConnection({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

try {
  const encrypted = hashPassword(newPassword);
  await connection.execute(
    'INSERT INTO pengaturan (`key`, `value`) VALUES (?, ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)',
    ['admin_password_hash', encrypted],
  );
  console.log('Kata sandi admin berhasil dienkripsi (scrypt) dan disimpan ke tabel pengaturan (key: admin_password_hash).');
} finally {
  await connection.end();
}

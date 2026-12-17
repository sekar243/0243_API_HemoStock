require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, Pengguna } = require('../src/models');

async function main() {
  const nama = process.env.ADMIN_NAMA || 'Administrator';
  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD || 'Admin12345';
  if (password.length < 8) throw new Error('ADMIN_PASSWORD minimal 8 karakter.');

  const sudahAda = await Pengguna.findOne({ where: { username } });
  if (!sudahAda) {
    await Pengguna.create({ nama, username, password_hash: await bcrypt.hash(password, 10), role: 'Admin' });
    console.log(`Admin pertama dibuat: ${username}`);
  } else {
    console.log(`Akun "${username}" sudah ada, dilewati.`);
  }
}

main()
  .catch((e) => {
    console.error('Seed gagal:', e.message);
    process.exitCode = 1;
  })
  .finally(() => sequelize.close());
// Entry bot untuk bounty boost-x-daily-20261202-0600.
// Tugas program ini sederhana: menyalin daftar postingan X (POSTS.json)
// dari direktori bot ke direktori output agar bisa dibaca penilai.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Direktori bisa diubah lewat environment agar sama saat dijalankan
// di mesin penilai maupun saat diuji secara lokal di sini.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
  console.log("POSTS.json disalin ke", outputDir);
} catch (error) {
  console.error("Gagal menyalin POSTS.json:", error instanceof Error ? error.message : error);
  process.exit(1);
}

PANDUAN DEPLOY KE NETLIFY (UCAPAN REAL-TIME DI SERVER NETLIFY)
================================================================

Karena proyek ini menggunakan Netlify Functions + Netlify Blobs agar
ucapan tamu tersimpan di server Netlify dan tampil real-time untuk semua tamu,
deploy dilakukan melalui GitHub atau Netlify CLI (bukan drag-and-drop biasa,
karena Netlify perlu menginstal paket @netlify/blobs saat build):

CARA 1: LEWAT GITHUB + NETLIFY (PALING MUDAH, GRATIS)
1. Ekstrak file ZIP ini ke dalam satu folder.
2. Buat repository baru di GitHub (https://github.com), lalu unggah seluruh
   isi folder ini (index.html, package.json, netlify.toml, dan folder netlify/).
3. Login ke Netlify (https://app.netlify.com) -> "Add new site" ->
   "Import an existing project" -> pilih GitHub dan repository tadi.
4. Klik "Deploy site". Netlify akan otomatis menginstal @netlify/blobs dan
   mengaktifkan endpoint /.netlify/functions/rsvp secara gratis.

CARA 2: LEWAT NETLIFY CLI (DI KOMPUTER)
1. Ekstrak file ZIP ini, buka Terminal / Command Prompt di dalam foldernya.
2. Jalankan: npm install
3. Jalankan: npx netlify-cli deploy --prod

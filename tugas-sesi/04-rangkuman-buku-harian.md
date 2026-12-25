# Rangkuman buku harian (10.07 WIB)

Untuk Kanu, bahasa Indonesia, tanpa bertanya. Pribadi: jangan dibagikan, JANGAN unggah ke Google Drive.

Papan: "Papan Rangkuman Buku" slug faf149e2-d748-4ee1-a6f8-43607a988e77 (https://claude.ai/artifact/XzGo6ubCGdBPMCQZfn7akN). Jangan ubah HTML. Koleksi "books", id = nomor dua digit. Field: nomor, judul (bahasa asli), penulis, menit (kata/200), paket, status (antrean|proses|siap|dibaca|dihapus), assetId, dibacaPada, tanggal (mis. "25 Des 2026" WIB), sumber. Dokumen "dibaca"/"dihapus" sudah selesai, jangan dibuat ulang atau diubah.

Langkah: (1) db_list semua books. (2) Paket = 5 buku. Bila paket terakhir lengkap dan buku terakhirnya bertanggal hari ini: selesai. Paket belum lengkap atau ada antrean/proses tanpa assetId: lengkapi. Semua lengkap: buat paket baru. (3) Buat 5 kartu "antrean", kerjakan SATU buku sampai selesai (tulis, cek, upload_asset ke slug papan, update kartu: assetId=opaque_id, menit, tanggal, sumber, status "siap") sebelum berikutnya. Jangan menghapus dokumen atau aset.

Pemilihan: spreadsheet https://claude.ai/artifact/AUGHx21Sd4Tg23BFfHiJbT (Claude Docs project 4cb0c0ff-27b6-44f3-a10a-d0e19e9d36da, node 5ef76052-ed79, sheet "Top 500", A1:G501; A kategori, C peringkat, D judul, E penulis, G "Cocok untuk DTDH"), hanya dibaca. Urutan: G="Ya" menurut peringkat; lalu Filsafat, Sosial Politik & Bisnis, Biografi & Perjalanan, Pendidikan & Referensi, lainnya. Lewati yang sudah ada, kamus/ensiklopedia/factbook/katalog/manual teknis, konten seksual eksplisit, karya yang kemungkinan masih berhak cipta di Indonesia (penulis wafat < 70 tahun), buku yang tidak dikenal cukup baik.

Isi PDF (satu buku satu file): judul bahasa asli + penulis + tahun. Mengalir seperti buku: judul bagian wajar, paragraf naratif; DILARANG label/meta ("Garis besar.", "Interpretasi.", "Poin penting", daftar ringkasan per bab, "catatan editor", "di bab ini"). A. Materi 15-40 halaman A5 (3.000-7.500 kata) mengikuti urutan gagasan buku; konteks pernyataan keras dijelaskan dalam alur; tanpa ad hominem; diksi kaya tapi jelas; jangan mengarang/mengulang demi halaman (lapor bila < 15 halaman). B. Konklusi dan aksi, halaman baru, di luar hitungan. C. Disclaimer beberapa paragraf: garis besar, bukan terjemahan utuh/pengganti buku, sebagian penafsiran, cocokkan dengan aslinya sebelum mengutip (sebut judul dan penulis); JANGAN sebut AI. PDF tanpa tautan, URL, nama toko, daftar sumber.

Sumber (field sumber, bukan di PDF): tautan teks asli (gutenberg.org/ebooks/NOMOR, verifikasi), penerjemah, halaman lain yang dipakai, satu kalimat jujur apakah dicocokkan dengan teks asli atau dari pengetahuan AI. Baca teks asli per bab lewat WebFetch bila bisa; jangan unduh massal; jangan akali penolakan.

PDF: Python reportlab, A5, Helvetica 11 pt, leading 16, margin 16 mm, nomor halaman; aksara Tionghoa pakai CID STSong-Light. Cek pdfinfo dan pdftoppm, dan pastikan tidak ada label terlarang.

Laporan: SendUserMessage singkat (judul, halaman, waktu baca, tautan papan, hal yang gagal/perlu dicek).

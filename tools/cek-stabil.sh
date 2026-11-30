#!/bin/sh
# Daftar file JS yang BERUBAH dibanding versi stabil terakhir (tag v-stabil-p179).
# Pakai sebelum rilis: semua file di daftar harus memang sengaja disentuh.
cd "$(dirname "$0")/.." || exit 1
sha256sum -c tools/stabil-p179.sha256 2>/dev/null | grep -v ': OK$' | sed 's/: FAILED.*/  (BERUBAH)/'
echo "--- selesai; file lain tidak tersentuh ---"

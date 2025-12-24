import React from 'react';
import { Helmet } from 'react-helmet-async';

const RefundPolicy = () => {
  return (
    <div className="bg-black text-white min-h-screen pt-24 pb-12 px-6">
      <Helmet>
        <title>Refund Policy - Mega Komputer Indonesia</title>
      </Helmet>
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold mb-8 text-cyan-400">Refund Policy</h1>
        
        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">1. Kebijakan Umum Pengembalian Dana</h2>
          <p className="text-gray-400 leading-relaxed">
            Kepuasan pelanggan adalah prioritas kami. Jika Anda tidak puas dengan layanan atau produk yang Anda terima, kami menawarkan kebijakan pengembalian dana dalam kondisi tertentu. Harap baca ketentuan di bawah ini dengan saksama.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">2. Layanan Perbaikan</h2>
          <p className="text-gray-400 leading-relaxed">
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Jika masalah yang sama muncul kembali dalam masa garansi 7 hari setelah perbaikan, kami akan memperbaikinya kembali tanpa biaya tambahan.</li>
              <li>Jika kami tidak dapat memperbaiki masalah yang sama setelah 3 kali percobaan, Anda berhak mendapatkan pengembalian dana penuh atas biaya jasa perbaikan.</li>
              <li>Biaya suku cadang yang telah dipasang tidak dapat dikembalikan jika suku cadang tersebut berfungsi dengan baik dan masalahnya bukan pada suku cadang tersebut.</li>
            </ul>
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">3. Pembelian Produk Fisik</h2>
          <p className="text-gray-400 leading-relaxed">
            Produk fisik (aksesoris, hardware baru) dapat dikembalikan dalam waktu 3 hari setelah pembelian jika:
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Produk cacat pabrik atau tidak berfungsi saat pertama kali digunakan.</li>
              <li>Produk belum digunakan dan masih dalam kemasan asli yang utuh (untuk kesalahan pembelian oleh pelanggan).</li>
            </ul>
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">4. Produk Non-Refundable</h2>
          <p className="text-gray-400 leading-relaxed">
            Item berikut tidak dapat dikembalikan:
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Lisensi software yang telah diaktifkan.</li>
              <li>Biaya jasa instalasi dan konfigurasi yang telah selesai dikerjakan.</li>
              <li>Produk custom build (PC rakitan) kecuali terdapat komponen yang rusak (hanya komponen yang diganti).</li>
            </ul>
          </p>
        </section>

        <div className="pt-8 text-sm text-gray-500">
          Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;

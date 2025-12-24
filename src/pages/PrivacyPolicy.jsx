import React from 'react';
import { Helmet } from 'react-helmet-async';

const PrivacyPolicy = () => {
  return (
    <div className="bg-black text-white min-h-screen pt-24 pb-12 px-6">
      <Helmet>
        <title>Privacy Policy - Mega Komputer Indonesia</title>
      </Helmet>
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold mb-8 text-cyan-400">Privacy Policy</h1>
        
        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">1. Informasi yang Kami Kumpulkan</h2>
          <p className="text-gray-400 leading-relaxed">
            Kami mengumpulkan informasi yang Anda berikan secara langsung kepada kami, seperti saat Anda mengisi formulir kontak, memesan layanan, atau berkomunikasi dengan kami. Informasi ini dapat mencakup nama, alamat email, nomor telepon, dan detail masalah perangkat Anda.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">2. Penggunaan Informasi</h2>
          <p className="text-gray-400 leading-relaxed">
            Kami menggunakan informasi yang kami kumpulkan untuk:
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Menyediakan, memelihara, dan meningkatkan layanan kami.</li>
              <li>Memproses transaksi dan mengirimkan notifikasi terkait layanan.</li>
              <li>Menanggapi komentar, pertanyaan, dan permintaan layanan pelanggan Anda.</li>
              <li>Mengirimkan informasi teknis, pembaruan, dan pesan dukungan.</li>
            </ul>
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">3. Keamanan Data</h2>
          <p className="text-gray-400 leading-relaxed">
            Kami mengambil langkah-langkah yang wajar untuk melindungi informasi tentang Anda dari kehilangan, pencurian, penyalahgunaan, akses tidak sah, pengungkapan, perubahan, dan perusakan. Namun, perlu diingat bahwa tidak ada metode transmisi melalui internet atau metode penyimpanan elektronik yang 100% aman.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">4. Cookie</h2>
          <p className="text-gray-400 leading-relaxed">
            Website kami menggunakan "cookie" untuk meningkatkan pengalaman Anda. Cookie adalah file kecil yang ditempatkan pada perangkat Anda untuk melacak penggunaan dan preferensi situs. Anda dapat memilih untuk menolak cookie melalui pengaturan browser Anda, namun hal ini dapat memengaruhi fungsionalitas situs kami.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">5. Perubahan pada Kebijakan Ini</h2>
          <p className="text-gray-400 leading-relaxed">
            Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Jika kami melakukan perubahan, kami akan memberi tahu Anda dengan merevisi tanggal di bagian bawah kebijakan ini. Kami menyarankan Anda untuk meninjau Kebijakan Privasi ini secara berkala.
          </p>
        </section>

        <div className="pt-8 text-sm text-gray-500">
          Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

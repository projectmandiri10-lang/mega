import React from 'react';
import { Helmet } from 'react-helmet-async';

const TermsOfService = () => {
  return (
    <div className="bg-black text-white min-h-screen pt-24 pb-12 px-6">
      <Helmet>
        <title>Terms of Service - Mega Komputer Indonesia</title>
      </Helmet>
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold mb-8 text-cyan-400">Terms of Service</h1>
        
        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">1. Ketentuan Umum</h2>
          <p className="text-gray-400 leading-relaxed">
            Dengan mengakses dan menggunakan layanan Mega Komputer Indonesia, Anda setuju untuk terikat oleh syarat dan ketentuan ini. Jika Anda tidak setuju dengan bagian mana pun dari ketentuan ini, Anda tidak diperkenankan menggunakan layanan kami.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">2. Layanan Perbaikan</h2>
          <p className="text-gray-400 leading-relaxed">
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Kami akan melakukan diagnosis awal terhadap perangkat Anda sebelum melakukan perbaikan.</li>
              <li>Estimasi biaya dan waktu pengerjaan akan disampaikan setelah diagnosis.</li>
              <li>Kami tidak bertanggung jawab atas hilangnya data selama proses perbaikan. Pelanggan disarankan untuk melakukan backup data sebelum menyerahkan perangkat.</li>
              <li>Garansi layanan berlaku sesuai dengan ketentuan yang tertulis pada nota tagihan.</li>
            </ul>
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">3. Pembayaran</h2>
          <p className="text-gray-400 leading-relaxed">
            Pembayaran untuk layanan dan produk harus dilunasi setelah pengerjaan selesai atau barang diterima, kecuali ada kesepakatan lain yang tertulis. Kami menerima pembayaran melalui transfer bank, dompet digital, dan tunai.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">4. Pembatalan Layanan</h2>
          <p className="text-gray-400 leading-relaxed">
            Jika Anda membatalkan layanan setelah diagnosis dilakukan namun sebelum perbaikan dimulai, biaya diagnosis mungkin tetap dikenakan. Jika pembatalan dilakukan saat perbaikan sedang berlangsung, Anda akan dikenakan biaya untuk pekerjaan yang telah dilakukan dan suku cadang yang telah digunakan.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">5. Hukum yang Berlaku</h2>
          <p className="text-gray-400 leading-relaxed">
            Syarat dan ketentuan ini diatur dan ditafsirkan sesuai dengan hukum Republik Indonesia. Setiap sengketa yang timbul sehubungan dengan ketentuan ini akan diselesaikan di pengadilan yang berwenang di Indonesia.
          </p>
        </section>

        <div className="pt-8 text-sm text-gray-500">
          Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;

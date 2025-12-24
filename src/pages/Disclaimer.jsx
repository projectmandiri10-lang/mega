import React from 'react';
import { Helmet } from 'react-helmet-async';

const Disclaimer = () => {
  return (
    <div className="bg-black text-white min-h-screen pt-24 pb-12 px-6">
      <Helmet>
        <title>Disclaimer - Mega Komputer Indonesia</title>
      </Helmet>
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold mb-8 text-cyan-400">Disclaimer</h1>
        
        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">1. Konten Website</h2>
          <p className="text-gray-400 leading-relaxed">
            Informasi yang disediakan di website Mega Komputer Indonesia adalah untuk tujuan informasi umum saja. Meskipun kami berusaha untuk menjaga informasi tetap akurat dan terkini, kami tidak membuat pernyataan atau jaminan apa pun, tersurat maupun tersirat, tentang kelengkapan, keakuratan, keandalan, kesesuaian, atau ketersediaan sehubungan dengan website atau informasi, produk, layanan, atau grafik terkait yang terdapat di website untuk tujuan apa pun.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">2. Layanan Pihak Ketiga</h2>
          <p className="text-gray-400 leading-relaxed">
            Layanan kami mungkin menyertakan link ke situs web pihak ketiga yang tidak dikendalikan oleh Mega Komputer Indonesia. Kami tidak memiliki kendali atas, dan tidak bertanggung jawab atas, konten, kebijakan privasi, atau praktik dari situs web atau layanan pihak ketiga mana pun.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">3. Batasan Tanggung Jawab</h2>
          <p className="text-gray-400 leading-relaxed">
            Dalam keadaan apa pun kami tidak akan bertanggung jawab atas kerugian atau kerusakan apa pun termasuk namun tidak terbatas pada, kerugian atau kerusakan tidak langsung atau konsekuensial, atau kerugian atau kerusakan apa pun yang timbul dari hilangnya data atau keuntungan yang timbul dari, atau sehubungan dengan, penggunaan website atau layanan kami.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 text-silver">4. Risiko Layanan</h2>
          <p className="text-gray-400 leading-relaxed">
            Penggunaan layanan perbaikan perangkat keras dan perangkat lunak mengandung risiko bawaan. Meskipun teknisi kami bersertifikat dan berpengalaman, kegagalan komponen yang tidak terduga dapat terjadi selama proses perbaikan. Dengan menggunakan layanan kami, Anda memahami dan menerima risiko ini.
          </p>
        </section>

        <div className="pt-8 text-sm text-gray-500">
          Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;

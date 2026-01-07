import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Helmet, HelmetProvider } from "react-helmet-async";
import {
  Monitor, Wifi, Camera, Globe, Smartphone, Server, MapPin, Phone, Mail,
  Facebook, Instagram, Twitter, ShieldCheck, Clock, Users, Trophy, Star,
  CheckCircle, ArrowRight, Zap, Target, Award, TrendingUp, ChevronDown, Cpu,
  Store, BarChart3, LayoutDashboard, Database
} from 'lucide-react';

// Import Pages
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import Disclaimer from './pages/Disclaimer';
import RefundPolicy from './pages/RefundPolicy';
import Portfolio from './pages/Portfolio';

const useReduceMotion = () => {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  }, []);

  return reduce;
};

// ScrollToTop Component
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setVisible(localStorage.getItem("cookie_consent") !== "accepted");
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/90 backdrop-blur border-t border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-300">
        <p>
          Website ini menggunakan cookie untuk meningkatkan pengalaman pengguna.
          Dengan melanjutkan, Anda menyetujui penggunaan cookie sesuai
          <Link to="/privacy-policy" className="text-white underline ml-1">Privacy Policy</Link>.
        </p>
        <button
          onClick={() => {
            localStorage.setItem("cookie_consent", "accepted");
            setVisible(false);
          }}
          className="px-6 py-2 rounded-lg bg-gradient-to-r from-tech-blue to-cyber-cyan text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Terima
        </button>
      </div>
    </div>
  );
}

// Hero Section
function HeroSection() {
  const reduceMotion = useReduceMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-[#0a0f1c] to-[#0f1419]">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-tech-blue/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyber-cyan/20 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-tech-blue-light/10 to-transparent rounded-full animate-float"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-20"></div>

      <motion.div
        style={reduceMotion ? undefined : { y, opacity }}
        className="relative z-10 max-w-6xl mx-auto px-6 text-center"
      >
        <motion.div
          initial={reduceMotion ? undefined : { scale: 0.9, opacity: 0 }}
          animate={reduceMotion ? undefined : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block px-6 py-2 rounded-full glass text-cyber-cyan text-sm font-semibold tracking-wide">
            ✨ IT Support Profesional #1 di Tangerang
          </span>
        </motion.div>

        <motion.h1
          initial={reduceMotion ? undefined : { y: 30, opacity: 0 }}
          animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
        >
          <span className="text-gradient">Solusi IT</span>
          <br />
          <span className="text-white">Untuk Bisnis Modern</span>
        </motion.h1>

        <motion.p
          initial={reduceMotion ? undefined : { y: 20, opacity: 0 }}
          animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed"
        >
          Dari service komputer, instalasi jaringan, hingga pengembangan aplikasi custom.
          Kami adalah partner teknologi terpercaya untuk transformasi digital bisnis Anda.
        </motion.p>

        <motion.div
          initial={reduceMotion ? undefined : { y: 20, opacity: 0 }}
          animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="https://wa.me/6285156861485"
            className="group px-8 py-4 rounded-xl bg-gradient-to-r from-tech-blue to-cyber-cyan text-white font-bold text-lg shadow-lg hover:shadow-cyber-cyan/50 transition-all duration-300 flex items-center gap-2"
          >
            Konsultasi Gratis
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#services"
            className="px-8 py-4 rounded-xl glass text-white font-semibold text-lg hover:bg-white/20 transition-all duration-300"
          >
            Lihat Layanan
          </a>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={reduceMotion ? undefined : { y: 20, opacity: 0 }}
          animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-gray-400"
        >
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-cyber-cyan" />
            <span>Garansi Service</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-cyber-cyan" />
            <span>Response Cepat 24/7</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-cyber-cyan" />
            <span>Teknisi Bersertifikat</span>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={reduceMotion ? undefined : { opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-8 h-8 text-gray-400" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

// Stats Section
function StatsSection() {
  const stats = [
    { icon: <Users className="w-8 h-8" />, number: "1000+", label: "Klien Puas" },
    { icon: <Trophy className="w-8 h-8" />, number: "5+", label: "Tahun Pengalaman" },
    { icon: <CheckCircle className="w-8 h-8" />, number: "2500+", label: "Project Selesai" },
    { icon: <Clock className="w-8 h-8" />, number: "24/7", label: "Support" },
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-[#0f1419] to-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(21,96,189,0.1),transparent_70%)]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-tech-blue/20 to-cyber-cyan/20 text-cyber-cyan mb-4 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2 group-hover:text-cyber-cyan transition-colors">
                {stat.number}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Services Section
const services = [
  {
    icon: <Monitor className="w-10 h-10" />,
    title: "Service Komputer & Laptop",
    description: "Perbaikan hardware & software komputer/laptop segala merk dengan garansi. Install ulang Windows, upgrade komponen, recovery data.",
    features: ["Garansi Service", "Teknisi Bersertifikat", "Harga Kompetitif"]
  },
  {
    icon: <Wifi className="w-10 h-10" />,
    title: "Jaringan & Mikrotik",
    description: "Instalasi & setting jaringan LAN, WiFi, Mikrotik untuk kantor, cafe, & rumah. Optimasi kecepatan internet dan keamanan jaringan.",
    features: ["Setting Mikrotik", "WiFi Management", "Network Security"]
  },
  {
    icon: <Camera className="w-10 h-10" />,
    title: "Pasang CCTV",
    description: "Pemasangan paket CCTV analog & IP Camera berkualitas, bisa pantau online via smartphone. Instalasi profesional dengan garansi.",
    features: ["CCTV Analog & IP", "Remote Viewing", "Recording 24/7"]
  },
  {
    icon: <Globe className="w-10 h-10" />,
    title: "Website & Web Apps",
    description: "Pembuatan website company profile, toko online, hingga aplikasi web custom yang kompleks (SaaS/ERP). Modern, cepat, dan aman.",
    features: ["Web Application", "Responsive Design", "SEO Optimized"]
  },
  {
    icon: <Smartphone className="w-10 h-10" />,
    title: "Aplikasi Mobile",
    description: "Pengembangan aplikasi Android & iOS custom sesuai kebutuhan bisnis Anda. Dari konsep hingga deployment di Play Store & App Store.",
    features: ["Android & iOS", "Custom Design", "Maintenance Support"]
  },
  {
    icon: <Server className="w-10 h-10" />,
    title: "IT Consultant",
    description: "Konsultasi solusi IT menyeluruh untuk efisiensi & keamanan sistem bisnis. Audit IT, planning, dan implementasi infrastruktur.",
    features: ["IT Audit", "Infrastructure Planning", "Security Consulting"]
  },
  {
    icon: <Cpu className="w-10 h-10" />,
    title: "IoT Smart Home",
    description: "Instalasi perangkat rumah pintar untuk otomatisasi lampu, AC, gembok pintu, dll. Kontrol rumah Anda dari jarak jauh via smartphone.",
    features: ["Smart Control", "Home Automation", "Energy Saving"]
  }
];

function ServicesSection() {
  return (
    <section id="services" className="py-24 px-6 bg-black relative">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-10"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-tech-blue/10 text-tech-blue text-sm font-semibold mb-4">
            LAYANAN KAMI
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Solusi IT Terlengkap</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Dari hardware hingga software, kami menyediakan layanan IT profesional
            untuk mendukung pertumbuhan bisnis Anda.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group p-8 rounded-2xl glass hover:bg-white/15 transition-all duration-300 relative overflow-hidden"
            >
              {/* Hover Gradient Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-tech-blue/0 via-cyber-cyan/0 to-tech-blue/0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>

              <div className="relative z-10">
                <div className="mb-6 inline-flex p-4 rounded-xl bg-gradient-to-br from-tech-blue/20 to-cyber-cyan/20 text-cyber-cyan group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyber-cyan transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-500">
                      <CheckCircle className="w-4 h-4 text-cyber-cyan flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://wa.me/6285156861485"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-tech-blue to-cyber-cyan text-white font-bold hover:shadow-lg hover:shadow-cyber-cyan/50 transition-all duration-300"
          >
            Konsultasi Kebutuhan IT Anda
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}


// Product Showcase Section (IDCashier)
function ProductShowcase() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-black to-[#0a0f1c] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-tech-blue/10 rounded-full blur-[100px] animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >


            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-tech-blue/10 border border-tech-blue/20 text-tech-blue text-3xl font-bold mb-8">
              <Store className="w-8 h-8" />
              <span>PRODUK APLIKASI WEBSITE</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Kelola Bisnis Lebih Mudah dengan <span className="text-gradient">IDCashier</span>
            </h2>

            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Aplikasi kasir online berbasis cloud yang dirancang untuk membantu UMKM hingga bisnis menengah.
              Pantau penjualan, stok, dan laporan keuangan dari mana saja, kapan saja.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-cyber-cyan shrink-0">
                  <LayoutDashboard className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Dashboard Realtime</h4>
                  <p className="text-gray-400 text-sm">Pantau omzet dan performa toko secara langsung melalui dashboard interaktif.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-cyber-cyan shrink-0">
                  <Database className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Manajemen Stok</h4>
                  <p className="text-gray-400 text-sm">Kontrol persediaan barang masuk dan keluar dengan akurat untuk mencegah selisih stok.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-cyber-cyan shrink-0">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Laporan Keuangan</h4>
                  <p className="text-gray-400 text-sm">Laporan laba rugi otomatis yang detail untuk analisa perkembangan bisnis Anda.</p>
                </div>
              </div>
            </div>

            <a
              href="https://idcashier.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-tech-blue to-cyber-cyan text-white font-bold shadow-lg hover:shadow-cyber-cyan/50 transition-all duration-300 transform hover:-translate-y-1"
            >
              Coba Gratis Sekarang
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Devices Mockup Placeholder */}
            <div className="relative rounded-2xl overflow-hidden glass border border-white/10 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-tech-blue/20 to-transparent"></div>
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?w=800&q=80"
                alt="IDCashier Dashboard Preview"
                className="w-full h-auto object-cover opacity-90 hover:scale-105 transition-transform duration-700"
              />

              {/* Floating Badge */}
              <div className="absolute bottom-6 right-6 p-4 rounded-xl bg-black/80 backdrop-blur border border-white/10 flex items-center gap-3 shadow-xl animate-float">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-white font-semibold text-sm">System Online</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Why Choose Us Section
function WhyChooseUsSection() {
  const reasons = [
    {
      icon: <ShieldCheck className="w-12 h-12" />,
      title: "Garansi & Berkualitas",
      description: "Setiap pekerjaan dilengkapi garansi dan dikerjakan oleh teknisi bersertifikat dengan standar kualitas tinggi."
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Response Cepat",
      description: "Tim support kami siap membantu 24/7. Response time maksimal 2 jam untuk area Tangerang dan sekitarnya."
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: "Solusi Tepat Sasaran",
      description: "Kami tidak hanya memperbaiki masalah, tapi memberikan solusi jangka panjang yang sesuai dengan kebutuhan bisnis Anda."
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: "Harga Transparan",
      description: "Tidak ada biaya tersembunyi. Estimasi harga jelas sebelum pekerjaan dimulai dan bisa disesuaikan dengan budget."
    }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-black to-[#0a0f1c] relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg"
          alt="Team collaboration - fauxels on Pexels"
          className="w-full h-full object-cover opacity-10"
          style={{ width: '100%', height: '100%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/90 to-[#0a0f1c]/90"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-cyber-cyan/10 text-cyber-cyan text-sm font-semibold mb-4">
            KEUNGGULAN KAMI
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Mengapa Pilih Kami?</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Komitmen kami adalah memberikan pelayanan terbaik dengan standar profesional tinggi
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex gap-6 p-8 rounded-2xl glass hover:bg-white/15 transition-all duration-300 group"
            >
              <div className="flex-shrink-0">
                <div className="p-4 rounded-xl bg-gradient-to-br from-tech-blue/20 to-cyber-cyan/20 text-cyber-cyan group-hover:scale-110 transition-transform duration-300">
                  {reason.icon}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyber-cyan transition-colors">
                  {reason.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection() {
  const testimonials = [
    {
      name: "Budi Santoso",
      role: "Owner Cafe & Resto",
      image: "/testimonials/Budi.jpeg",
      rating: 5,
      text: "Pasang CCTV dan WiFi untuk cafe saya. Hasilnya sangat memuaskan! Teknisi profesional, harga terjangkau, dan hasilnya rapi. Sekarang saya bisa pantau cafe dari rumah."
    },
    {
      name: "Sarah Wijaya",
      role: "Marketing Manager",
      image: "/testimonials/Sarah.jpeg",
      rating: 5,
      text: "Laptop kantor saya bermasalah dan deadline mendekat. Tim Mega Komputer response sangat cepat dan langsung datang. Service tuntas dalam hitungan jam. Sangat recommended!"
    },
    {
      name: "Ahmad Rahman",
      role: "Pemilik Toko Online",
      image: "/testimonials/Ahmad.jpeg",
      rating: 5,
      text: "Website toko online saya dibuat oleh Mega Komputer. Tampilannya modern, mudah digunakan, dan orderan jadi meningkat. Terima kasih atas kerja kerasnya!"
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#0a0f1c] relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-tech-blue/10 text-tech-blue text-sm font-semibold mb-4">
            TESTIMONI
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Kata Mereka</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Ribuan klien telah mempercayai kami sebagai partner IT mereka
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl glass hover:bg-white/15 transition-all duration-300 group"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full"
                  style={{ width: '48px', height: '48px' }}
                />
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Process Section
function ProcessSection() {
  const steps = [
    {
      number: "01",
      title: "Konsultasi",
      description: "Hubungi kami via WhatsApp atau datang langsung ke kantor untuk konsultasi gratis"
    },
    {
      number: "02",
      title: "Analisis",
      description: "Tim kami akan menganalisis kebutuhan dan memberikan solusi terbaik dengan estimasi biaya"
    },
    {
      number: "03",
      title: "Eksekusi",
      description: "Teknisi bersertifikat kami akan mengerjakan dengan standar kualitas tinggi"
    },
    {
      number: "04",
      title: "Selesai",
      description: "Testing, training penggunaan, dan garansi untuk memastikan kepuasan Anda"
    }
  ];

  return (
    <section className="py-24 px-6 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,217,255,0.1),transparent_50%)]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-cyber-cyan/10 text-cyber-cyan text-sm font-semibold mb-4">
            CARA KERJA
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Proses Mudah & Cepat</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            4 langkah sederhana untuk mendapatkan solusi IT terbaik
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-cyber-cyan/50 to-transparent"></div>
              )}

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-tech-blue to-cyber-cyan mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-4xl font-bold text-white">{step.number}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyber-cyan transition-colors">
                  {step.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Berapa lama waktu pengerjaan service komputer?",
      answer: "Tergantung jenis kerusakan. Untuk masalah software biasanya 1-3 jam. Untuk hardware yang perlu sparepart, maksimal 3 hari kerja. Kami selalu berusaha memberikan waktu penyelesaian secepat mungkin."
    },
    {
      question: "Apakah ada garansi untuk service yang dilakukan?",
      answer: "Ya, semua service kami bergaransi. Untuk service hardware garansi 1-3 bulan tergantung jenis pekerjaan. Untuk instalasi software garansi 1 bulan. Garansi mencakup pekerjaan yang sama, tidak termasuk kerusakan baru."
    },
    {
      question: "Apakah bisa service di tempat (on-site)?",
      answer: "Bisa! Kami melayani service on-site untuk area Tangerang dan sekitarnya. Untuk beberapa kasus memang lebih efisien dikerjakan di workshop, namun untuk instalasi jaringan, CCTV, dll kami datang ke lokasi."
    },
    {
      question: "Bagaimana cara konsultasi dan pemesanan layanan?",
      answer: "Sangat mudah! Hubungi kami via WhatsApp di +62 851-5686-1485 atau datang langsung ke kantor kami. Tim kami akan memberikan konsultasi gratis dan estimasi biaya yang transparan."
    },
    {
      question: "Apakah menerima proyek untuk perusahaan/korporat?",
      answer: "Ya, kami berpengalaman menangani proyek IT untuk perusahaan. Dari instalasi jaringan kantor, server, CCTV, hingga pengembangan sistem custom. Kami juga menyediakan kontrak maintenance bulanan."
    }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#0a0f1c] to-black">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-tech-blue/10 text-tech-blue text-sm font-semibold mb-4">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Pertanyaan Umum</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Temukan jawaban untuk pertanyaan yang sering diajukan
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-white/10 transition-colors"
              >
                <span className="font-semibold text-white pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-cyber-cyan flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''
                    }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96' : 'max-h-0'
                  }`}
              >
                <div className="px-6 pb-5 text-gray-400 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="py-24 px-6 bg-gradient-to-br from-tech-blue via-tech-blue-light to-cyber-cyan relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/20 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        <TrendingUp className="w-16 h-16 mx-auto mb-6 text-white" />
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Siap Tingkatkan Performa IT Bisnis Anda?
        </h2>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
          Konsultasikan kebutuhan IT Anda dengan tim expert kami. Dapatkan solusi terbaik
          yang disesuaikan dengan budget dan kebutuhan bisnis.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/6285156861485"
            className="px-8 py-4 rounded-xl bg-white text-tech-blue font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl"
          >
            Hubungi Kami Sekarang
          </a>
          <a
            href="tel:+6285156861485"
            className="px-8 py-4 rounded-xl bg-white/10 backdrop-blur text-white font-semibold text-lg border-2 border-white hover:bg-white/20 transition-colors"
          >
            +62 851-5686-1485
          </a>
        </div>
      </motion.div>
    </section>
  );
}

// Maps Section
function MapsSection() {
  return (
    <section id="maps" className="py-24 bg-black px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-cyber-cyan/10 text-cyber-cyan text-sm font-semibold mb-4">
            LOKASI
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Kunjungi Kami</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Kantor kami berlokasi strategis di Tangerang, mudah diakses dari berbagai area
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden glass"
        >
          <div className="w-full h-[420px]">
            <iframe
              title="Mega Komputer Indonesia Maps"
              src="https://www.google.com/maps?q=Jl%20Buaran%20PLN%20No.112%20Cikokol%20Tangerang&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            ></iframe>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <a
            href="https://www.google.com/maps/search/?api=1&query=Jl+Buaran+PLN+No.112+Cikokol+Tangerang"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl glass hover:bg-white/15 text-white font-semibold transition-all duration-300"
          >
            <MapPin className="w-5 h-5 text-cyber-cyan" />
            Buka di Google Maps
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/logo.svg" alt="Logo" className="w-12 h-12 object-contain" />
              <h3 className="text-2xl font-bold text-gradient">MEGA KOMPUTER</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Solusi IT terbaik untuk bisnis dan personal. Kami siap membantu mengatasi masalah teknologi Anda dengan pelayanan profesional dan terpercaya.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-cyber-cyan hover:bg-white/20 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-cyber-cyan hover:bg-white/20 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-cyber-cyan hover:bg-white/20 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Layanan</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="/#services" className="hover:text-cyber-cyan transition-colors">Service Komputer</a></li>
              <li><a href="/#services" className="hover:text-cyber-cyan transition-colors">Install Ulang Windows</a></li>
              <li><a href="/#services" className="hover:text-cyber-cyan transition-colors">Pasang CCTV</a></li>
              <li><a href="/#services" className="hover:text-cyber-cyan transition-colors">Setting Mikrotik</a></li>
              <li><a href="/#services" className="hover:text-cyber-cyan transition-colors">Pembuatan Website</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Kontak</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cyber-cyan shrink-0 mt-0.5" />
                <span>Jl Buaran PLN No.112, Cikokol, Tangerang, Banten</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-cyber-cyan shrink-0" />
                <a href="tel:+6285156861485" className="hover:text-cyber-cyan transition-colors">+62 851-5686-1485</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-cyber-cyan shrink-0" />
                <a href="mailto:info@megakomputerindonesia.com" className="hover:text-cyber-cyan transition-colors">info@megakomputerindonesia.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Legal</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/privacy-policy" className="hover:text-cyber-cyan transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service" className="hover:text-cyber-cyan transition-colors">Terms of Service</Link></li>
              <li><Link to="/disclaimer" className="hover:text-cyber-cyan transition-colors">Disclaimer</Link></li>
              <li><Link to="/refund-policy" className="hover:text-cyber-cyan transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Mega Komputer Indonesia. All rights reserved.</p>
          <p>Made with ❤️ in Tangerang</p>
        </div>
      </div>
    </footer>
  );
}

// Home Page
function Home() {
  return (
    <>
      <Helmet>
        <title>IT Support Tangerang | Service Komputer & CCTV – Mega Komputer Indonesia</title>
        <meta name="description" content="Mega Komputer Indonesia adalah jasa IT Support Tangerang: service komputer & laptop, instal ulang, pasang CCTV, jaringan, Mikrotik, website & aplikasi." />
        <meta name="keywords" content="IT Support Tangerang, Service Komputer Tangerang, Pasang CCTV Tangerang, Jasa IT Tangerang" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://megakomputerindonesia.com" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Mega Komputer Indonesia",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Jl Buaran PLN No.112, Cikokol",
              "addressLocality": "Tangerang",
              "addressRegion": "Banten",
              "addressCountry": "ID"
            },
            "telephone": "+62-851-5686-1485",
            "url": "https://megakomputerindonesia.com",
            "areaServed": "Tangerang",
            "serviceType": "IT Support"
          })}
        </script>
      </Helmet>

      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <ProductShowcase />
      <WhyChooseUsSection />
      <ProcessSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <MapsSection />
    </>
  );
}

// Main App
export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <div className="bg-black text-white font-body">
          {/* Navigation */}
          <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-xl border-b border-white/10 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
              <Link to="/" className="flex items-center gap-2 text-xl font-bold text-gradient tracking-wider group">
                <img src="/logo.svg" alt="Logo" className="w-10 h-10 object-contain group-hover:rotate-12 transition-transform duration-300" />
                MEGA KOMPUTER
              </Link>
              <div className="hidden md:flex items-center gap-8">
                <Link to="/" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Home</Link>
                <a href="#services" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Layanan</a>
                <Link to="/portfolio" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Portfolio</Link>
                <a href="#maps" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Kontak</a>
              </div>
              <a
                href="https://wa.me/6285156861485"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-tech-blue to-cyber-cyan text-white font-semibold hover:shadow-lg hover:shadow-cyber-cyan/50 transition-all duration-300"
              >
                WhatsApp
              </a>
            </div>
          </nav>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/disclaimer" element={<Disclaimer />} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
          </Routes>

          <Footer />

          {/* Floating WhatsApp Button */}
          <motion.a
            href="https://wa.me/6285156861485"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-gradient-to-r from-green-500 to-green-400 text-white px-6 py-4 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all duration-300 group"
          >
            <Phone className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            <span className="font-bold hidden sm:inline">Chat Sekarang</span>
          </motion.a>

          <CookieConsent />
        </div>
      </Router>
    </HelmetProvider>
  );
}
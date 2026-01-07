import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, CheckCircle, Server, ShieldCheck, Wifi, Monitor, Printer, Globe, Cpu, Wrench } from 'lucide-react';

// Expertise Data
const expertiseItems = [
    { icon: <Monitor className="w-6 h-6" />, title: "Service Komputer & Laptop", desc: "Perbaikan hardware & software profesional." },
    { icon: <Wrench className="w-6 h-6" />, title: "Perawatan Berkala", desc: "Maintenance rutin untuk performa optimal." },
    { icon: <Wifi className="w-6 h-6" />, title: "Instalasi Jaringan LAN", desc: "Perancangan network kabel & wireless stabil." },
    { icon: <Printer className="w-6 h-6" />, title: "Service Printer", desc: "Perbaikan berbagai tipe printer." },
    { icon: <ShieldCheck className="w-6 h-6" />, title: "Pemasangan CCTV", desc: "Solusi keamanan rumah & bisnis 24/7." },
    { icon: <ShieldCheck className="w-6 h-6" />, title: "Maintenance CCTV", desc: "Pengecekan & optimasi sistem kamera." },
    { icon: <Globe className="w-6 h-6" />, title: "Website & Web Apps", desc: "Pembuatan sistem & profil perusahaan profesional." },
    { icon: <Cpu className="w-6 h-6" />, title: "IoT Smart Home", desc: "Otomatisasi rumah dengan kontrol smartphone." },
    { icon: <Wifi className="w-6 h-6" />, title: "Setting Mikrotik", desc: "Manajemen bandwidth & keamanan jaringan." },
    { icon: <Server className="w-6 h-6" />, title: "IT Consultant", desc: "Konsultasi infrastruktur IT strategis." },
];

// Projects Data
const projects = [
    {
        image: "/portfolio/datacenter-work.jpg",
        title: "Perbaikan Jaringan Data Center",
        category: "Infrastruktur",
        location: "Telkom Serpong",
        description: "Perbaikan total infrastruktur jaringan fiber optik dan manajemen rak server tenant."
    },
    {
        image: "/portfolio/cctv-install.jpg",
        title: "Pemasangan CCTV Outdoor",
        category: "Keamanan",
        location: "Kawasan Industri Bogor",
        description: "Instalasi 32 titik kamera outdoor high-resolution untuk monitoring area pabrik."
    },
    {
        image: "/portfolio/lab-setup.jpg",
        title: "Setup Lab Komputer",
        category: "Edukasi",
        location: "Tangerang",
        description: "Pengadaan dan instalasi 40 unit PC beserta jaringan lokal untuk laboratorium sekolah."
    },
    {
        image: "/portfolio/panel-work.jpg",
        title: "Sistem Akses Door",
        category: "Security",
        location: "Sentul City",
        description: "Instalasi dan pemrograman sistem akses kontrol pintu terintegrasi."
    },
    {
        image: "/portfolio/repair-work.jpg",
        title: "Maintenance Server & PC",
        category: "Maintenance",
        location: "Perkantoran Jakarta",
        description: "Kontrak maintenance bulanan untuk 100+ unit PC dan optimasi performa server."
    },
    {
        image: "/portfolio/outdoor-install.jpg",
        title: "Instalasi Jarak Jauh",
        category: "Networking",
        location: "Luar Jawa",
        description: "Project instalasi jaringan wireless point-to-point jarak jauh untuk area perkebunan."
    },
];

export default function Portfolio() {
    return (
        <>
            <Helmet>
                <title>Portfolio & Layanan | Mega Komputer Indonesia</title>
                <meta name="description" content="Portfolio proyek IT Mega Komputer Indonesia: Data Center, CCTV, Jaringan, dan pengembangan aplikasi. Pengalaman 15+ tahun." />
            </Helmet>

            <div className="pt-24 min-h-screen bg-background text-white">

                {/* HERO SECTION */}
                <section className="px-6 py-20 relative overflow-hidden flex items-center justify-center min-h-[60vh]">
                    <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0f1c] to-black z-0"></div>
                    {/* Animated Glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-tech-blue/20 rounded-full blur-[100px] animate-pulse-slow"></div>

                    <div className="max-w-4xl mx-auto text-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 mb-8"
                        >
                            <CheckCircle className="w-4 h-4 text-cyber-cyan" />
                            <span className="text-sm font-medium text-gray-300">15+ Tahun Pengalaman Nasional & Internasional</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
                        >
                            Mega Komputer <br />
                            <span className="text-gradient">Indonesia</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
                        >
                            Partner solusi IT terpercaya Anda. Spesialisasi dalam infrastruktur Data Center,
                            Jaringan Kompleks, Sistem Keamanan CCTV, hingga Pengembangan Software.
                        </motion.p>
                    </div>
                </section>

                {/* ABOUT SECTION */}
                <section className="px-6 py-20 bg-black relative">
                    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                Dedikasi untuk <span className="text-gradient">Kualitas & Inovasi</span>
                            </h2>
                            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
                                <p>
                                    Selama lebih dari satu dekade, Mega Komputer Indonesia telah menjadi tulang punggung teknologi bagi
                                    berbagai sektor bisnis. Kami tidak hanya memperbaiki masalah, tetapi merancang sistem yang
                                    mencegah masalah tersebut muncul kembali.
                                </p>
                                <p>
                                    Dari maintenance rutin perangkat kantor hingga instalasi infrastruktur vital seperti Data Center,
                                    tim kami bekerja dengan standar prosedur ketat dan presisi tinggi. Kepercayaan klien adalah
                                    aset terbesar kami.
                                </p>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative aspect-video rounded-2xl overflow-hidden glass border border-white/10 group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-tech-blue/20 to-transparent z-10"></div>
                            <img
                                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80"
                                alt="Technology Team"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                        </motion.div>
                    </div>
                </section>

                {/* EXPERTISE SECTION */}
                <section className="px-6 py-20 bg-[#0a0f1c] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-3xl"></div>
                    <div className="max-w-7xl mx-auto relative z-10">
                        <div className="text-center mb-16">
                            <span className="text-cyber-cyan text-sm font-bold tracking-wider uppercase mb-2 block">Layanan Kami</span>
                            <h2 className="text-3xl md:text-5xl font-bold text-white">
                                Keahlian & <span className="text-gradient">Solusi Unggulan</span>
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                            {expertiseItems.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className="p-6 rounded-xl glass hover:bg-white/10 transition-all duration-300 border border-white/5 hover:border-cyber-cyan/30 group"
                                >
                                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-tech-blue/20 to-cyber-cyan/20 flex items-center justify-center text-cyber-cyan mb-4 group-hover:scale-110 transition-transform">
                                        {item.icon}
                                    </div>
                                    <h3 className="font-bold text-lg mb-2 group-hover:text-white transition-colors">{item.title}</h3>
                                    <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* PROJECTS SECTION */}
                <section className="px-6 py-24 bg-black">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12"
                        >
                            <div>
                                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                                    Dokumentasi <span className="text-gradient">Portfolio_</span>
                                </h2>
                                <p className="text-gray-400 max-w-xl">
                                    Jejak rekam profesional kami dalam menangani berbagai tantangan IT client.
                                </p>
                            </div>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {projects.map((project, index) => (
                                <motion.article
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="group rounded-2xl overflow-hidden glass border border-white/10 hover:border-cyber-cyan/50 transition-all duration-500 hover:-translate-y-2"
                                >
                                    <div className="relative h-64 overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity"></div>
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute top-4 right-4 z-20">
                                            <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur text-cyber-cyan text-xs font-bold border border-white/10">
                                                {project.category}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="p-6 relative">
                                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyber-cyan transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="text-gray-400 text-sm leading-relaxed mb-6 border-b border-white/10 pb-6">
                                            {project.description}
                                        </p>
                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <MapPin className="w-4 h-4 text-tech-blue" />
                                            <span className="group-hover:text-white transition-colors">{project.location}</span>
                                        </div>
                                    </div>
                                </motion.article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CONTACT CTA SECTION */}
                <section className="px-6 py-24 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-tech-blue max-w-7xl mx-auto rounded-3xl opacity-10 blur-3xl"></div>

                    <div className="max-w-4xl mx-auto text-center relative z-10 glass rounded-3xl p-12 border border-white/10">
                        <h2 className="text-3xl md:text-5xl font-bold mb-8">
                            Siap Memulai Project IT Anda?
                        </h2>
                        <div className="grid md:grid-cols-3 gap-8 text-left mb-12">
                            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5">
                                <MapPin className="w-8 h-8 text-cyber-cyan shrink-0" />
                                <div>
                                    <h4 className="font-bold text-white mb-1">Lokasi</h4>
                                    <p className="text-sm text-gray-400">Jl Buaran PLN, Cikokol, Tangerang</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5">
                                <Phone className="w-8 h-8 text-cyber-cyan shrink-0" />
                                <div>
                                    <h4 className="font-bold text-white mb-1">Telepon</h4>
                                    <p className="text-sm text-gray-400">+62 851-5686-1485</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5">
                                <Mail className="w-8 h-8 text-cyber-cyan shrink-0" />
                                <div>
                                    <h4 className="font-bold text-white mb-1">Email</h4>
                                    <p className="text-sm text-gray-400">support@megakomindo.com</p>
                                </div>
                            </div>
                        </div>

                        <a
                            href="https://wa.me/6285156861485"
                            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-tech-blue to-cyber-cyan text-white font-bold text-lg hover:shadow-lg hover:shadow-cyber-cyan/50 transition-all duration-300 transform hover:-translate-y-1"
                        >
                            Hubungi Kami Sekarang
                            <CheckCircle className="w-5 h-5" />
                        </a>
                    </div>
                </section>

            </div>
        </>
    );
}

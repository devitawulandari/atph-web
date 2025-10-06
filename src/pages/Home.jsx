import React from "react";
import NewsCard from "../components/NewsCard";
import Berita from "../components/Berita";

const articles = [
  {
    id: 1,
    title: "2 Siswa ATPH Meraih Beasiswa Petani Muda Tahun 2025",
    excerpt: "Pertemuan para pemimpin dunia membahas isu-isu global yang sedang berkembang dan solusi bersama.",
    category: "Politik",
    time: "2 jam lalu",
    image: "/images/1.jpeg",
  },
  {
    id: 2,
    title: "Tim Pertanian eskalaber raih juara 1",
    excerpt: "Laporan terbaru menunjukkan pertumbuhan ekonomi yang signifikan di berbagai sektor industri.",
    category: "Ekonomi",
    time: "5 jam lalu",
    image: "/images/2.jpg",
  },
  {
    id: 3,
    title: "Pemuliaan dan Perbenihan Tanaman",
    excerpt: "Laporan terbaru menunjukkan pertumbuhan ekonomi yang signifikan di berbagai sektor industri.",
    category: "Ekonomi",
    time: "5 jam lalu",
    image: "/images/3.jpg",
  },
  {
    id: 4,
    title: "Pertumbuhan Ekonomi Kuartal Ini Melesat",
    excerpt: "Laporan terbaru menunjukkan pertumbuhan ekonomi yang signifikan di berbagai sektor industri.",
    category: "Ekonomi",
    time: "5 jam lalu",
    image: "/images/4.jpg",
  },
];

const Home = () => {
  return (
    <div className="p-6 max-w-6xl mx-auto mt-20">
      {/* Card Sambutan */}
      <section className="relative w-full text-center py-24 px-4 bg-green-800 text-white overflow-hidden">
        {/* Background Image */}
        <img
          src="/images/5.jpg"
          alt="Background otomotif"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Overlay hijau transparan */}
        <div className="absolute inset-0 bg-green-900/70" />
        
        {/* Konten */}
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-3">Selamat Datang di Jurusan ATPH</h1>
          <p className="text-lg opacity-90 mb-2">
            Agribisnis Tanaman Pangan & Holtikultura SMKN 8 Jember
          </p>
        </div>
      </section>


      {/* Komponen Berita */}
      <Berita />

      {/* Pencarian dan Daftar Berita */}
      <input
        type="text"
        placeholder="Cari berita..."
        className="border px-4 py-2 rounded-md w-full mb-6"
      />
      <h1 className="text-xl font-bold mb-4">Berita Terbaru</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {articles.map((item) => (
          <NewsCard key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
};

export default Home;

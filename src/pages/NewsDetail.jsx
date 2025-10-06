import React from 'react';
import { useParams } from 'react-router-dom';

const newsData = [
  {
    id: '1',
    title: '2 Siswa ATPH Meraih Beasiswa Petani Muda Tahun 2025',
    content:
      'Isi lengkap berita tentang 2 siswa ATPH yang meraih beasiswa petani muda tahun 2025...',
    image: '/images/1.jpeg',
  },
  {
    id: '2',
    title: 'Tim Pertanian eskalaber raih juara 1',
    content:
      'Berita lengkap tentang tim pertanian eskalaber yang berhasil meraih juara 1...',
    image: '/images/2.jpg',
  },
  {
    id: '3',
    title: 'Pemuliaan dan Perbenihan Tanaman',
    content:
      'Isi lengkap tentang pemuliaan dan perbenihan tanaman...',
    image: '/images/3.jpg',
  },
  {
    id: '4',
    title: 'Pertumbuhan Ekonomi Kuartal Ini Melesat',
    content:
      'Laporan lengkap pertumbuhan ekonomi kuartal ini yang melesat...',
    image: '/images/4.jpg',
  },
];

const NewsDetail = () => {
  const { id } = useParams();
  const news = newsData.find((item) => item.id === id);

  if (!news) {
    return <p>Berita tidak ditemukan</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{news.title}</h1>
      <img src={news.image} alt={news.title} className="w-full mb-4" />
      <p>{news.content}</p>
    </div>
  );
};

export default NewsDetail;

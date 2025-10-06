import React, { useState } from "react";

const BeritaATPH = () => {
  const [readMore, setReadMore] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 bg-background text-foreground">
      
      <div className="text-center mb-8 text-green-700">
        <h1 className="text-4xl font-bold text-primary mb-4">
          Jurusan ATPH SMKN 8 Jember
        </h1>
        <div className="flex justify-center items-center gap-4 text-muted-foreground mb-6">
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Gambar Utama */}
      <div className="mb-8 rounded-lg overflow-hidden shadow-lg w-full">
        <img 
          src="/images/6.jpg" 
          alt="Siswa SMKN 8 Jember sedang melakukan praktik pertanian modern di laboratorium hidroponik dengan tanaman sayuran hijau"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Isi Berita */}
      <div className="prose prose-lg max-w-none mb-8 text-greey-700">
        <p className="lead text-xl font-semibold text-foreground mb-6">
          Jurusan Agribisnis Tanaman Pangan dan Hortikultura (ATPH) di SMKN 8 Jember terus menunjukkan perkembangan 
          signifikan dalam mencetak lulusan yang kompeten di bidang pertanian modern.
        </p>

        <p>
          Program keahlian ATPH yang telah berdiri sejak 2010 ini menjadi salah satu jurusan unggulan 
          yang banyak diminati oleh calon siswa. Dengan kurikulum yang mengintegrasikan teori dan praktik, 
          siswa tidak hanya belajar tentang budidaya tanaman pangan dan hortikultura, tetapi juga 
          pengelolaan usaha tani dan pemasaran hasil pertanian.
        </p>

        {readMore ? (
          <>
            <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Fasilitas Lengkap untuk Praktik</h2>
            <p>
              SMKN 8 Jember dilengkapi dengan berbagai fasilitas pendukung praktik seperti kebun percobaan, 
              laboratorium kultur jaringan, rumah kaca, dan unit produksi tanaman. Hal ini memungkinkan 
              siswa untuk mendapatkan pengalaman langsung dalam mengelola usaha pertanian dari hulu hingga hilir.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
              <div className="rounded-lg overflow-hidden shadow-md">
                <img 
                  src="https://placeholder-image-service.onrender.com/image/400x300?prompt=Laboratorium%20kultur%20jaringan%20tanaman%20dengan%20peralatan%20modern&id=8c8c5db0-c2c2-4e3e-b7fb-c7e3b2f5a3e6" 
                  alt="Laboratorium kultur jaringan tanaman dengan peralatan modern dan rak-rak berisi botol kultur"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <p className="text-sm text-muted-foreground">Laboratorium kultur jaringan yang modern</p>
                </div>
              </div>
              <div className="rounded-lg overflow-hidden shadow-md">
                <img 
                  src="https://placeholder-image-service.onrender.com/image/400x300?prompt=Kebun%20percobaan%20SMK%20dengan%20berbagai%20jenis%20tanaman%20sayuran&id=7b7b4ca1-d3d3-4f4f-a8ea-a8e8a3f6b4f7" 
                  alt="Kebun percobaan dengan berbagai jenis tanaman sayuran yang tumbuh subur di bedengan"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <p className="text-sm text-muted-foreground">Kebun percobaan dengan tanaman sayuran</p>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Kerjasama dengan Dunia Usaha dan Industri</h2>
            <p>
              Jurusan ATPH telah menjalin kerjasama dengan berbagai perusahaan pertanian, Dinas Pertanian, 
              dan lembaga penelitian. Kerjasama ini tidak hanya memberikan kesempatan magang bagi siswa, 
              tetapi juga memastikan kurikulum selalu relevan dengan kebutuhan industri.
            </p>

            <p>
              "Kami memiliki program magang industri selama tiga bulan dimana siswa diterjunkan langsung 
              ke perusahaan mitra. Pengalaman ini sangat berharga bagi mereka untuk memahami dunia kerja 
              yang sesungguhnya," ujar Bapak Budi Santoso, Kepala Jurusan ATPH SMKN 8 Jember.
            </p>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Prestasi yang Membanggakan</h2>
            <p>
              Siswa jurusan ATPH telah banyak menorehkan prestasi di berbagai ajang kompetensi baik 
              tingkat regional maupun nasional. Pada tahun 2023, mereka berhasil meraih juara II 
              Lomba Kompetensi Siswa (LKS) bidang Agribisnis Tanaman Pangan dan Hortikultura 
              tingkat Provinsi Jawa Timur.
            </p>

            <p>
              Tidak hanya di bidang akademik, siswa juga aktif dalam pengembangan wirausaha. Beberapa 
              produk unggulan seperti bibit tanaman, sayuran organik, dan olahan hasil pertanian 
              telah dipasarkan secara komersial.
            </p>

            <div className="bg-muted p-6 rounded-lg my-8">
              <h3 className="text-xl font-semibold text-primary mb-4">Visi Misi Jurusan ATPH</h3>
              <p className="font-medium mb-2">Visi:</p>
              <p className="mb-4">Menjadi pusat pendidikan kejuruan pertanian yang unggul dan berdaya saing global.</p>
              
              <p className="font-medium mb-2">Misi:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Menyelenggarakan pendidikan dan pelatihan yang berkualitas di bidang pertanian</li>
                <li>Mengembangkan potensi siswa secara optimal melalui pembelajaran teori dan praktik</li>
                <li>Menjalin kerjasama dengan dunia usaha dan industri pertanian</li>
                <li>Menghasilkan lulusan yang kompeten, profesional, dan berkarakter</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-primary mt-8 mb-4">Prospek Karir Lulusan</h2>
            <p>
              Lulusan jurusan ATPH memiliki peluang karir yang sangat luas, antara lain:
            </p>
            <ul className="list-disc pl-5 space-y-2 my-4">
              <li>Technician di perusahaan pertanian</li>
              <li>Wirausaha di bidang agribisnis</li>
              <li>Penyuluh pertanian</li>
              <li>Pengelola kebun pembibitan</li>
              <li>Quality control produk pertanian</li>
              <li>Peneliti asistensi di lembaga penelitian pertanian</li>
            </ul>

            <p>
              Dengan semakin berkembangnya teknologi pertanian dan kesadaran akan ketahanan pangan, 
              permintaan terhadap tenaga terampil di bidang pertanian semakin meningkat. Jurusan ATPH 
              SMKN 8 Jember siap mencetak generasi muda yang akan menjadi tulang punggung pembangunan 
              pertanian Indonesia di masa depan.
            </p>
          </>
        ) : null}

        <button
          onClick={() => setReadMore(!readMore)}
          className="mt-6 px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
        >
          {readMore ? "Tutup Berita" : "Baca Selengkapnya"}
        </button>
      </div>

      {/* Info Penulis */}
      <div className="border-t border-border pt-6 mt-8">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
            <span className="text-lg font-semibold"></span>
          </div>
          <div>
        
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeritaATPH;
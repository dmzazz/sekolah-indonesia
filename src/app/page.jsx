"use client";

import CardDataSekolah from "@/components/organisms/Card/CardDataSekolah";
import CardJumlah from "@/components/organisms/Card/CardJumlah";
import Search from "@/components/organisms/Search";
import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/sekolah`)
      .then((response) => response.json())
      .then((response) => {
        setData(response);
      });
  });

  return (
    <>
      <section className="mb-10 w-full min-h-[350px] flex items-center justify-center">
        <div className="flex flex-col gap-4 items-center">
          <span className="bg-violet-300 text-violet-800 rounded-lg px-4 py-1 w-fit">Portal Data Terlengkap by Perisaiku</span>
          <span className="text-6xl text-violet-500 font-semibold w-fit">Temukan Sekolah Impian Anda</span>
          <Button>Jelajahi Sekarang</Button>
        </div>
      </section>

      {/* Search by nama sekolah */}
      <Search />

      {/* Card Jumlah */}
      <CardJumlah title="total sekolah" icon={<GraduationCap />} total={data.total_data} />

      {/* Data Sekolah */}
      <h2 className="mt-10 mb-4 font-bold">Data Sekolah</h2>
      <div className="mb-1">
        Menampilkan <span className="font-bold">{data.per_page}</span> data sekolah dari <span className="font-bold">{data.total_data?.toLocaleString()} data sekolah</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 space-y-5">
        {data.dataSekolah?.map((item) => (
          <CardDataSekolah key={item.id} bentuk={item.bentuk} nama_sekolah={item.sekolah} npsn={item.npsn} alamat_jalan={item.alamat_jalan} kecamatan={item.kecamatan} kabupaten_kota={item.kabupaten_kota} provinsi={item.propinsi} />
        ))}
      </div>
    </>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LocateIcon, MapPin, Star } from "lucide-react";
import React from "react";

const CardDataSekolah = ({ id, bentuk, nama_sekolah, npsn, alamat_jalan, kecamatan, kabupaten_kota, provinsi }) => {
  return (
    <Card id={id} className="min-w-[300px]">
      <div className="flex items-center">
        <div className="bg-amber-400 p-4 rounded-lg shadow-md">{bentuk}</div>
        <div className="ml-5 grow">
          <CardTitle>{nama_sekolah}</CardTitle>
          <span>{npsn}</span>
        </div>
      </div>

      <CardContent>
        <div className="flex items-center">
          <MapPin className="mr-1 w-5 h-5" />
          {alamat_jalan}
        </div>
        <div className="flex items-center">
          <MapPin className="mr-1 w-3 h-3 " />
          {kecamatan}
        </div>
        <div className="flex items-center">
          <LocateIcon className="mr-1 w-3 h-3 " />• {kabupaten_kota}
        </div>
        <div className="flex items-center">
          <Star className="mr-1 w-3 h-3 " />
          {provinsi}
        </div>
      </CardContent>
    </Card>
  );
};

export default CardDataSekolah;

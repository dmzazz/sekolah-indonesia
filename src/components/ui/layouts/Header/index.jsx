import Link from "next/link";
import React from "react";

const Header = () => {
  const itemsNavbar = [
    {
      title: "Sekolah",
      path: "/sekolah",
    },
    {
      title: "Berita",
      path: "/berita",
    },
    {
      title: "Statistik",
      path: "/statistik",
    },
    {
      title: "Peta",
      path: "/peta",
    },
    {
      title: "Tentang",
      path: "/tentang",
    },
  ];
  return (
    <header className="fixed w-full border-b bg-white shadow-md">
      <div className="px-5 py-5">
        <div className="flex items-center justify-between">
          <div>Logo</div>
          <div className="flex space-x-4">
            {itemsNavbar.map((item, index) => (
              <div key={index}>
                <Link href={item.path}>{item.title}</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

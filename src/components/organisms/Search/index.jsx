import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React from "react";

const Search = () => {
  const handleSearch = () => {};
  return (
    <div className="mb-5 w-full bg-white rounded-md shadow-md px-4 py-2">
      <div className="flex">
        <Input type="text" placeholder="Cari nama sekolah..." className="mr-5" /> <Button>Cari</Button>
      </div>
    </div>
  );
};

export default Search;

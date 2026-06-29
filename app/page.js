"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Homepage from "@/components/Homepage";

export default function Home() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar search={search} setSearch={setSearch} />
      <Homepage search={search} />
    </>
  );
}

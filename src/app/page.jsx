import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/Navbar";
import { Benefit } from "@/components/sections/Benefit";
import { Banner } from "@/components/sections/Banner";
import { Products } from "@/components/sections/Products";
import { Sponsored } from "@/components/sections/Sponsored";

export default function Home() {
  return (
    <div className="max-w-screen-2xl">
      <Navbar />
      <Hero />
      <Benefit />
      <Banner />
      <Products />
      <Sponsored />
    </div>
  );
}

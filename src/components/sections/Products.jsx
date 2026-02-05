import Image from "next/image";
import React from "react";
import { CardProducts } from "../atoms/CardProducts";

export const Products = () => {
  return (
    <section id="banner" className="px-10 py-10">
      <div className="flex flex-col gap-2">
        <h4 className="font-medium text-xl">Favorit Pilihan</h4>
        <p className="text-primary text-3xl font-semibold">
          Penawaran paket data yang terbaik untuk kamu !
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        <CardProducts
          url="#"
          category="Voucher Paket Internet"
          name="Three 50.000"
          image="/images/three.png"
          description="Voucher Paket Three menyediakan akses internet cepat dan stabil
            dengan berbagai pilihan kuota yang dapat disesuaikan dengan
            kebutuhan harian hingga bulanan kamu."
        />
        <CardProducts
          url="#"
          category="Voucher Paket Internet"
          name="Telkomsel 50.000"
          image="/images/telkomsel.png"
          description="Voucher Paket Telkomsel menyediakan akses internet cepat dan stabil
            dengan berbagai pilihan kuota yang dapat disesuaikan dengan
            kebutuhan harian hingga bulanan kamu."
        />

        <CardProducts
          url="#"
          category="Voucher Paket Internet"
          name="XL Axiata 50.000"
          image="/images/xl-axiata.png"
          description="Voucher Paket XL Axiata menyediakan akses internet cepat dan stabil
            dengan berbagai pilihan kuota yang dapat disesuaikan dengan
            kebutuhan harian hingga bulanan kamu."
        />
      </div>
    </section>
  );
};

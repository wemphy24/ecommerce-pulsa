"use client";

export const Hero = () => {
  return (
    <section
      id="hero"
      className="px-10 py-10 bg-linear-to-tl from-indigo-100 to-white mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="flex flex-col gap-6">
          <h1 className="text-5xl text-primary">
            Beli <span className="font-bold">Pulsa & Paket Data</span> Cepat
            Efisien
          </h1>
          <p className="text-lg">
            Top up pulsa dan paket data semua operator dalam hitungan detik
            dengan pembayaran digital.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="px-6 py-2 bg-indigo-500 text-white rounded-md w-fit text-center"
            >
              Beli Sekarang
            </a>
            <a
              href="#"
              className="px-6 py-2 bg-white rounded-md w-fit hover:bg-gray-100 text-center"
            >
              Lihat Layanan
            </a>
          </div>
        </div>
        <div className="relative">
          <img
            src="https://voucherku.com/assets/img/modules/landing/illustration-index-hero.png"
            alt="pharmacy store"
            className="w-full h-75 sm:h-125 object-cover rounded-md"
          />
          <div className="absolute -top-4 -left-2 sm:-left-4 bg-card p-3 sm:p-6 rounded-md shadow-medium border bg-white">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">24/7</div>
              <div className="text-sm">Jam Layanan</div>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-2 sm:-right-4 bg-card p-3 sm:p-6 rounded-md shadow-medium border bg-white">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">50K+</div>
              <div className="text-sm">Aktif Pengguna</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

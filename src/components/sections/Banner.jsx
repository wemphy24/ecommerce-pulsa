export const Banner = () => {
  return (
    <section id="banner" className="px-10 py-10 bg-black/90">
      <div className="flex flex-col gap-6 max-w-4xl mx-auto">
        <h4 className="font-medium text-5xl text-white text-center">
          Solusi Praktis Beli Paket Data
        </h4>
        <p className="text-white text-lg text-center">
          Voucherku memudahkan kamu membeli paket data internet dan pulsa dengan
          proses cepat, aman, dan tanpa ribet. Cocok untuk kebutuhan pribadi
          maupun bisnis, semuanya bisa diakses dalam satu platform.
        </p>
        <div className="flex items-center gap-4 justify-center">
          <a
            href="#"
            className="px-6 py-2 bg-indigo-500 text-white rounded-md w-fit text-center"
          >
            Kontak Kami
          </a>
          <a
            href="#"
            className="px-6 py-2 bg-white rounded-md w-fit hover:bg-gray-100 text-center"
          >
            Lihat Penawaran
          </a>
        </div>
      </div>
    </section>
  );
};

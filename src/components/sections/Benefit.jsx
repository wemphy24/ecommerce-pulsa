import { BsLightningCharge } from "react-icons/bs";
import { PiMoneyWavy } from "react-icons/pi";
import { RiSecurePaymentLine, Ri24HoursFill } from "react-icons/ri";
import { CardBenefit } from "../atoms/CardBenefit";

export const Benefit = () => {
  return (
    <section id="benefit" className="px-10 py-10">
      <div className="flex flex-col gap-2">
        <h4 className="font-medium text-xl">Dapatkan Benefit</h4>
        <p className="text-primary text-3xl font-semibold">
          Beli pulsa jadi lebih mudah
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        <CardBenefit
          title="Proses Cepat & Otomatis"
          description="Pulsa langsung masuk ke nomor tujuan dalam hitungan detik."
          Icon={BsLightningCharge}
        />
        <CardBenefit
          title="Harga Kompetitif"
          description="Dapatkan harga terbaik untuk semua operator."
          Icon={PiMoneyWavy}
        />
        <CardBenefit
          title="Semua Operator Ada"
          description="Tersedia pulsa & paket data Telkomsel, XL, Indosat, Tri, Axis, dan lainnya."
          Icon={PiMoneyWavy}
        />
        <CardBenefit
          title="Aman & Terpercaya"
          description="Transaksi dijamin aman dengan sistem yang sudah teruji."
          Icon={RiSecurePaymentLine}
        />
        <CardBenefit
          title="Layanan 24 Jam"
          description="Transaksi kapanpun kamu butuh, tanpa batas waktu."
          Icon={Ri24HoursFill}
        />
      </div>
    </section>
  );
};

import { IoIosCall } from "react-icons/io";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaInstagram, FaStar, FaTiktok } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

export const Footer = () => {
  return (
    <>
      <footer className="px-8 sm:px-16 py-12 bg-gray-100">
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-6 justify-center items-start">
          <p className="text-2xl sm:text-3xl font-semibold text-center sm:text-start">
            Bali General Medical
          </p>

          <div className="flex flex-col gap-2 text-secondary items-center sm:items-start">
            <p className="text-xl font-semibold">{t.accredited}</p>
            <p>{t.operational}</p>
            <p className="font-medium">No. 1406240070822000</p>
            <p>{t.operated}</p>
            <p className="font-medium">PT Cepat Sehat Bali</p>
          </div>

          <div className="flex flex-col gap-2 text-secondary items-center sm:items-start">
            <p className="text-xl font-semibold">{t.address}</p>
            <div className="flex items-center gap-2">
              <Image
                src="/images/map.svg"
                width={0}
                height={0}
                sizes="100vw"
                alt="maps icon"
                className="size-5"
              />
              <p>Umalas</p>
              <FaStar className="size-4 text-yellow-500" />
              <p>5.0 (546 reviews)</p>
            </div>
            <p className="text-center sm:text-start">
              Jl. Umalas 1 No.6, Kerobokan Kelod, Kec. Kuta Utara, Kabupaten
              Badung, Bali 80361
            </p>
            <a
              href="https://maps.app.goo.gl/EqiKuhShnbneW4Wh8?g_st=ic"
              target="_blank"
              className="underline"
            >
              Explore Our Stellar Ratings
            </a>
          </div>

          <div className="flex flex-col gap-2 text-secondary items-center sm:items-start">
            <p className="text-xl font-semibold">{t.getInTouch}</p>
            <div className="flex items-center gap-2">
              <IoIosCall className="size-5" />
              <p>{t.whatsappLine}</p>
            </div>
            <Link href="#">+62 85212500030</Link>
            <div className="flex items-center gap-2">
              <MdOutlineMailOutline className="size-5" />
              <p>{t.generalInquiries}</p>
            </div>
            <Link href="mailto:admin@bgm.clinic">admin@bgm.clinic</Link>
          </div>

          <div className="flex flex-col gap-2 text-secondary items-center sm:items-start">
            <p className="text-xl font-semibold">{t.findUs}</p>
            <a
              href="https://www.instagram.com/baligeneralmedical.clinic"
              className="flex items-center gap-2"
              target="_blank"
            >
              <FaInstagram className="size-5" />
              <p>Instagram</p>
            </a>
            <a
              href="https://www.tiktok.com/@cepatsehat"
              className="flex items-center gap-2"
              target="_blank"
            >
              <FaTiktok className="size-5" />
              <p>Tiktok</p>
            </a>
          </div>
        </div>
      </footer>
      <div className="bg-[#06B0AC] text-white text-center p-2">
        {t.copyright}
      </div>
    </>
  );
};

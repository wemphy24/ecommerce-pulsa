import Image from "next/image";
import Link from "next/link";
import { BiSolidDiscount } from "react-icons/bi";

export const CardProducts = ({ url, category, name, image, description }) => {
  return (
    <Link href={url} className="flex flex-col gap-4">
      <div className="p-4 bg-gray-100 rounded-xl">
        <div className="flex flex-col gap-4">
          <p>{category}</p>
          <h4 className="text-3xl text-primary text-center font-semibold">
            {name}
          </h4>
          <Image
            src={image}
            width={0}
            height={0}
            sizes="100vw"
            className="w-full rounded-xl"
            alt="telkomsel voucher"
          />
          <div className="flex items-center justify-center gap-2">
            <BiSolidDiscount className="size-8 text-indigo-600" />
            <p>
              <span className="italic">Your</span>Voucher
            </p>
          </div>
        </div>
      </div>
      <h5 className="text-2xl font-medium text-primary">Voucher {name}</h5>
      <p className="text-justify">{description}</p>
    </Link>
  );
};

import Link from "next/link";
import { BiSolidDiscount } from "react-icons/bi";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full px-10 py-5 border-b border-gray-100 z-50 bg-white">
      <div className="flex items-center justify-between">
        <Link href="#" className="text-2xl font-semibold">
          <div className="flex items-center gap-2">
            <BiSolidDiscount className="size-8 text-indigo-600" />
            <p>
              <span className="italic">Your</span>Voucher
            </p>
          </div>
        </Link>
        <div className="flex items-center gap-4 ">
          <Link
            href="/login"
            className="px-6 py-2 bg-white rounded-md hover:bg-gray-100"
          >
            Login
          </Link>
          <Link
            href="#"
            className="hidden sm:block px-6 py-2 bg-indigo-600 text-white rounded-md"
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
};

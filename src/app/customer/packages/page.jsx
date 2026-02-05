"use client";

import { useState } from "react";
import { useAuth } from "../../../../hooks/useAuth";
import { usePackages } from "../../../../hooks/usePackages";
import { useTransactions } from "../../../../hooks/useTransactions";
import Image from "next/image";
import { BiSolidDiscount } from "react-icons/bi";
import Link from "next/link";

export default function PackagesPage() {
  const { packages } = usePackages();
  const { createTransaction } = useTransactions();
  const { logout } = useAuth();
  const { getUser } = useAuth();
  const user = getUser();

  const [showPopup, setShowPopup] = useState(false);
  const [purchasedPackage, setPurchasedPackage] = useState(null);

  const handleBuy = (pkg) => {
    createTransaction({
      customerId: user?.customerId || 1,
      packageId: pkg.id,
      qty: 1,
      total: pkg.price,
      status: "PENDING",
      createdAt: new Date().toISOString(),
    });

    setPurchasedPackage(pkg);
    setShowPopup(true);

    // Auto close popup after 3 seconds
    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-primary text-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Pulsa Packages</h1>
          <Link
            href="/customer/transactions"
            className="text-white font-medium"
          >
            Transaction History
          </Link>
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md transition-colors cursor-pointer"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Choose Your Package
          </h2>
          <p className="text-gray-600">
            Browse and purchase your favorite pulsa packages
          </p>
        </div>

        {/* Products Grid - Using CardProducts component design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg, index) => (
            <div key={index} className="flex flex-col gap-4">
              <div className="p-4 bg-gray-100 rounded-xl">
                <div className="flex flex-col gap-4">
                  <p>Voucher Paket Internet</p>
                  <h4 className="text-3xl text-primary text-center font-semibold">
                    {pkg.name}
                  </h4>
                  <Image
                    src={pkg.image}
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="w-full rounded-xl"
                    alt={`${pkg.name} voucher`}
                  />
                  <div className="flex items-center justify-center gap-2">
                    <BiSolidDiscount className="size-8 text-indigo-600" />
                    <p>
                      <span className="italic">Your</span>Voucher
                    </p>
                  </div>
                </div>
              </div>
              <h5 className="text-2xl font-medium text-primary">
                Voucher {pkg.name}
              </h5>
              <p className="text-justify">{pkg.description}</p>
              <button
                onClick={() => handleBuy(pkg)}
                className="w-full bg-primary hover:bg-opacity-90 text-white py-3 rounded-lg transition-colors font-medium cursor-pointer mt-4"
              >
                Buy Now - Rp {pkg.price.toLocaleString("id-ID")}
              </button>
            </div>
          ))}
        </div>

        {packages.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No packages available</p>
          </div>
        )}
      </main>

      {/* Success Popup */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md mx-4 transform animate-bounce-in">
            <div className="flex flex-col items-center text-center">
              {/* Success Icon */}
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-10 h-10 text-green-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                Buy Success!
              </h3>
              <p className="text-gray-600 mb-4">
                You have successfully purchased{" "}
                <span className="font-semibold text-primary">
                  {purchasedPackage?.name}
                </span>
              </p>
              <p className="text-sm text-gray-500 mb-6">
                Amount: Rp {purchasedPackage?.price?.toLocaleString("id-ID")}
              </p>

              <button
                onClick={closePopup}
                className="bg-primary hover:bg-opacity-90 text-white px-8 py-3 rounded-lg transition-colors font-medium cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

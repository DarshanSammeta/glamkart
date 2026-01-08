"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8">
        {/* ABOUT SECTION */}
        <div>
          <h3 className="font-semibold mb-4">ABOUT</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="#" className="hover:underline hover:text-gray-300">Contact Us</Link>
            </li>
            <li>
              <Link href="#" className="hover:underline hover:text-gray-300">About Us</Link>
            </li>
            <li>
              <Link href="#" className="hover:underline hover:text-gray-300">Careers</Link>
            </li>
            <li>
              <Link href="#" className="hover:underline hover:text-gray-300">GlamKart Stories</Link>
            </li>
            <li>
              <Link href="#" className="hover:underline hover:text-gray-300">Press</Link>
            </li>
          </ul>
        </div>

        {/* HELP SECTION */}
        <div>
          <h3 className="font-semibold mb-4">HELP</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:underline hover:text-gray-300">Payments</Link></li>
            <li><Link href="#" className="hover:underline hover:text-gray-300">Shipping</Link></li>
            <li><Link href="#" className="hover:underline hover:text-gray-300">Cancellation & Returns</Link></li>
            <li><Link href="#" className="hover:underline hover:text-gray-300">FAQ</Link></li>
            <li><Link href="#" className="hover:underline hover:text-gray-300">Report</Link></li>
          </ul>
        </div>

        {/* POLICY SECTION */}
        <div>
          <h3 className="font-semibold mb-4">POLICY</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:underline hover:text-gray-300">Return Policy</Link></li>
            <li><Link href="#" className="hover:underline hover:text-gray-300">Terms Of Use</Link></li>
            <li><Link href="#" className="hover:underline hover:text-gray-300">Security</Link></li>
            <li><Link href="#" className="hover:underline hover:text-gray-300">Privacy</Link></li>
            <li><Link href="#" className="hover:underline hover:text-gray-300">Sitemap</Link></li>
          </ul>
        </div>

        {/* SOCIAL + APP SECTION */}
        <div>
          <h3 className="font-semibold mb-4">FOLLOW US</h3>
          <div className="flex gap-3 mb-4">
            <Link href="#"><Image src="/icons/facebook.svg" alt="Facebook" width={24} height={24} /></Link>
            <Link href="#"><Image src="/icons/twitter.svg" alt="Twitter" width={24} height={24} /></Link>
            <Link href="#"><Image src="/icons/instagram.svg" alt="Instagram" width={24} height={24} /></Link>
          </div>

          <h3 className="font-semibold mb-2">DOWNLOAD APP</h3>
          <div className="flex flex-col gap-2">
            <Link href="#"><Image src="/icons/playstore.png" alt="Play Store" width={120} height={40} /></Link>
            <Link href="#"><Image src="/icons/appstore.png" alt="App Store" width={120} height={40} /></Link>
          </div>
        </div>
      </div>

      {/* BOTTOM COPYRIGHT */}
      <div className="bg-gray-800 text-center text-sm py-4">
        © 2026 GlamKart.com. All rights reserved.
      </div>
    </footer>
  );
}

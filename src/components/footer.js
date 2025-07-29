import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { SiTiktok } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200">
      <div className="px-4 md:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <Link href="/">
                <Image
                  src="/verve-luxe-logo.png"
                  alt="Verve Luxe Scenic Adventures Logo"
                  width={120}
                  height={35}
                  className="h-auto w-auto max-w-full"
                  priority
                />
              </Link>
            </div>

            <div className="flex space-x-4">
              <Link
                href="https://www.facebook.com/share/1B9G6SFfgf/"
                className="text-gray-400 hover:text-teal-400"
              >
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link
                href="https://www.tiktok.com/@its_verveluxeadventures"
                className="text-gray-400 hover:text-teal-400"
              >
                <SiTiktok className="h-5 w-5" />
                <span className="sr-only">TikTok</span>
              </Link>
              <Link
                href="https://www.instagram.com/verveluxescenicadventures/?hl=en"
                className="text-gray-400 hover:text-teal-400"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              {/* <Link href="#" className="text-gray-400 hover:text-teal-400">
                <Youtube className="h-5 w-5" />
                <span className="sr-only">YouTube</span>
              </Link> */}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-teal-400">
                  Home
                </Link>
              </li>
              <li></li>
              <li>
                <Link
                  href="/packages"
                  className="text-gray-400 hover:text-teal-400"
                >
                  Travel Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-teal-400"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 hover:text-teal-400"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-teal-500 mr-2 mt-0.5" />
                <span className="text-gray-400">Nairobi, Kenya.</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-teal-500 mr-2" />
                <span className="text-gray-400">+254 743 311 700</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-teal-500 mr-2" />
                <span className="text-gray-400">
                  deals@verveluxescenicadventures.com
                </span>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-gray-400">
              It’s time to take a break, relax, and learn about leisure…at Verve
              Luxe Scenic we say “Adventure awaits you!”
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Verve Luxe Scenic Adventures Ltd. All rights
            reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link
              href="/terms"
              className="text-gray-400 hover:text-teal-400 text-sm"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

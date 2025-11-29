import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold text-green-400">
              AfriSource
            </span>
            <p className="mt-4 text-gray-400 text-sm max-w-md">
              Your trusted partner for sourcing premium African commodities. We
              verify, inspect, and ship directly to you.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-4">
              <li>
                <Link
                  href="/about"
                  className="text-base text-gray-400 hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/commodities"
                  className="text-base text-gray-400 hover:text-white"
                >
                  Commodities
                </Link>
              </li>
              <li>
                <Link
                  href="/process"
                  className="text-base text-gray-400 hover:text-white"
                >
                  Our Process
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-4">
              <li className="text-base text-gray-400">Lagos, Nigeria</li>
              <li>
                <a
                  href="mailto:sourcing@afrisource.com"
                  className="text-base text-gray-400 hover:text-white"
                >
                  sourcing@afrisource.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/1234567890"
                  className="text-base text-gray-400 hover:text-white"
                >
                  WhatsApp: +234 800 000 0000
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-8">
          <p className="text-base text-gray-400 text-center">
            &copy; {new Date().getFullYear()} AfriSource. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-inverse-surface dark:bg-black text-primary-fixed dark:text-primary-fixed-dim rounded-t-lg">
      <div className="w-full py-[80px] px-[32px] flex flex-col md:flex-row justify-between items-start max-w-[1280px] mx-auto">
        <div className="space-y-6 mb-12 md:mb-0 max-w-xs">
          <div className="font-display-xl text-headline-lg text-primary-fixed">
            Wujudin
          </div>
          <p className="font-body-md text-body-md text-surface-variant opacity-70">
            Premium Digital Product Studio membantu bisnis bertransformasi melalui
            teknologi tepat guna.
          </p>
          <div className="flex gap-4">
            <a
              className="w-10 h-10 rounded-full border border-surface-variant/30 flex items-center justify-center hover:bg-primary-fixed hover:text-inverse-surface transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined !text-xl">public</span>
            </a>
            <a
              className="w-10 h-10 rounded-full border border-surface-variant/30 flex items-center justify-center hover:bg-primary-fixed hover:text-inverse-surface transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined !text-xl">
                alternate_email
              </span>
            </a>
            <a
              className="w-10 h-10 rounded-full border border-surface-variant/30 flex items-center justify-center hover:bg-primary-fixed hover:text-inverse-surface transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined !text-xl">send</span>
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
          <div className="space-y-4">
            <h5 className="font-body-md text-body-lg font-bold text-white">
              Layanan
            </h5>
            <ul className="space-y-2 text-surface-variant opacity-70">
              <li>
                <Link className="hover:text-primary-fixed transition-colors" href="/service">
                  Web Development
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary-fixed transition-colors" href="/service">
                  Mobile Development
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary-fixed transition-colors" href="/service">
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary-fixed transition-colors" href="/service">
                  Cloud Solutions
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="font-body-md text-body-lg font-bold text-white">
              Perusahaan
            </h5>
            <ul className="space-y-2 text-surface-variant opacity-70">
              <li>
                <Link className="hover:text-primary-fixed transition-colors" href="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary-fixed transition-colors" href="/portofolio">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary-fixed transition-colors" href="/process">
                  Process
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary-fixed transition-colors" href="/about">
                  Careers
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4 hidden md:block">
            <h5 className="font-body-md text-body-lg font-bold text-white">
              Bantuan
            </h5>
            <ul className="space-y-2 text-surface-variant opacity-70">
              <li>
                <Link className="hover:text-primary-fixed transition-colors" href="#">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary-fixed transition-colors" href="#">
                  Terms
                </Link>
              </li>
              <li>
                <Link className="hover:text-primary-fixed transition-colors" href="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-surface-variant/10 max-w-[1280px] mx-auto px-[32px] py-8 text-surface-variant opacity-50 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-body-md text-body-md">
          © 2024 Wujudin. Ide Jadi Nyata.
        </p>
        <div className="flex gap-8">
          <a className="hover:text-white transition-colors" href="#">
            Instagram
          </a>
          <a className="hover:text-white transition-colors" href="#">
            LinkedIn
          </a>
          <a className="hover:text-white transition-colors" href="#">
            Dribbble
          </a>
        </div>
      </div>
    </footer>
  );
}

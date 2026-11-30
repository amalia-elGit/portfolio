// src/views/partials/Header.jsx
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Header() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeMenu, setActiveMenu] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Menghapus sisa /#home atau /#about dari URL saat halaman pertama kali dibuka
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fungsi scroll mulus tanpa menyentuh URL sama sekali
  const scrollToSection = (id) => {
    setActiveMenu(id);
    setActiveDropdown(null);
    setMobileMenuOpen(false);

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return;
    }

    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleDropdown = (menuName) => {
    setActiveDropdown((prev) => (prev === menuName ? null : menuName));
  };

  return (
    <header className="sticky top-0 z-50 flex justify-between items-center h-25 md:h-none p-6 px-12 border-b border-gray-200 text-gray-800 bg-white font-sans ">
      <h1 className="hidden md:block font-bold text-xl">Amalia</h1>

      <nav ref={navRef} className="w-full md:w-auto flex justify-end md:block">
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="fixed right-[50px] sm:right-[70px] flex md:hidden items-center justify-center  mr-4 shrink-0 cursor-pointer focus:outline-none"
        >
          <img src="/images/menu_header.png" alt="menu_header" className="h-6 w-6 object-contain" />
        </button>

        {mobileMenuOpen && (
          <ul className="md:hidden fixed right-0 top-[73px] h-[calc(100vh-73px)] w-56 bg-white text-gray-800 shadow-xl border-l border-gray-200 p-4 space-y-2 overflow-y-auto z-50 list-none">
            <li>
              <button
                type="button"
                onClick={() => scrollToSection('home')}
                className={`w-full text-left block p-2 rounded hover:bg-gray-50 hover:text-blue-500 transition cursor-pointer ${
                  activeMenu === 'home' ? 'border-b-2 border-gray-900 font-medium' : ''
                }`}
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className={`w-full text-left block p-2 rounded hover:bg-gray-50 hover:text-blue-500 transition cursor-pointer ${
                  activeMenu === 'about' ? 'border-b-2 border-gray-900 font-medium' : ''
                }`}
              >
                About Me
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => scrollToSection('sertifikat')}
                className={`w-full text-left block p-2 rounded hover:bg-gray-50 hover:text-blue-500 transition cursor-pointer ${
                  activeMenu === 'sertifikat' ? 'border-b-2 border-gray-900 font-medium' : ''
                }`}
              >
                Sertifikat
              </button>
            </li>
            <li>
              <Link
                to="/buat-cv"
                onClick={() => {
                  setActiveMenu('buat-cv');
                  setMobileMenuOpen(false);
                }}
                className={`inline-flex items-center justify-center px-4 h-8 bg-blue-400 text-white hover:text-gray-700 rounded-lg transition cursor-pointer ${
                  location.pathname === '/buat-cv' ? 'border-b-2 border-gray-900' : ''
                }`}
              >
                Buat CV
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={() => scrollToSection('kontak')}
                className={`w-full text-left block p-2 rounded hover:bg-gray-50 hover:text-blue-500 transition cursor-pointer ${
                  activeMenu === 'kontak' ? 'border-b-2 border-gray-900 font-medium' : ''
                }`}
              >
                Contact
              </button>
            </li>
          </ul>
        )}

        <ul className="hidden md:flex list-none gap-10 items-center">
          {/* Menu Home */}
          <li>
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className={`pb-1 hover:text-blue-500 transition cursor-pointer focus:outline-none ${
                activeMenu === 'home' && location.pathname === '/' ? 'border-b-2 border-gray-900' : ''
              }`}
            >
              Home
            </button>
          </li>

          {/* Dropdown About */}
          <li className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown('about')}
              className={`pb-1 hover:text-blue-500 transition cursor-pointer focus:outline-none flex items-center gap-1 ${
                (activeMenu === 'about' || activeMenu === 'sertifikat') && location.pathname === '/'
                  ? 'border-b-2 border-gray-900'
                  : ''
              }`}
            >
              About
            </button>

            {activeDropdown === 'about' && (
              <ul className="absolute left-1/2 -translate-x-1/2 bg-white text-gray-800 shadow-xl rounded-lg border border-gray-200 p-2 mt-2 w-36 z-50">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('about')}
                    className="w-full text-center block p-2 rounded hover:bg-gray-50 hover:text-blue-500 transition cursor-pointer"
                  >
                    About Me
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('sertifikat')}
                    className="w-full text-center block p-2 rounded hover:bg-gray-50 hover:text-blue-500 transition cursor-pointer"
                  >
                    Sertifikat
                  </button>
                </li>
              </ul>
            )}
          </li>

          {/* Dropdown Fitur */}
          <li className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown('fitur')}
              className={`text-white hover:text-gray-700 bg-blue-400 w-16 h-8 justify-center transition cursor-pointer focus:outline-none flex items-center gap-1 rounded-lg ${
                location.pathname === '/buat-cv' ? 'border-b-2 border-gray-900' : ''
              }`}
            >
              Fitur
            </button>

            {activeDropdown === 'fitur' && (
              <ul className="absolute left-1/2 -translate-x-1/2 bg-white text-gray-800 shadow-xl rounded-lg border border-gray-200 p-2 mt-2 w-36 z-50">
                <li>
                  <Link
                    to="/buat-cv"
                    onClick={() => {
                      setActiveMenu('buat-cv');
                      setActiveDropdown(null);
                    }}
                    className="w-full text-center block p-2 rounded hover:bg-gray-50 hover:text-blue-500 transition cursor-pointer"
                  >
                    Buat CV
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Menu Contact */}
          <li>
            <button
              type="button"
              onClick={() => scrollToSection('kontak')}
              className={`pb-1 hover:text-blue-500 transition cursor-pointer focus:outline-none ${
                activeMenu === 'kontak' && location.pathname === '/' ? 'border-b-2 border-gray-900' : ''
              }`}
            >
              Contact
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
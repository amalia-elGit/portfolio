// src/views/partials/Header.jsx
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Header() {
  const [activeDropdown, setActiveDropdown] = useState(null);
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
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fungsi scroll mulus tanpa menyentuh URL sama sekali
  const scrollToSection = (id) => {
    setActiveDropdown(null);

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
    <header className="sticky top-0 z-50 flex justify-between p-6 px-12 border-b border-gray-200 text-gray-800 bg-white font-sans">
      <h1 className="hidden sm:block font-bold text-xl">Amalia</h1>

      <nav ref={navRef} className="ml-auto sm:ml-0">
        <ul className="flex list-none gap-10 items-center">
          {/* Menu Home */}
          <li>
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="hover:text-blue-500 transition cursor-pointer focus:outline-none"
            >
              Home
            </button>
          </li>

          {/* Dropdown About */}
          <li className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown('about')}
              className="hover:text-blue-500 transition cursor-pointer focus:outline-none flex items-center gap-1"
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
              className="text-white hover:text-gray-700 bg-blue-400  w-16  h-8 justify-center transition cursor-pointer focus:outline-none flex items-center gap-1 rounded-lg"
            >
              Fitur
            </button>

            {activeDropdown === 'fitur' && (
              <ul className="absolute left-1/2 -translate-x-1/2 bg-white text-gray-800 shadow-xl rounded-lg border border-gray-200 p-2 mt-2 w-36 z-50">
                <li>
                  <Link
                    to="/buat-cv"
                    onClick={() => setActiveDropdown(null)}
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
              className="hover:text-blue-500 transition cursor-pointer focus:outline-none"
            >
              Contact
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
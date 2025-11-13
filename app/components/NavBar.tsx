// "use client";

// import { useState, useEffect, useRef } from "react";
// import Link from "next/link";
// import { Menu, X } from "lucide-react";
// import gsap from "gsap";
// import Anim_Logo from "../Animations/Anim_Logo";

// export default function Navbar() {
//   // --- États ---
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isVisible, setIsVisible] = useState(true);
//   const [lastScrollY, setLastScrollY] = useState(0);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
//   const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

//   // --- Référence principale pour GSAP ---
//   const navRef = useRef<HTMLDivElement | null>(null);

//   // --- Données des menus ---
//   const menus = {
//     Articles: ["Vie communautaire", "Spiritualité", "Développement personnel"],
//     Ressources: ["Textes fondateurs", "Documents PDF", "Formations"],
//     Informations: ["Contact", "Événements", "À propos"],
//   } as const;

//   type MenuKey = keyof typeof menus;

//   // --- Effet d’apparition 3D (GSAP) ---
//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // Titre principal
//       gsap.fromTo(
//         ".hero-title",
//         { opacity: 0, y: 80, rotateX: -60 },
//         { opacity: 1, y: 0, rotateX: 0, duration: 3, ease: "power3.out" }
//       );

//       // Sous-texte
//       gsap.fromTo(
//         ".hero-text",
//         { opacity: 0, y: 50, rotateX: -45 },
//         {
//           opacity: 1,
//           y: 0,
//           rotateX: 0,
//           duration: 3,
//           ease: "power3.out",
//           delay: 0.3,
//         }
//       );

//       // Boutons (apparition séquentielle 3D)
//       gsap.fromTo(
//         ".hero-btn",
//         { opacity: 0, y: 50, rotateY: -45, scale: 3 },
//         {
//           opacity: 1,
//           y: 0,
//           rotateY: 0,
//           scale: 3,
//           duration: 0.8,
//           ease: "back.out(3.7)",
//           delay: 0.6,
//           stagger: 0.9, // effet en cascade
//         }
//       );
//     }, navRef);

//     return () => ctx.revert();
//   }, []);

//   // --- Effet de scroll (apparition/disparition) ---
//   useEffect(() => {
//     const handleScroll = () => {
//       const currentScrollY = window.scrollY;

//       setIsScrolled(currentScrollY > 50);
//       setIsVisible(!(currentScrollY > lastScrollY && currentScrollY > 100));

//       setLastScrollY(currentScrollY);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [lastScrollY]);

//   // --- Gestion des sous-menus ---
//   const handleMouseEnter = (key: MenuKey) => {
//     if (closeTimer.current) clearTimeout(closeTimer.current);
//     setOpenMenu(key);
//   };

//   const handleMouseLeave = () => {
//     closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
//   };

//   // --- Rendu JSX ---
//   return (
//     <>
//     <nav
//       ref={navRef}
//       className={`fixed top-6 left-1/2 z-50 -translate-x-1/2 transition-all duration-700 ease-in-out flex items-center justify-around h-[10%] max-w-9xl group hover:cursor-pointer
//         ${isScrolled ? "w-[25%] backdrop-blur-md shadow-lg rounded-full" : "w-full"}
//         ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-24 opacity-0"}
//       `}
//     >
//       {/* --- Logo --- */}
//       <div
//         className={`flex hero-title items-center gap-2 transition-all duration-700 ease-in-out w-[25%] ${
//           isScrolled ? "mx-8" : ""
//         }`}
//       >
//         <Anim_Logo className="text-2xl font-Ultravision text-white" />
//       </div>

//       {/* --- Bouton Burger (mobile) --- */}
//       <button
//         className="md:hidden text-white focus:outline-none"
//         onClick={() => setMobileOpen(!mobileOpen)}
//       >
//         {mobileOpen ? <X size={26} /> : <Menu size={26} />}
//       </button>

//       {/* --- Menu Desktop --- */}
//       <div
//         className={`  items-center gap-8 font-Ultravision transition-all duration-700 ${
//           isScrolled ? "hidden" : "hidden md:flex"
//         }`}
//       >
//         {["Principes", "Articles", "Jardin", "Ressources", "Informations"].map(
//           (item) => {
//             const typedKey = item as MenuKey;
//             const hasSubMenu = menus[typedKey] !== undefined;

//             return (
//               <div
//                 key={item}
//                 className="relative group"
//                 onMouseEnter={() => hasSubMenu && handleMouseEnter(typedKey)}
//                 onMouseLeave={handleMouseLeave}
//               >
//                 {/* --- Lien principal --- */}
//                 <Link
//                   href="#"
//                   className={`transition hero-btn  text-neutral-300 hover:text-white py-2 px-3 ${
//                     openMenu === typedKey ? "text-white" : ""
//                   }`}
//                 >
//                   {item}
//                 </Link>

//                 {/* --- Sous-menu --- */}
//                 {hasSubMenu && openMenu === typedKey && (
//                   <div className="flex flex-col items-center">
//                     {/* Flèche triangulaire */}
//                     <div
//                       className="relative w-0 h-0
//                       border-l-[10px] border-l-transparent
//                       border-r-[10px] border-r-transparent
//                       border-b-[10px] border-b-white/70"
//                     ></div>

//                     <div
//                       className="absolute left-1/2 top-full -translate-x-1/2 w-56 bg-white/90 shadow-lg rounded-lg transition-all duration-300 ease-out"
//                       onMouseEnter={() => {
//                         if (closeTimer.current) clearTimeout(closeTimer.current);
//                       }}
//                       onMouseLeave={handleMouseLeave}
//                     >
//                       <ul className="flex flex-col py-3 text-center">
//                         {menus[typedKey].map((subItem, i) => (
//                           <li key={i}>
//                             <Link
//                               href="#"
//                               className="block px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-black transition"
//                             >
//                               {subItem}
//                             </Link>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             );
//           }
//         )}
//       </div>

//       {/* --- Menu Mobile --- */}
//       <div
//         className={`absolute top-[100%] left-0 w-full bg-black/90 text-white flex flex-col items-center gap-4 py-6 transition-all duration-500 md:hidden
//           ${
//             mobileOpen
//               ? "translate-y-0 opacity-100"
//               : "-translate-y-10 opacity-0 pointer-events-none"
//           }
//         `}
//       >
//         {["Principes", "Articles", "Jardin", "Ressources", "Informations"].map(
//           (item) => {
//             const typedKey = item as MenuKey;
//             const hasSubMenu = menus[typedKey] !== undefined;

//             return (
//               <div key={item} className="w-full text-center">
//                 <button
//                   onClick={() =>
//                     setOpenMenu(openMenu === typedKey ? null : typedKey)
//                   }
//                   className="w-full py-2 text-lg hover:text-gray-300 transition"
//                 >
//                   {item}
//                 </button>

//                 {/* Sous-menu mobile */}
//                 {hasSubMenu && openMenu === typedKey && (
//                   <ul className="flex flex-col gap-2 py-2 bg-white/10">
//                     {menus[typedKey].map((subItem, i) => (
//                       <li key={i}>
//                         <Link
//                           href="#"
//                           className="block py-2 text-sm text-gray-200 hover:text-white transition"
//                           onClick={() => setMobileOpen(false)}
//                         >
//                           {subItem}
//                         </Link>
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>
//             );
//           }
//         )}
//       </div>
//       </nav>
//       </>
//   );
// }
"use client";

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Anim_Logo from "../Animations/Anim_Logo";
import ParticlesBg from "../Animations/ParticlesBg";

export default function Navbar() {
   const [menuOpen, setMenuOpen] = useState(false);

  // Bloquer le scroll du body quand le menu est ouvert
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    // Nettoyage au cas où le composant se démonte
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* Navbar principale */}
      <div
        className="fixed  top-0 z-[999998] w-full mt-8 flex items-center justify-between px-6 py-3 max-w-[48rem] 
        min-md:top-4 left-1/2 -translate-x-1/2 rounded-2xl 
        backdrop-blur-md bg-white/5 border border-white/10 shadow-md
        transition-all duration-300"
      >
        <div className="flex items-center justify-between w-full">
          {/* Logo + Titre */}
          <a className="flex items-center gap-2 cursor-pointer">
            <Anim_Logo className="text-lg font-Ultravision text-black" />
          </a>
          <span
            className="iconify i-line-md:menu-fold-left"
            aria-hidden="true"
          ></span>
          {/* Bouton Burger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex items-center justify-center size-9 rounded-md 
              text-primary text-white hover:underline transition-all duration-300"
          >
            {menuOpen ? (
              <X size={22} color="black" />
            ) : (
              <Image
                src="/assets/burger menu.png"
                width={22}
                height={22}
                alt="burger icon"
                className="rotate-180"
              />
            )}
          </button>
        </div>
      </div>

      {/* Overlay du menu (fond semi-transparent) */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Overlay du menu */}
            <motion.div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[999997]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />

            {/* Menu latéral avec image de fond */}
            <motion.div
              className=" top-0 left-0 z-[999998] h-screen w-96 overflow-hidden
    shadow-xl border-r border-white/10 flex flex-col justify-center items-center gap-40 p-6 relative"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 80, damping: 15 }}
            >
              {/* Image de fond */}
              <div className="absolute inset-0 z-0">
                <Image
                  src="/assets/bg-images/top-view-desktop-with-laptop-paper-clips.jpg"
                  alt="Menu background"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Particles */}
              <ParticlesBg className=" relative inset-0 z-10" />

              {/* Liens du menu */}
              <div className="absolute z-20 flex flex-col items-center gap-32">
                <a className="text-white text-lg font-semibold hover:text-black border rounded-md py-5 px-8 hover:bg-gray-200 transition-all duration-700">
                  Accueil
                </a>
                <a className="text-white text-lg font-semibold hover:text-black border rounded-md py-5 px-8 hover:bg-gray-200 transition-all duration-700">
                  Services
                </a>
                <a className="text-white text-lg font-semibold hover:text-black border rounded-md py-5 px-8 hover:bg-gray-200 transition-all duration-700">
                  À propos
                </a>
                <a className="text-white text-lg font-semibold hover:text-black border rounded-md py-5 px-8 hover:bg-gray-200 transition-all duration-700">
                  Contact
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

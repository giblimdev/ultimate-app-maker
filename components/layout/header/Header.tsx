"use client";

import * as React from "react";
import Logo from "./Logo";
import MainNav from "./MainNav";
import UserMenu from "./UserMenu";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="w-full border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Logo />

        {/* Desktop nav */}
        <div className="hidden md:block">
          <MainNav mobile={false} />
        </div>

        <div className="flex items-center gap-3">
          <UserMenu />

          {/* Mobile button */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded border px-3 py-2 text-sm"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile nav panel */}
      {mobileOpen && (
        <div className="md:hidden border-t px-4 py-3" id="mobile-menu">
          <MainNav mobile onNavigate={() => setMobileOpen(false)} />
        </div>
      )}
    </header>
  );
}

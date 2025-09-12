"use client";

import React from "react";
import { useRouter } from "next/navigation";

interface MenuButtonProps {
  className?: string;
}

const MenuButton: React.FC<MenuButtonProps> = ({ className = "" }) => {
  const router = useRouter();

  const handleMenuClick = () => {
    router.push("/menu");
  };

  return (
    <button
      onClick={handleMenuClick}
      className={`fixed top-4 left-4 z-[9999] bg-black/90 hover:bg-black text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg border border-white/30 backdrop-blur-md shadow-lg transition-all duration-200 hover:scale-105 hover:shadow-xl flex items-center gap-2 ${className}`}
      style={{
        fontFamily: "Arial, Helvetica, sans-serif",
        fontSize: "12px",
        fontWeight: "bold",
        textTransform: "uppercase",
        letterSpacing: "1px",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.3)"
      }}
    >
      <span>←</span>
      MENU
    </button>
  );
};

export default MenuButton;

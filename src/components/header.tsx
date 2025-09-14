"use client";

import React, { useState } from "react";
import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";
import { Menu, X, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

const Header = () => {
  const { data: user, status } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  const handleAuth = () => {
    if (status === "authenticated") {
      signOut();
    } else {
       router.push("/login");
    }
  };

  return (
    <header className="w-full sticky _blur top-0 border-b bg-white">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="text-2xl font-bold">logo</h1>

        <nav
          className="hidden md:flex gap-4 items-center"
          role="navigation"
          aria-label="main navigation"
        >
          <Link
            href="/"
            className="hover:text-gray-900 transition duration-200"
          >
            Home
          </Link>
          <Link
            href="/upload"
            className="hover:text-gray-900 transition duration-200"
          >
            Video
          </Link>
          {/* <Link
            href="/about"
            className="hover:text-gray-900 transition duration-200"
          >
            About
          </Link>
          <Link
            href="/connect"
            className="hover:text-gray-900 transition duration-200"
          >
            Connect
          </Link> */}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            onClick={handleAuth}
            disabled={status === "loading"}
            variant={status == "authenticated" ? "destructive" : "outline"}
            size="sm"
            className="min-w-[100px] flex items-center justify-center"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="animate-spin mr-2 h-4 w-4" />
                Please wait...
              </>
            ) : status === "authenticated" ? (
              "Logout"
            ) : (
              "Login"
            )}
          </Button>

          <button
            className="md:hidden p-2 "
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X size={24} color="gray" />
            ) : (
              <Menu size={24} color="gray" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-2">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="hover:text-gray-900"
          >
            Home
          </Link>
          <Link
            href="/upload"
            onClick={() => setMenuOpen(false)}
            className="hover:text-gray-900"
          >
            Video
          </Link>
          {/* <Link
            href="/about"
            onClick={() => setMenuOpen(false)}
            className="hover:text-gray-900"
          >
            About
          </Link>
          <Link
            href="/connect"
            onClick={() => setMenuOpen(false)}
            className="hover:text-gray-900"
          >
            Connect
          </Link> */}
        </div>
      )}
    </header>
  );
};

export default Header;

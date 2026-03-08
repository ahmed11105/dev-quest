"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Terminal, LogOut, User, ShieldCheck, Eye, Gamepad2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  isAdmin as checkIsAdmin,
  getAdminMode,
  setAdminMode,
  logoutAdmin,
} from "@/lib/progress";

interface AuthUser {
  id: string;
  email?: string;
}

export default function Navbar() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState(false);
  const [adminMode, setAdminModeState] = useState<"normal" | "admin">("normal");
  const router = useRouter();

  useEffect(() => {
    // Check admin status
    setAdmin(checkIsAdmin());
    setAdminModeState(getAdminMode());

    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user ? { id: user.id, email: user.email ?? undefined } : null);
      setLoading(false);
    };
    getUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    router.push("/");
  };

  const handleAdminLogout = () => {
    logoutAdmin();
    window.location.href = "/";
  };

  const toggleAdminMode = () => {
    const newMode = adminMode === "normal" ? "admin" : "normal";
    setAdminMode(newMode);
    setAdminModeState(newMode);
    // Hard reload to re-run loadProgress with new mode
    window.location.href = "/";
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Terminal className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Dev Quest
            </span>
          </Link>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Admin controls */}
            {admin && (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  ADMIN
                </div>
                <button
                  onClick={toggleAdminMode}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                    adminMode === "admin"
                      ? "bg-amber-500/20 text-amber-400 hover:bg-amber-500/30"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  {adminMode === "admin" ? (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      Admin View
                    </>
                  ) : (
                    <>
                      <Gamepad2 className="w-3.5 h-3.5" />
                      Player View
                    </>
                  )}
                </button>
                <button
                  onClick={handleAdminLogout}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            {!admin && loading ? (
              <div className="w-20 h-8 bg-slate-800 rounded animate-pulse" />
            ) : !admin && user ? (
              <>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <User className="w-4 h-4 text-cyan-400" />
                  <span>{user.email ?? "Adventurer"}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : !admin ? (
              <div className="flex items-center gap-3">
                <Link
                  href="/auth"
                  className="px-4 py-1.5 text-sm text-slate-300 hover:text-white transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/auth"
                  className="px-4 py-1.5 text-sm font-medium rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:from-cyan-400 hover:to-purple-500 transition-all"
                >
                  Sign Up
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </nav>
  );
}

"use client"
import React from 'react'
import {usePathname} from "next/navigation";
import Link from "next/link";

function Navigation() {
    const pathname = usePathname();

    const isActive =(path)=>{
        return pathname === path
    }

    return (
        <nav className="fixed top-0 left-0 right-0 bg-gradient-to-r from-slate-900 to-slate-800 shadow-lg z-50">
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between gap-8">
                    <Link href="/" className="text-2xl font-bold text-white hover:text-blue-400 transition duration-300">
                        Logo
                    </Link>
                    <div className="flex gap-2">
                        <Link href={"/about/dashboard"}
                              className={`px-6 py-2 rounded-lg font-medium transition duration-300 ${isActive("/about/dashboard") ? "bg-blue-600 text-white shadow-lg" : "text-gray-300 hover:text-white hover:bg-slate-700"}`}>
                            Dashboard
                        </Link>
                        <Link href={"/about/settings"} className={`px-6 py-2 rounded-lg font-medium transition duration-300 ${isActive("/about/settings") ? "bg-blue-600 text-white shadow-lg" : "text-gray-300 hover:text-white hover:bg-slate-700"}`}>
                            Settings
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navigation

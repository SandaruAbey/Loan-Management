'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Users, BarChart3, Settings, DollarSign, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const sidebarItems = [
    { icon: Home, label: 'Dashboard', href: '/' },
    { icon: Users, label: 'Clients', href: '/clients' },
    { icon: BarChart3, label: 'Reports', href: '/reports' },
    { icon: Settings, label: 'Settings', href: '#' },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex h-full flex-col bg-slate-900 text-slate-50 dark:bg-slate-950">
            <div className="flex h-16 items-center px-6 border-b border-slate-800">
                <div className="flex items-center gap-2 font-bold text-xl">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-white">
                        <DollarSign className="h-5 w-5" />
                    </div>
                    <span>LoanManager</span>
                </div>
            </div>
            <div className="flex-1 py-6 px-3">
                <nav className="space-y-1">
                    {sidebarItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    'group flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 outline-none hover:bg-slate-800 hover:text-white',
                                    isActive
                                        ? 'bg-slate-800 text-white shadow-sm ring-1 ring-slate-700'
                                        : 'text-slate-400'
                                )}
                            >
                                <item.icon
                                    className={cn(
                                        'mr-3 h-5 w-5 flex-shrink-0 transition-colors',
                                        isActive ? 'text-emerald-500' : 'text-slate-500 group-hover:text-emerald-400'
                                    )}
                                />
                                <span>{item.label}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="sidebar-active"
                                        className="ml-auto h-2 w-2 rounded-full bg-emerald-500"
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="p-4 border-t border-slate-800 bg-slate-900/50">
                {/* <div className="mb-4 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 p-4 text-white shadow-lg">
                    <h4 className="mb-1 text-sm font-semibold">Pro Plan</h4>
                    <p className="text-xs text-emerald-100 mb-3">Get advanced analytics and more features.</p>
                    <button className="w-full rounded-md bg-white/20 py-1.5 text-xs font-semibold hover:bg-white/30 transition-colors">
                        Upgrade Now
                    </button>
                </div> */}

                <div className="flex items-center gap-3 px-2 py-2">
                    <div className="h-9 w-9 overflow-hidden rounded-full border-2 border-slate-700 bg-slate-800">
                        {/* Placeholder for user avatar */}
                        <div className="flex h-full w-full items-center justify-center text-xs font-medium text-slate-300">JS</div>
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="truncate text-sm font-medium text-white">John Smith</p>
                        <p className="truncate text-xs text-slate-400">john@example.com</p>
                    </div>
                    <button className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
                        <LogOut className="h-4 w-4" />
                    </button>
                </div>
                <div className="mt-4 text-center">
                    <p className="text-[10px] text-slate-600">Copyright © 2025 Sandaru Abey</p>
                </div>
            </div>
        </div>
    );
}

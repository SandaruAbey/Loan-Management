'use client';

import { Bell, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-white px-6 shadow-sm dark:bg-slate-950 dark:border-slate-800">
            <div className="flex items-center">
                {/* Placeholder for Breadcrumbs or Page TItle */}
                <h1 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
                    Dashboard
                </h1>
            </div>
            <div className="flex items-center gap-4">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="h-9 w-64 rounded-md border border-slate-200 bg-slate-50 px-3 pl-10 text-sm focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900"
                    />
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                </div>
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-500"></span>
                </Button>
                <div className="flex items-center gap-2 border-l pl-4 dark:border-slate-800">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Admin User</p>
                        <p className="text-xs text-slate-500">Manager</p>
                    </div>
                    <div className="h-9 w-9 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                        <User className="h-5 w-5 text-slate-500" />
                    </div>
                </div>
            </div>
        </header>
    );
}

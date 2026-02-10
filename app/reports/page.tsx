'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { Download, FileText, FileSpreadsheet } from 'lucide-react';

const reportData = {
    monthlyRevenue: [
        { month: 'January', amount: 12500, transactions: 45 },
        { month: 'February', amount: 15400, transactions: 52 },
        { month: 'March', amount: 18200, transactions: 61 },
    ],
    outstandingLoans: [
        { client: 'John Doe', loanAmount: 5000, paid: 2500, remaining: 2500, status: 'Active' },
        { client: 'Bob Brown', loanAmount: 3000, paid: 0, remaining: 3000, status: 'Late' },
        { client: 'Jane Smith', loanAmount: 10000, paid: 1000, remaining: 9000, status: 'Active' },
    ],
    ownerDistributions: [
        { owner: 'Owner A', share: '33.33%', paid: 15000, pending: 200 },
        { owner: 'Owner B', share: '33.33%', paid: 15000, pending: 200 },
        { owner: 'Owner C', share: '33.34%', paid: 15005, pending: 200 },
    ]
};

export default function ReportsPage() {

    const handleDownload = (reportName: string) => {
        // Mock download functionality
        const csvContent = "data:text/csv;charset=utf-8,Column1,Column2\nVal1,Val2";
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `${reportName}_report.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Reports</h2>
                    <p className="text-muted-foreground text-slate-500">View and download financial reports.</p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button variant="outline" onClick={() => handleDownload("full_financial")}>
                        <Download className="mr-2 h-4 w-4" /> Download All
                    </Button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Monthly Revenue</CardTitle>
                            <CardDescription>Income breakdown by month.</CardDescription>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => handleDownload("revenue")}>
                            <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-md border border-slate-200 dark:border-slate-800">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-50 dark:bg-slate-900">
                                    <tr>
                                        <th className="p-3 font-medium">Month</th>
                                        <th className="p-3 font-medium text-right">Transactions</th>
                                        <th className="p-3 font-medium text-right">Revenue</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {reportData.monthlyRevenue.map((item, i) => (
                                        <tr key={i} className="border-t border-slate-200 dark:border-slate-800">
                                            <td className="p-3">{item.month}</td>
                                            <td className="p-3 text-right">{item.transactions}</td>
                                            <td className="p-3 text-right font-medium text-emerald-600">{formatCurrency(item.amount)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Owner Distributions</CardTitle>
                            <CardDescription>Revenue share status.</CardDescription>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => handleDownload("distributions")}>
                            <FileText className="h-4 w-4 text-indigo-600" />
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-md border border-slate-200 dark:border-slate-800">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-50 dark:bg-slate-900">
                                    <tr>
                                        <th className="p-3 font-medium">Owner</th>
                                        <th className="p-3 font-medium text-right">Share %</th>
                                        <th className="p-3 font-medium text-right">Paid YTD</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {reportData.ownerDistributions.map((item, i) => (
                                        <tr key={i} className="border-t border-slate-200 dark:border-slate-800">
                                            <td className="p-3">{item.owner}</td>
                                            <td className="p-3 text-right">{item.share}</td>
                                            <td className="p-3 text-right font-medium">{formatCurrency(item.paid)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Outstanding Balances</CardTitle>
                        <CardDescription>Active loan summaries.</CardDescription>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => handleDownload("outstanding")}>
                        <Download className="h-4 w-4" />
                    </Button>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border border-slate-200 dark:border-slate-800">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 dark:bg-slate-900">
                                <tr>
                                    <th className="p-3 font-medium">Client</th>
                                    <th className="p-3 font-medium">Status</th>
                                    <th className="p-3 font-medium text-right">Loan Total</th>
                                    <th className="p-3 font-medium text-right">Paid</th>
                                    <th className="p-3 font-medium text-right">Remaining</th>
                                </tr>
                            </thead>
                            <tbody>
                                {reportData.outstandingLoans.map((item, i) => (
                                    <tr key={i} className="border-t border-slate-200 dark:border-slate-800">
                                        <td className="p-3 font-medium">{item.client}</td>
                                        <td className="p-3">
                                            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${item.status === 'Active' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' :
                                                    item.status === 'Late' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                                                        'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-400'
                                                }`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="p-3 text-right">{formatCurrency(item.loanAmount)}</td>
                                        <td className="p-3 text-right">{formatCurrency(item.paid)}</td>
                                        <td className="p-3 text-right font-bold">{formatCurrency(item.remaining)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

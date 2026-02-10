'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { formatCurrency } from '@/lib/utils';
import { ArrowLeft, Calendar, CheckCircle, Clock, CreditCard, DollarSign, Send, User } from 'lucide-react';

export default function ClientDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const [amount, setAmount] = useState("");

    // Mock Client Data (would fetch based on params.id in real app)
    const client = {
        id: params?.id as string,
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "+1 (555) 123-4567",
        address: "123 Main St, Springfield, IL",
        loanAmount: 5000,
        paidAmount: 2500,
        targetAmount: 6000,
        status: "Active",
        startDate: "2024-01-01",
        endDate: "2024-06-01",
        timeline: [
            { id: 1, date: "2024-02-10", amount: 250, type: "Payment", status: "Completed" },
            { id: 2, date: "2024-01-25", amount: 250, type: "Payment", status: "Completed" },
            { id: 3, date: "2024-01-10", amount: 250, type: "Payment", status: "Completed" },
            { id: 4, date: "2024-01-01", amount: 5000, type: "Loan Disbursed", status: "Completed" },
        ]
    };

    const percentPaid = (client.paidAmount / client.targetAmount) * 100;

    const handlePayment = (e: React.FormEvent) => {
        e.preventDefault();
        alert(`Payment of $${amount} recorded!`);
        setAmount("");
    }

    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center space-x-4">
                <Button variant="outline" size="icon" onClick={() => router.back()}>
                    <ArrowLeft className="h-4 w-4" />
                </Button>
                <h2 className="text-3xl font-bold tracking-tight">Client Details</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {/* Client Profile Card */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Profile</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="h-16 w-16 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                                <User className="h-8 w-8 text-slate-500" />
                            </div>
                            <div>
                                <p className="font-medium text-lg">{client.name}</p>
                                <Badge variant={client.status === 'Active' ? 'success' : 'secondary'}>{client.status}</Badge>
                            </div>
                        </div>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-muted-foreground text-slate-500">Email</span>
                                <span>{client.email}</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-muted-foreground text-slate-500">Phone</span>
                                <span>{client.phone}</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-muted-foreground text-slate-500">Loan Start</span>
                                <span>{client.startDate}</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-muted-foreground text-slate-500">Expected End</span>
                                <span>{client.endDate}</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Loan Status Card */}
                <Card className="col-span-1 lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Loan Progress</CardTitle>
                        <CardDescription>Repayment status overview.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <p className="text-sm font-medium text-muted-foreground text-slate-500">Total Loan Amount</p>
                                <p className="text-2xl font-bold">{formatCurrency(client.loanAmount)}</p>
                            </div>
                            <div className="space-y-1 text-right">
                                <p className="text-sm font-medium text-muted-foreground text-slate-500">Target Receivable</p>
                                <p className="text-2xl font-bold text-emerald-600">{formatCurrency(client.targetAmount)}</p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span>Paid: {formatCurrency(client.paidAmount)}</span>
                                <span>{Math.round(percentPaid)}%</span>
                            </div>
                            <Progress value={percentPaid} className="h-4" />
                            <div className="flex justify-between text-xs text-muted-foreground text-slate-500">
                                <span>Start: {client.startDate}</span>
                                <span>Due: {client.endDate}</span>
                            </div>
                        </div>

                        <div className="rounded-lg border bg-slate-50 p-4 dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                            <h4 className="mb-4 text-sm font-medium flex items-center gap-2">
                                <CreditCard className="h-4 w-4" /> Record New Payment
                            </h4>
                            <form onSubmit={handlePayment} className="flex gap-4 items-end">
                                <div className="grid w-full gap-1.5">
                                    <label htmlFor="amount" className="text-sm font-medium text-slate-700 dark:text-slate-300">Amount Received</label>
                                    <div className="relative">
                                        <DollarSign className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                                        <Input
                                            id="amount"
                                            placeholder="0.00"
                                            className="pl-9"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            type="number"
                                            required
                                        />
                                    </div>
                                </div>
                                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                                    Record
                                </Button>
                            </form>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Timeline Section */}
            <Card>
                <CardHeader>
                    <CardTitle>Payment History</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative space-y-8 pl-8 before:absolute before:left-[11px] before:top-2 before:h-full before:w-[2px] before:bg-slate-200 before:content-[''] dark:before:bg-slate-800">
                        {client.timeline.map((event, index) => (
                            <div key={event.id} className="relative">
                                <span className={`absolute -left-[29px] top-1 flex h-6 w-6 items-center justify-center rounded-fill ring-4 ring-white dark:ring-slate-950 ${event.type === 'Loan Disbursed' ? 'bg-indigo-500' : 'bg-emerald-500'} rounded-full`}>
                                    {event.type === 'Loan Disbursed' ? (
                                        <Send className="h-3 w-3 text-white" />
                                    ) : (
                                        <CheckCircle className="h-3 w-3 text-white" />
                                    )}
                                </span>
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center justify-between">
                                        <p className="font-medium text-slate-900 dark:text-slate-50">{event.type}</p>
                                        <span className="text-sm font-bold text-slate-900 dark:text-slate-50">
                                            {event.type === 'Loan Disbursed' ? '-' : '+'}{formatCurrency(event.amount)}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground text-slate-500">
                                        <Calendar className="h-3 w-3" />
                                        <span>{event.date}</span>
                                        <span className="text-slate-300 dark:text-slate-700">•</span>
                                        <Badge variant="outline" className="text-[10px] h-5 px-1 py-0">{event.status}</Badge>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

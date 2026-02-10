'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { formatCurrency, formatPercent } from '@/lib/utils';
import { Plus, Search, MoreHorizontal, FileEdit, Trash } from 'lucide-react';

import { Modal } from '@/components/ui/modal';

// Mock Data
const initialClients = [
    { id: 1, name: "John Doe", loanAmount: 5000, paidAmount: 2500, targetAmount: 6000, status: "Active", lastPayment: "2024-02-10" },
    { id: 2, name: "Jane Smith", loanAmount: 10000, paidAmount: 1000, targetAmount: 12500, status: "Active", lastPayment: "2024-02-09" },
    { id: 3, name: "Alice Johnson", loanAmount: 1500, paidAmount: 1500, targetAmount: 1800, status: "Completed", lastPayment: "2024-01-15" },
    { id: 4, name: "Bob Brown", loanAmount: 3000, paidAmount: 0, targetAmount: 3600, status: "Late", lastPayment: "Never" },
    { id: 5, name: "Charlie Davis", loanAmount: 7500, paidAmount: 5000, targetAmount: 9000, status: "Active", lastPayment: "2024-02-05" },
];

export default function ClientsPage() {
    const [clients, setClients] = useState(initialClients);
    const [searchTerm, setSearchTerm] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newClient, setNewClient] = useState({
        name: "",
        loanAmount: "",
        targetAmount: "",
        interestRate: "",
        installmentCount: "",
        installmentAmount: ""
    });

    const filteredClients = clients.filter(client =>
        client.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAddClient = (e: React.FormEvent) => {
        e.preventDefault();
        const clientToAdd = {
            id: clients.length + 1,
            name: newClient.name,
            loanAmount: Number(newClient.loanAmount),
            paidAmount: 0,
            targetAmount: Number(newClient.targetAmount),
            status: "Active",
            lastPayment: "Never"
        };
        setClients([...clients, clientToAdd]);
        setIsModalOpen(false);
        setNewClient({
            name: "",
            loanAmount: "",
            targetAmount: "",
            interestRate: "",
            installmentCount: "",
            installmentAmount: ""
        });
    };

    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Clients</h2>
                    <p className="text-muted-foreground text-slate-500">Manage your loans and client payments.</p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button onClick={() => setIsModalOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" /> Add New Client
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Client List</CardTitle>
                            <CardDescription>Overview of all loans.</CardDescription>
                        </div>
                        <div className="relative w-64">
                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search clients..."
                                className="pl-8"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border border-slate-200 dark:border-slate-800">
                        <table className="w-full caption-bottom text-sm text-left">
                            <thead className="[&_tr]:border-b border-slate-200 dark:border-slate-800">
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <th className="h-12 px-4 align-middle font-medium text-slate-500">Name</th>
                                    <th className="h-12 px-4 align-middle font-medium text-slate-500">Status</th>
                                    <th className="h-12 px-4 align-middle font-medium text-slate-500 text-right">Loan Amount</th>
                                    <th className="h-12 px-4 align-middle font-medium text-slate-500 text-right">Paid</th>
                                    <th className="h-12 px-4 align-middle font-medium text-slate-500 w-[200px]">Progress</th>
                                    <th className="h-12 px-4 align-middle font-medium text-slate-500 text-right">Target</th>
                                    <th className="h-12 px-4 align-middle font-medium text-slate-500 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="[&_tr:last-child]:border-0">
                                {filteredClients.map((client) => {
                                    const percent = (client.paidAmount / client.targetAmount) * 100;
                                    return (
                                        <tr key={client.id} className="border-b border-slate-200 transition-colors hover:bg-slate-100/50 dark:border-slate-800 dark:hover:bg-slate-800/50">
                                            <td className="p-4 align-middle font-medium">
                                                <Link href={`/clients/${client.id}`} className="hover:underline text-slate-900 dark:text-slate-50">
                                                    {client.name}
                                                </Link>
                                                <div className="text-xs text-slate-500">Last Payment: {client.lastPayment}</div>
                                            </td>
                                            <td className="p-4 align-middle">
                                                <Badge variant={client.status === 'Active' ? 'success' : client.status === 'Late' ? 'destructive' : 'secondary'}>
                                                    {client.status}
                                                </Badge>
                                            </td>
                                            <td className="p-4 align-middle text-right">{formatCurrency(client.loanAmount)}</td>
                                            <td className="p-4 align-middle text-right text-emerald-600 font-medium">
                                                {formatCurrency(client.paidAmount)}
                                            </td>
                                            <td className="p-4 align-middle">
                                                <div className="flex items-center gap-2">
                                                    <Progress value={percent} className="h-2 w-[60%]" />
                                                    <span className="text-xs text-slate-500">{Math.round(percent)}%</span>
                                                </div>
                                            </td>
                                            <td className="p-4 align-middle text-right">{formatCurrency(client.targetAmount)}</td>
                                            <td className="p-4 align-middle text-right">
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Client">
                <form onSubmit={handleAddClient} className="space-y-4">
                    <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Client Name</label>
                        <Input
                            id="name"
                            placeholder="Enter client name"
                            value={newClient.name}
                            onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label htmlFor="loanAmount" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Loan Amount</label>
                            <Input
                                id="loanAmount"
                                type="number"
                                placeholder="0.00"
                                value={newClient.loanAmount}
                                onChange={(e) => {
                                    const loan = Number(e.target.value);
                                    const rate = Number(newClient.interestRate);
                                    // Simple interest assumption for calculation demo: Loan + (Loan * Rate / 100)
                                    // OR if Installment Amount is key: Installment * Count.
                                    // Let's use Installment * Count as the primary driver for Target if available, or Loan schema.
                                    // User asked: "get installment interest rate and installment count auto calculate target amount"
                                    // So Target = Loan + Interest? Or Target = Installment * Count? 
                                    // Usually Target = Loan + Interest. 
                                    // Let's assume Target = Loan * (1 + Rate/100).
                                    // And Installment Amount = Target / Count.

                                    const target = loan * (1 + rate / 100);
                                    const count = Number(newClient.installmentCount) || 1;
                                    const installment = target / count;

                                    setNewClient({
                                        ...newClient,
                                        loanAmount: e.target.value,
                                        targetAmount: target > 0 ? target.toFixed(2) : "",
                                        installmentAmount: target > 0 ? installment.toFixed(2) : ""
                                    });
                                }}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="interestRate" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Interest Rate (%)</label>
                            <Input
                                id="interestRate"
                                type="number"
                                placeholder="0"
                                value={newClient.interestRate}
                                onChange={(e) => {
                                    const rate = Number(e.target.value);
                                    const loan = Number(newClient.loanAmount);
                                    const target = loan * (1 + rate / 100);
                                    const count = Number(newClient.installmentCount) || 1;
                                    const installment = target / count;

                                    setNewClient({
                                        ...newClient,
                                        interestRate: e.target.value,
                                        targetAmount: loan > 0 ? target.toFixed(2) : "",
                                        installmentAmount: loan > 0 ? installment.toFixed(2) : ""
                                    });
                                }}
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label htmlFor="installmentCount" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Installment Count</label>
                            <Input
                                id="installmentCount"
                                type="number"
                                placeholder="1"
                                value={newClient.installmentCount}
                                onChange={(e) => {
                                    const count = Number(e.target.value);
                                    const target = Number(newClient.targetAmount);
                                    const installment = target / (count || 1);

                                    setNewClient({
                                        ...newClient,
                                        installmentCount: e.target.value,
                                        installmentAmount: target > 0 ? installment.toFixed(2) : ""
                                    });
                                }}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="installmentAmount" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Installment Amount</label>
                            <Input
                                id="installmentAmount"
                                type="number"
                                placeholder="Calculated..."
                                value={newClient.installmentAmount}
                                readOnly
                                className="bg-slate-100 dark:bg-slate-800 text-slate-500"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="targetAmount" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Total Target Amount</label>
                        <Input
                            id="targetAmount"
                            type="number"
                            placeholder="Calculated..."
                            value={newClient.targetAmount}
                            readOnly
                            className="bg-emerald-50 dark:bg-emerald-900/10 font-bold text-emerald-700 dark:text-emerald-500 border-emerald-200"
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700">Add Client</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}

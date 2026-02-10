'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { DollarSign, Users, Wallet, TrendingUp } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

export default function Dashboard() {
  // Mock Data
  const stats = {
    totalRevenue: 45231.89,
    bankBalance: 12500.00,
    activeLoans: 24,
    totalClients: 156,
  };

  const chartData = [
    { name: 'Jan', total: 4000 },
    { name: 'Feb', total: 3000 },
    { name: 'Mar', total: 2000 },
    { name: 'Apr', total: 2780 },
    { name: 'May', total: 1890 },
    { name: 'Jun', total: 2390 },
    { name: 'Jul', total: 3490 },
    { name: 'Aug', total: 5400 },
    { name: 'Sep', total: 4500 },
    { name: 'Oct', total: 6000 },
    { name: 'Nov', total: 5500 },
    { name: 'Dec', total: 7200 },
  ];

  const owners = [
    { name: "Owner A", share: 33.33, amount: stats.totalRevenue * 0.3333 },
    { name: "Owner B", share: 33.33, amount: stats.totalRevenue * 0.3333 },
    { name: "Owner C", share: 33.34, amount: stats.totalRevenue * 0.3334 },
  ];

  const recentTransactions = [
    { id: 1, client: "John Doe", amount: 250, date: "2024-02-10", type: "Repayment" },
    { id: 2, client: "Jane Smith", amount: 1000, date: "2024-02-09", type: "Loan Disbursed" },
    { id: 3, client: "Alice Johnson", amount: 150, date: "2024-02-08", type: "Repayment" },
    { id: 4, client: "Bob Brown", amount: 300, date: "2024-02-08", type: "Repayment" },
  ];

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stats.totalRevenue)}</div>
            <p className="text-xs text-slate-500 text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bank Balance</CardTitle>
            <Wallet className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stats.bankBalance)}</div>
            <p className="text-xs text-slate-500 text-muted-foreground">Available liquidity</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Loans</CardTitle>
            <TrendingUp className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeLoans}</div>
            <p className="text-xs text-slate-500 text-muted-foreground">Currently outstanding</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
            <Users className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalClients}</div>
            <p className="text-xs text-slate-500 text-muted-foreground">+12 new this month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
            <CardDescription>
              Monthly revenue performance for the current year.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                  <XAxis
                    dataKey="name"
                    stroke="#94a3b8"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `$${value}`}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', borderRadius: '8px', border: 'none', color: '#f8fafc' }}
                    itemStyle={{ color: '#f8fafc' }}
                    formatter={(value: any) => [`$${value}`, 'Revenue']}
                  />
                  <Area
                    type="monotone"
                    dataKey="total"
                    stroke="#10b981"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorTotal)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Owner Revenue Split</CardTitle>
            <CardDescription>Distribution of total earnings.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {owners.map((owner, index) => (
                <div key={index} className="flex items-center justify-between space-x-4">
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
                      <span className="font-bold text-slate-700 dark:text-slate-300">
                        {owner.name.charAt(6)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-none">{owner.name}</p>
                      <p className="text-xs text-muted-foreground text-slate-500">{owner.share}% Share</p>
                    </div>
                  </div>
                  <div className="font-bold text-slate-900 dark:text-slate-50">
                    {formatCurrency(owner.amount)}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
              <h4 className="text-sm font-semibold mb-4">Recent Transactions</h4>
              <div className="space-y-4">
                {recentTransactions.slice(0, 3).map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between text-sm">
                    <div className="flex flex-col">
                      <span className="font-medium">{transaction.client}</span>
                      <span className="text-xs text-muted-foreground text-slate-500">{transaction.date}</span>
                    </div>
                    <span className={`font-semibold ${transaction.type === 'Repayment' ? 'text-emerald-600' : 'text-red-500'}`}>
                      {transaction.type === 'Repayment' ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

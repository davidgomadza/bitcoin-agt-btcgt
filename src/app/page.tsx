'use client';

import { useState } from 'react';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Copy,
  MoreVertical,
} from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { tokenList, transactions, type Token, type Transaction } from '@/lib/data';
import { CoinIcon } from '@/components/coin-icon';
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const StatusBadge = ({ status }: { status: Transaction['status'] }) => {
  const variant = {
    Completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    Pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    Failed: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  }[status];

  return (
    <Badge variant="outline" className={`border-0 ${variant}`}>
      {status}
    </Badge>
  );
};

export default function WalletPage() {
  const [selectedCoin, setSelectedCoin] = useState<Token>(tokenList[0]);
  const { toast } = useToast();

  const handleCopyAddress = () => {
    navigator.clipboard.writeText("bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh");
    toast({
      title: "Address Copied",
      description: "The receiving address has been copied to your clipboard.",
    });
  };

  const coinTransactions = transactions.filter(
    (t) => t.symbol === selectedCoin.symbol
  );

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Wallet className="h-6 w-6" />
            </div>
            <h1 className="text-lg font-semibold tracking-tight">Bitcoin AGT BTCGT</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {tokenList.map((coin) => (
              <SidebarMenuItem key={coin.symbol}>
                <SidebarMenuButton
                  onClick={() => setSelectedCoin(coin)}
                  isActive={selectedCoin.symbol === coin.symbol}
                  className="justify-start h-14"
                >
                  <CoinIcon symbol={coin.symbol} className="h-8 w-8" />
                  <div className="flex flex-col items-start">
                    <span className="font-medium">{coin.name}</span>
                    <span className="text-xs text-muted-foreground">{coin.symbol}</span>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
            <div className="flex items-center gap-3 p-2">
                 <Avatar>
                    <AvatarImage src="https://picsum.photos/seed/user/40/40" data-ai-hint="person avatar" />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <span className="text-sm font-medium">User</span>
                    <span className="text-xs text-muted-foreground">user@wallet.pro</span>
                </div>
            </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        <header className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <SidebarTrigger className="md:hidden" />
                <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl">
                    {selectedCoin.name}
                </h2>
            </div>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={handleCopyAddress}><Copy className="h-4 w-4" /></Button>
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Coin Settings</DropdownMenuItem>
                      <DropdownMenuItem>Export History</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>

        <Card className="shadow-lg">
          <CardHeader>
            <CardDescription>Total Balance</CardDescription>
            <CardTitle className="text-4xl font-bold tracking-tighter">
              {selectedCoin.amount} <span className="text-2xl text-muted-foreground">{selectedCoin.symbol}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Button className="flex-1" size="lg" style={{backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))'}}>
              <ArrowDownLeft className="mr-2 h-4 w-4" />
              Receive
            </Button>
            <Button className="flex-1" variant="secondary" size="lg">
              <ArrowUpRight className="mr-2 h-4 w-4" />
              Send
            </Button>
          </CardContent>
        </Card>

        <Card className="flex-1 shadow-lg">
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
            <CardDescription>
              A log of all your incoming and outgoing {selectedCoin.symbol} transactions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead className="hidden md:table-cell">Date</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {coinTransactions.length > 0 ? (
                  coinTransactions.map((tx) => (
                    <TableRow key={tx.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                           <div className={`flex h-8 w-8 items-center justify-center rounded-full ${tx.type === 'Received' ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'}`}>
                            {tx.type === 'Received' ? <ArrowDownLeft className="h-4 w-4 text-green-600 dark:text-green-400" /> : <ArrowUpRight className="h-4 w-4 text-red-600 dark:text-red-400" />}
                          </div>
                          <span className="font-medium">{tx.type}</span>
                        </div>
                      </TableCell>
                      <TableCell>{`${tx.amount} ${tx.symbol}`}</TableCell>
                      <TableCell className="hidden md:table-cell">{tx.date}</TableCell>
                      <TableCell className="text-right">
                        <StatusBadge status={tx.status} />
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-10">
                      No transactions for this coin yet.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </SidebarInset>
    </SidebarProvider>
  );
}

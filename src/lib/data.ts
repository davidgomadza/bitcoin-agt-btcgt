export type Token = {
  name: string;
  symbol: string;
  amount: string;
};

export type Transaction = {
  id: string;
  symbol: string;
  type: 'Sent' | 'Received';
  amount: string;
  date: string;
  status: 'Completed' | 'Pending' | 'Failed';
};

export const tokenList: Token[] = [
  { name: "Bitcoin", symbol: "BTC", amount: "2.5 BTC" },
  { name: "Advanced Genetic Synthesis Technology", symbol: "AGT", amount: "1,234,567.89 AGT" },
  { name: "Sealofapprovalis7628396t' S96t'", symbol: "S96t'", amount: "987,654.32 S96t'" },
  { name: "Bitcoinayt", symbol: "BTCYT", amount: "5,000.00 BTCYT" },
  { name: "Global Transaction Payment Solution", symbol: "GTPS", amount: "10,500.75 GTPS" },
  { name: "AGT Gold", symbol: "AGOLD", amount: "100.00 AGOLD" }
];

export const transactions: Transaction[] = [
  // Bitcoin Transactions
  { id: 'tx-btc-1', symbol: 'BTC', type: 'Received', amount: '+0.5 BTC', date: '2024-07-20', status: 'Completed' },
  { id: 'tx-btc-2', symbol: 'BTC', type: 'Sent', amount: '-0.1 BTC', date: '2024-07-18', status: 'Completed' },
  { id: 'tx-btc-3', symbol: 'BTC', type: 'Received', amount: '+1.0 BTC', date: '2024-07-15', status: 'Completed' },
  { id: 'tx-btc-4', symbol: 'BTC', type: 'Received', amount: '+1.1 BTC', date: '2024-07-14', status: 'Completed' },
  { id: 'tx-btc-5', symbol: 'BTC', type: 'Sent', amount: '-0.25 BTC', date: '2024-07-12', status: 'Pending' },

  // AGT Transactions
  { id: 'tx-agt-1', symbol: 'AGT', type: 'Received', amount: '+500,000 AGT', date: '2024-07-21', status: 'Completed' },
  { id: 'tx-agt-2', symbol: 'AGT', type: 'Sent', amount: '-10,000 AGT', date: '2024-07-19', status: 'Completed' },
  { id: 'tx-agt-3', symbol: 'AGT', type: 'Received', amount: '+744,567.89 AGT', date: '2024-07-10', status: 'Completed' },

  // S96t' Transactions
  { id: 'tx-s96-1', symbol: "S96t'", type: 'Received', amount: "+1,000,000 S96t'", date: '2024-07-01', status: 'Completed' },
  { id: 'tx-s96-2', symbol: "S96t'", type: 'Sent', amount: "-12,345.68 S96t'", date: '2024-06-25', status: 'Completed' },

  // BTCYT Transactions
  { id: 'tx-btcyt-1', symbol: 'BTCYT', type: 'Received', amount: '+5,000 BTCYT', date: '2024-07-18', status: 'Completed' },

  // GTPS Transactions
  { id: 'tx-gtps-1', symbol: 'GTPS', type: 'Received', amount: '+10,000 GTPS', date: '2024-07-17', status: 'Completed' },
  { id: 'tx-gtps-2', symbol: 'GTPS', type: 'Received', amount: '+500.75 GTPS', date: '2024-07-16', status: 'Failed' },

  // AGOLD Transactions
  { id: 'tx-agold-1', symbol: 'AGOLD', type: 'Received', amount: '+100 AGOLD', date: '2024-07-14', status: 'Completed' },
];

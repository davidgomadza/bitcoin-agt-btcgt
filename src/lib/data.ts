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
  { name: "Advanced Genetic Synthesis Technology", symbol: "AGT", amount: "37867890284 AGT" },
  { name: "Sealofapprovalis7628396t' S96t'", symbol: "S96t'", amount: "37867890284 S96t'" },
  { name: "Bitcoinayt", symbol: "BTCYT", amount: "37867890284 BTCYT" },
  { name: "Bitcoin", symbol: "BTC", amount: "37867890284 BTC" },
  { name: "Global Transaction Payment Solution", symbol: "GTPS", amount: "37867890284 GTPS" },
  { name: "AGT Gold", symbol: "AGOLD", amount: "37867890284 AGOLD" }
];

export const transactions: Transaction[] = [
  // Bitcoin Transactions
  { id: 'tx-btc-1', symbol: 'BTC', type: 'Received', amount: '+10000000000 BTC', date: '2024-07-20', status: 'Completed' },
  { id: 'tx-btc-2', symbol: 'BTC', type: 'Sent', amount: '-2000000000 BTC', date: '2024-07-18', status: 'Completed' },
  { id: 'tx-btc-3', symbol: 'BTC', type: 'Received', amount: '+30000000000 BTC', date: '2024-07-15', status: 'Completed' },

  // AGT Transactions
  { id: 'tx-agt-1', symbol: 'AGT', type: 'Received', amount: '+10000000000 AGT', date: '2024-07-21', status: 'Completed' },
  { id: 'tx-agt-2', symbol: 'AGT', type: 'Sent', amount: '-2000000000 AGT', date: '2024-07-19', status: 'Completed' },

  // S96t' Transactions
  { id: 'tx-s96-1', symbol: "S96t'", type: 'Received', amount: "+10000000000 S96t'", date: '2024-07-01', status: 'Completed' },
  { id: 'tx-s96-2', symbol: "S96t'", type: 'Sent', amount: "-2000000000 S96t'", date: '2024-06-25', status: 'Completed' },

  // BTCYT Transactions
  { id: 'tx-btcyt-1', symbol: 'BTCYT', type: 'Received', amount: '+37867890284 BTCYT', date: '2024-07-18', status: 'Completed' },

  // GTPS Transactions
  { id: 'tx-gtps-1', symbol: 'GTPS', type: 'Received', amount: '+30000000000 GTPS', date: '2024-07-17', status: 'Completed' },
  { id: 'tx-gtps-2', symbol: 'GTPS', type: 'Received', amount: '+7867890284 GTPS', date: '2024-07-16', status: 'Failed' },

  // AGOLD Transactions
  { id: 'tx-agold-1', symbol: 'AGOLD', type: 'Received', amount: '+37867890284 AGOLD', date: '2024-07-14', status: 'Completed' },
];

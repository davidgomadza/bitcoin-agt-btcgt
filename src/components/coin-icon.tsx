import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const BitcoinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <title>Bitcoin</title>
    <path d="M11.31 4.25a7.5 7.5 0 00-2.31 14.53v2.1c0 .28.22.5.5.5h1.7a.5.5 0 00.5-.5v-2.1a7.5 7.5 0 002.31-14.53V2.11a.5.5 0 00-.5-.5h-1.7a.5.5 0 00-.5.5v2.14zm-.8 2.22h3.98c.36 0 .68.16.89.43.21.27.28.6.18.92l-1.33 4.23a.93.93 0 01-.89.65h-1.7v2.6h1.7c.36 0 .68.16.89.43.21.27.28.6.18.92l-1.33 4.23a.93.93 0 01-.89.65H9.53c-.36 0-.68-.16-.89-.43-.21-.27-.28-.6-.18-.92l1.33-4.23c.2-.64.82-1.08 1.49-1.08h1.7v-2.6h-1.7c-.36 0-.68-.16-.89-.43-.21-.27-.28-.6-.18-.92l1.33-4.23c.2-.64.82-1.08 1.49-1.08z" fill="currentColor" />
  </svg>
);

const coinColors: { [key: string]: string } = {
  AGT: "bg-blue-500",
  "S96t'": "bg-red-500",
  BTCYT: "bg-green-500",
  GTPS: "bg-yellow-500",
  AGOLD: "bg-purple-500",
};

export function CoinIcon({ symbol, className }: { symbol: string, className?: string }) {
  switch (symbol) {
    case 'BTC':
      return <BitcoinIcon className={className} />;
    default:
      return (
        <Avatar className={className}>
          <AvatarFallback className={`${coinColors[symbol] || 'bg-gray-500'} text-white`}>
            {symbol.charAt(0)}
          </AvatarFallback>
        </Avatar>
      );
  }
}

'use client';

import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { useBalance, useReadContract, useConnection } from 'wagmi';
import { erc20Abi, formatUnits } from 'viem';

const currencies = [
  { code: 'LINK', name: 'Chainlink', decimal: 18, token: '0x22bdEdEa0beBdD7CfFC95bA53826E55afFE9DE04' },
  { code: 'USDC', name: 'USD Coin', decimal: 6, token: '0xe6a2802837da44F880f52c1681b6740db208755C' },
  { code: 'WETH', name: 'Ethereum Sepolia', decimal: 18, token: '0xdEAddEaDdeadDEadDEADDEAddEADDEAddead1111' },
];

interface CurrencySelectProps {
  address?: `0x${string}`;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function CurrencySelect({ address, value, onChange, className }: CurrencySelectProps) {
  const { address: walletAddress } = useConnection();

  return (
    <Select onValueChange={onChange} defaultValue={value}>
      <SelectTrigger className={`text-white border-slate-700  ${className}`}>
        <SelectValue placeholder='Select currency' />
      </SelectTrigger>

      <SelectContent className='bg-slate-900 text-white border-slate-700'>
        {currencies.map((c) => {
          const { data: balance } = useReadContract({
            address: c.token as `0x${string}`,
            abi: erc20Abi,
            functionName: 'balanceOf',
            args: walletAddress ? [walletAddress] : undefined,
            query: { enabled: !!walletAddress },
          });

          return (
            <SelectItem key={c.code} value={c.code}>
              <div>
                <span>{c.code}</span>
                <span className='text-sm ml-1'>
                  ({balance ? Number(formatUnits(balance, c.decimal)).toFixed(2) : '0.00'})
                </span>
              </div>
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}

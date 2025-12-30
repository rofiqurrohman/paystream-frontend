'use client';

import { useAccount, useConnection, useBalance, useEnsName } from 'wagmi';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatEther } from 'viem';

export function WalletInfo() {
  const { address, isConnected, chain } = useAccount();
  const { data: balance } = useBalance({ address });
  const { data: ensName } = useEnsName({ address });
  const { connector } = useConnection();

  if (!isConnected || !address) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Wallet Not Connected</CardTitle>
        </CardHeader>
        <CardContent>
          <p className='text-sm text-muted-foreground'>Please connect your wallet to continue.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Wallet Information</CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        <div>
          <p className='text-sm font-medium'>Address</p>
          <p className='text-sm text-muted-foreground font-mono'>{ensName || address}</p>
        </div>

        <div>
          <p className='text-sm font-medium'>Network</p>
          <p className='text-sm text-muted-foreground'>{chain?.name}</p>
        </div>

        {balance && (
          <div>
            <p className='text-sm font-medium'>Balance</p>
            <p className='text-sm text-muted-foreground'>
              {parseFloat(formatEther(balance.value)).toFixed(4)} {balance.symbol}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

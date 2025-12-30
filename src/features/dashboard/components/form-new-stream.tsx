import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CurrencySelect } from '@/components/shared/wallet/currency-select';
import { supabase, PaymentStream } from '@/lib/supabase';
import { toast } from 'sonner';
import { useConnection } from 'wagmi';

interface FormNewStreamProps {
  loadStreams: () => void;
  isDialogOpen: boolean;
  setIsDialogOpen: (open: boolean) => void;
}

export default function FormNewStream({ loadStreams, isDialogOpen, setIsDialogOpen }: FormNewStreamProps) {
  const { address: walletAddress, isConnected } = useConnection();
  // const [walletAddress] = useState('0x742d35a4f3b9E5c8');

  const [formData, setFormData] = useState({
    recipients: [{ address: '', name: '', amount: '' }],
    currency: 'USDC',
    duration: '30',
  });

  const addRecipient = () => {
    setFormData({
      ...formData,
      recipients: [...formData.recipients, { address: '', name: '', amount: '' }],
    });
  };

  const removeRecipient = (index: number) => {
    const newRecipients = formData.recipients.filter((_, i) => i !== index);
    setFormData({ ...formData, recipients: newRecipients });
  };

  const updateRecipient = (index: number, field: string, value: string) => {
    const newRecipients = [...formData.recipients];
    newRecipients[index] = { ...newRecipients[index], [field]: value };
    setFormData({ ...formData, recipients: newRecipients });
  };

  const createStreams = async () => {
    try {
      const durationDays = parseInt(formData.duration);
      const startTime = new Date();
      const endTime = new Date(startTime.getTime() + durationDays * 24 * 60 * 60 * 1000);
      const totalSeconds = (endTime.getTime() - startTime.getTime()) / 1000;

      const streamsToCreate = formData.recipients
        .filter((r) => r.address && r.amount)
        .map((recipient) => {
          const totalAmount = parseFloat(recipient.amount);
          const amountPerSecond = totalAmount / totalSeconds;

          return {
            sender_address: walletAddress,
            recipient_address: recipient.address,
            recipient_name: recipient.name || recipient.address,
            total_amount: totalAmount,
            amount_per_second: amountPerSecond,
            start_time: startTime.toISOString(),
            end_time: endTime.toISOString(),
            claimed_amount: 0,
            status: 'active',
            currency: formData.currency,
          };
        });

      const { error } = await supabase.from('payment_streams').insert(streamsToCreate);

      if (error) throw error;

      toast.success(`Successfully created ${streamsToCreate.length} payment stream(s)`);
      setIsDialogOpen(false);
      setFormData({
        recipients: [{ address: '', name: '', amount: '' }],
        currency: 'USDT',
        duration: '30',
      });
      loadStreams();
    } catch (error) {
      console.error('Error creating streams:', error);
      toast.error('Failed to create payment streams');
    }
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button className='bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-slate-950 font-semibold'>
          <Plus className='w-4 h-4 mr-2' />
          Create New Stream
        </Button>
      </DialogTrigger>
      <DialogContent className='max-w-2xl max-h-[90vh] overflow-y-auto bg-slate-900 border-slate-800'>
        <DialogHeader>
          <DialogTitle className='text-2xl font-bold text-white'>Create Payment Streams</DialogTitle>
        </DialogHeader>
        <div className='space-y-6 py-4'>
          <div className='space-y-4'>
            <Label className='text-white text-lg font-semibold'>Recipients</Label>
            {formData.recipients.map((recipient, index) => (
              <Card key={index} className='p-4 bg-slate-800/50 border-slate-700'>
                <div className='flex items-start gap-3'>
                  <div className='flex-1 space-y-3'>
                    <div>
                      <Label className='text-slate-300 text-sm'>Wallet Address</Label>
                      <Input
                        placeholder='0x...'
                        value={recipient.address}
                        onChange={(e) => updateRecipient(index, 'address', e.target.value)}
                        className='bg-slate-900 border-slate-700 text-white mt-1'
                      />
                    </div>
                    <div>
                      <Label className='text-slate-300 text-sm'>Name (Optional)</Label>
                      <Input
                        placeholder='Employee name'
                        value={recipient.name}
                        onChange={(e) => updateRecipient(index, 'name', e.target.value)}
                        className='bg-slate-900 border-slate-700 text-white mt-1'
                      />
                    </div>
                    <div>
                      <Label className='text-slate-300 text-sm'>Amount ({formData.currency})</Label>
                      <Input
                        type='number'
                        placeholder='1000'
                        value={recipient.amount}
                        onChange={(e) => updateRecipient(index, 'amount', e.target.value)}
                        className='bg-slate-900 border-slate-700 text-white mt-1'
                      />
                    </div>
                  </div>
                  {formData.recipients.length > 1 && (
                    <Button
                      variant='ghost'
                      size='icon'
                      onClick={() => removeRecipient(index)}
                      className='text-red-400 hover:text-red-300 hover:bg-red-500/10'
                    >
                      <Trash2 className='w-4 h-4' />
                    </Button>
                  )}
                </div>
              </Card>
            ))}
            <Button
              onClick={addRecipient}
              variant='outline'
              className='w-full border-slate-700  text-white bg-transparent'
              disabled={!formData.recipients.every((r) => r.address && r.amount)}
            >
              <Plus className='w-4 h-4 mr-2' />
              Add Another Recipient
            </Button>
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div>
              <Label className='text-white'>Currency</Label>

              <CurrencySelect
                className='mt-1 w-full'
                value={formData.currency}
                onChange={(value) => setFormData({ ...formData, currency: value })}
              />
            </div>
            <div>
              <Label className='text-white'>Duration (Days)</Label>
              <Input
                type='number'
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className='bg-slate-900 border-slate-700 text-white mt-1'
              />
            </div>
          </div>

          <Button
            onClick={createStreams}
            className='w-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-slate-950 font-semibold py-6'
            disabled={!formData.recipients.every((r) => r.address && r.amount)}
          >
            Create {formData.recipients.length} Stream{formData.recipients.length > 1 ? 's' : ''}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

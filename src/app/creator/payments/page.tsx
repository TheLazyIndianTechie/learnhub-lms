'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';

// Mock data - in real app this would come from Stripe API
const mockPaymentData = {
  stripeConnected: false,
  balance: {
    available: 2450.75,
    pending: 320.50,
  },
  recentPayouts: [
    { id: 'po_1', amount: 1250.00, date: '2024-01-15', status: 'completed' },
    { id: 'po_2', amount: 980.50, date: '2024-01-01', status: 'completed' },
    { id: 'po_3', amount: 450.25, date: '2023-12-15', status: 'completed' },
  ],
  upcomingPayout: {
    amount: 320.50,
    date: '2024-01-31',
  },
};

export default function CreatorPayments() {
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnectStripe = async () => {
    setIsConnecting(true);
    // In real app, this would redirect to Stripe Connect OAuth
    setTimeout(() => {
      setIsConnecting(false);
      // Simulate successful connection
      console.log('Stripe connected successfully');
    }, 2000);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (!mockPaymentData.stripeConnected) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Card>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">Connect Your Payment Account</h2>
              <p className="text-gray-600 mb-8">
                To start receiving payments from your students, you need to connect a Stripe account.
                This is secure and handled by Stripe's industry-leading payment processing.
              </p>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
                <h3 className="text-lg font-semibold text-blue-900 mb-3">What happens next:</h3>
                <ul className="text-left space-y-2 text-blue-800">
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-3 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    You'll be redirected to Stripe's secure setup
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-3 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    Provide your banking information
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-3 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    Start receiving payments instantly
                  </li>
                </ul>
              </div>

              <Button
                onClick={handleConnectStripe}
                loading={isConnecting}
                size="lg"
                className="w-full sm:w-auto"
              >
                {isConnecting ? 'Connecting...' : 'Connect with Stripe'}
              </Button>

              <p className="text-sm text-gray-500 mt-4">
                By connecting, you agree to Stripe's terms of service.
                We take a 10% platform fee on all transactions.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Payments & Payouts</h1>
          <p className="text-gray-600 mt-2">Manage your earnings and payment settings</p>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Available Balance</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(mockPaymentData.balance.available)}</p>
                  <p className="text-sm text-gray-600">Ready to withdraw</p>
                </div>
                <div className="w-12 h-12 bg-success bg-opacity-10 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending Balance</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(mockPaymentData.balance.pending)}</p>
                  <p className="text-sm text-gray-600">Processing</p>
                </div>
                <div className="w-12 h-12 bg-warning bg-opacity-10 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Next Payout</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(mockPaymentData.upcomingPayout.amount)}</p>
                  <p className="text-sm text-gray-600">{formatDate(mockPaymentData.upcomingPayout.date)}</p>
                </div>
                <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Payouts */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Payouts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockPaymentData.recentPayouts.map((payout) => (
                  <div key={payout.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{formatCurrency(payout.amount)}</p>
                      <p className="text-sm text-gray-600">{formatDate(payout.date)}</p>
                    </div>
                    <Badge variant="success">Completed</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Payment Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Stripe Account</h4>
                <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-green-800">Connected to Stripe</span>
                  </div>
                  <Badge variant="success">Active</Badge>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">Platform Fee</h4>
                <p className="text-sm text-gray-600">We charge a 10% platform fee on all course sales.</p>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">Payout Schedule</h4>
                <p className="text-sm text-gray-600">Payouts are processed monthly, on the 15th of each month.</p>
              </div>

              <Button variant="outline" className="w-full">
                Update Payment Settings
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
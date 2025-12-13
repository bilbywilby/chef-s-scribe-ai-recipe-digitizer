import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
export function DashboardPage() {
  return (
    <AppLayout container>
      <div className="space-y-8">
        <h1 className="text-4xl font-serif font-bold">My Recipe Dashboard</h1>
        <Card className="text-center">
          <CardHeader>
            <CardTitle>Coming Soon!</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              This is where your saved recipe cards will appear. You'll be able to search, filter, and organize your entire digital cookbook from here.
            </p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
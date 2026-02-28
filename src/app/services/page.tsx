"use client";

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { FIREBASE_SERVICES } from '@/lib/firebase-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ExternalLink, Search } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

function ServicesContent() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) setSearchQuery(q);
  }, [searchParams]);

  const filteredServices = useMemo(() => {
    return FIREBASE_SERVICES.filter(service => {
      const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTab = activeTab === 'all' || service.tag.toLowerCase() === activeTab.toLowerCase();
      return matchesSearch && matchesTab;
    });
  }, [searchQuery, activeTab]);

  const categories = ['All', 'Build', 'Grow', 'Quality', 'Engage', 'AI/ML'];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-bold mb-4">The Firebase Ecosystem</h1>
        <p className="text-lg text-muted-foreground">
          Over 20+ integrated products categorized by purpose. Firebase provides everything you need to build, improve, and grow your app.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
        <Tabs value={activeTab} className="w-full md:w-auto" onValueChange={setActiveTab}>
          <TabsList className="bg-muted p-1 rounded-2xl h-auto flex-wrap justify-start">
            {categories.map((cat) => (
              <TabsTrigger key={cat} value={cat.toLowerCase()} className="rounded-xl px-4 py-2 data-[state=active]:bg-background transition-all">
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search tools..." 
            className="pl-10 rounded-2xl border-muted bg-muted/30 focus:bg-background transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <Card key={service.id} className="relative flex flex-col overflow-hidden group hover:shadow-xl transition-all duration-300 border-none shadow-md hover:-translate-y-1">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary" />
              <CardHeader className="flex-grow">
                <div className={`p-3 rounded-2xl bg-muted w-fit mb-4 transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                  <service.icon className={`w-8 h-8 ${service.color}`} />
                </div>
                <CardTitle className="text-xl flex items-center justify-between">
                  {service.title}
                  <Badge variant="secondary" className="ml-2 font-bold text-[10px] uppercase">
                    {service.tag}
                  </Badge>
                </CardTitle>
                <CardDescription className="text-base mt-2 leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardFooter className="pt-0 border-t bg-muted/20 mt-4">
                <Button variant="ghost" className="w-full justify-between group-hover:bg-accent group-hover:text-accent-foreground rounded-xl mt-4" asChild>
                  <a href={`https://firebase.google.com/docs/${service.id}`} target="_blank">
                    Explore {service.title} <ExternalLink className="h-4 w-4 opacity-50" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-muted/20 rounded-[2.5rem] border-2 border-dashed">
          <p className="text-muted-foreground text-lg">No services found matching your criteria.</p>
          <Button variant="link" onClick={() => { setSearchQuery(''); setActiveTab('all'); }}>Clear all filters</Button>
        </div>
      )}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-24 text-center">Loading Ecosystem...</div>}>
      <ServicesContent />
    </Suspense>
  );
}

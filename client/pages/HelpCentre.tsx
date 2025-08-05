import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft, Search, Phone, MessageCircle, Mail, HelpCircle } from 'lucide-react';

export default function HelpCentre() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Implement search functionality
    console.log('Searching for:', searchQuery);
  };

  const faqItems = [
    {
      question: "How do I change my plan?",
      answer: "You can change your plan at any time by going to Account Settings > Plan Details. Changes take effect at the beginning of your next billing cycle."
    },
    {
      question: "How do I cancel my membership?",
      answer: "You can cancel your membership at any time by going to Account Settings > Membership & Billing > Cancel Membership. You'll continue to have access until the end of your current billing period."
    },
    {
      question: "How do I reset my password?",
      answer: "Go to the sign-in page and click 'Forgot Password'. Enter your email address and we'll send you a link to reset your password."
    },
    {
      question: "Why is Netflix not working?",
      answer: "First, check your internet connection. Then try refreshing the page or restarting the app. If problems persist, check our status page or contact support."
    },
    {
      question: "How do I download titles to watch offline?",
      answer: "Look for the download icon on titles that can be downloaded. Tap the icon to download. You can manage your downloads in the Downloads section of the app."
    },
    {
      question: "How do I manage profiles?",
      answer: "Go to Manage Profiles from your account menu. You can add, edit, or delete profiles. Each account can have up to 5 profiles."
    },
    {
      question: "How do I change my payment method?",
      answer: "Go to Account Settings > Membership & Billing > Manage payment info. You can add, edit, or remove payment methods."
    },
    {
      question: "What devices can I use to watch Netflix?",
      answer: "Netflix is available on smart TVs, streaming devices, game consoles, computers, tablets, and smartphones. Visit netflix.com/watch to see all supported devices."
    },
    {
      question: "How many people can watch Netflix at the same time?",
      answer: "This depends on your plan. Basic plans allow 1 stream, Standard allows 2 simultaneous streams, and Premium allows 4 simultaneous streams."
    },
    {
      question: "How do I contact Netflix customer service?",
      answer: "You can contact us through live chat, phone, or email. Live chat is available 24/7 through your account page."
    }
  ];

  const filteredFAQs = faqItems.filter(item =>
    item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const supportOptions = [
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team",
      action: "Start Chat",
      available: "24/7"
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Call us for immediate help",
      action: "Call Now",
      available: "24/7"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us a detailed message",
      action: "Send Email",
      available: "24-48h response"
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Button variant="ghost" size="sm" asChild className="mr-4">
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
          <div>
            <h1 className="text-foreground text-4xl font-bold">Help Centre</h1>
            <p className="text-muted-foreground mt-2">Find answers to your questions and get support</p>
          </div>
        </div>

        {/* Search */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Search for help topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 text-lg"
              />
            </form>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* FAQ Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <HelpCircle className="w-6 h-6 mr-2" />
                  Frequently Asked Questions
                </CardTitle>
                <CardDescription>
                  {searchQuery ? `Showing ${filteredFAQs.length} results for "${searchQuery}"` : 'Common questions and answers'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {filteredFAQs.map((item, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                
                {filteredFAQs.length === 0 && searchQuery && (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No results found for "{searchQuery}"</p>
                    <Button 
                      variant="outline" 
                      onClick={() => setSearchQuery('')}
                      className="mt-4"
                    >
                      Clear Search
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Support Options */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Contact Support</CardTitle>
                <CardDescription>Get personalized help from our team</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {supportOptions.map((option, index) => (
                  <div key={index} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-start space-x-3">
                      <option.icon className="w-6 h-6 text-primary mt-1" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{option.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{option.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">{option.available}</span>
                          <Button size="sm" variant="outline">
                            {option.action}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link to="/settings">Account Settings</Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link to="/profiles">Manage Profiles</Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link to="/my-list">My List</Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Download Netflix App
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  System Requirements
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Accessibility
                </Button>
              </CardContent>
            </Card>

            {/* Service Status */}
            <Card>
              <CardHeader>
                <CardTitle>Service Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-foreground">All systems operational</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Last updated: {new Date().toLocaleString()}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Community</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Connect with other Netflix users and share tips.
              </p>
              <Button variant="outline" className="w-full">
                Visit Community
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Accessibility</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Learn about Netflix's accessibility features.
              </p>
              <Button variant="outline" className="w-full">
                Learn More
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Safety & Privacy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Information about keeping your account secure.
              </p>
              <Button variant="outline" className="w-full">
                Security Center
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

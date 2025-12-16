import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Timer, CheckSquare, BarChart3, Shield, ChevronRight, Menu, X } from 'lucide-react';

const FocusFlowLanding = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="section-container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                FocusFlow
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('features')}
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                How It Works
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                Testimonials
              </button>
              <button className="btn-primary">
                Get Early Access
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-3 border-t border-gray-200">
              <button
                onClick={() => scrollToSection('features')}
                className="block w-full text-left px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg font-medium transition-colors"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="block w-full text-left px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg font-medium transition-colors"
              >
                How It Works
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="block w-full text-left px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg font-medium transition-colors"
              >
                Testimonials
              </button>
              <div className="px-4 pt-2">
                <button className="btn-primary w-full">
                  Get Early Access
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="gradient-hero pt-32 pb-20 md:pt-40 md:pb-32">
        <div className="section-container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Study Smarter,{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                Not Harder
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Organize your studies, block distractions, and stay focused — without burnout.
            </p>
            <button className="btn-primary text-lg px-10 py-5 shadow-lg">
              Start for Free
              <ChevronRight className="ml-2" size={20} />
            </button>

            {/* Simple Product Mockup */}
            <div className="mt-16 md:mt-20">
              <div className="relative max-w-3xl mx-auto">
                <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-6 md:p-8">
                  <div className="flex items-center space-x-2 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-12 bg-gradient-to-r from-indigo-100 to-violet-100 rounded-xl"></div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="h-24 bg-gray-100 rounded-xl"></div>
                      <div className="h-24 bg-gray-100 rounded-xl"></div>
                      <div className="h-24 bg-gray-100 rounded-xl"></div>
                    </div>
                    <div className="h-32 bg-gray-50 rounded-xl"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Sound Familiar?
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              We understand the challenges students face every day
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 rounded-xl">
              <CardHeader>
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
                  <div className="text-2xl">📱</div>
                </div>
                <CardTitle className="text-xl font-semibold text-gray-900">Constant Distractions</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed text-base">
                  Social media, notifications, and endless browsing pull you away from what matters most.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 rounded-xl">
              <CardHeader>
                <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center mb-4">
                  <div className="text-2xl">⏰</div>
                </div>
                <CardTitle className="text-xl font-semibold text-gray-900">Overwhelming Deadlines</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed text-base">
                  Multiple assignments, exams, and projects pile up, leaving you stressed and anxious.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 rounded-xl">
              <CardHeader>
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
                  <div className="text-2xl">🎯</div>
                </div>
                <CardTitle className="text-xl font-semibold text-gray-900">Poor Time Management</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed text-base">
                  Without a clear plan, hours slip away and you end up cramming at the last minute.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-24 bg-white scroll-mt-16">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Powerful features designed to help you stay focused and productive
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 group rounded-xl">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
                  <Timer className="text-white" size={28} />
                </div>
                <CardTitle className="text-lg font-semibold text-gray-900">Focus Timer</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed text-base">
                  Pomodoro-style sessions keep you focused with timed work intervals and breaks.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 group rounded-xl">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
                  <CheckSquare className="text-white" size={28} />
                </div>
                <CardTitle className="text-lg font-semibold text-gray-900">Task Organization</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed text-base">
                  Plan your study sessions with smart task lists and priority management.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 group rounded-xl">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
                  <BarChart3 className="text-white" size={28} />
                </div>
                <CardTitle className="text-lg font-semibold text-gray-900">Study Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed text-base">
                  Track your progress with insights on focus time, completion rates, and productivity.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 group rounded-xl">
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
                  <Shield className="text-white" size={28} />
                </div>
                <CardTitle className="text-lg font-semibold text-gray-900">Distraction Control</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed text-base">
                  Block distracting websites and apps during your focus sessions automatically.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 md:py-24 bg-gray-50 scroll-mt-16">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Three simple steps to boost your productivity
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-10 md:space-y-12">
            {/* Step 1 */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-md">
                  <span className="text-2xl md:text-3xl font-bold text-white">1</span>
                </div>
              </div>
              <Card className="flex-1 border border-gray-200 shadow-sm rounded-xl">
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl font-semibold text-gray-900">Plan Your Study Tasks</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-base md:text-lg leading-relaxed">
                    Create a clear study plan by adding your tasks, assignments, and goals. Prioritize what needs to be done first.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-violet-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-md">
                  <span className="text-2xl md:text-3xl font-bold text-white">2</span>
                </div>
              </div>
              <Card className="flex-1 border border-gray-200 shadow-sm rounded-xl">
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl font-semibold text-gray-900">Start a Focus Session</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-base md:text-lg leading-relaxed">
                    Begin a timed focus session with built-in breaks. Distractions are automatically blocked so you can concentrate fully.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-md">
                  <span className="text-2xl md:text-3xl font-bold text-white">3</span>
                </div>
              </div>
              <Card className="flex-1 border border-gray-200 shadow-sm rounded-xl">
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl font-semibold text-gray-900">Track Progress and Improve</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-base md:text-lg leading-relaxed">
                    Review your analytics to see how much you've accomplished. Adjust your study habits based on what works best for you.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 md:py-24 bg-white scroll-mt-16">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Loved by Students Everywhere
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              See what students are saying about FocusFlow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 rounded-xl">
              <CardHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    SK
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold text-gray-900">Sarah Kim</CardTitle>
                    <CardDescription className="text-sm text-gray-600">Computer Science Major</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed text-base italic">
                  "FocusFlow transformed how I study. I went from constant procrastination to completing assignments days ahead of deadlines!"
                </p>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 rounded-xl">
              <CardHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-400 to-violet-500 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    MP
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold text-gray-900">Marcus Powell</CardTitle>
                    <CardDescription className="text-sm text-gray-600">Business Student</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed text-base italic">
                  "The focus timer is a game changer. I can finally study for hours without getting distracted by my phone. My GPA has never been better."
                </p>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 rounded-xl">
              <CardHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    EA
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold text-gray-900">Emma Anderson</CardTitle>
                    <CardDescription className="text-sm text-gray-600">Pre-Med Student</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed text-base italic">
                  "As a pre-med student, I have a lot on my plate. FocusFlow helps me stay organized and track my study time effectively. Highly recommend!"
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-24 bg-gradient-to-br from-indigo-600 to-violet-600">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Ready to Boost Your Productivity?
            </h2>
            <p className="text-lg md:text-xl text-indigo-100 mb-10 leading-relaxed">
              Join thousands of students who are studying smarter with FocusFlow
            </p>
            <button className="bg-white text-indigo-600 hover:bg-gray-50 font-semibold px-10 py-5 rounded-full text-lg shadow-xl hover:shadow-2xl transition-all duration-200 hover:scale-105 inline-flex items-center justify-center">
              Join the Waitlist
              <ChevronRight className="ml-2" size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 text-gray-400">
        <div className="section-container">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 mb-8">
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                FocusFlow
              </span>
              <p className="text-sm mt-2 text-gray-500">Study smarter, not harder</p>
            </div>

            <div className="flex space-x-8 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
              <a href="#" className="hover:text-white transition-colors">Support</a>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 text-center space-y-2">
            <p className="text-sm text-gray-500">
              © 2025 FocusFlow. All rights reserved.
            </p>
            <p className="text-xs text-gray-600">
              This is a demo project created for the SCADA Schools Young Innovators Internship Challenge.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FocusFlowLanding;

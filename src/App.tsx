/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import MenuSection from './components/MenuSection';
import HoursAndLocation from './components/HoursAndLocation';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { MenuItem } from './types';

export default function App() {
  const [selectedPreorderItem, setSelectedPreorderItem] = useState<MenuItem | null>(null);

  const handleSelectItemForInquiry = (item: MenuItem) => {
    setSelectedPreorderItem(item);
    
    // Smooth scroll to contact form with offset
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80; // Header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleClearSelectedItem = () => {
    setSelectedPreorderItem(null);
  };

  return (
    <div id="bento-cafe-app" className="min-h-screen bg-brand-black text-brand-cream antialiased selection:bg-brand-gold selection:text-brand-black font-sans">
      {/* Dynamic Navigation Header */}
      <Header />

      {/* Hero Visual Section */}
      <Hero />

      {/* Philosophical Story/About Section */}
      <AboutSection />

      {/* Visual Menu with Category and Diet Filters */}
      <MenuSection onSelectItemForInquiry={handleSelectItemForInquiry} />

      {/* Live Business Hours Calendar & Directions Map */}
      <HoursAndLocation />

      {/* Google Business verified reviews and star ratings */}
      <Reviews />

      {/* Instant Contact Form with WhatsApp Integration & Draft Preview */}
      <ContactForm
        selectedPreorderItem={selectedPreorderItem}
        onClearSelectedItem={handleClearSelectedItem}
      />

      {/* Minimal Footer */}
      <Footer />
    </div>
  );
}

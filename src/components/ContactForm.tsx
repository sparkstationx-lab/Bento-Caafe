/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Send, Phone, Calendar, Users, Clock, MessageSquare, AlertCircle, Sparkles, Settings2 } from 'lucide-react';
import { CAFE_INFO, MENU_ITEMS } from '../data';
import { InquiryType, InquiryFormState, MenuItem } from '../types';

interface ContactFormProps {
  selectedPreorderItem: MenuItem | null;
  onClearSelectedItem: () => void;
}

export default function ContactForm({ selectedPreorderItem, onClearSelectedItem }: ContactFormProps) {
  // Developer option: let them customize the destination phone number so they can test it with their own!
  const [targetPhone, setTargetPhone] = useState(CAFE_INFO.whatsappNumber);
  const [showDevSettings, setShowDevSettings] = useState(false);

  const [form, setForm] = useState<InquiryFormState>({
    name: '',
    email: '',
    phone: '',
    inquiryType: InquiryType.GeneralInquiry,
    date: '',
    time: '',
    guests: 2,
    message: ''
  });

  const [isSent, setIsSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Handle auto-population of pre-order items when user clicks from Menu
  useEffect(() => {
    if (selectedPreorderItem) {
      setForm((prev) => ({
        ...prev,
        inquiryType: InquiryType.CustomBentoOrder,
        message: prev.message 
          ? `${prev.message}\nI would like to pre-order: 1x ${selectedPreorderItem.name} ($${selectedPreorderItem.price.toFixed(2)})`
          : `Hello! I would like to pre-order: 1x ${selectedPreorderItem.name} ($${selectedPreorderItem.price.toFixed(2)})`
      }));
    }
  }, [selectedPreorderItem]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'guests' ? Number(value) : value
    }));
  };

  const handleInquiryTypeChange = (type: InquiryType) => {
    setForm((prev) => ({
      ...prev,
      inquiryType: type
    }));
  };

  // Compile the beautiful text format that will be sent to WhatsApp
  const compileWhatsAppText = (): string => {
    const dateStr = form.date ? `\n📅 Date: ${form.date}` : '';
    const timeStr = form.time ? `\n⏰ Time: ${form.time}` : '';
    const guestsStr = form.inquiryType === InquiryType.TableReservation ? `\n👥 Guests: ${form.guests} people` : '';
    
    return `*Hello Bento Cafe!* 🌸\n\nI have a new *${form.inquiryType}* request via your website:\n\n👤 *Name:* ${form.name || '(not filled)'}\n📞 *Phone:* ${form.phone || '(not filled)'}\n✉️ *Email:* ${form.email || '(not filled)'}${dateStr}${timeStr}${guestsStr}\n\n💬 *Message:*\n"${form.message || 'I am interested in visiting!'}"`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Quick validation
    if (!form.name || !form.phone) {
      setErrorMessage('Please provide both your Name and a Contact Phone Number.');
      return;
    }

    // Format target phone number (remove non-digits except +)
    const formattedPhone = targetPhone.replace(/[^\d+]/g, '');
    const encodedText = encodeURIComponent(compileWhatsAppText());
    const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodedText}`;

    // Open WhatsApp link
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    
    setIsSent(true);
    // Auto reset state after 3 seconds
    setTimeout(() => {
      setIsSent(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-brand-black text-brand-cream scroll-mt-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6" id="contact-header">
          <div className="text-left flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-light-gold font-semibold">
              Connect
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-cream tracking-tight" id="contact-title">
              Instant Inquiry Desk
            </h2>
            <p className="text-sm text-brand-cream/70 max-w-lg leading-relaxed">
              Have a special request, catering inquiry, or want to lock in a table? Submit this form and we'll immediately bridge to WhatsApp.
            </p>
          </div>

          {/* Tester Toggle Badge for demonstration purpose */}
          <button
            onClick={() => setShowDevSettings(!showDevSettings)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-black border border-brand-coffee/30 hover:border-brand-gold rounded-full text-[10px] font-mono uppercase tracking-wider text-brand-light-gold hover:text-brand-gold cursor-pointer transition-all shadow-sm"
            id="dev-settings-toggle"
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>Form Destination Options</span>
          </button>
        </div>

        {/* Dynamic Developer Destination Panel */}
        {showDevSettings && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-brand-black border border-dashed border-brand-coffee/35 p-5 rounded-sm mb-8 text-left animate-pulse-slow"
            id="dev-settings-panel"
          >
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-light-gold mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span>Interactive Demonstration Settings</span>
            </h4>
            <p className="text-xs text-brand-cream/70 leading-relaxed mb-4">
              To test this website's real-time inquiry forwarding, enter your own WhatsApp mobile number below (with country code, e.g., <code className="bg-brand-black/40 border border-brand-coffee/20 text-brand-gold px-1 font-mono font-semibold">+919876543210</code>). When you submit the form, you will receive the inquiry text directly on your WhatsApp!
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md">
              <input
                type="text"
                value={targetPhone}
                onChange={(e) => setTargetPhone(e.target.value)}
                placeholder="+15550198273"
                className="flex-grow px-3 py-2 bg-brand-black text-xs font-mono border border-brand-coffee/35 rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-gold text-brand-cream"
              />
              <button
                onClick={() => {
                  setTargetPhone(CAFE_INFO.whatsappNumber);
                  setShowDevSettings(false);
                }}
                className="px-4 py-2 bg-brand-coffee/30 text-brand-cream hover:bg-brand-coffee/50 text-xs font-mono font-bold uppercase transition-colors"
              >
                Reset Default
              </button>
            </div>
          </motion.div>
        )}

        {/* Selected Pre-Order Item Alert banner */}
        {selectedPreorderItem && (
          <div className="mb-8 p-4 bg-brand-gold/10 border border-brand-gold/30 rounded-sm flex items-center justify-between text-left animate-fade-in" id="preorder-item-alert">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm overflow-hidden border border-brand-gold/25">
                <img
                  src={selectedPreorderItem.image}
                  alt={selectedPreorderItem.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-brand-gold font-bold block">Selected For Pre-Order</span>
                <span className="text-xs font-display font-semibold text-brand-cream">{selectedPreorderItem.name}</span>
              </div>
            </div>
            <button
              onClick={onClearSelectedItem}
              className="text-xs font-mono font-bold uppercase text-brand-light-gold hover:text-rose-400 cursor-pointer"
            >
              Clear
            </button>
          </div>
        )}

        {/* Split Grid Form + Real-time Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch" id="contact-split-grid">
          
          {/* Form Side */}
          <div className="lg:col-span-7 bg-brand-black border border-brand-coffee/30 p-8 rounded-sm shadow-lg flex flex-col justify-between" id="form-side">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
              
              {/* Inquiry Type Tabs */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-brand-light-gold font-bold">
                  Inquiry Category
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {Object.values(InquiryType).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handleInquiryTypeChange(type)}
                      className={`py-2 px-3 text-[11px] font-sans font-semibold rounded-none border text-center transition-all cursor-pointer ${
                        form.inquiryType === type
                          ? 'bg-brand-gold text-brand-black border-brand-gold shadow-sm font-bold'
                          : 'bg-brand-black hover:bg-brand-cream/10 text-brand-cream/95 border-brand-coffee/30 hover:border-brand-gold'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Basic Fields Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-brand-light-gold font-bold">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="px-4 py-3 bg-brand-black text-sm text-brand-cream border border-brand-coffee/35 rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-gold transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-brand-light-gold font-bold">Phone Number (WhatsApp) *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 98765 43210"
                    className="px-4 py-3 bg-brand-black text-sm text-brand-cream border border-brand-coffee/35 rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-gold transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-widest text-brand-light-gold font-bold">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className="px-4 py-3 bg-brand-black text-sm text-brand-cream border border-brand-coffee/35 rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-gold transition-all"
                />
              </div>

              {/* Conditional Event / Table Booking Fields */}
              {form.inquiryType === InquiryType.TableReservation && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-l-2 border-brand-gold pl-4 py-1" id="conditional-table-booking-fields">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-brand-light-gold font-bold flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-brand-gold" />
                      <span>Select Date</span>
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={form.date}
                      onChange={handleChange}
                      className="px-4 py-2.5 bg-brand-black text-xs text-brand-cream border border-brand-coffee/35 rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-gold transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-brand-light-gold font-bold flex items-center gap-1">
                      <Clock className="w-3 h-3 text-brand-gold" />
                      <span>Select Time</span>
                    </label>
                    <input
                      type="time"
                      name="time"
                      required
                      value={form.time}
                      onChange={handleChange}
                      className="px-4 py-2.5 bg-brand-black text-xs text-brand-cream border border-brand-coffee/35 rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-gold transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-brand-light-gold font-bold flex items-center gap-1">
                      <Users className="w-3 h-3 text-brand-gold" />
                      <span>Number of Guests</span>
                    </label>
                    <select
                      name="guests"
                      value={form.guests}
                      onChange={handleChange}
                      className="px-4 py-2.5 bg-brand-black text-xs text-brand-cream border border-brand-coffee/35 rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-gold transition-all"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((num) => (
                        <option key={num} value={num} className="bg-brand-black text-brand-cream">{num} Guests</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Message field */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-widest text-brand-light-gold font-bold">
                  {form.inquiryType === InquiryType.CustomBentoOrder ? 'Special Bento Instructions' : 'Your Message / Inquiry Detail'}
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder={
                    form.inquiryType === InquiryType.TableReservation
                      ? 'e.g. Celebrating an anniversary. We would love a window table if possible!'
                      : form.inquiryType === InquiryType.CustomBentoOrder
                      ? 'e.g. Please packs 2 chicken teriyaki bentos. I would like extra sauce on the side for both!'
                      : 'Type your message details here...'
                  }
                  className="px-4 py-3 bg-brand-black text-sm text-brand-cream border border-brand-coffee/35 rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-gold transition-all resize-none"
                />
              </div>

              {/* Error block */}
              {errorMessage && (
                <div className="p-3 bg-rose-950 border border-rose-900 text-rose-200 text-xs flex items-center gap-2 rounded-sm" id="form-error-msg">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSent}
                className={`w-full py-4 text-xs font-mono font-bold uppercase tracking-wider transition-all duration-200 rounded-sm flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                  isSent
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-950'
                    : 'bg-brand-gold hover:bg-brand-light-gold text-brand-black'
                }`}
                id="submit-form-btn"
              >
                {isSent ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>Inquiry Forwarded Successfully!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry via WhatsApp</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right-Side Real-time WhatsApp Message Preview for Elite Presentation */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between" id="preview-side">
            <div className="border border-brand-coffee/30 rounded-sm overflow-hidden flex flex-col flex-grow bg-brand-black text-brand-cream relative min-h-[300px]">
              
              {/* Phone Mockup Header */}
              <div className="bg-brand-black px-6 py-4 border-b border-brand-coffee/20 flex items-center justify-between" id="phone-header">
                <div className="flex items-center gap-3 text-left">
                  <div className="w-9 h-9 rounded-full bg-brand-gold border border-brand-coffee/20 flex items-center justify-center font-display font-bold text-xs text-brand-black">
                    BC
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-sans font-bold text-white block">
                      {CAFE_INFO.name} Desk
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 block flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                      <span>Online (WhatsApp)</span>
                    </span>
                  </div>
                </div>
                <Phone className="w-4 h-4 text-white/60" />
              </div>

              {/* WhatsApp message payload content */}
              <div className="p-6 flex-grow overflow-y-auto font-mono text-xs bg-brand-black relative text-left">
                {/* Traditional paper texture style */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.02] pointer-events-none" />
                
                <span className="text-[10px] font-mono text-brand-light-gold tracking-widest uppercase font-bold block mb-4 border-b border-brand-coffee/20 pb-2">
                  Real-time Draft Preview
                </span>

                <div className="bg-brand-black/40 border border-brand-coffee/20 p-5 rounded-sm text-brand-cream/80 whitespace-pre-wrap leading-relaxed shadow-inner">
                  {compileWhatsAppText()}
                </div>
              </div>

              {/* Phone Mockup Input footer */}
              <div className="bg-brand-black px-6 py-4 border-t border-brand-coffee/20 flex items-center justify-between text-left" id="phone-footer">
                <span className="text-[10px] font-mono text-white/40 leading-relaxed max-w-xs">
                  Pressing submit launches WhatsApp with this beautifully structured markdown text automatically populated.
                </span>
              </div>
            </div>

            {/* Quick Conversion Assist List */}
            <div className="p-5 border border-brand-coffee/30 rounded-sm bg-brand-black text-left flex flex-col gap-3" id="contact-conversion-assist">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-light-gold">
                WhatsApp Inquiry Advantages
              </span>
              <ul className="text-xs text-brand-cream/80 space-y-2 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-brand-gold shrink-0">✦</span>
                  <span>Instant confirmations directly managed by our kitchen team.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-gold shrink-0">✦</span>
                  <span>Direct conversation channel for customizing bento ingredients or table spots.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-gold shrink-0">✦</span>
                  <span>No login required — uses your secure local WhatsApp app instantly.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

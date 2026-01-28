
import React, { useState } from 'react';
import { Icons } from '../constants';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ContactMessage } from '../types';

const Contact: React.FC = () => {
  const [messages, setMessages] = useLocalStorage<ContactMessage[]>('contact_messages', []);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    const newMessage: ContactMessage = {
      id: Date.now().toString(),
      ...form
    };
    setMessages([...messages, newMessage]);
    setForm({ name: '', email: '', message: '' });
    alert('Your message has been sent successfully. We will get back to you soon!');
  };

  return (
    <div className="max-w-4xl mx-auto pb-32 animate-fadeIn">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-800 mb-4">Contact Us</h2>
        <p className="text-slate-500 max-w-lg mx-auto">Have questions or need assistance? Reach out to the Noor ul Burhan team.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Full Name</label>
                <input 
                  type="text" 
                  value={form.name}
                  onChange={(e) => setForm({...form, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Email Address</label>
                <input 
                  type="email" 
                  value={form.email}
                  onChange={(e) => setForm({...form, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Message</label>
              <textarea 
                rows={5}
                value={form.message}
                onChange={(e) => setForm({...form, message: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all resize-none"
                placeholder="How can we help you today?"
              />
            </div>
            <button className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-100 flex items-center justify-center space-x-2">
              <Icons.Contact />
              <span>Send Message</span>
            </button>
          </form>
        </div>

        <div className="space-y-6">
           <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
              <h4 className="font-bold text-emerald-900 mb-4">Direct Info</h4>
              <div className="space-y-4">
                 <div className="flex items-center space-x-3 text-emerald-800">
                    <Icons.Contact />
                    <span className="text-sm font-medium">support@noorulburhan.com</span>
                 </div>
                 <div className="flex items-center space-x-3 text-emerald-800">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    <span className="text-sm font-medium">+92 300 1234567</span>
                 </div>
              </div>
           </div>

           <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100">
              <h4 className="font-bold text-amber-900 mb-2">Office Hours</h4>
              <p className="text-xs text-amber-800">Monday - Friday: 9am to 6pm</p>
              <p className="text-xs text-amber-800">Saturday: 10am to 2pm</p>
              <p className="text-xs text-amber-800">Sunday: Closed</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

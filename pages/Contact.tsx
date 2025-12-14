import React from 'react';
import { Button, Input } from '../components/Common';

const Contact: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
       <div className="bg-brand-black text-white py-20 text-center">
         <h1 className="text-4xl md:text-6xl font-display font-bold uppercase mb-4">Get In Touch</h1>
         <p className="text-gray-400 max-w-lg mx-auto">Questions about your order? Want to collab? Hit us up.</p>
       </div>
       
       <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="text-center p-8 bg-gray-50">
              <i className="fas fa-envelope text-3xl text-brand-accent mb-4" aria-hidden="true"></i>
              <h3 className="font-bold uppercase mb-2">Email Us</h3>
              <p className="text-gray-600 text-sm">support@walkin.com</p>
            </div>
            <div className="text-center p-8 bg-gray-50">
              <i className="fas fa-map-marker-alt text-3xl text-brand-accent mb-4" aria-hidden="true"></i>
              <h3 className="font-bold uppercase mb-2">HQ</h3>
              <p className="text-gray-600 text-sm">123 Streetwear Blvd, NY</p>
            </div>
         </div>

         <form className="space-y-6">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <Input label="Name" placeholder="NAME" />
             <Input label="Email" placeholder="EMAIL" type="email" />
           </div>
           <Input label="Subject" placeholder="SUBJECT" />
           <div className="flex flex-col gap-1 w-full">
             <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-gray-700">Message</label>
             <textarea 
               id="message"
               className="w-full h-40 border-b-2 border-gray-200 py-2 bg-transparent focus:border-brand-black focus:outline-none focus:ring-2 focus:ring-brand-accent/50 resize-none transition-all"
               placeholder="MESSAGE"
             ></textarea>
           </div>
           <Button type="button" className="w-full md:w-auto">Send Message</Button>
         </form>
       </div>
    </div>
  );
};

export default Contact;
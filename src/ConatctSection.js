import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';

const ContactSection = () => (
  <div className="px-4 pb-20 pt-4">
    <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">Contact & Location</h2>
      <div className="space-y-4">
        <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-lg">
          <div className="bg-orange-500 p-3 rounded-full">
            <Phone size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Owner</h3>
            <p className="text-gray-600">Dayanand Bidri</p>
            <div className="space-y-1">
              <a href="tel:7620711494" className="block text-orange-600 font-semibold hover:underline">
                +91 7620711494
              </a>
            </div>
          </div>
        </div>
        <div className="flex items-start gap-4 p-4 bg-orange-50 rounded-lg">
          <div className="bg-orange-500 p-3 rounded-full">
            <MapPin size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Shop Address</h3>
            <p className="text-gray-600 leading-relaxed">
              Shop no: 02, Shrusti Chowk,<br />
              Prashawa Nagari, Pimple Gurav
            </p>
            <p className="text-orange-600 font-medium mt-1">₹50 Delivery (Within 3.5km only)</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-lg">
          <div className="bg-orange-500 p-3 rounded-full">
            <Clock size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Business Hours</h3>
            <p className="text-gray-600">Mon - Sun: 9:00 AM - 9:00 PM</p>
            <p className="text-orange-600 font-medium">Always Fresh • Always Hot</p>
          </div>
        </div>
      </div>
      <div className="mt-6 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <a href="tel:7620711494" className="bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition-all flex items-center justify-center gap-2 text-sm">
            <Phone size={16} />
            Call Owner
          </a>
          <a href="https://www.google.com/maps/place/Shree+Laxmi+Hot+Chips/@18.5968772,73.7333571,12z/data=!4m6!3m5!1s0x3bc2b90036b337ab:0x5369aa02893b16c5!8m2!3d18.5968951!4d73.8157588!16s%2Fg%2F11l_17xftc?entry=ttu&g_ep=EgoyMDI1MDgwNi4wIKXMDSoASAFQAw%3D%3D">
            <MapPin size={16} />
            View on Maps
          </a>
        </div>
        <a href="https://wa.me/917620711494" target="_blank" rel="noopener noreferrer" className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all flex items-center justify-center gap-2">
          💬 WhatsApp Order
        </a>
      </div>
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">Pay with UPI</h3>
        <div className="bg-gray-50 rounded-xl p-6 text-center">
          <div className="bg-white rounded-lg p-4 inline-block shadow-sm">
            <div className="w-48 h-48 bg-black mx-auto mb-3 rounded-lg flex items-center justify-center">
              <div className="text-white text-xs">QR Code for Payment</div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-800">Rahul Huchgond</p>
              <p className="text-xs text-gray-600">UPI ID: rahulhuchgond603@axl</p>
              <p className="text-xs text-orange-600 font-medium">Scan to pay with any UPI app</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-4">
            💳 Accept payments via Google Pay, PhonePe, Paytm & all UPI apps
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default ContactSection;
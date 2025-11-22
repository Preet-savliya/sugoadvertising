import React from 'react';
import { MessageCircle } from 'lucide-react';

export const WhatsAppButton = () => {
  const handleWhatsAppClick = () => {
    // Replace with actual WhatsApp number
    const phoneNumber = '919876543210';
    const message = 'Hello! I would like to know more about your advertising services.';
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div
      className="floating-whatsapp"
      onClick={handleWhatsAppClick}
      data-testid="whatsapp-button"
    >
      <MessageCircle size={30} color="white" />
    </div>
  );
};

// src/components/WhatsAppWidget.jsx
import { MessageCircle } from "lucide-react";

export default function WhatsAppWidget() {
  return (
    <a
      href="https://wa.me/880XXXXXXXXXX"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with RecovaBD on WhatsApp"
      className="fixed bottom-6 right-6 rounded-full bg-cyan-600 p-4 text-white shadow-md transition hover:scale-105"
    >
      <MessageCircle className="text-white" />
    </a>
  );
}
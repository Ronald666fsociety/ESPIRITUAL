/**
 * Formats a WhatsApp link with a phone number and URL-encoded message.
 * Removes non-numeric characters from the phone string to construct wa.me link.
 */
export function getWhatsAppLink(phone: string, message?: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, "");
  const baseUrl = `https://wa.me/${cleanPhone}`;
  if (!message) return baseUrl;
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE;
const phoneDisplay = process.env.NEXT_PUBLIC_CONTACT_PHONE_DISPLAY;

if (!whatsapp || !phone || !phoneDisplay) {
  throw new Error("Missing public contact environment variables.");
}

export const contact = { whatsapp, phone, phoneDisplay };
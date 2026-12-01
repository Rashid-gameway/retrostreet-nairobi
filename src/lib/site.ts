// Central shop settings: edit here to change contact details site-wide.
export const SITE = {
  name: "RETROSTREET",
  city: "Nairobi, Kenya",
  // TODO: replace with the real WhatsApp number (international format, digits only)
  whatsapp: "254700000000",
  email: "hello@retrostreet.co.ke",
};

export const whatsappLink = (text = "Hi RetroStreet, I'd like to order") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const formatKsh = (n: number) => `KSH ${n.toLocaleString("en-KE")}`;

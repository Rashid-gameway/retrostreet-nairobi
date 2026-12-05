// Central shop settings: edit here to change contact details site-wide.
export const SITE = {
  name: "RETROSTREET",
  city: "Nairobi, Kenya",
  address: "Suguta Center, Nairobi",
  // International format, digits only (0717 303193 -> 254717303193)
  whatsapp: "254717303193",
  email: "hello@retrostreet.co.ke",
  // Google Maps short link for the physical shop
  maps: "https://maps.app.goo.gl/iW76urLSUSY4QKEYA?g_st=ic",
  instagram: { handle: "@retrostreet.ke", url: "https://instagram.com/retrostreet.ke" },
  tiktok: { handle: "@retrostreetke", url: "https://www.tiktok.com/@retrostreetke" },
};

export const whatsappLink = (text = "Hi RetroStreet, I'd like to order") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const formatKsh = (n: number) => `KSH ${n.toLocaleString("en-KE")}`;

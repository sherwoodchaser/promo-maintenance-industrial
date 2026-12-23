export const brandLines = ["Promo Maintenance", "Industrielle"] as const;

export const company = {
  name: brandLines.join(" "),
  address: "06 Rue Abbas Mahmoud Al Akkad, Hay Alwahda, Berrechid",
  email: "maintenancepromo@gmail.com",
  mobile: "06 36 97 95 67",
  secondMobile: "06 60 59 93 94",
  landline: "05 22 32 60 86",
};

export const registration = {
  RC: "12003",
  Patente: "43100280",
  CNSS: "5995272",
  ICE: "002099453000017",
  IF: "26046808",
};

function international(phone: string) {
  return "212" + phone.replace(/\s/g, "").slice(1);
}

export function phoneLink(phone: string) {
  return "tel:+" + international(phone);
}

function whatsapp(message: string) {
  return "https://wa.me/" + international(company.mobile) + "?text=" + encodeURIComponent(message);
}

export const links = {
  whatsapp: whatsapp("Bonjour PMI, je souhaite avoir des renseignements sur vos services."),
  quote: whatsapp("Bonjour PMI, je souhaite demander un devis pour le projet suivant : "),
  parts: whatsapp("Bonjour PMI, je recherche une fourniture industrielle. Pouvez-vous me préciser son prix et sa disponibilité ? Voici la référence ou la photo de la pièce : "),
  directions: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(company.address + ", Maroc"),
};

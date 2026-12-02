// Single source of truth for business details used across the site,
// metadata and structured data. Empty values are hidden on the site.
export const SITE = {
  url: "https://www.destorah.com",
  name: "Destorah Foods",
  tagline: "Authentic Nigerian food products from our farm in Port Harcourt",
  address: {
    street: "No. 12 Divine Crescent Drive, Odani, Elelenwo",
    city: "Port Harcourt",
    region: "Rivers State",
    country: "NG",
  },
  phone: "+2348098240090",
  whatsapp: "2348098240090", // digits only, international format
  email: "destorahservices@gmail.com",
  rcNumber: "", // CAC registration number
  socials: {
    facebook: "https://www.facebook.com/share/1FaT5DELoe/",
    instagram: "https://www.instagram.com/destorahfoods",
    linkedin: "",
    x: "",
  },
};

export const fullAddress = `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region}, Nigeria`;

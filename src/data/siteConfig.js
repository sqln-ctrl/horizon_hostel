// Central configuration for all business-specific information.
//
// ⚠️ DEMO CONTENT: This is a sample/template site used to pitch hostel
// owners on what their site could look like. All names, numbers, and
// addresses below are placeholder demo data — replace with the real
// hostel's information before going live.

export const siteConfig = {
  brand: {
    name: "Horizon Boys Hostel",
    shortName: "Horizon Hostel",
    tagline: "Your Home Away From Home",
  },

  contact: {
    whatsappNumber: "923001234567", // demo number — international format, no + or leading zero
    whatsappDisplay: "0300-1234567",
    phoneDisplay: "0300-1234567",
    email: "info@horizonboyshostel.com",
    facebook: "https://facebook.com/horizonboyshostel",
    facebookHandle: "facebook.com/horizonboyshostel",
    instagram: "https://instagram.com/horizon_boys_hostel",
    instagramHandle: "@horizon_boys_hostel",
  },

  location: {
    addressLines: [
      "Sample Street 12, Model Town Block C",
      "Near City Hospital, Main Boulevard",
      "Lahore, Pakistan",
    ],
    landmark: "Near City Hospital, Main Boulevard, Model Town",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Model+Town+Lahore",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Model+Town,+Lahore,+Pakistan&output=embed",
    officeHours: "Daily: 10:00 AM – 10:00 PM",
    hostelHours: "Open 24/7",
  },

  payment: {
    bankName: "Sample Bank Limited",
    accountTitle: "Horizon Boys Hostel",
    accountNumber: "0000000000000",
    iban: "PK00SAMP0000000000000000",
    minimumAdvance: "PKR 10,000",
  },

  stats: [
    { value: "100+", label: "Rooms" },
    { value: "200+", label: "Happy Tenants" },
    { value: "24/7", label: "Open" },
  ],

  seo: {
    title: "Horizon Boys Hostel | Affordable Boys Hostel in Lahore (Demo)",
    description:
      "Horizon Boys Hostel offers comfortable, secure and affordable accommodation for students and working professionals with modern facilities and 24/7 access. Demo website template.",
    canonicalUrl: "https://www.example-horizonhostel.com/",
    ogImage: "/images/hero/hero.svg",
  },
};

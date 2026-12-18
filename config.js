/* JONAKI FOOD DELIVERY configuration.
   IMPORTANT: Add your own verified UPI ID before accepting prepaid orders.
   Example format only: yourname@upi. Never use another person's UPI ID. */
window.JONAKI_CONFIG = {
  businessName: "JONAKI BAKERY",
  contactPhone: "8638308406",
  whatsappNumber: "918638308406",
  upiId: "", // "kashmiree1992@oksbi
  currency: "INR",
  deliveryMin: 20,
  deliveryMax: 40,
  serviceAreas: ["Bordoloni", "Gogamukh"],
  // Optional Google Apps Script web app URL. Leave blank to use WhatsApp order handoff.
  appsScriptUrl: ""
};

# JONAKI FOOD DELIVERY — starter PWA

A low-cost, mobile-friendly bakery ordering website/PWA for JONAKI BAKERY, Bordoloni and Gogamukh.

## Important before launch
- The product prices are intentionally set to `0` ("Price to be confirmed"). Edit `products.js` after you decide prices.
- UPI ID is intentionally blank. Add your own verified UPI ID in `config.js` before accepting UPI payments. This starter does **not** collect or verify payment. The customer order is sent to WhatsApp and the bakery confirms the final amount and shares its official UPI payment method. Never ask customers to pay a guessed UPI ID.
- Delivery is shown as ₹20–₹40 and confirmed according to distance.
- Orders are sent to WhatsApp. The optional Google Sheets integration is a backup; configure it if you want an order log.

## 1. Edit business settings
Open `config.js`:
- `contactPhone`: already set to 8638308406.
- `whatsappNumber`: already set to 918638308406 (country code 91 + number).
- `upiId`: add your own verified UPI ID only when ready.
- `appsScriptUrl`: optional; leave blank initially.

## 2. Add product prices
Open `products.js`. Change each `price:0` to the actual price in rupees, e.g. `price:120`. Replace image URLs with your own product photos when available. Do not advertise a price until it is confirmed.

## 3. Publish free with GitHub Pages
1. Create/sign in to a GitHub account.
2. Create a public repository named `jonaki-food-delivery`.
3. Upload all files and folders from this package (keep `apps-script` and `icons` folders).
4. In repository Settings → Pages, select deploy from branch `main`, folder `/ (root)`, then Save.
5. Wait for GitHub Pages to publish. Your website address will look like `https://YOUR-USERNAME.github.io/jonaki-food-delivery/`.
6. Open that HTTPS address in Chrome on Android → browser menu → Install app / Add to Home screen.

## 4. Optional Google Sheets order log
1. Create a blank Google Sheet.
2. Open Extensions → Apps Script.
3. Replace the sample code with `apps-script/Code.gs`.
4. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone. Deploy and authorize.
5. Copy the Web app URL into `appsScriptUrl` in `config.js`, then upload the updated file to GitHub.
6. Test with a sample order. Keep the sheet private; do not publish customer data.

## 5. How order flow works
Customer adds products → enters contact/address → clicks Continue to UPI payment → WhatsApp opens with the order details → customer sends the message → bakery confirms availability, final amount and delivery fee → bakery shares its official UPI QR/ID → customer pays → bakery verifies payment in its own UPI app before preparing the order.

## 6. Limitations of this starter
- This is a Progressive Web App (PWA), not a Play Store native Android application.
- No live driver tracking, automatic payment verification, customer login, inventory management or automated notifications.
- WhatsApp handoff needs the customer to press Send.
- The optional Apps Script endpoint is a basic order log, not a secured production backend. For larger-scale use, move to a proper authenticated backend and privacy/security review.

## 7. Costs
The source code and GitHub Pages hosting can be free. A custom domain is optional and costs extra. Your total can stay below ₹5,000 if you set it up yourself and use existing phone/UPI/WhatsApp facilities.

## 8. Test checklist
- Add items to cart and remove them.
- Confirm prices remain "Price to be confirmed" until edited.
- Submit an order with test customer details and verify WhatsApp message.
- Confirm phone number and area/address are correct.
- Test installation from Android Chrome over HTTPS.
- Test on mobile data and Wi-Fi.

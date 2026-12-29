export const SITE_NAME = "Peg";
export const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "") || "https://justpegit.online";

export const OPERATOR_NAME = "Falcon Digital Solutions";
export const OPERATOR_LEGAL = "Falcon Digital Solutions";

export const CONTACT_EMAIL = "support@justpegit.online";
export const CONTACT_PHONE = "(+233) 55-801-6442";
export const CONTACT_PHONE_TEL = "+233558016442";
export const CONTACT_LOCATION = "Accra, Ghana";

export const CUSTOMER_APP = "Peg";

/* Peg Laundry on the App Store. Keep the /gh/ part: the app is only in Ghana's store, so the link without it is a 404. */
export const APP_STORE_URL = "https://apps.apple.com/gh/app/peg-laundry/id6837696162";
export const PARTNER_APP = "Peg Partner";
export const PARTNER_APP_STORE_URL = "https://apps.apple.com/gh/app/peg-partner/id6837696575";
export const RIDER_APP_STORE_URL = "https://apps.apple.com/gh/app/peg-rider/id6837696987";

/* The downloads page (/downloads; the old /android link redirects there): each app on the App Store, and for Android,
   until the apps are on Google Play, a download from this site. The Android files are Google Play's own signed copies
   ("Signed, universal APK" in Play Console), kept in the Cloudflare R2 bucket peg-downloads and served from
   download.justpegit.online. For a new version, upload it over the same file name and change version and size here (a
   record only; the page shows neither).
   Before uploading the bundle to Play, turn off Protected with Play > Automatic protection > Installer check for that
   app: with it on, Play adds a check that tells anyone who installed from this site to get the app from Google Play. */
export const DOWNLOADS_PAGE = "/downloads";
export const PEG_APPS = [
  {
    id: "laundry",
    name: "Peg Laundry",
    who: "For customers",
    what: "Book a pickup, pay when the shop has weighed your clothes, and follow them back to your door.",
    version: "1.1.1",
    size: "63 MB",
    apk: "https://download.justpegit.online/peg-laundry.apk",
    ios: APP_STORE_URL,
    icon: "/assets/app/icon-laundry.png",
    tone: "ink",
  },
  {
    id: "partner",
    name: "Peg Partner",
    who: "For laundry shops",
    what: "Take nearby orders, request a rider, confirm the weight and see your earnings.",
    version: "1.1.1",
    size: "62 MB",
    apk: "https://download.justpegit.online/peg-partner.apk",
    ios: PARTNER_APP_STORE_URL,
    icon: "/assets/app/icon-partner.png",
    tone: "green",
  },
  {
    id: "rider",
    name: "Peg Rider",
    who: "For riders",
    what: "Go online, take trips near you and get paid for each one to your Mobile Money.",
    version: "1.1.0",
    size: "60 MB",
    apk: "https://download.justpegit.online/peg-rider.apk",
    ios: RIDER_APP_STORE_URL,
    icon: "/assets/app/icon-rider.png",
    tone: "ink",
  },
] as const;

/* Google Apps Script web app that saves website sign-ups to the Peg sign-ups Google Sheet. If it is ever empty, forms open an email instead. */
export const SIGNUP_URL =
  (import.meta.env.VITE_SIGNUP_URL as string | undefined) ||
  "https://script.google.com/macros/s/AKfycbx4XST1EZqyJ9GGhfCTo__uXQXv2l6RSJOZuEEaQMbt5rQ2BVFEE4lfmH3JlKwxV_kjfw/exec";

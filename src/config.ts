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

/* Google Apps Script web app that saves website sign-ups to the Peg sign-ups Google Sheet. If it is ever empty, forms open an email instead. */
export const SIGNUP_URL =
  (import.meta.env.VITE_SIGNUP_URL as string | undefined) ||
  "https://script.google.com/macros/s/AKfycbx4XST1EZqyJ9GGhfCTo__uXQXv2l6RSJOZuEEaQMbt5rQ2BVFEE4lfmH3JlKwxV_kjfw/exec";

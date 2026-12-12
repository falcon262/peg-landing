import type { ReactNode } from "react";
import { CONTACT_EMAIL, CONTACT_LOCATION, CONTACT_PHONE, CUSTOMER_APP, OPERATOR_NAME, PARTNER_APP } from "../config";
import { Link, usePageMeta } from "../lib/routing";
import { Faq, LegalArticle, PageHeader, WaitlistBand, wrap } from "./site/ui";

function P({ children }: { children: ReactNode }) {
  return <p className="mb-5 text-[17px] leading-7 text-[#3a3a3a]">{children}</p>;
}

function H({ children }: { children: ReactNode }) {
  return <h2 className="mb-3 mt-12 text-[24px] font-extrabold leading-8 tracking-[-0.02em]">{children}</h2>;
}

function Ul({ items }: { items: string[] }) {
  return (
    <ul className="mb-5 list-disc space-y-2 pl-5 text-[17px] leading-7 text-[#3a3a3a]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function ContactPage() {
  usePageMeta(`Contact ${CUSTOMER_APP}`, `Reach ${OPERATOR_NAME} about ${CUSTOMER_APP} at ${CONTACT_EMAIL}.`);

  return (
    <LegalArticle eyebrow="Contact" title="Talk to the team that operates Peg">
      <P>
        {OPERATOR_NAME} runs {CUSTOMER_APP} from {CONTACT_LOCATION}. Use these details for payments questions, shop
        applications, refunds, and anything else on this site.
      </P>
      <div className="mb-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-white p-6 ring-1 ring-rule">
          <p className="text-[14px] font-semibold text-grey">Email</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-2 block text-[17px] font-bold">
            {CONTACT_EMAIL}
          </a>
        </div>
        <div className="rounded-3xl bg-white p-6 ring-1 ring-rule">
          <p className="text-[14px] font-semibold text-grey">Phone</p>
          <p className="mt-2 text-[17px] font-bold">{CONTACT_PHONE}</p>
        </div>
        <div className="rounded-3xl bg-white p-6 ring-1 ring-rule sm:col-span-2">
          <p className="text-[14px] font-semibold text-grey">Location</p>
          <p className="mt-2 text-[17px] font-bold">{CONTACT_LOCATION}</p>
        </div>
      </div>
      <P>
        For checkout or refund issues, include the order reference from {CUSTOMER_APP}. We look up the Paystack
        transaction from that.
      </P>
    </LegalArticle>
  );
}

export function FaqPage() {
  usePageMeta(
    `${CUSTOMER_APP} FAQ`,
    "Pay after the shop reviews your clothes, Paystack Mobile Money or card, no in-app wallets, Ghana Card shop KYC, and how refunds work.",
  );

  const groups: { title: string; items: { q: string; a: string }[] }[] = [
    {
      title: "Paying",
      items: [
        {
          q: "When do I pay?",
          a: "After the shop reviews your clothes and confirms the total. Peg then shows the fee. You pay that fee in the app through Paystack.",
        },
        {
          q: "Which methods can I use?",
          a: "Mobile Money and card, through Paystack. That is the customer checkout for Peg.",
        },
        {
          q: "Does the shop charge my card or MoMo themselves?",
          a: "No. The shop does not collect the customer Paystack payment. Falcon Digital Solutions is the merchant of record. You pay in Peg after the shop confirms the total.",
        },
        {
          q: "Do you store wallets or move money between users in the app?",
          a: "No. Peg does not keep a customer or shop wallet, and it does not transfer value between users in the app. If you save a card, Paystack keeps it; Peg only keeps a token to charge it again, never your card number or MoMo PIN.",
        },
        {
          q: "Why is there no price until after pickup?",
          a: "The shop has to review your clothes before anyone can quote a real fee: items priced by weight are weighed, and per-item pieces are counted.",
        },
      ],
    },
    {
      title: "Orders and delivery",
      items: [
        {
          q: "How does pickup work?",
          a: "You book a shop in Peg. A Peg rider collects your clothes, takes them to the shop and brings them back when they are ready. The order shows your rider and where they are, and you give the rider a 4-digit code when your clothes come back.",
        },
        {
          q: "How much is delivery?",
          a: "Delivery is priced by the road distance between you and the shop. Pickup and delivery counts as two trips; delivery back only counts as one. Addresses beyond the delivery range cannot book pickup, but you can still drop off at the shop.",
        },
        {
          q: "Can I cancel?",
          a: "Yes, until the shop has started washing, but not while a rider is carrying your clothes. Once washing starts, the work is underway so the order cannot be cancelled from the app.",
        },
        {
          q: "What if clothes are damaged or missing?",
          a: `Use in-app support or email ${CONTACT_EMAIL}. We review the order with the shop. If a refund is due, it goes through Paystack to the original method.`,
        },
      ],
    },
    {
      title: "Account and shops",
      items: [
        {
          q: "How do I sign in?",
          a: "With your phone number and a one-time code. There is no password.",
        },
        {
          q: "How does a shop join Peg?",
          a: `The shop applies in ${PARTNER_APP} and uploads a Ghana Card. Falcon staff review it and approve or reject. The shop cannot take Peg orders until that approval is in place.`,
        },
        {
          q: "Who operates Peg?",
          a: `${OPERATOR_NAME} operates Peg in Ghana. Contact ${CONTACT_EMAIL} or ${CONTACT_PHONE}.`,
        },
      ],
    },
  ];

  return (
    <>
      <PageHeader pill="FAQ" title="Questions people actually ask" lead="Paying, pickup and delivery, accounts and shops. Anything else goes to the team at Falcon Digital Solutions." />
      <div className={`${wrap} grid gap-14 py-14 md:py-20`}>
        {groups.map((group) => (
          <section key={group.title} className="grid gap-6 lg:grid-cols-12 lg:gap-6" aria-labelledby={`faq-${group.title}`}>
            <h2 id={`faq-${group.title}`} className="text-[26px] font-extrabold tracking-[-0.02em] lg:col-span-4">
              {group.title}
            </h2>
            <div className="lg:col-span-7 lg:col-start-6">
              <Faq items={group.items.map((item) => [item.q, item.a] as [string, string])} />
            </div>
          </section>
        ))}
      </div>
      <WaitlistBand />
    </>
  );
}

export function FeedbackPage() {
  usePageMeta(
    `${CUSTOMER_APP} customer feedback`,
    "Send Peg feedback to Falcon Digital Solutions. We read it against the order when you include a reference.",
  );

  const action = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Peg customer feedback")}`;

  return (
    <LegalArticle eyebrow="Customer feedback" title="Tell us what happened">
      <P>
        This form opens your email app to {CONTACT_EMAIL}. Include the order reference from Peg if this is about a
        payment or a specific load. We match that to the Paystack transaction.
      </P>
      <form
        className="rounded-2xl border border-black/8 bg-white p-6"
        action={action}
        method="post"
        encType="text/plain"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const body = [
            `Name: ${data.get("name") || ""}`,
            `Phone: ${data.get("phone") || ""}`,
            `Order: ${data.get("order") || ""}`,
            "",
            String(data.get("message") || ""),
          ].join("\n");
          window.location.href = `${action}&body=${encodeURIComponent(body)}`;
        }}
      >
        <label className="mb-4 block text-[13px] font-semibold">
          Name
          <input
            name="name"
            className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#f8f8f8] px-3 py-2.5 text-[14px] font-normal"
          />
        </label>
        <label className="mb-4 block text-[13px] font-semibold">
          Phone
          <input
            name="phone"
            className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#f8f8f8] px-3 py-2.5 text-[14px] font-normal"
          />
        </label>
        <label className="mb-4 block text-[13px] font-semibold">
          Order reference (optional)
          <input
            name="order"
            className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#f8f8f8] px-3 py-2.5 text-[14px] font-normal"
          />
        </label>
        <label className="mb-5 block text-[13px] font-semibold">
          What happened
          <textarea
            name="message"
            required
            rows={6}
            className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#f8f8f8] px-3 py-2.5 text-[14px] font-normal"
          />
        </label>
        <button
          type="submit"
          className="rounded-full bg-[#0b5c46] px-5 py-2.5 text-[13px] font-bold text-white"
        >
          Email Falcon
        </button>
      </form>
      <p className="mt-4 text-[13px] text-[#5a5a5a]">
        If mail does not open, write {CONTACT_EMAIL} directly. {CONTACT_PHONE}, {CONTACT_LOCATION}.
      </p>
    </LegalArticle>
  );
}

export function TermsPage() {
  usePageMeta(
    `${CUSTOMER_APP} terms of service`,
    `Terms for ${CUSTOMER_APP}, ${PARTNER_APP} and Peg Rider, operated by ${OPERATOR_NAME}. Pay through Paystack after the shop reviews your clothes.`,
  );

  return (
    <LegalArticle eyebrow="Terms" title="Terms of service" updated="Last updated 12 December 2026">
      <P>
        These terms cover {CUSTOMER_APP} (for customers), {PARTNER_APP} (for laundry shops) and Peg Rider (for riders),
        operated by {OPERATOR_NAME} in Ghana. By using any of the apps you agree to them.
      </P>
      <H>1. The service</H>
      <P>
        {CUSTOMER_APP} lets you book an independent laundry shop near you, have a Peg rider collect and return your
        clothes (or drop them off yourself), and pay through Paystack after the shop reviews your clothes and confirms the
        total. {PARTNER_APP} is the app shops use to take and manage orders. Peg Rider is the app riders use to take
        pickup and delivery trips.
      </P>
      <H>2. Who you contract with</H>
      <P>
        {OPERATOR_NAME} operates the apps and is the merchant of record for customer payments. The laundry work is done
        by the shop you book. Pickups and deliveries are done by Peg riders, who are approved by {OPERATOR_NAME} and paid
        per trip. The delivery fee is set by road distance and is paid to {OPERATOR_NAME}, not to the shop.
      </P>
      <H>3. Accounts</H>
      <Ul
        items={[
          "You must be 18 or older to use Peg.",
          "Customers sign in with a phone number and a one-time code. Keep your phone and codes to yourself; you are responsible for activity on your account.",
          "Shops and riders apply in their app with a Ghana Card and stay under review until Peg approves or rejects them. They cannot take orders or trips until approved.",
          "You can delete your account at any time in the app under Profile. See how to delete your Peg account on our website.",
        ]}
      />
      <H>4. Prices and payment</H>
      <Ul
        items={[
          "The shop's prices and the delivery fee are shown before you book. The final laundry total is set when the shop reviews your clothes.",
          "You are not charged until the shop confirms the total. You then pay in the app through Paystack, with Mobile Money or card.",
          "If you choose to save a card, Paystack keeps it and Peg keeps only a token to charge it again. You can remove saved cards at any time.",
          "Shops do not collect customer payments. Peg pays shops and riders their share separately.",
          "Peg does not hold money for you in a wallet.",
        ]}
      />
      <H>5. Pickup and hand-over</H>
      <P>
        Give your rider the 4-digit code shown in the app only when your clothes are handed back to you. The code confirms
        the delivery.
      </P>
      <H>6. Cancellations</H>
      <P>
        You can cancel in the app until the shop starts washing. If the shop already has your clothes when an order is
        cancelled, you can collect them free or pay for a Peg rider to bring them back.
      </P>
      <H>7. Refunds</H>
      <P>
        If a refund is due, it is sent through Paystack to the original Mobile Money wallet or card. See the{" "}
        <Link href="/refunds" className="font-semibold underline">
          refund policy
        </Link>
        .
      </P>
      <H>8. Your data</H>
      <P>
        We use your data only to provide Peg, as set out in the{" "}
        <Link href="/privacy" className="font-semibold underline">
          privacy policy
        </Link>
        , and never sell it. Shops and riders may use customers' details only to complete the order or trip they were
        given, and must not keep, share or use them for anything else.
      </P>
      <H>9. Reviews</H>
      <P>
        Reviews must be honest and about your own order. Peg may remove reviews that are abusive, false or unrelated.
      </P>
      <H>10. Acceptable use</H>
      <P>
        Do not misuse the apps, give false identity details, harass shops, riders or customers, or use Peg for anything
        other than real laundry orders and the work that goes with them. Shop photos must show your own shop, and rider
        photos must show your own face; Peg may remove any photo that doesn't. Peg may suspend accounts that break these terms.
      </P>
      <H>11. Liability</H>
      <P>
        Shops are responsible for the laundry work, and riders for the care of clothes while they carry them.{" "}
        {OPERATOR_NAME} is responsible for running the apps and taking payments. As far as Ghanaian law allows, none of us
        is liable for indirect or consequential loss. Nothing in these terms limits liability that cannot legally be
        limited.
      </P>
      <H>12. Changes</H>
      <P>
        We may update these terms. The date of the latest change is shown at the top of this page. Using Peg after a
        change means you accept the updated terms.
      </P>
      <H>13. Contact</H>
      <P>
        {OPERATOR_NAME} · {CONTACT_EMAIL} · {CONTACT_PHONE} · {CONTACT_LOCATION}
      </P>
    </LegalArticle>
  );
}

export function PrivacyPage() {
  usePageMeta(
    `${CUSTOMER_APP} privacy policy`,
    `How ${OPERATOR_NAME} collects, uses and shares data in Peg, Peg Partner and Peg Rider.`,
  );

  return (
    <LegalArticle eyebrow="Privacy" title="Privacy policy" updated="Last updated 20 November 2026">
      <P>
        {OPERATOR_NAME} operates {CUSTOMER_APP} (for customers), {PARTNER_APP} (for laundry shops) and Peg Rider (for
        riders), and this website. This policy explains what we collect in those apps, why, who we share it with and how
        you can delete it.
      </P>
      <H>What we collect and why</H>
      <P>Each type of data below is listed with the reason we collect it and the legal basis for using it.</P>
      <Ul
        items={[
          "Account details (name, phone number, email address). Why: to create your account, sign you in with one-time codes sent to your phone, contact you about your orders, and let your shop and rider know who they are serving. Basis: needed to provide the service you sign up for.",
          "Profile photo (optional). Why: to show on your account so shops and riders can recognise you. Basis: your consent; you can remove it at any time.",
          "Saved addresses and map pins. Why: so a rider can find you for pickup and delivery, and so we can show laundries that serve your area and price delivery by distance. Basis: needed to provide the service.",
          "Your phone's location (optional). Why: only to place your map pin and find laundries near you when you allow it. You can refuse and place your pin by hand. Basis: your consent, given in your phone's settings.",
          "Rider location (Peg Rider only). Why: so customers can follow their delivery, so nearby trips can be offered, and so we can confirm a rider was at each stop before they are paid. Shared only while the rider is online or on a trip. Basis: needed to provide the service.",
          "Orders (shop, services, pickup notes, the total the shop confirms, status updates and the hand-over code). Why: to run your order from booking to return, and to keep a record for support, disputes and refunds. Basis: needed to provide the service.",
          "Payment records (Paystack references and status). Why: to confirm you paid, send refunds and pay shops and riders. Basis: needed to provide the service, and to meet Ghanaian tax and accounting rules.",
          "Saved cards (optional: card brand, last four digits, expiry and a Paystack token). Why: only so you can pay faster next time; we never see or store your full card number, CVV or Mobile Money PIN. Basis: your consent, given when you choose to save a card.",
          "Identity checks for shops and riders (Ghana Card number and photo, business or vehicle details). Why: to confirm who we approve to handle customers' clothes and visit their homes. Basis: our legitimate interest in keeping customers safe.",
          "Shop photo (Peg Partner, optional). Why: shown to customers on the shop's listing so they can see where their clothes go. Basis: the shop's consent; it can remove the photo at any time.",
          "Rider photo (Peg Rider). Why: shown to the customer and the shop on that rider's trips, so they know who is collecting or delivering their clothes. Peg also compares it with the Ghana Card before approval. Basis: our legitimate interest in keeping customers safe.",
          "Payout details for shops and riders (Mobile Money or bank account). Why: only to pay their earnings. Basis: needed to provide the service.",
          "Reviews and ratings. Why: to help customers choose shops and to keep the quality of shops and riders up. Basis: our legitimate interest in a trustworthy service.",
          "Support messages. Why: to answer your question or complaint. Basis: needed to provide the service.",
          "Sign-ups on this website (the waitlist, shop applications and rider sign-ups: name, WhatsApp number or email, area, shop name or what you ride, your phone type and, if you add it, the Google account on your Android phone). Why: to contact you about Peg, arrange your shop or rider setup, and invite you to test our apps on Google Play. Basis: your consent; ask us to delete it at any time.",
          "Device token for notifications. Why: only to send you updates about your orders, trips and account. Basis: needed to provide the service; you can turn notifications off in your phone's settings.",
        ]}
      />
      <H>We only use your data for these reasons</H>
      <P>
        We use your data only for the reasons listed above. We will not use it for any other purpose unless we first tell
        you and, where the law requires, ask for your consent. We do not sell your data, we do not use it for advertising,
        and we do not show ads in Peg.
      </P>
      <H>Who we share it with</H>
      <Ul
        items={[
          "The shop you book: your name, phone number, order details and, for pickups, your address.",
          "The rider on your order: your name, phone number and pickup or delivery address. Customers and shops see their rider's name, photo, vehicle and live location during the trip.",
          "Customers: a shop's name, photo, address, prices, opening hours and reviews are shown on its listing.",
          "Paystack, to process Mobile Money and card payments, refunds and saved cards.",
          "Service providers who run Peg for us: Microsoft Azure (hosting), Google Maps (maps and address search), Firebase Cloud Messaging (notifications) and Google Workspace (where website sign-ups are stored).",
          "Authorities, where Ghanaian law requires it.",
        ]}
      />
      <H>Security</H>
      <P>
        Data is sent over encrypted connections (HTTPS). Ghana Card photos and saved card tokens are only available to
        Peg staff who need them; card tokens never leave our servers except to Paystack. A rider's photo is only sent to
        the people on that rider's trips, through a link that can't be guessed.
      </P>
      <H>How long we keep it</H>
      <P>
        We keep your data while your account is open. When you delete your account, we remove your name, phone number,
        email, profile photo, saved cards, Ghana Card photo, shop or rider photo and device tokens. We keep order and payment records, including
        the addresses used for them but without your name or contact details, for as long as Ghanaian tax and accounting rules require.
      </P>
      <H>Deleting your account</H>
      <P>
        In any Peg app, go to Profile and choose Delete account. You can also ask us by email; see{" "}
        <Link href="/delete-account" className="font-semibold underline">
          how to delete your Peg account
        </Link>
        . To delete only some of your data, see{" "}
        <Link href="/delete-data" className="font-semibold underline">
          how to delete some of your data
        </Link>
        .
      </P>
      <H>Your rights</H>
      <P>
        Under Ghana's Data Protection Act, 2012 (Act 843) you can ask us what data we hold about you and for a copy of it,
        ask us to correct it, ask us to delete it, object to how we use it, and withdraw consent you have given (for
        example, by turning off location or removing a saved card). Email {CONTACT_EMAIL} and we will reply within 30
        days. You can also complain to Ghana's Data Protection Commission.
      </P>
      <H>Children</H>
      <P>Peg is for adults. We do not knowingly collect data from anyone under 18.</P>
      <H>Contact</H>
      <P>
        {OPERATOR_NAME} · {CONTACT_EMAIL} · {CONTACT_PHONE} · {CONTACT_LOCATION}
      </P>
    </LegalArticle>
  );
}

export function DeleteAccountPage() {
  usePageMeta(
    "Delete your Peg account",
    "How to delete your Peg, Peg Partner or Peg Rider account and what happens to your data.",
  );

  return (
    <LegalArticle eyebrow="Your account" title="Delete your Peg account" updated="Last updated 20 November 2026">
      <P>
        This page is for {CUSTOMER_APP}, {PARTNER_APP} and Peg Rider, operated by {OPERATOR_NAME}.
      </P>
      <H>In the app</H>
      <Ul
        items={[
          "Open the Peg app you use and sign in.",
          "Go to Profile, then choose Delete account.",
          "Confirm. Your account is deleted straight away and you are signed out.",
        ]}
      />
      <P>
        If you have an order or trip in progress, or a shop payout waiting, finish it first; the app will tell you.
      </P>
      <H>By email</H>
      <P>
        If you can't use the app, email {CONTACT_EMAIL} from the email address on your account, or include the phone
        number you sign in with, and ask us to delete your account. We will confirm within 7 days.
      </P>
      <P>
        Want to keep your account and delete only some data, like a saved address or card?{" "}
        <Link href="/delete-data" className="font-semibold underline">
          Delete some of your data
        </Link>
        .
      </P>
      <H>What is deleted</H>
      <Ul
        items={[
          "Your name, phone number, email address and profile photo.",
          "Saved cards, including the Paystack tokens for them.",
          "Ghana Card photos, shop photos and rider photos, and notification device tokens.",
        ]}
      />
      <H>What we keep</H>
      <P>
        Order and payment records, including the addresses used for them but without your name or contact details, for as long as Ghanaian tax and accounting rules
        require. Reviews you wrote stay on the shop's page without your name.
      </P>
    </LegalArticle>
  );
}

export function DeleteDataPage() {
  usePageMeta(
    "Delete some of your Peg data",
    "How to delete saved addresses, saved cards, a shop photo or other data from Peg, Peg Partner or Peg Rider without deleting your account.",
  );

  return (
    <LegalArticle eyebrow="Your data" title="Delete some of your data" updated="Last updated 20 November 2026">
      <P>
        This page is for {CUSTOMER_APP}, {PARTNER_APP} and Peg Rider, operated by {OPERATOR_NAME}. You can delete some
        of your data and keep your account. To close your account and delete everything we can, see{" "}
        <Link href="/delete-account" className="font-semibold underline">
          how to delete your Peg account
        </Link>
        .
      </P>
      <H>In {CUSTOMER_APP}</H>
      <Ul
        items={[
          "Saved addresses: go to Profile, then Addresses, and delete the address. It is removed from Peg straight away.",
          "Saved cards: go to Profile, then Saved cards, and delete the card. The card and the Paystack token for it are removed straight away.",
        ]}
      />
      <H>In {PARTNER_APP}</H>
      <Ul
        items={[
          "Shop photo: go to Profile, then Business information, and choose Remove under the shop photo. It is removed straight away and customers see the Peg logo instead.",
        ]}
      />
      <H>By email, for anything else</H>
      <P>
        Email {CONTACT_EMAIL} from the email address on your account, or include the phone number you sign in with, and
        say which data you want deleted. We will reply within 30 days and tell you what we deleted, or why we have to keep
        something (see below).
      </P>
      <H>What we keep</H>
      <Ul
        items={[
          "Order and payment records, including the address used for each order, for as long as Ghanaian tax and accounting rules require. Deleting a saved address doesn't change past orders.",
          "While your account is open, the details we need to run it: your name and phone number, and for shops and riders their Ghana Card details, rider photo and payout account. To remove those, delete your account.",
        ]}
      />
    </LegalArticle>
  );
}

export function RefundsPage() {
  usePageMeta(
    `${CUSTOMER_APP} refund policy`,
    "Refunds go through Paystack to the original Mobile Money or card. Pay only after the shop reviews your clothes and confirms the total.",
  );

  return (
    <LegalArticle eyebrow="Refunds" title="Refund policy" updated="Last updated 29 September 2026">
      <P>
        You are not charged until the shop reviews your clothes, confirms the total and you complete Paystack checkout in {CUSTOMER_APP}.
        If we agree a refund is due after that, it is sent through Paystack to the original Mobile Money wallet or
        card.
      </P>
      <H>When a refund can apply</H>
      <Ul
        items={[
          "The order was paid and later cancelled in a state where Falcon agrees no service was delivered.",
          "Clothes are damaged or missing and Falcon agrees a refund is the right outcome after review with the shop.",
          "A duplicate or failed Paystack charge that still captured funds.",
        ]}
      />
      <H>When a refund usually does not apply</H>
      <Ul
        items={[
          "The shop has started washing and the work was done as booked.",
          "You paid the total the shop confirmed and received the clothes.",
          "A Paystack attempt that never succeeded. In that case there is nothing to refund.",
        ]}
      />
      <H>How to request one</H>
      <P>
        Use in-app support or email {CONTACT_EMAIL} with the order reference. We look up the Paystack transaction from
        that. Approved refunds go to the original method. Timing depends on Paystack and your bank or MoMo provider.
      </P>
      <H>Shops</H>
      <P>
        Shop payouts are separate from the customer Paystack charge. A customer refund does not pull funds from a shop
        wallet in Peg, because Peg does not keep shop wallets.
      </P>
      <H>Contact</H>
      <P>
        {CONTACT_EMAIL} · {CONTACT_PHONE} · {CONTACT_LOCATION}
      </P>
    </LegalArticle>
  );
}

export function NotFoundPage() {
  usePageMeta(`Page not found | ${CUSTOMER_APP}`, "That page is not on the Peg site.");

  return (
    <LegalArticle eyebrow="Missing page" title="That page is not here">
      <P>The Peg site has a home page, FAQ, customer feedback, and the policies Paystack asked to see.</P>
      <p className="text-[15px] font-semibold">
        <Link href="/" className="text-[#0b5c46]">
          Back to Peg
        </Link>
        {" · "}
        <Link href="/faq" className="text-[#0b5c46]">
          FAQ
        </Link>
      </p>
    </LegalArticle>
  );
}

import { RIDER_APP_STORE_URL } from "../../config";
import { Link, usePageMeta } from "../../lib/routing";
import { Button, Faq, Facts, H2, Hero, Phone, PhonePanel, Section, SectionHead, SignupForm, Split, Steps } from "./ui";

const RIDER_SCREEN = "aspect-[730/1299]";

const BENEFITS: [string, string][] = [
  ["Paid for every trip", "Each pickup and delivery pays by distance. Peg sends your pay to your Mobile Money."],
  ["Ride when it suits you", "Go online when you're ready and offline when you're done. Trips near you come to your phone."],
  ["Short trips around you", "Collect laundry from homes near you, take it to a nearby shop, and bring it back clean."],
];

export default function RidersPage() {
  usePageMeta(
    "Ride with Peg | Delivery riders in Accra",
    "Ride with Peg in Accra: collect laundry from customers, take it to the shop and bring it back clean. Get paid for every trip to your Mobile Money.",
  );
  return (
    <>
      <Hero
        tone="ink"
        pill="Peg Rider · Accra"
        title="Ride with Peg. Get paid for every trip."
        lead="Collect laundry from customers near you, take it to the shop and bring it back clean. Sign up and we'll call you to get started."
        actions={
          <Button href="#signup" tone="yellow">
            Sign up to ride
          </Button>
        }
        note={
          <>
            Motorbike, bicycle or car. Riders are approved by Falcon Digital Solutions. Approved? Get Peg Rider on the{" "}
            <a href={RIDER_APP_STORE_URL} className="underline hover:text-white">App Store</a> or{" "}
            <Link href="/downloads#rider" className="underline hover:text-white">for Android</Link>.
          </>
        }
        visual={
          <div className="flex items-end gap-4 pb-2">
            <Phone src="/assets/app/rider-home.png" alt="Peg Rider home: the next pickup, trips today and earnings today" aspect={RIDER_SCREEN} />
            <Phone src="/assets/app/rider-earnings.png" alt="Peg Rider earnings: what Peg owes you and where your pay goes" aspect={RIDER_SCREEN} className="mb-10 hidden sm:block" />
          </div>
        }
      />

      <Section>
        <SectionHead title="Trips near you, when you're online." intro="Peg Rider shows you each trip, the route and what it pays before you set off." />
        <div className="grid gap-5 md:grid-cols-3">
          {BENEFITS.map(([title, text]) => (
            <article key={title} className="rounded-3xl bg-white p-7 ring-1 ring-rule">
              <span className="block h-2 w-10 rounded-full bg-yellow" aria-hidden="true" />
              <h3 className="mt-5 text-[20px] font-bold">{title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-grey">{text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <SectionHead title="From sign-up to your first trip" />
        <Steps
          items={[
            ["Sign up here", "Your name, WhatsApp number, where you live and what you ride."],
            ["We call you", "Peg calls or WhatsApps you to meet in person."],
            ["Set up Peg Rider", "We help you install the app and add your details, your Ghana Card and your MoMo number."],
            ["Take your first trip", "Once Peg approves you, go online and take trips near you."],
          ]}
        />
      </Section>

      <Section>
        <Split
          visual={
            <PhonePanel>
              <Phone src="/assets/app/rider-trip.png" alt="A Peg Rider trip on the map, on the way to the customer" aspect={RIDER_SCREEN} />
            </PhonePanel>
          }
        >
          <H2>What you need</H2>
          <p className="text-[17px] leading-7 text-grey">Peg checks every rider before their first trip, so customers know who is coming to their door.</p>
          <Facts
            items={[
              ["Your ride", "A motorbike, bicycle or car"],
              ["Your ID", "A Ghana Card, and a clear photo of your face"],
              ["Your phone", "An Android phone or an iPhone with data"],
              ["Your pay", "A Mobile Money number"],
            ]}
          />
        </Split>
      </Section>

      <section id="signup" aria-labelledby="signup-h" className="bg-yellow py-16 md:py-24">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 md:px-10 lg:grid-cols-12 lg:gap-6 lg:px-20">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <H2 id="signup-h">Sign up to ride with Peg.</H2>
            <p className="text-[18px] leading-7">
              Leave your details and we'll call or WhatsApp you to meet, set up Peg Rider and get you ready for your first trip.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-[0_30px_60px_-34px_rgba(0,0,0,0.4)] md:p-8 lg:col-span-6 lg:col-start-7">
            <SignupForm
              sheet="Riders"
              subject="Ride with Peg"
              button="Sign up to ride"
              tone="ink"
              note={<>We use these details only to contact you about riding with Peg. See our <Link href="/privacy" className="underline">privacy policy</Link>.</>}
              done="We'll call or WhatsApp you soon to arrange a meeting and set up Peg Rider."
              fields={[
                { name: "name", label: "Full name", autoComplete: "name", error: "Write your full name." },
                { name: "whatsapp", label: "WhatsApp number", type: "tel", autoComplete: "tel", error: "Write a phone number, like 024 123 4567." },
                { name: "area", label: "Where do you live?", autoComplete: "address-level3", error: "Write the area, like Madina or Spintex.", wide: true },
                { name: "hasRide", label: "Do you already have a ride?", type: "choice", options: ["Yes", "No"], error: "Choose yes or no." },
                { name: "vehicle", label: "What do you ride?", type: "choice", options: ["Motorbike", "Bicycle", "Car"], showIf: ["hasRide", "Yes"], error: "Choose what you ride." },
                { name: "canRide", label: "What can you ride?", type: "choice", options: ["Motorbike", "Bicycle", "Car"], showIf: ["hasRide", "No"], error: "Choose what you can ride." },
                { name: "phone", label: "Your phone", type: "choice", options: ["Android", "iPhone"], error: "Choose your phone." },
              ]}
            />
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <H2>Questions from riders</H2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq
              items={[
                ["How am I paid?", "Each trip pays by distance, and you see what a trip pays before you accept it. Peg sends your earnings to your Mobile Money number."],
                ["Do I choose my hours?", "Yes. Go online in Peg Rider when you want trips and offline when you're done. Peg only offers you trips while you're online."],
                ["What do I carry?", "Customers' laundry in a bag, from their home to a nearby laundry shop, and back again when it's clean."],
                ["Why does Peg need my Ghana Card?", "Riders visit customers' homes, so Peg confirms who every rider is before approving them. Your card is never shown to customers."],
              ]}
            />
          </div>
        </div>
      </Section>
    </>
  );
}

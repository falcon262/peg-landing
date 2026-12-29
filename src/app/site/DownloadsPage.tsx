import type { ReactNode } from "react";
import { APP_STORE_URL, PEG_APPS } from "../../config";
import { usePageMeta } from "../../lib/routing";
import { AndroidIcon, AppStoreIcon, Button, Pill, Section, SectionHead, Steps, wrap } from "./ui";

const laundry = PEG_APPS[0];
const PHOTO = "/assets/photos/downloads-porch";

/* /downloads: every Peg app, on the App Store and (until the apps are on Google Play) as an Android download from this
   site. The old /android link redirects here. Each card has an id (#laundry, #partner, #rider) so the partner and rider
   pages can link straight to their app, and the install steps are #install. */
export default function DownloadsPage() {
  usePageMeta(
    "Download Peg | Peg Laundry, Peg Partner and Peg Rider for iPhone and Android",
    "Get the Peg apps for iPhone on the App Store, or download them for Android from justpegit.online while they come to Google Play: Peg Laundry for customers, Peg Partner for laundry shops and Peg Rider for riders.",
  );
  return (
    <>
      <section className="relative overflow-hidden bg-yellow text-ink">
        {/* on a wide screen the photo fills the right side of the band and fades into the yellow */}
        <div className="absolute inset-y-0 right-0 hidden w-[60%] lg:block" aria-hidden="true">
          <img src={`${PHOTO}-1800.jpg`} alt="" className="h-full w-full object-cover object-[78%_50%]" />
          <div className="absolute inset-y-0 left-0 w-[45%] bg-gradient-to-r from-yellow to-yellow/0" />
        </div>

        <div className={`${wrap} relative grid items-center gap-10 pt-14 md:pt-20 lg:min-h-[700px] lg:grid-cols-12 lg:gap-6 lg:py-20`}>
          <div className="flex flex-col items-start gap-6 lg:col-span-6">
            <Pill>Downloads</Pill>
            <h1 className="text-[44px] font-extrabold leading-[48px] tracking-[-0.035em] md:text-[76px] md:leading-[80px]">Get Peg on your phone.</h1>
            <p className="max-w-[34ch] text-[18px] leading-7 md:text-[20px] md:leading-[31px]">
              Peg is free on iPhone and Android. Until it is on Google Play, Android phones download it from this page.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href={laundry.apk}>
                <AndroidIcon />
                Download for Android
              </Button>
              <Button href={APP_STORE_URL} tone="line">
                <AppStoreIcon />
                Get it on the App Store
              </Button>
            </div>
            <p className="max-w-[48ch] text-[14px] leading-5 text-ink/70">
              These get Peg Laundry, the app for customers. Run a laundry or ride with Peg?{" "}
              <a href="#partner" className="underline hover:text-ink">Peg Partner</a> and{" "}
              <a href="#rider" className="underline hover:text-ink">Peg Rider</a> are below, with{" "}
              <a href="#install" className="underline hover:text-ink">how to install on Android</a>.
            </p>
          </div>

          {/* on a phone the photo is a band under the words, with the two phones rising out of the bottom of the yellow */}
          <div className="relative -mx-5 flex justify-center px-5 pt-12 md:-mx-10 md:pt-16 lg:col-span-6 lg:mx-0 lg:px-0 lg:pt-0">
            <img
              src={`${PHOTO}-900.jpg`}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-[82%_60%] lg:hidden"
            />
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-yellow to-yellow/0 lg:hidden" aria-hidden="true" />
            <Devices />
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {PEG_APPS.map((app) => (
            <article key={app.id} id={app.id} className="flex scroll-mt-28 flex-col rounded-3xl bg-white p-7 ring-1 ring-rule">
              <img src={app.icon} alt="" width={64} height={64} className="h-16 w-16 rounded-[16px]" />
              <h2 className="mt-5 text-[22px] font-bold leading-7">{app.name}</h2>
              <p className="mt-1 text-[15px] font-semibold">{app.who}</p>
              <p className="mt-2 text-[15px] leading-6 text-grey">{app.what}</p>
              <div className="mt-auto flex flex-col items-stretch gap-3 pt-7 sm:items-start">
                <Button href={app.apk} tone={app.tone}>
                  <AndroidIcon />
                  Download for Android
                </Button>
                <Button href={app.ios} tone="line">
                  <AppStoreIcon />
                  Get it on the App Store
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="install" tone="white">
        <SectionHead
          title="Installing on Android takes three steps."
          intro="Android checks with you the first time you install an app from a website instead of Google Play. This is what to tap. On iPhone, the App Store does it all."
        />
        <Steps
          items={[
            ["Download the app", "Tap Download for Android. If Chrome asks whether to keep the file, tap Download anyway."],
            ["Allow the install", "Open the file when it has downloaded. The first time, Android asks about apps from Chrome: tap Settings, turn on Allow from this source, then go back."],
            ["Install and sign in", "Tap Install, open the app and sign in."],
          ]}
        />
        <p className="mt-10 max-w-[64ch] text-[15px] leading-6 text-grey">
          These files come from Peg's Google Play account and are signed by Google Play. When a new version is out, download it from this page again and install it over the one you have. Your account stays as it is.
        </p>
        <p className="mt-6 max-w-[80ch] text-[12px] leading-5 text-grey/80">
          The Android robot is reproduced or modified from work created and shared by Google and used according to terms described in the Creative Commons 3.0 Attribution License. Apple and App Store are trademarks of Apple Inc. Google Play and Android are trademarks of Google LLC.
        </p>
      </Section>
    </>
  );
}

/* an Android phone behind an iPhone, each showing a real Peg screen, with a tag for its platform */
function Devices() {
  return (
    <div className="relative flex items-end pb-0 lg:pb-6">
      <div className="relative z-0 -mr-8 mb-10 sm:-mr-10 sm:mb-14">
        <AndroidPhone src="/assets/app/android-rider-welcome.png" alt="Peg Rider on an Android phone: Ride with Peg. Get paid every trip." />
        <PlatformTag className="-left-3 top-10 sm:-left-6">
          <AndroidIcon className="h-5 w-5" />
          Android
        </PlatformTag>
      </div>
      <div className="relative z-10">
        <IPhone src="/assets/app/welcome.png" alt="Peg Laundry on an iPhone: Fresh laundry, delivered to your door." />
        <PlatformTag className="-right-3 top-24 sm:-right-6">
          <AppStoreIcon className="h-5 w-5" />
          iPhone
        </PlatformTag>
      </div>
    </div>
  );
}

function IPhone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative w-[168px] rounded-[34px] bg-ink p-[6px] shadow-[0_34px_70px_-30px_rgba(0,0,0,0.6)] sm:w-[236px] sm:rounded-[44px] sm:p-[8px] lg:w-[250px]">
      <img src={src} alt={alt} className="aspect-[402/874] w-full rounded-[28px] object-cover object-top sm:rounded-[36px]" />
      {/* the Dynamic Island */}
      <span className="absolute left-1/2 top-[13px] h-[17px] w-[56px] -translate-x-1/2 rounded-full bg-black sm:top-[18px] sm:h-[24px] sm:w-[78px]" aria-hidden="true" />
    </div>
  );
}

function AndroidPhone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative w-[150px] rounded-[24px] bg-[#2a2a2a] p-[5px] shadow-[0_30px_60px_-28px_rgba(0,0,0,0.55)] sm:w-[212px] sm:rounded-[32px] sm:p-[7px] lg:w-[226px]">
      <img src={src} alt={alt} className="aspect-[9/16] w-full rounded-[19px] object-cover object-top sm:rounded-[26px]" />
      {/* the camera hole */}
      <span className="absolute left-1/2 top-[12px] h-[9px] w-[9px] -translate-x-1/2 rounded-full bg-black ring-2 ring-[#2a2a2a]/60 sm:top-[16px] sm:h-[12px] sm:w-[12px]" aria-hidden="true" />
    </div>
  );
}

function PlatformTag({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span className={`absolute z-20 inline-flex h-9 items-center gap-1.5 rounded-full bg-white pl-2 pr-3.5 text-[14px] font-bold text-ink shadow-[0_12px_28px_-14px_rgba(0,0,0,0.5)] ${className}`}>
      {children}
    </span>
  );
}

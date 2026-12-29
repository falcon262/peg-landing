import { ANDROID_APPS } from "../../config";
import { usePageMeta } from "../../lib/routing";
import { Button, DownloadIcon, PageHeader, Section, SectionHead, Steps } from "./ui";

/* /android: the three Peg apps as downloads, until they are on Google Play. Each card has an id (#laundry, #partner,
   #rider) so the partner and rider pages can link straight to their app. */
export default function AndroidPage() {
  usePageMeta(
    "Peg for Android | Download Peg Laundry, Peg Partner and Peg Rider",
    "Download the Peg apps for Android from justpegit.online while they come to Google Play: Peg Laundry for customers, Peg Partner for laundry shops and Peg Rider for riders.",
  );
  return (
    <>
      <PageHeader
        pill="Android"
        title="Get Peg on Android."
        lead="Peg is on its way to Google Play. Until it gets there, download the app from here. It takes about a minute."
      />

      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {ANDROID_APPS.map((app) => (
            <article key={app.id} id={app.id} className="flex scroll-mt-28 flex-col rounded-3xl bg-white p-7 ring-1 ring-rule">
              <img src={app.icon} alt="" width={64} height={64} className="h-16 w-16 rounded-[16px]" />
              <h2 className="mt-5 text-[22px] font-bold leading-7">{app.name}</h2>
              <p className="mt-1 text-[15px] font-semibold">{app.who}</p>
              <p className="mt-2 text-[15px] leading-6 text-grey">{app.what}</p>
              <div className="mt-auto flex flex-col items-start gap-3 pt-7">
                <Button href={app.apk} tone={app.tone}>
                  <DownloadIcon />
                  Download for Android
                </Button>
                <p className="text-[14px] leading-5 text-grey">
                  Version {app.version}, {app.size}
                </p>
                <a href={app.ios} className="text-[14px] font-semibold underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                  On iPhone? Get it on the App Store
                </a>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <SectionHead
          title="Installing takes three steps."
          intro="Android checks with you the first time you install an app from a website instead of Google Play. This is what to tap."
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
      </Section>
    </>
  );
}

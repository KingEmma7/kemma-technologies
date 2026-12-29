import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "ARS Pocket Privacy Notice",
  description:
    "How ARS Pocket handles on-device settings, hymn audio, feedback, reminders, app updates and Branch Locator.",
  path: "/ars-pocket/privacy",
});

const sections = [
  {
    id: "on-device-data",
    title: "What stays on your device",
    blocks: [
      { type: "paragraph", content: <>{"Daily readings, calendars, Library content, reading rhythm, reminder choices, appearance settings, playlists, saved-audio records, listening place and unsent feedback drafts stay on your device. Scripture, calendars, books and hymn words are packaged in the app and do not need a server connection to read. Android app-data backup is disabled. Backup settings on iPhone may apply to app data. The app attempts to exclude saved hymn recordings from device backups."}</> },
      { type: "paragraph", content: <>{"ARS Pocket has no accounts, advertising or automatic usage analytics services. The sections below explain how hymn audio, Branch Locator, Android updates and reviews, verse-card sharing and feedback work."}</> },
    ],
  },
  {
    id: "hymn-audio",
    title: "Hymn audio and playlists",
    blocks: [
      { type: "paragraph", content: <>{"Piano recordings are delivered over HTTPS by Cloudflare at "}<strong>{"ars-pocket-audio.etagbor.workers.dev"}</strong>{". In download-first versions, recordings download only when you confirm, and the app shows the download size before confirmation. Android versions 1.2.1 and 1.2.2 also offer online playback after you agree. Streaming uses internet data and does not save a copy for offline playback. Saved recordings can be played without an internet connection."}</> },
      { type: "paragraph", content: <>{"When you start a playlist, it may continue through that fixed ordered queue with the screen locked or the app in the background. Playback stops at the final hymn; it does not repeat or start another playlist. In download-first versions, playback uses saved audio and does not switch to internet data if a recording is missing or damaged. You choose whether to download missing recordings, and start playback separately."}</> },
      { type: "paragraph", content: <>{"Opening the app, opening an audio page or returning to the app does not start an audio catalogue request, availability check, download or new playback session. Loading a saved listening place does not start music. A restored session stays paused; playing again needs your action. Listening analytics are not sent."}</> },
      { type: "paragraph", content: <>{"Cloudflare receives ordinary connection details needed to deliver the selected file, including your IP address and the requested recording path. ARS Pocket does not attach an account or user identifier, reading history, favourites, notes, book progress or reminder choices. Cloudflare's network may derive your approximate location from your IP address and retain connection, operational and security records under its "}<a className="text-link" href={"https://www.cloudflare.com/privacypolicy/"}>{"privacy policy"}</a>{" and applicable service and data-protection terms."}</> },
      { type: "paragraph", content: <>{"Saved recordings use persistent app-private storage and do not expire. The app attempts to exclude them from device backups. Remove them in "}<strong>{"Hymns → Audio center → Saved audio"}</strong>{". Uninstalling ARS Pocket or clearing its data removes these copies. A confirmed download queue pauses when the app leaves the foreground; continuing needs your action. Completed files stay saved."}</> },
      { type: "paragraph", content: <>{"Playlists, transfer records and the saved queue and listening place, including playback checkpoints, are stored locally. They are not uploaded as listening history. Android uses a foreground media-playback service and media notification for background playback and lock-screen controls. This feature does not request microphone recording or access to shared storage. Reminder choices remain separate."}</> },
      { type: "paragraph", content: <>{"The linked audio credit opens YouTube only when you tap it. YouTube's own privacy terms apply when you visit it."}</> },
    ],
  },
  {
    id: "app-updates",
    title: "App updates",
    blocks: [
      { type: "paragraph", content: <>{"On Android, ARS Pocket checks Google Play for an available app update after the Today screen opens. You can also check in More. You choose whether to download an update and when to restart the app."}</> },
      { type: "paragraph", content: <>{"Google Play processes device metadata, the app version, and information about the ARS Pocket modules and asset packs installed on your device to determine whether an update is available and its expected size. Google's in-app update documentation states that this information is encrypted, is not transferred to other third parties, and is deleted after a fixed retention period."}</> },
      { type: "paragraph", content: <>{"Google Play handles these checks and installations under its "}<a className="text-link" href={"https://play.google.com/about/play-terms/index.html"}>{"Terms of Service"}</a>{" and "}<a className="text-link" href={"https://policies.google.com/privacy"}>{"Google Privacy Policy"}</a>{". ARS Pocket does not send reading history, favourites, book progress, notes or reminder choices for update checks."}</> },
    ],
  },
  {
    id: "feedback",
    title: "Feedback you choose to send",
    blocks: [
      { type: "paragraph", content: <>{"When feedback is available and you press "}<strong>{"Send feedback"}</strong>{", ARS Pocket sends:"}</> },
      { type: "list", items: ["the feedback message you wrote;", "the app version;", "the device platform; and", "the operating-system version."] },
      { type: "paragraph", content: <>{"The form asks you not to include names, phone numbers, addresses or other private details. It does not collect a reply email address."}</> },
      { type: "paragraph", content: <>{"Feedback is never sent automatically or in the background. The app does not attach reading history, calendar activity, reminder history, notes, contacts, location, advertising identifiers or files from your device."}</> },
      { type: "paragraph", content: <>{"The team uses feedback to help users and improve the app."}</> },
      { type: "paragraph", content: <>{"The message travels over HTTPS through an ARS Pocket Cloudflare Worker to a private Telegram group. Cloudflare relays the submission and Telegram hosts it in that group. In addition to the fields listed above, Cloudflare may receive the IP address and other connection details needed to handle the request. Access is limited to people authorised by Kemma Technologies to handle ARS Pocket feedback. The providers' applicable service and data-protection terms govern their processing."}</> },
      { type: "paragraph", content: <>{"Feedback has no automatic expiry and may be retained without a fixed deletion date so the team can review product history. It is deleted manually when no longer needed or after a valid deletion request."}</> },
    ],
  },
  {
    id: "branch-locator",
    title: "Branch Locator",
    blocks: [
      { type: "paragraph", content: <>{"This section applies to Android and iPhone versions that include Branch Locator. You can browse or search by town without granting location access. You can change your choice in your phone’s settings."}</> },
      { type: "paragraph", content: <><strong>{"Finding nearby branches."}</strong>{" When you tap Use my location, the app ranks nearby branches on your phone. Near Me uses approximate location on Android. On iPhone your position may be precise, depending on your settings. If the app cannot identify the area locally, your phone’s location service may send coordinates for an online area lookup. The app does not track your location in the background."}</> },
      { type: "paragraph", content: <><strong>{"Refreshing the directory."}</strong>{" Starting with version 1.2.2 (build 29), opening Branch Locator, a branch page or All branches, or completing a successful location lookup can check online for the latest approved directory details. All four actions share a five-minute wait between automatic attempts while the app is running. Directory checks do not run on a timer, in the background or when the app starts. You can refresh anytime using the refresh icon in Branch Locator or "}<strong>{"Refresh branch info"}</strong>{" at the bottom of a branch page."}</> },
      { type: "paragraph", content: <>{"In earlier test builds with Branch Locator, opening All branches or completing a successful location lookup triggers a directory refresh. You can also choose Refresh. Directory checks do not send your GPS position, installation ID or which branch you opened. The app can save approved map locations for offline use. Approved phone numbers and addresses stay in memory for the current app session and require a fresh directory check after the app closes."}</> },
      { type: "paragraph", content: <><strong>{"Viewing a branch map."}</strong>{" Starting with test build 28, branch maps are off until you choose "}<strong>{"Enable branch maps"}</strong>{". You can make this choice during the introduction or on your first visit to Branch Locator. With maps enabled, opening an approved branch with a map loads the area around that church. Change your choice at any time in "}<strong>{"More → Map privacy"}</strong>{". You can still browse branches and see available contact details and directions with maps off. In earlier test builds with Branch Locator, opening a mapped branch loads the map automatically."}</> },
      { type: "paragraph", content: <><strong>{"What OpenFreeMap receives."}</strong>{" To display the map, your phone sends OpenFreeMap your internet address (IP), the area shown and basic connection details. The area shown is around the church. The map request does not send your phone’s GPS position. "}<a className="text-link" href={"https://openfreemap.org/privacy/"}>{"OpenFreeMap handles these requests under its own privacy policy"}</a>{". Its routine access logs omit IP addresses and requested URLs. Error logs may include these for up to seven days and security investigations may retain IP addresses for up to 30 days. OpenFreeMap says it does not use IP addresses to infer your location or track you. Turning off branch maps stops future map requests from the app. OpenFreeMap applies its own retention periods to prior requests."}</> },
      { type: "paragraph", content: <><strong>{"Directions and contact links."}</strong>{" Directions and listing links open Google Maps under the "}<a className="text-link" href={"https://policies.google.com/privacy"}>{"Google Privacy Policy"}</a>{". Share directions passes the branch name and link to your phone’s share menu. A phone link opens your dialler."}</> },
      { type: "paragraph", content: <><strong>{"Suggesting a location."}</strong>{" You can capture your precise position at the church or paste its Google Maps listing. The review service receives the chosen location or link only when you submit it. Use the church listing itself. Leave out private addresses, personal routes and any information you do not have permission to publish."}</> },
      { type: "paragraph", content: <><strong>{"Sending a suggestion, confirmation or report."}</strong>{" We store the branch, details and notes you submit, the version of the contribution rules you accepted, a random identifier for the app installation and a request ID. The service creates a support code. Your phone keeps the installation ID, request IDs and a code derived from each request to recognise retries. These local records have no scheduled expiry. You can remove them by clearing app data or deleting the app."}</> },
      { type: "paragraph", content: <><strong>{"Your name and role."}</strong>{" You can browse, search and confirm an existing map location without giving your name, role or phone number. Starting with build 26, the app requires your full name and role when you suggest, correct or report a branch detail. Authorised reviewers use these details to assess how you know the branch. Your role may reveal your religious affiliation. You can select Visitor or Other. In earlier builds, name and role remain optional."}</> },
      { type: "paragraph", content: <><strong>{"Optional follow-up calls."}</strong>{" You can give your own phone number and agree to a call about that request. Authorised reviewers can see your name, role and follow-up number. These fields stay out of the public directory. To withdraw permission to call or raise a privacy concern without using the form, email "}<a className="text-link" href={`mailto:${SITE.arsPocketPrivacyEmail}`}>{SITE.arsPocketPrivacyEmail}</a>{"."}</> },
      { type: "paragraph", content: <><strong>{"Review service."}</strong>{" "}<a className="text-link" href={"https://www.cloudflare.com/privacypolicy/"}>{"Cloudflare"}</a>{" hosts the service and processes connection details including IP addresses. We use the installation ID and IP address to limit abuse."}</> },
      { type: "paragraph", content: <><strong>{"What may be published."}</strong>{" A reviewer checks submissions before publication. Approved church locations, listing links, addresses and phone numbers may appear in the directory until corrected or removed. Only submit church details that you are authorised to publish."}</> },
      { type: "paragraph", content: <><strong>{"Retention and deletion."}</strong>{" We schedule private submissions and their review history for deletion from the active database 90 days after submission. A separate record of a blocked installation contains a hashed identifier and expires 90 days after the block. "}<a className="text-link" href={"https://developers.cloudflare.com/d1/reference/time-travel/"}>{"Cloudflare recovery backups"}</a>{" may retain deleted records for up to 30 more days."}</> },
      { type: "paragraph", content: <>{"For earlier deletion of your submission, email "}<a className="text-link" href={`mailto:${SITE.arsPocketPrivacyEmail}`}>{SITE.arsPocketPrivacyEmail}</a>{" and include your support code if you have it. Deleting a private submission leaves any approved listing in place. To request a correction or removal, report the detail from the branch page. Approved changes appear on the next refresh."}</> },
    ],
  },
  {
    id: "google-play-reviews",
    title: "Google Play reviews",
    blocks: [
      { type: "paragraph", content: <>{"On Android, after you have completed readings on five different days, ARS Pocket may ask Google Play to show its rating and review card. Requests are limited to once every 30 days. The eligibility count and last request time stay on your device; ARS Pocket does not send reading history or your private feedback draft to Google Play."}</> },
      { type: "paragraph", content: <>{"On Android, Share feedback also offers a link to write a public review on Google Play. Ratings and review text you choose to submit are handled by Google Play under its "}<a className="text-link" href={"https://play.google.com/about/play-terms/index.html"}>{"Terms of Service"}</a>{" and "}<a className="text-link" href={"https://policies.google.com/privacy"}>{"Privacy Policy"}</a>{". You can delete reviews through Google Play or your Google Account. ARS Pocket cannot determine whether a review card appeared or a review was submitted."}</> },
    ],
  },
  {
    id: "notifications",
    title: "Notifications",
    blocks: [
      { type: "paragraph", content: <>{"Daily-reading and prayer-time reminders are optional and scheduled on your device. If you enable them, ARS Pocket asks for notification permission when required by your device. On Android, optional Alarms & reminders access helps reminders arrive close to the chosen time."}</> },
      { type: "paragraph", content: <>{"The app does not upload the chosen schedule or notification activity. Reminders use a local bell sound, which you can turn off in Notifications. On Android, ARS Pocket does not request vibration for reminders; iPhone alert behavior also depends on your device settings."}</> },
    ],
  },
  {
    id: "age-guidance",
    title: "Age guidance",
    blocks: [
      { type: "paragraph", content: <>{"ARS Pocket is intended for people aged 13 and older. It is not directed to children under 13."}</> },
    ],
  },
  {
    id: "sharing-verse-cards",
    title: "Sharing verse cards",
    blocks: [
      { type: "paragraph", content: <>{"When you choose to share a reading as an image on iPhone, ARS Pocket temporarily saves the card in its app cache and opens the iPhone share sheet. When you next create a card, the app attempts to remove cached cards more than 24 hours old; your device may remove cached files sooner. Apps you choose in the share sheet handle their own copies under their own terms and privacy policies."}</> },
    ],
  },
  {
    id: "sharing",
    title: "Sharing and sale",
    blocks: [
      { type: "paragraph", content: <>{"ARS Pocket does not sell personal data or use it for advertising. Cloudflare delivers requested hymn audio, hosts the branch review service and relays feedback. Telegram receives feedback. These providers may process their respective request data or feedback in countries outside your country. Their applicable service and data-protection terms govern that processing. OpenFreeMap, Google Maps, Google Play and YouTube handle your use of their services under their own terms and privacy policies."}</> },
    ],
  },
  {
    id: "choices-and-deletion",
    title: "Your choices and deletion requests",
    blocks: [
      { type: "paragraph", content: <>{"You can read the core app without downloading hymn audio, sending feedback or enabling reminders. You can remove saved recordings in Audio center, disable reminders in ARS Pocket or your device settings, and clear local app data by uninstalling the app or, on Android, using app-storage controls."}</> },
      { type: "paragraph", content: <>{"To ask about, correct or delete feedback, email "}<strong>{"hello@kemmatechnologies.com"}</strong>{". Include the approximate date and time and a few distinctive words from the message so it can be located without an account identifier."}</> },
    ],
  },
  {
    id: "changes",
    title: "Changes",
    blocks: [
      { type: "paragraph", content: <>{"Updates to this notice will be available on the "}<a className="text-link" href={"https://www.kemmatechnologies.com/ars-pocket/privacy"}>{"ARS Pocket privacy page"}</a>{". If data practices materially change, this notice and the applicable store privacy disclosures will be updated before any release that uses the new practices."}</> },
    ],
  },
] as const;

export default function ArsPocketPrivacyPage() {
  return (
    <article className="privacy-page wrap">
      <header className="privacy-header">
        <p className="context-label">ARS Pocket App</p>
        <h1 className="privacy-title">Privacy notice</h1>
        <p className="privacy-date">Effective 19 October 2026 · Updated 18 December 2026</p>
        <p className="privacy-intro">
          ARS Pocket is developed and maintained by {SITE.name} for the Apostles
          Revelation Society worldwide.
        </p>
      </header>

      <div className="privacy-sections">
        {sections.map((section) => (
          <section key={section.id} aria-labelledby={section.id}>
            <h2 id={section.id}>{section.title}</h2>
            <div className="privacy-paragraphs">
              {section.blocks.map((block, index) =>
                block.type === "list" ? (
                  <ul key={`${section.id}-${index}`}>
                    {block.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                ) : (
                  <p key={`${section.id}-${index}`}>{block.content}</p>
                )
              )}
            </div>
          </section>
        ))}
      </div>

      <section
        aria-labelledby="ars-pocket-privacy-contact"
        className="privacy-contact"
      >
        <h2 id="ars-pocket-privacy-contact">Contact</h2>
        <address className="privacy-address">
          Emmanuel Mawulolo Tagbor
          <br />
          {SITE.name}
          <br />
          <a
            className="text-link"
            href={`mailto:${SITE.arsPocketPrivacyEmail}`}
          >
            {SITE.arsPocketPrivacyEmail}
          </a>
        </address>
      </section>
    </article>
  );
}

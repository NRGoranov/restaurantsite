# Juniper Kitchen — NRG concept site

A fictional restaurant showcase, separate from the NRG CRM. Start with `npm ci`, then `npm run dev` (default port 3000). Build with `npm run build`.

The hosted site is a non-indexed demonstration with a sample menu and illustrative Unsplash photographs carried over from the original restaurant project. Reservation and contact forms are progressive, bilingual and do not send or persist information in hosted preview mode. Time choices are preferences, not live availability. No fabricated reviews or confirmations.

## Isolated CRM integration

The pushed CRM checkpoint `5e7eaf1` on `handover/commercial-launch-demo-20261205` exposes POST /api/widget/[publicId]/booking, returning 202 and conversationId for accepted queued requests, not confirmation. The founder guide uses 127.0.0.1:3210 and juniper-demo-widget. Start the isolated founder stack first. In a separate PowerShell from this checkout:

```powershell
$env:NRG_LOCAL_DEMO_BOOKING="true"
npm run dev
```

Open http://localhost:3000 and use only synthetic details (e.g. +12025550123). The local booking adapter forwards to the fixed isolated founder endpoint only, never Vercel. It preserves the same idempotency request ID on a retry. Check the manager Inbox and Reservations for the final outcome. Contact remains a non-transmitting concept; production-hosted CRM integration, actual availability, booking status polling and live contact delivery require separately verified interfaces and authorization. No CRM production changes.

Before a release, verify visual responsiveness, bilingual content, keyboard navigation, validation, error/retry states, image rights and accessibility, framework security patches, and authenticated isolated booking-to-Inbox flow.

## Design and motion

The layout, copy and Juniper botanical mark are authored for this demonstration, not copied from an existing restaurant site. Photos are illustrative Unsplash assets; confirm the individual image source and third-party rights before final commercial release. See https://unsplash.com/license.

GSAP 3.15.0 ScrollSmoother and ScrollTrigger are enabled only on desktop fine-pointer devices with no reduced-motion preference. On desktop fine-pointer devices a trackless, keyboard-operable draggable scrollbar overlays the site; native scrolling remains available. Forced-colors mode retains the native scrollbar. Touch and reduced-motion users retain native scrolling. Route transitions refresh scroll measurements. Review wheel, keyboard, navigation, focus and mobile behavior before merging. See https://gsap.com/docs/v3/Plugins/ScrollSmoother/.

## Progressive guest forms

Party size, preferred time, enquiry topic and contact channel advance on selection. Text and date fields use Continue or Enter to avoid interrupting typing or native date editing. Back preserves entered data. Page, mobile navigation and step transitions respect reduced motion. Hosted email/SMS preferences and separate optional marketing opt-in are illustrative only; no personal information or consent is saved. The local reservation API currently requires a phone number, so its integrated mode offers SMS only as a notification concept; it does not send SMS or persist marketing consent. Real notification delivery and channel-specific consent records, withdrawal and suppression must be implemented and verified in the CRM before use with actual guests.

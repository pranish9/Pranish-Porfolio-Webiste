# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: business owners hiring a freelancer.** Small and growing businesses, in Nepal (mainly Kathmandu Valley) and remote clients abroad, who need a website, web app, UI/UX or brand work and want one dependable person rather than an agency. They arrive comparing options, want to know quickly what they would get, what it costs and whether he can be trusted, then start a conversation.

**Secondary: recruiters and hiring managers.** They come for proof of skill: projects, experience, skills and a CV. The `/work` page and the two CV downloads serve them; the homepage does not bend toward them.

## Product Purpose

The personal studio site of Pranish Raj Tuladhar, an independent designer and full-stack developer in Lalitpur, Nepal. It exists to turn visitors into project enquiries. Success is a qualified lead arriving by the contact form, email or WhatsApp; a recruiter downloading a CV is a secondary success.

## Positioning

One person who both designs and builds: user research and Figma prototypes on one side, Java/Spring Boot APIs and React front ends on the other, so nothing is lost in a hand-off between designer and developer. Clients work with him directly, get a fixed quote in writing before work starts, a weekly progress update, and own their domain, hosting and code from day one.

## Operating Context

- Contact paths: the contact form (opens the visitor's email or WhatsApp with the message ready), email `pranishtuladhar9@gmail.com`, WhatsApp `+977 986-1882575` (set in `lib/site-config.ts`).
- Clients in Nepal expect local payment options (eSewa, Khalti) and WhatsApp as the default channel; international clients expect email and English throughout.
- Current roles: Full Stack and DevOps Engineer intern at J-NEX Nepal (Sept 2026 – present, on-site, Kirtipur) and freelance UI/UX Designer at Mindrisers Technologies (Aug 2026 – present, remote). Freelance availability runs alongside these.

## Capabilities and Constraints

- Services offered: websites and web apps; UI/UX and brand design; full-stack development; DevOps and deployment; care and support after launch.
- Routes: `/` (studio homepage: hero, services, recent work, process, comparison, FAQ, contact) and `/work` (portfolio, experience, stats, skills, CV downloads).
- Stack: Next.js 15 App Router, React 19, Tailwind CSS 4, `motion`, `lucide-react`. All business content lives in `lib/site-config.ts`; components read from it.
- Starting prices (confirmed by Pranish, Dec 2026): websites from Rs 15,000 / $400, UI/UX and brand from Rs 20,000 / $300, full-stack from Rs 80,000 / $1,200. DevOps from Rs 20,000 / $300 is Claude's suggestion, not yet confirmed. NPR budget ranges in the contact form are estimates.
- Reply time 24 hours, fixed quote within 2 days, 30 days of support after launch (confirmed by Pranish, Dec 2026).
- Set from Claude's suggestions (Dec 2026), to confirm: websites take 3 to 5 weeks; payments by Payoneer or international bank transfer, plus eSewa, Khalti or local bank transfer in Nepal; hero availability "January 2027". The testimonial section is hidden until a real quote is supplied.
- Undecided: a portrait photo for the hero.

## Brand Commitments

- Name: Pranish Raj Tuladhar; short form "Pranish" in the nav and messages.
- Promises stated on the site and binding on future copy: fixed quote in writing before work starts, an update every Friday, client owns domain, hosting and code from day one, a reply within the stated reply time.
- Voice: plain, direct, first person, client-facing. No internship-seeking language on the client site.
- Links: GitHub `github.com/pranish9`, LinkedIn `linkedin.com/in/pranish-tuladhar`. A separate older portfolio exists at `pranishtuladhar.com.np` (internship-focused).

## Evidence on Hand

- Kathmandu Repairing Center website: confirmed real client, may be shown; link the live site only, never its code (Pranish's decision, Dec 2026).
- Projects with public repos on GitHub: PatronNP, AI Resume Analyser, TiffinSathi, Care Sathi (IoT). Live sites: KRC (krc-website1.vercel.app), Bosai Mitra (bosai-mitra-website.vercel.app). UI/UX case studies with Figma files: Bhatbhateni loyalty app, MakeLocalTrip. The Pranita Tuladhar portfolio was removed from the site at Pranish's request.
- Awards: 1st place, Pixel Purse, UI/UX Design Explore 2024 (Herald College); runner-up, IS Hackathon 2024 (KUSOM).
- Numbers: 30+ UI/UX workshops taught, 200+ students trained, 2 of 3 hackathons won.
- CVs: `public/pranish-tuladhar-cv-developer.pdf` and `public/pranish-tuladhar-cv-uiux.pdf` (do not yet list the J-NEX and Mindrisers roles; contain phone number and address).
- A real client testimonial exists but has not been supplied yet; the homepage shows a bracketed placeholder until it is.
- Project media: Care Sathi photos (device, circuit, app, WhatsApp alert) in `public/care-sathi/`; PatronNP demo video on LinkedIn. Other projects still use colour covers.
- Certificates (images in `public/certificates/`): Pixel Purse winner (DesignXplore 2024), IS Hackathon 2024 2nd place, 2025 Aspire Leaders Program, Microsoft Learn Student Ambassador 2025, Microsoft AI Agents Hackathon, Meta UX/UI Design and Version Control (Coursera), Postman API Fundamentals Student Expert, GIS course (Lalitpur Metropolitan City), Karate 1st Dan (2018).
- Absences future work must not fabricate: client logos beyond KRC, testimonials, client results or metrics, press.

## Product Principles

1. Lead with what the client gets and how working together goes, not with technology.
2. Every claim is backed by something real on the page: a project, a link, a number from the CV.
3. One person, whole product: show design and engineering as one continuous skill, never as two separate offers.
4. Make the next step obvious and low-friction for both local (WhatsApp) and international (email) clients.
5. Keep the client site and the recruiter path separate: the homepage sells, `/work` proves.

## Accessibility & Inclusion

Body text meets 4.5:1 on the page. Palette (chosen by Pranish, Dec 2026, for trust and to be easier on the eyes than the old orange and warm black): blue #1f47c0 as the trust colour, navy ink #0f1b3d, cool white page #f5f7fb, and its complement, a soft orange #f5893d (navy text on it), reserved for actions: buttons, the contact disc, highlights. The blue is used for fills and large type only. Motion respects `prefers-reduced-motion`. Inferred, not confirmed: many local visitors browse on mid-range phones, so mobile performance and layout should come first.

export const app = {
  name: "NorthStar",
  publicTitle: "NorthStar: Habit Tracker",
  tagline: "Habit, Mood Improver",
  headline: "Build habits that fit real life.",
  description:
    "NorthStar is a private Android habit tracker for daily routines, streaks, mood insights, reminders, widgets, templates, guided journeys, and identity-based growth.",
  packageName: "com.sanjeev.northstar",
  playUrl:
    "https://play.google.com/store/apps/details?id=com.sanjeev.northstar&pcampaignid=web_share",
  siteUrl: "https://sanjeevrawal.github.io/Northstar/",
  repoUrl: "https://github.com/Sanjeevrawal/Northstar",
  noAds: true,
  accountLine: "No required account for core tracking.",
  privacyLine: "Core habit data is designed to stay on your phone.",
  version: "1.2.8",
  minAndroid: "Android 7.0",
  targetSdk: "36"
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features/" },
  { label: "Guides", href: "/morning-routine/" },
  { label: "Blog", href: "/blog/" },
  { label: "Privacy", href: "/privacy-first-habit-tracker/" },
  { label: "Press", href: "/press/" }
] as const;

export const featureGroups = [
  {
    title: "Track In Seconds",
    summary:
      "One-tap completion, counter habits, reminders, notification actions, categories, search, and a Today screen that keeps daily logging fast.",
    proof: ["One-tap habits", "Counter habits", "Reminder actions", "Home screen widget"],
    href: "/features/"
  },
  {
    title: "Stay Consistent Without Perfectionism",
    summary:
      "Completed, skipped, and failed states make habit tracking more honest when travel, sickness, rest, and low-energy days happen.",
    proof: ["Skip reasons", "Vacation mode", "Notes", "Streak protection"],
    href: "/features/#real-life"
  },
  {
    title: "Understand Mood And Progress",
    summary:
      "Mood check-ins, heatmaps, weekly reports, Year in Pixels, momentum, habit breakdowns, and mood-habit insights make patterns visible.",
    proof: ["Mood analytics", "Heatmaps", "Weekly reports", "Year in Pixels"],
    href: "/mood-and-habit-tracker/"
  },
  {
    title: "Start Without Guessing",
    summary:
      "Habit templates, routine packs, and guided journeys help users begin with a morning routine, digital detox, mindfulness, reading, fitness, or focus plan.",
    proof: ["50+ templates", "Routine packs", "7/21/30-day journeys", "Identity archetypes"],
    href: "/habit-templates/"
  },
  {
    title: "Keep Habit Data Personal",
    summary:
      "NorthStar has no ads, no required account for core habit tracking, and local-first habit data for people who want a private daily system.",
    proof: ["No ads", "No account-first friction", "Local-first data", "Export and backup"],
    href: "/privacy-first-habit-tracker/"
  },
  {
    title: "Built For Android",
    summary:
      "A native Android experience with Material Design 3, dynamic color, dark mode, widgets, shortcuts, reminders, and quick actions.",
    proof: ["Material You", "Dark mode", "Widgets", "App shortcuts"],
    href: "/android-habit-widget/"
  }
] as const;

export const screenshots = [
  {
    src: "/assets/screenshots/1.webp",
    alt: "NorthStar Today screen with mood check-in, progress card, and daily habits",
    title: "Build habits that stick",
    caption: "Track habits, mood, and daily progress in one calm app."
  },
  {
    src: "/assets/screenshots/2.webp",
    alt: "NorthStar mood and habit insights screen",
    title: "Understand your mood",
    caption: "Log how you feel and notice the context behind your routines."
  },
  {
    src: "/assets/screenshots/3.webp",
    alt: "NorthStar habit breakdown analytics with routines and categories",
    title: "Organize every routine",
    caption: "Keep water, sleep, study, fitness, and mindfulness habits clear."
  },
  {
    src: "/assets/screenshots/4.webp",
    alt: "NorthStar momentum analytics with mood and habit insights",
    title: "Momentum that motivates",
    caption: "See streaks, momentum, and progress signals without pressure."
  },
  {
    src: "/assets/screenshots/5.webp",
    alt: "NorthStar daily growth companion with multiple app screens",
    title: "Daily growth companion",
    caption: "Habits, mood, analytics, and progress in one Android app."
  },
  {
    src: "/assets/screenshots/6.webp",
    alt: "NorthStar growth screen comparing current progress with past progress",
    title: "See your growth",
    caption: "Compare progress and celebrate personal bests honestly."
  },
  {
    src: "/assets/screenshots/7.webp",
    alt: "NorthStar Year in Pixels and habit insight screen",
    title: "Smarter habit insights",
    caption: "Discover patterns, best days, and useful routine signals."
  },
  {
    src: "/assets/screenshots/8.webp",
    alt: "NorthStar habit analytics screen with calendar and streak details",
    title: "Powerful habit analytics",
    caption: "Review streaks, strength, calendars, and long-term trends."
  }
] as const;

export const personas = [
  "Habit Restarters",
  "Privacy-Conscious Android Users",
  "Android Purists",
  "Students",
  "Busy Professionals",
  "Fitness Beginners",
  "Mindfulness Beginners",
  "Digital Detox Users"
] as const;

export const safeClaims = [
  "No ads.",
  "No required account for core habit tracking.",
  "Core habit data is designed around local-first tracking.",
  "Supports habits, routines, streaks, reminders, widgets, templates, guided journeys, mood check-ins, and analytics.",
  "Built for Android with Material Design 3, dark mode, dynamic color, shortcuts, notifications, and widgets."
] as const;

export const faqs = [
  {
    question: "Is NorthStar free?",
    answer:
      "NorthStar has a free tier for core habit tracking and optional Premium for deeper features such as advanced analytics, extra customization, premium templates, backup, export, and more."
  },
  {
    question: "Does NorthStar have ads?",
    answer:
      "No. NorthStar is designed as a no-ads habit tracker, so daily habit tracking is not interrupted by advertising."
  },
  {
    question: "Do I need an account?",
    answer:
      "No account is required for core habit tracking. NorthStar is designed to let Android users begin tracking habits without account-first friction."
  },
  {
    question: "Does NorthStar work offline?",
    answer:
      "Core habit tracking is designed around local-first use, so habits, completions, notes, and streaks are stored on the device."
  },
  {
    question: "Can I track mood?",
    answer:
      "Yes. NorthStar includes mood check-ins and mood analytics so users can understand habits with emotional and energy context."
  },
  {
    question: "Can I use widgets?",
    answer:
      "Yes. NorthStar includes an Android home screen widget for today's habits and quick completion."
  },
  {
    question: "Can I track water, steps, pages, or push-ups?",
    answer:
      "Yes. NorthStar supports counter habits as well as simple done/not-done habits."
  },
  {
    question: "Is NorthStar a medical app?",
    answer:
      "No. NorthStar is a self-tracking and habit-building tool, not a medical device or replacement for professional care."
  }
] as const;

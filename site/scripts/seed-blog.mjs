import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const outDir = path.resolve("src/content/blog");

const heroImages = [
  "/assets/screenshots/1.webp",
  "/assets/screenshots/2.webp",
  "/assets/screenshots/3.webp",
  "/assets/screenshots/4.webp",
  "/assets/screenshots/5.webp",
  "/assets/screenshots/6.webp",
  "/assets/screenshots/7.webp",
  "/assets/screenshots/8.webp"
];

const topics = [
  {
    title: "How to Build Habits That Fit Real Life",
    slug: "build-habits-that-fit-real-life",
    category: "Habit Tracking",
    primaryKeyword: "build habits that stick",
    secondaryKeywords: ["habit tracker", "daily habits", "streak tracker"],
    persona: "Habit Restarters",
    excerpt: "A practical system for building habits around normal days, low-energy days, travel, rest, and recovery.",
    problem: "Most habit advice quietly assumes every day will be normal. That is why many routines look good on paper and disappear the first week life gets busy.",
    framework: ["Choose one small action", "Attach it to a real cue", "Track honestly", "Review the pattern weekly"],
    northstar: ["completed, skipped, and failed states", "vacation mode", "reminders", "mood check-ins", "progress analytics"],
    action: "Pick one habit small enough to repeat even on an average day."
  },
  {
    title: "Private Habit Tracking: Why Your Habit Data Should Stay Yours",
    slug: "private-habit-tracking",
    category: "Privacy",
    primaryKeyword: "private habit tracker",
    secondaryKeywords: ["offline habit tracker", "no account habit tracker", "no ads habit tracker"],
    persona: "Privacy-Conscious Android Users",
    excerpt: "Habit data reveals personal goals, struggles, routines, and moods. Here is how to choose a tracker that respects that.",
    problem: "A habit list can reveal what someone is trying to change, when they fail, how they feel, and which routines matter most.",
    framework: ["Avoid ad-driven habit apps", "Prefer no account for core tracking", "Look for local-first data", "Check export and backup options"],
    northstar: ["no ads", "no required account for core tracking", "local-first habit data", "backup and export options"],
    action: "Audit your current habit app and ask whether you would log honestly in it."
  },
  {
    title: "Why Streaks Fail and What to Use Instead",
    slug: "why-streaks-fail",
    category: "Habit Tracking",
    primaryKeyword: "streak tracker",
    secondaryKeywords: ["habit streak", "broken streak", "habit tracker"],
    persona: "Habit Restarters",
    excerpt: "Streaks can motivate, but unforgiving streaks can make one missed day feel like total failure.",
    problem: "A strict streak system can turn one missed meditation, workout, reading session, or water goal into a reason to stop tracking.",
    framework: ["Keep the streak visible", "Separate skipped from failed", "Write a recovery rule", "Measure returns, not only perfection"],
    northstar: ["streak tracking", "skip reasons", "vacation mode", "notes", "streak-at-risk reminders"],
    action: "Write a one-sentence recovery rule before your next missed day."
  },
  {
    title: "The Best Android Habit Tracker Features to Look For",
    slug: "android-habit-tracker-features",
    category: "Android",
    primaryKeyword: "Android habit tracker",
    secondaryKeywords: ["habit tracker widget", "habit tracker reminders", "Material You habit tracker"],
    persona: "Android Purists",
    excerpt: "Android users should look for widgets, reminders, dark mode, dynamic color, privacy, and flexible analytics.",
    problem: "A daily app has to feel natural on the phone. If it is slow, cluttered, or disconnected from Android workflows, people stop opening it.",
    framework: ["Check widget support", "Check reminder actions", "Look for flexible schedules", "Prefer privacy and export", "Review analytics depth"],
    northstar: ["Material Design 3", "dynamic color", "dark mode", "home screen widget", "app shortcuts", "notification actions"],
    action: "Choose a tracker that makes the daily check-in possible without opening a complex dashboard."
  },
  {
    title: "Habit Tracking and Mood Journaling Work Better Together",
    slug: "mood-and-habit-tracking",
    category: "Mood",
    primaryKeyword: "mood and habit tracker",
    secondaryKeywords: ["mood journal", "habit analytics", "track mood and habits"],
    persona: "Mindfulness Beginners",
    excerpt: "Mood gives context to habit tracking so a missed habit becomes useful information instead of self-criticism.",
    problem: "Without mood context, habit tracking can become a scoreboard. The app says what happened, but not what kind of day it happened inside.",
    framework: ["Log mood quickly", "Add energy context", "Notice repeating patterns", "Plan easier versions for low-energy days"],
    northstar: ["mood check-ins", "mood analytics", "energy insights", "mood-habit correlation", "mood journal"],
    action: "For seven days, log mood before judging whether your habit system is working."
  },
  {
    title: "How to Track Habits Without Turning Life Into a To-Do List",
    slug: "track-habits-without-todo-list",
    category: "Habit Tracking",
    primaryKeyword: "habit tracker app",
    secondaryKeywords: ["daily habit tracker", "routine tracker", "habit app"],
    persona: "Busy Professionals",
    excerpt: "A habit app should make essentials visible without becoming another overloaded task manager.",
    problem: "Tasks are often urgent and external. Habits are repeated personal commitments. Mixing them can bury the routines that quietly matter.",
    framework: ["Separate tasks from routines", "Track only repeatable behaviors", "Use categories", "Review trends instead of chasing inbox zero"],
    northstar: ["categories", "search", "Today screen", "routine packs", "weekly reports"],
    action: "Move one repeated routine out of your task app and track it as a habit for one week."
  },
  {
    title: "Identity-Based Habits: Track Who You Are Becoming",
    slug: "identity-based-habits",
    category: "Growth",
    primaryKeyword: "identity based habits",
    secondaryKeywords: ["atomic habits tracker", "habit identity", "personal growth tracker"],
    persona: "Habit Restarters",
    excerpt: "Identity-based habit tracking connects small check-ins to a bigger reason for continuing.",
    problem: "Checklists can tell you what you did, but they do not always remind you why the action matters.",
    framework: ["Choose an identity direction", "Pick evidence habits", "Make the habit tiny", "Review the proof you are building"],
    northstar: ["identity archetypes", "XP", "badges", "growth views", "journeys"],
    action: "Write the sentence: I am becoming someone who does this small action."
  },
  {
    title: "50 Habit Ideas You Can Track in NorthStar",
    slug: "50-habit-ideas",
    category: "Habit Tracking",
    primaryKeyword: "habit ideas",
    secondaryKeywords: ["what to track in a habit app", "daily habits", "routine tracker"],
    persona: "Habit Restarters",
    excerpt: "A practical list of health, focus, study, mindfulness, fitness, reading, digital detox, and self-care habits.",
    problem: "Many users download a habit tracker and then stare at a blank screen because they do not know what to track first.",
    framework: ["Start with health basics", "Add one focus habit", "Add one reflection habit", "Avoid tracking too many at once"],
    northstar: ["habit templates", "routine packs", "counter habits", "categories", "guided journeys"],
    action: "Choose three ideas: one body habit, one mind habit, and one attention habit."
  },
  {
    title: "How to Build a Morning Routine Without Becoming a 5 AM Influencer",
    slug: "morning-routine-without-5am",
    category: "Routine Guides",
    primaryKeyword: "morning routine tracker",
    secondaryKeywords: ["morning routine app", "daily routine tracker", "morning habits"],
    persona: "Busy Professionals",
    excerpt: "A morning routine should be practical, repeatable, and calm instead of extreme.",
    problem: "Extreme morning routines often fail because they are designed for performance, not real mornings.",
    framework: ["Start with fifteen minutes", "Drink water", "Move lightly", "Choose priorities", "Delay scrolling"],
    northstar: ["Morning Kickstart journey", "Morning Routine pack", "reminders", "Today progress", "widgets"],
    action: "Build a morning routine with three anchors, not ten rules."
  },
  {
    title: "7 Small Morning Habits to Track on Android",
    slug: "small-morning-habits-android",
    category: "Routine Guides",
    primaryKeyword: "morning habits",
    secondaryKeywords: ["Android habit tracker", "morning routine tracker", "habit widget"],
    persona: "Android Purists",
    excerpt: "Seven simple morning habits that are small enough to track from an Android phone or widget.",
    problem: "A morning routine fails when the first step is too complicated or hidden inside a busy app.",
    framework: ["Use a visible cue", "Keep the first habit physical", "Track from the home screen", "Review the week"],
    northstar: ["home screen widget", "morning summary", "routine packs", "counter habits"],
    action: "Put your easiest morning habit where your thumb already goes."
  },
  {
    title: "The 21-Day Digital Detox Plan for Android Users",
    slug: "21-day-digital-detox-plan",
    category: "Digital Detox",
    primaryKeyword: "digital detox plan",
    secondaryKeywords: ["reduce phone use", "screen time habit", "digital detox app"],
    persona: "Digital Detox Users",
    excerpt: "A practical phone-use reset built around replacement routines instead of guilt.",
    problem: "Deleting an app may remove the trigger, but it does not always replace the behavior your attention was seeking.",
    framework: ["Measure first", "Add friction", "Replace scrolling", "Create phone-free spaces", "Review mood and energy"],
    northstar: ["Digital Detox journey", "No Social Media habit", "Deep Work", "Reading Habit", "mood check-ins"],
    action: "Start with one phone-free meal before attempting a full detox."
  },
  {
    title: "Why App Blockers Are Not Enough for Doomscrolling",
    slug: "app-blockers-not-enough",
    category: "Digital Detox",
    primaryKeyword: "reduce phone use",
    secondaryKeywords: ["doomscrolling", "digital detox app", "no social media habit"],
    persona: "Digital Detox Users",
    excerpt: "Blocking apps can help, but replacement routines make attention easier to rebuild.",
    problem: "If the only plan is removal, the user still has the same stress, boredom, and automatic phone reach.",
    framework: ["Notice the trigger", "Choose a replacement", "Track the replacement", "Reduce friction for offline actions"],
    northstar: ["Digital Detox journey", "phone-free meals", "reading templates", "deep work habits", "analytics"],
    action: "Write one replacement for your most common scrolling moment."
  },
  {
    title: "Study Habit Tracker: Build a Repeatable Study Routine",
    slug: "study-habit-tracker",
    category: "Study",
    primaryKeyword: "study habit tracker",
    secondaryKeywords: ["daily study routine", "reading habit tracker", "focus habit app"],
    persona: "Students",
    excerpt: "A study routine works better when it is visible, small, and tracked without shame.",
    problem: "Students often plan study sessions as if every day will have perfect energy and zero phone distraction.",
    framework: ["Define a minimum study block", "Track pages or sessions", "Pair study with phone boundaries", "Review weekly consistency"],
    northstar: ["counter habits", "Student Success pack", "Deep Work Block", "Digital Detox journey", "reminders"],
    action: "Track one 25-minute study block for seven days before expanding."
  },
  {
    title: "Deep Work Habits for Busy Android Users",
    slug: "deep-work-habits-android",
    category: "Study",
    primaryKeyword: "deep work tracker",
    secondaryKeywords: ["focus habit app", "productivity habit tracker", "Android habit tracker"],
    persona: "Busy Professionals",
    excerpt: "Deep work becomes easier when focus is treated as a repeatable habit, not a heroic mood.",
    problem: "Focus often loses to meetings, messages, and phone checks because it is invisible until it disappears.",
    framework: ["Schedule a block", "Remove one distraction", "Track the session", "Review time-of-day patterns"],
    northstar: ["Deep Work Block", "reminders", "time-of-day insights", "momentum", "widgets"],
    action: "Protect one focus block and track only whether you started."
  },
  {
    title: "Fitness Habit Tracking for Beginners: Start With Showing Up",
    slug: "fitness-habit-tracking-beginners",
    category: "Fitness",
    primaryKeyword: "fitness habit tracker",
    secondaryKeywords: ["beginner workout habit", "step habit tracker", "water tracker habit"],
    persona: "Fitness Beginners",
    excerpt: "For beginners, consistency often matters more than intensity. Track showing up first.",
    problem: "Many fitness routines fail because the first version is too intense to repeat.",
    framework: ["Lower the starting line", "Track movement, hydration, and recovery", "Count rest honestly", "Build intensity later"],
    northstar: ["Fitness Foundation journey", "Fitness Starter pack", "counter habits", "rest day support", "analytics"],
    action: "Choose a movement habit that can be completed in ten minutes."
  },
  {
    title: "Why Rest Days Should Count in Your Habit System",
    slug: "rest-days-should-count",
    category: "Fitness",
    primaryKeyword: "rest day habit tracker",
    secondaryKeywords: ["fitness habit tracker", "habit streak", "real-life habits"],
    persona: "Fitness Beginners",
    excerpt: "A good habit system knows the difference between recovery and quitting.",
    problem: "When rest is treated as failure, users are pushed toward guilt or overtraining instead of sustainable consistency.",
    framework: ["Define active rest", "Use skipped states", "Add notes", "Review recovery patterns"],
    northstar: ["skipped state", "skip reasons", "notes", "vacation mode", "weekly reports"],
    action: "Name what a valid rest day looks like before you need one."
  },
  {
    title: "What Local-First Habit Tracking Means",
    slug: "local-first-habit-tracking",
    category: "Privacy",
    primaryKeyword: "local habit tracker",
    secondaryKeywords: ["offline habit tracker", "private habit tracker Android", "habit tracker no account"],
    persona: "Privacy-Conscious Android Users",
    excerpt: "Local-first habit tracking means the daily habit loop is designed around the user's device, not a public account.",
    problem: "For many users, habit and mood data is too personal to treat casually.",
    framework: ["Understand what is stored", "Check account requirements", "Check ads", "Look for export and backup"],
    northstar: ["local-first habit data", "no ads", "no required account", "backup and export", "privacy policy"],
    action: "Before choosing any habit app, read the privacy summary and data safety notes."
  },
  {
    title: "How to Choose a Habit App That Respects Your Data",
    slug: "choose-privacy-friendly-habit-app",
    category: "Privacy",
    primaryKeyword: "privacy friendly habit app",
    secondaryKeywords: ["no ads habit tracker", "private habit tracker", "habit tracker no account"],
    persona: "Privacy-Conscious Android Users",
    excerpt: "A privacy-friendly habit app should make honest tracking feel comfortable, not watched.",
    problem: "Users will not log sensitive habits honestly if the app feels like an ad product or social feed.",
    framework: ["Avoid fake privacy promises", "Prefer clear data wording", "Check account friction", "Look for offline core use"],
    northstar: ["no ads", "local-first wording", "anonymous diagnostics caveat", "Google Play Billing", "export options"],
    action: "Use precise language: privacy-friendly, local-first, no ads, and no required account for core tracking."
  },
  {
    title: "Best Habit Templates for Health, Focus, Study, and Self-Care",
    slug: "best-habit-templates",
    category: "Routine Guides",
    primaryKeyword: "habit templates",
    secondaryKeywords: ["routine packs", "daily habits", "habit ideas"],
    persona: "Habit Restarters",
    excerpt: "Templates reduce blank-page friction and help users start with proven routine ingredients.",
    problem: "When a habit app starts empty, the user's motivation has to do all the planning work.",
    framework: ["Pick a category", "Choose one template", "Customize the target", "Track for a week before adding more"],
    northstar: ["50+ templates", "Health", "Productivity", "Mindfulness", "Fitness", "Learning", "Self Care"],
    action: "Start with one template and adjust it after three days of real use."
  },
  {
    title: "How Routine Packs Reduce Blank-Page Friction",
    slug: "routine-packs-blank-page-friction",
    category: "Routine Guides",
    primaryKeyword: "routine packs",
    secondaryKeywords: ["routine tracker", "habit tracker app", "habit templates"],
    persona: "Habit Restarters",
    excerpt: "Routine packs turn vague self-improvement into a ready starting structure.",
    problem: "People often know they want a better routine but not which habits belong together.",
    framework: ["Start with a theme", "Apply a small pack", "Remove what does not fit", "Keep the repeatable core"],
    northstar: ["Morning Routine", "Mindful Day", "Productivity Power", "Fitness Starter", "Digital Wellness"],
    action: "Choose a pack, then delete one habit so the first week stays realistic."
  },
  {
    title: "How Habit Analytics Can Help You Notice What Works",
    slug: "habit-analytics-notice-what-works",
    category: "Analytics",
    primaryKeyword: "habit analytics",
    secondaryKeywords: ["habit breakdown", "weekly report", "habit trends"],
    persona: "Busy Professionals",
    excerpt: "Habit analytics should help users ask better questions, not make them feel judged.",
    problem: "Without visible feedback, small actions can feel pointless before the pattern has time to form.",
    framework: ["Look for trend direction", "Compare habits separately", "Review weekly", "Use analytics to simplify"],
    northstar: ["heatmaps", "weekly reports", "momentum", "habit breakdown", "personal records"],
    action: "At the end of each week, choose one habit to make easier."
  },
  {
    title: "Year in Pixels: Why Visual Progress Motivates",
    slug: "year-in-pixels-habit-progress",
    category: "Analytics",
    primaryKeyword: "Year in Pixels",
    secondaryKeywords: ["habit heatmap", "visual habit tracker", "habit calendar"],
    persona: "Habit Restarters",
    excerpt: "Visual progress can make small daily actions feel real before big outcomes appear.",
    problem: "Habits compound quietly, so users may quit because they cannot see anything changing.",
    framework: ["Track the day", "Notice clusters", "Avoid perfection pressure", "Use visuals for reflection"],
    northstar: ["Year in Pixels", "heatmaps", "weekly reports", "growth cards", "mood trends"],
    action: "Use the calendar as a reflection tool, not a perfection scoreboard."
  },
  {
    title: "NorthStar Launch Guide: Everything You Can Track",
    slug: "northstar-launch-guide-everything-you-can-track",
    category: "NorthStar",
    primaryKeyword: "NorthStar habit tracker",
    secondaryKeywords: ["habit tracker Android", "mood tracker", "routine tracker"],
    persona: "Android Purists",
    excerpt: "A guided tour of what NorthStar can track across habits, mood, routines, analytics, privacy, and growth.",
    problem: "A new habit app is easier to trust when users can see what it is for and what it is not claiming to do.",
    framework: ["Track habits", "Log mood", "Use reminders", "Review analytics", "Choose a growth direction"],
    northstar: ["habits", "mood", "streaks", "templates", "journeys", "widgets", "privacy"],
    action: "Install NorthStar and create one habit before browsing every feature."
  },
  {
    title: "The Habit App for People Who Keep Returning",
    slug: "habit-app-for-people-who-keep-returning",
    category: "Habit Tracking",
    primaryKeyword: "habit app for beginners",
    secondaryKeywords: ["habit tracker", "daily habits", "start habits again"],
    persona: "Habit Restarters",
    excerpt: "Consistency is less about never missing and more about building a way back.",
    problem: "People who keep restarting habits often blame motivation when the real problem is an unforgiving system.",
    framework: ["Shrink the habit", "Track the return", "Use skip days", "Review without shame"],
    northstar: ["completed, skipped, failed states", "vacation mode", "reminders", "growth views"],
    action: "Measure how quickly you return after a miss."
  },
  {
    title: "How to Build a Reading Habit in 21 Days",
    slug: "reading-habit-in-21-days",
    category: "Routine Guides",
    primaryKeyword: "reading habit tracker",
    secondaryKeywords: ["read 20 pages", "daily reading routine", "habit tracker app"],
    persona: "Students",
    excerpt: "A reading habit works best when the first version is short, specific, and visible.",
    problem: "Many reading goals fail because users start with vague intentions like read more instead of a repeatable action.",
    framework: ["Start with five minutes", "Track pages or minutes", "Choose a cue", "Review streak and mood"],
    northstar: ["Reading Habit journey", "counter habits", "reminders", "progress analytics", "widgets"],
    action: "Put a book near your evening cue and track five minutes."
  },
  {
    title: "Meditation Habit Tracker: Start With Two Minutes",
    slug: "meditation-habit-tracker-two-minutes",
    category: "Mood",
    primaryKeyword: "meditation habit tracker",
    secondaryKeywords: ["mindfulness habit tracker", "mood journal", "breathing habit"],
    persona: "Mindfulness Beginners",
    excerpt: "Meditation becomes easier to repeat when the first goal is showing up, not mastering stillness.",
    problem: "Mindfulness can feel abstract, which makes it easy to skip when the day is noisy.",
    framework: ["Start with two minutes", "Use a simple cue", "Log mood after", "Increase only when it feels repeatable"],
    northstar: ["Mindfulness Starter journey", "mood check-ins", "gratitude templates", "evening reflection"],
    action: "Track two minutes of stillness for a week before changing the target."
  },
  {
    title: "Water Habit Tracker: How to Make Hydration Visible",
    slug: "water-habit-tracker",
    category: "Fitness",
    primaryKeyword: "water tracker habit",
    secondaryKeywords: ["counter habits", "daily habit tracker", "health habit tracker"],
    persona: "Fitness Beginners",
    excerpt: "Hydration is a simple counter habit that shows why measurable habits need more than yes or no.",
    problem: "Some habits are not binary. Drinking one glass and eight glasses are different data points.",
    framework: ["Choose a realistic target", "Use counters", "Attach water to meals", "Review the pattern"],
    northstar: ["counter habits", "Drink Water template", "Today progress", "widgets", "analytics"],
    action: "Track glasses for seven days before raising the target."
  },
  {
    title: "No Social Media Habit: A Gentle Replacement Plan",
    slug: "no-social-media-habit",
    category: "Digital Detox",
    primaryKeyword: "no social media habit",
    secondaryKeywords: ["digital detox plan", "reduce phone use", "screen time habit"],
    persona: "Digital Detox Users",
    excerpt: "A no-social-media habit works better when it includes a replacement behavior.",
    problem: "Removing social media without choosing what comes next can leave an empty loop that pulls users back.",
    framework: ["Name the trigger", "Choose the replacement", "Track the replacement", "Review mood and attention"],
    northstar: ["No Social Media template", "Digital Detox journey", "Reading Habit", "Deep Work Block", "mood analytics"],
    action: "For one common scrolling window, replace the app with a two-minute offline action."
  },
  {
    title: "Evening Reflection: The Habit That Makes Tomorrow Easier",
    slug: "evening-reflection-habit",
    category: "Routine Guides",
    primaryKeyword: "evening routine tracker",
    secondaryKeywords: ["evening reflection", "daily routine tracker", "mood journal"],
    persona: "Busy Professionals",
    excerpt: "A short evening check-in can close the day and make tomorrow's routine easier to restart.",
    problem: "Without a closing habit, the day can end with scattered intentions and no useful feedback.",
    framework: ["Review what happened", "Log mood", "Write one note", "Choose tomorrow's first action"],
    northstar: ["evening reflection notifications", "notes", "mood check-ins", "weekly reports"],
    action: "Spend two minutes each evening naming what helped and what slipped."
  },
  {
    title: "How to Use a Habit Widget to Stay Consistent",
    slug: "habit-widget-stay-consistent",
    category: "Android",
    primaryKeyword: "habit tracker widget Android",
    secondaryKeywords: ["home screen habit widget", "Android habit tracker", "habit reminder"],
    persona: "Android Purists",
    excerpt: "A home screen widget can make the next habit visible before motivation disappears.",
    problem: "If logging a habit requires opening an app, finding the right screen, and thinking too much, the check-in loses to friction.",
    framework: ["Place the widget near the cue", "Track only today's actions", "Keep targets simple", "Review the week in the app"],
    northstar: ["home screen widget", "Today screen", "quick completion", "notification actions", "reminders"],
    action: "Put your highest-value habit on the home screen for one week."
  }
];

function frontmatter(topic, index) {
  const date = new Date(Date.UTC(2026, 5, 13 - index));
  const hero = heroImages[index % heroImages.length];
  return `---\ntitle: "${topic.title}"\ndescription: "${topic.excerpt}"\ndate: "${date.toISOString().slice(0, 10)}"\ncategory: "${topic.category}"\ntags: ${JSON.stringify([topic.primaryKeyword, ...topic.secondaryKeywords])}\nprimaryKeyword: "${topic.primaryKeyword}"\nsecondaryKeywords: ${JSON.stringify(topic.secondaryKeywords)}\npersona: "${topic.persona}"\nheroImage: "${hero}"\nexcerpt: "${topic.excerpt}"\ndraft: false\n---\n`;
}

function article(topic) {
  const frameworkBullets = topic.framework.map((item) => `- **${item}:** Make this concrete enough that you can do it on an ordinary day, not only on a perfect one.`).join("\n");
  const northstarBullets = topic.northstar.map((item) => `- ${item}`).join("\n");

  return `
${topic.problem}

The better question is not "How do I become a perfect person?" It is "What system makes the next useful action easier to repeat?" A good habit tracker should lower friction, add context, and help you return after normal interruptions.

## The Real-Life Habit Framework

Use this simple framework before adding more goals:

${frameworkBullets}

This approach keeps the habit small enough to survive busy weeks. It also gives you better data. A skipped day, a low-energy day, and a forgotten reminder are different problems, so they should not all be treated as the same failure.

## How NorthStar Supports This

NorthStar is an Android habit tracker built for routines that happen in real life. Depending on the habit, you can use:

${northstarBullets}

The goal is not to make the app the center of your life. The goal is to make the routine visible at the moment you need it, then give you enough feedback to keep improving.

## A Small Way To Start Today

${topic.action}

Keep the first version almost too easy. If the habit is reading, start with five minutes. If it is fitness, start with a walk or a short stretch. If it is digital detox, start with one phone-free meal. Once the habit is repeatable, you can make it larger.

## What To Review After Seven Days

After one week, ask three questions:

1. Did the habit fit my real schedule?
2. Which cue made it easiest to remember?
3. What should become smaller, clearer, or more visible next week?

If you use NorthStar, review your streaks, notes, mood context, and analytics as information. A missed day is not a verdict. It is a signal that the system needs a better way back.

NorthStar is a private Android habit tracker for daily routines, streaks, mood insights, reminders, widgets, templates, guided journeys, and identity-based growth. It has no ads and no required account for core habit tracking.

[Download NorthStar on Google Play](https://play.google.com/store/apps/details?id=com.sanjeev.northstar&pcampaignid=web_share) and start with one habit today.
`;
}

await mkdir(outDir, { recursive: true });

await Promise.all(
  topics.map((topic, index) => {
    const file = path.join(outDir, `${topic.slug}.md`);
    return writeFile(file, `${frontmatter(topic, index)}${article(topic)}`, "utf8");
  })
);

console.log(`Wrote ${topics.length} blog posts to ${outDir}`);

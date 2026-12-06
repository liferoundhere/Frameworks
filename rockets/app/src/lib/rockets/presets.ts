import type {
  ResponsibilityStatus,
  RocketsFieldMeta,
  RocketsResponsibility,
  TermType,
} from "./types.ts";

export const ROCKETS_META: RocketsFieldMeta[] = [
  {
    letter: "R",
    name: "Responsibility",
    shortName: "Job & Outcome",
    question: "What job should your agent own, and what outcome do you want?",
    ruleOfThumb: "Hand off a recurring job, not a one-off task.",
  },
  {
    letter: "O",
    name: "Operations & Scope",
    shortName: "Sources & Limits",
    question:
      "Where should it look? What can it do on its own, and what needs your approval?",
    ruleOfThumb:
      "If your agent can't be right close to 100% of the time, it should ask before acting.",
  },
  {
    letter: "C",
    name: "Cadence & Triggers",
    shortName: "When It Runs",
    question: "What event or schedule starts a run? Include the time zone.",
    ruleOfThumb: "Always name an explicit IANA time zone alongside schedules.",
  },
  {
    letter: "K",
    name: "Key Result",
    shortName: "Quality & Checks",
    question: "What does good work look like? How will your agent verify its own work?",
    ruleOfThumb: "Every human correction becomes a permanent rule in Key Result.",
  },
  {
    letter: "E",
    name: "Engagement",
    shortName: "Alerts & Silence",
    question: "When and where should your agent notify you? When should it stay quiet?",
    ruleOfThumb:
      "Most runs should do nothing. Text/SMS is for emergencies only.",
  },
  {
    letter: "T",
    name: "Term",
    shortName: "Lifespan & Review",
    question: "When should this stop or come up for review? Temporary or ongoing?",
    ruleOfThumb:
      "Review every Friday until it reaches a steady rhythm, then relax.",
  },
  {
    letter: "S",
    name: "Status",
    shortName: "Lifecycle & Proof",
    question:
      "Start with Proposed. Track Active, Blocked, Paused, or Done + check link and last verified run.",
    ruleOfThumb:
      "Only mark Active after a run you checked. Pause instead of deleting.",
  },
];

export const STATUS_OPTIONS: ResponsibilityStatus[] = [
  "Proposed",
  "Active",
  "Blocked",
  "Paused",
  "Done",
];

export const COMMON_TIMEZONES: string[] = [
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "UTC",
  "Europe/London",
  "Europe/Berlin",
  "Asia/Tokyo",
  "Australia/Sydney",
];

export const COMMON_SOURCES: string[] = [
  "Slack",
  "Gmail",
  "Notion",
  "ClickUp",
  "GitHub",
  "Google Calendar",
  "Google Drive",
  "Linear",
  "Stripe",
  "CRM",
  "YouTube",
];

export const COMMON_PROHIBITIONS: string[] = [
  "Never send external messages without approval",
  "Never change permissions or delete files",
  "Never publish or merge without human sign-off",
  "Never commit to dates, spend, or offers",
];

export const PRESET_CATEGORIES: string[] = [
  "All",
  "My Setup",
  "Content Creators",
  "Founders and Operators",
  "Marketing and Sales",
  "Engineering",
  "Personal",
];

interface RawPreset {
  id: string;
  category: string;
  role: string;
  responsibility: string;
  operationsSummary: string;
  sources: string[];
  autonomousActions: string[];
  approvalActions: string[];
  prohibitedActions: string[];
  cadenceSummary: string;
  timezone: string;
  keyResult: string;
  verificationMethod: string;
  engagementSummary: string;
  routineChannel: string;
  urgentChannel: string;
  stayQuietWhen: string;
  term: string;
  termType: TermType;
  reviewCadence: string;
}

const RAW_PRESETS: RawPreset[] = [
  {
    id: "riley-keep-editor-unblocked",
    category: "My Setup",
    role: "Riley",
    responsibility: "Keep my editor unblocked",
    operationsSummary:
      "Check every editor handoff for missing access, footage, briefs or instructions across Slack, Gmail, Notion (Scripts) and ClickUp (Deals). Spin up a Codex session to open each shared doc in an incognito browser and confirm it really opens. Fix a blocker directly when it can. Alert Riley; never change permissions or contact anyone else without instruction.",
    sources: ["Slack", "Gmail", "Notion (Scripts)", "ClickUp (Deals)"],
    autonomousActions: [
      "Test shared doc links in an incognito browser via Codex session",
      "Fix a blocker directly when safe and possible",
    ],
    approvalActions: ["Contact teammates or external partners"],
    prohibitedActions: [
      "Never change permissions without instruction",
      "Never contact anyone else without instruction",
    ],
    cadenceSummary: "Every 30 minutes, including overnight.",
    timezone: "America/New_York",
    keyResult:
      "Each blocker has a clear action, an owner and a source link. Reminders keep coming until Riley or later evidence confirms it's resolved.",
    verificationMethod:
      "Open each shared doc link in an incognito browser session to confirm real access before clearing.",
    engagementSummary:
      "Urgent alert in the main dot thread and over text: the missing item, the action and the link. Repeat unresolved blockers. Stay quiet when everything is clear.",
    routineChannel: "Main agent thread",
    urgentChannel: "SMS / Text (emergencies only)",
    stayQuietWhen: "Everything is clear and no editor blockers exist.",
    term: "Ongoing",
    termType: "ongoing",
    reviewCadence: "Every Friday",
  },
  {
    id: "riley-track-v2-work-trial",
    category: "My Setup",
    role: "Riley",
    responsibility: "Track the v2.video work trial",
    operationsSummary:
      "Read the trial developer's updates in Slack #devteam and the GitHub commits, PRs and issues in the video-versions repo. Update the trial-progress page and keep any edits Riley made. No code changes, outreach or hiring decisions.",
    sources: ["Slack #devteam", "GitHub (video-versions repo)", "Trial progress page"],
    autonomousActions: [
      "Update the trial-progress page while preserving existing human edits",
    ],
    approvalActions: ["Final trial evaluation and sign-off"],
    prohibitedActions: [
      "No code changes",
      "No outreach",
      "No hiring decisions",
    ],
    cadenceSummary: "Twice daily, 9 AM and 7 PM.",
    timezone: "America/New_York",
    keyResult:
      "Every goal, deliverable, blocker and next step links to its source. Progress is compared against the original prototype so old features don't count as new work. It's clear what was reported, what was checked in the code, what was tested and what Riley approved.",
    verificationMethod:
      "Diff reported progress against commits/PRs and the original prototype baseline.",
    engagementSummary:
      "Message in the main ChatGPT thread with the page link for real progress, blockers that need Riley, or the final review. Otherwise update quietly. Report any access gaps.",
    routineChannel: "Main agent thread",
    urgentChannel: "None",
    stayQuietWhen: "Routine progress with no material milestone, blocker, or access gap.",
    term: "Until Jan 1",
    termType: "fixed_date",
    reviewCadence: "Weekly until trial ends",
  },
  {
    id: "riley-make-youtube-clips",
    category: "My Setup",
    role: "Riley",
    responsibility: "Make clips of every new YouTube video",
    operationsSummary:
      "Check YouTube for new uploads. For each new video, make 5 to 7 vertical clips, using the Tella MCP for footage and any video editing tools. No approval needed to make clips. Before editing, confirm MacBook and Tella access; if blocked, log the video URL as pending and check for existing clips before retrying.",
    sources: ["YouTube", "Tella MCP", "MacBook editing tools"],
    autonomousActions: [
      "Generate 5 to 7 vertical clips per new video",
      "Log blocked video URLs as pending and verify existing clips before retrying",
    ],
    approvalActions: ["Publishing clips to social channels"],
    prohibitedActions: ["Never publish clips automatically without review"],
    cadenceSummary:
      "Every day at 6 PM, including weekends. Every Friday, review the week's clips with Riley and refine this row.",
    timezone: "America/New_York",
    keyResult:
      "High-quality short-form clips that look like Riley's other clips and that he'd want to post: strong hook, no word gaps, good pacing, clean captions, framing and audio. Use the clip Riley liked as the reference and apply Friday's feedback to the next batch.",
    verificationMethod:
      "Compare pacing, hooks, captions, framing, and audio against the approved reference clip.",
    engagementSummary: "Message in ChatGPT with every clip's v2.video link.",
    routineChannel: "Main agent thread",
    urgentChannel: "None",
    stayQuietWhen: "No new YouTube upload was published since the last check.",
    term: "Ongoing, review Fridays until it's in a rhythm",
    termType: "ongoing",
    reviewCadence: "Every Friday until in a rhythm",
  },
  {
    id: "creator-promised-links",
    category: "Content Creators",
    role: "Creator",
    responsibility:
      "Make sure every link I promise on camera is in the description",
    operationsSummary:
      "Read the transcript of each new upload and its description. Find every “link in the description” moment and match it to a working link. May draft the missing links and a new description. Never edits the live description without approval.",
    sources: ["YouTube upload transcript", "YouTube video description"],
    autonomousActions: [
      "Audit transcript for promised links",
      "Draft missing links and updated description",
    ],
    approvalActions: ["Updating the live YouTube description"],
    prohibitedActions: ["Never edit the live description without approval"],
    cadenceSummary: "Within 1 hour of each new upload.",
    timezone: "America/New_York",
    keyResult:
      "Every promise on camera has a matching link that opens in an incognito browser. Zero broken or missing links.",
    verificationMethod:
      "Test every link in an incognito browser to confirm HTTP 200 and expected destination.",
    engagementSummary:
      "One message with the missing links and a ready-to-paste description. Silent when everything checks out.",
    routineChannel: "Main agent thread",
    urgentChannel: "None",
    stayQuietWhen: "All promised links are present and open cleanly.",
    term: "Ongoing",
    termType: "ongoing",
    reviewCadence: "Monthly",
  },
  {
    id: "creator-sponsor-deliverables",
    category: "Content Creators",
    role: "Creator",
    responsibility: "Keep every sponsor deliverable on time",
    operationsSummary:
      "Read sponsor email threads, contracts and the deal tracker. May update the tracker and draft replies. Never sends anything to a brand and never agrees to dates.",
    sources: ["Gmail (sponsor threads)", "Contracts", "Deal tracker"],
    autonomousActions: ["Update deal tracker", "Draft sponsor replies"],
    approvalActions: ["Sending replies or confirming dates with brands"],
    prohibitedActions: [
      "Never send anything to a brand",
      "Never agree to dates on my behalf",
    ],
    cadenceSummary:
      "Weekdays 9 AM, plus any new email from a sponsor's domain.",
    timezone: "America/New_York",
    keyResult:
      "Every deliverable has a due date, owner, status and source link. Nothing goes past due without a warning 48 hours earlier.",
    verificationMethod:
      "Cross-check tracker dates against signed contract clauses and latest email thread.",
    engagementSummary:
      "Monday summary in the main thread. Text only when something is due within 24 hours and isn't ready.",
    routineChannel: "Main agent thread (Monday summary)",
    urgentChannel: "SMS / Text (due within 24h and not ready)",
    stayQuietWhen: "No sponsor email changes and no deliverable due within 48 hours.",
    term: "Ongoing, review quarterly",
    termType: "ongoing",
    reviewCadence: "Quarterly",
  },
  {
    id: "creator-triage-comments",
    category: "Content Creators",
    role: "Creator",
    responsibility: "Triage comments on my newest videos",
    operationsSummary:
      "Read comments on the last 3 uploads. May hide obvious spam and log good video ideas to a sheet. Drafts replies to real questions; never replies publicly on its own.",
    sources: ["YouTube comments (last 3 uploads)", "Video ideas sheet"],
    autonomousActions: [
      "Hide obvious spam comments",
      "Log strong video ideas to sheet with comment link",
      "Draft replies to top questions",
    ],
    approvalActions: ["Posting public comment replies"],
    prohibitedActions: ["Never reply publicly on its own"],
    cadenceSummary:
      "Twice a day for the first 72 hours after upload, then daily.",
    timezone: "America/New_York",
    keyResult:
      "Spam gone within 12 hours. The top 10 questions have draft replies. New ideas are logged with the comment link.",
    verificationMethod:
      "Verify each logged idea includes direct comment permalink and top 10 questions have drafts.",
    engagementSummary:
      "Daily digest in the main thread. Stays quiet if there are fewer than 5 new comments.",
    routineChannel: "Main agent thread (daily digest)",
    urgentChannel: "None",
    stayQuietWhen: "Fewer than 5 new comments since the previous run.",
    term: "7 days per video",
    termType: "fixed_duration",
    reviewCadence: "Monthly",
  },
  {
    id: "creator-competitor-breakouts",
    category: "Content Creators",
    role: "Creator",
    responsibility: "Watch competitors for breakout videos",
    operationsSummary:
      "Track a list of 15 channels. Log new uploads with title, thumbnail, views and views vs. the channel's median. Research only; no outreach.",
    sources: ["15 competitor YouTube channels", "Competitor tracker sheet"],
    autonomousActions: ["Log uploads and compute views vs. channel median"],
    approvalActions: [],
    prohibitedActions: ["Research only; no outreach"],
    cadenceSummary:
      "Daily at 7 AM. Trigger: any video doing 3x its channel's median in 48 hours.",
    timezone: "America/New_York",
    keyResult:
      "Each outlier is logged with a link and one sentence on why it worked, plus an idea for my channel.",
    verificationMethod:
      "Confirm view ratio calculation against the channel's trailing median views.",
    engagementSummary:
      "Friday roundup. Instant message only for an outlier in my exact niche.",
    routineChannel: "Main agent thread (Friday roundup)",
    urgentChannel: "Main agent thread (instant alert for exact-niche outlier)",
    stayQuietWhen: "No 3x outlier detected outside Friday's roundup.",
    term: "Ongoing, review monthly",
    termType: "ongoing",
    reviewCadence: "Monthly",
  },
  {
    id: "creator-podcast-publish-kit",
    category: "Content Creators",
    role: "Creator",
    responsibility: "Turn every podcast episode into a publish kit",
    operationsSummary:
      "Read the episode transcript and raw files. May draft titles, a description with timestamps, 3 thumbnail concepts and 5 clip picks. Publishing needs approval.",
    sources: ["Recordings folder", "Episode transcript", "Raw audio/video files"],
    autonomousActions: [
      "Draft titles, timestamped description, 3 thumbnail concepts, and 5 clip picks",
    ],
    approvalActions: ["Publishing the episode or assets"],
    prohibitedActions: ["Never publish without explicit approval"],
    cadenceSummary: "When a new episode lands in the recordings folder.",
    timezone: "America/New_York",
    keyResult:
      "Kit is ready within 3 hours. Timestamps match the real audio. Every quote is word for word.",
    verificationMethod:
      "Verify every quote verbatim against transcript and confirm timestamps align to audio.",
    engagementSummary: "One message with the kit link when it's ready.",
    routineChannel: "Main agent thread",
    urgentChannel: "None",
    stayQuietWhen: "No new episode files have arrived.",
    term: "Ongoing",
    termType: "ongoing",
    reviewCadence: "Monthly",
  },
  {
    id: "founder-investor-update",
    category: "Founders and Operators",
    role: "Founder",
    responsibility: "Draft the monthly investor update",
    operationsSummary:
      "Pull numbers from Stripe, product analytics and the issue tracker, plus last month's update. Drafts in a doc. Never sends.",
    sources: ["Stripe", "Product analytics", "Issue tracker", "Last month's update"],
    autonomousActions: ["Compile metrics and draft investor update doc"],
    approvalActions: ["Sending the update to investors"],
    prohibitedActions: ["Never send emails to investors"],
    cadenceSummary: "The 25th of every month at 9 AM.",
    timezone: "America/New_York",
    keyResult:
      "Draft has revenue, burn, runway, top 3 wins, top 3 problems and clear asks. Every number links to its source.",
    verificationMethod:
      "Verify every financial and usage figure links back to its dashboard or export.",
    engagementSummary: "Message with the doc link on the 25th.",
    routineChannel: "Main agent thread",
    urgentChannel: "None",
    stayQuietWhen: "Outside the 25th monthly run unless a data source is inaccessible.",
    term: "Until the next round closes",
    termType: "milestone",
    reviewCadence: "Monthly",
  },
  {
    id: "founder-catch-churn",
    category: "Founders and Operators",
    role: "Founder",
    responsibility: "Catch customers before they churn",
    operationsSummary:
      "Read billing, support tickets and usage data (read-only). May tag accounts in the CRM and draft a save plan. Never contacts customers.",
    sources: ["Billing (read-only)", "Support tickets", "Usage analytics", "CRM"],
    autonomousActions: ["Tag at-risk accounts in CRM", "Draft save plan"],
    approvalActions: ["Customer outreach or discount offers"],
    prohibitedActions: ["Never contact customers directly"],
    cadenceSummary:
      "Daily 8 AM. Triggers: failed payment, usage down 40% week over week, or an angry ticket.",
    timezone: "America/New_York",
    keyResult:
      "Every flagged account has the reason, the revenue at risk and one suggested next step.",
    verificationMethod:
      "Confirm billing status, MRR amount, and ticket links before flagging.",
    engagementSummary:
      "Slack DM for accounts over $500/mo. Everything else in a daily digest.",
    routineChannel: "Daily digest (Main thread)",
    urgentChannel: "Slack DM (accounts over $500/mo)",
    stayQuietWhen: "No account meets a churn risk trigger.",
    term: "Ongoing",
    termType: "ongoing",
    reviewCadence: "Monthly",
  },
  {
    id: "founder-hiring-pipeline",
    category: "Founders and Operators",
    role: "Founder",
    responsibility: "Keep the hiring pipeline moving",
    operationsSummary:
      "Read the applicant tracker, calendar and email. May schedule interviews from approved time slots. Never rejects or makes offers.",
    sources: ["Applicant tracker (ATS)", "Calendar", "Email"],
    autonomousActions: ["Schedule interviews from pre-approved time slots"],
    approvalActions: ["Candidate rejections", "Extending offers"],
    prohibitedActions: ["Never reject candidates", "Never make offers"],
    cadenceSummary: "Every 2 hours on weekdays.",
    timezone: "America/New_York",
    keyResult: "No candidate waits more than 48 hours for a next step.",
    verificationMethod:
      "Audit timestamp of last candidate touchpoint across all active stages.",
    engagementSummary: "End-of-day list of who's stuck and why.",
    routineChannel: "Main agent thread (end-of-day summary)",
    urgentChannel: "None",
    stayQuietWhen: "All active candidates have a scheduled next step under 48 hours.",
    term: "Until the role is filled",
    termType: "milestone",
    reviewCadence: "Weekly",
  },
  {
    id: "operator-audit-software-spend",
    category: "Founders and Operators",
    role: "Operator",
    responsibility: "Audit our software spend",
    operationsSummary:
      "Read card statements and billing emails. May build a list and draft cancellation emails. Cancels nothing.",
    sources: ["Card statements", "Billing inbox"],
    autonomousActions: [
      "Compile recurring spend list",
      "Flag unused seats and duplicates",
      "Draft cancellation emails",
    ],
    approvalActions: ["Canceling subscriptions or sending vendor emails"],
    prohibitedActions: ["Cancel nothing on its own"],
    cadenceSummary: "1st of every month at 9 AM.",
    timezone: "America/New_York",
    keyResult:
      "Every recurring charge is listed with owner, cost and last-used date. Unused seats and duplicates are flagged.",
    verificationMethod:
      "Reconcile total monthly SaaS sum against statement line items.",
    engagementSummary: "One message with the list and the savings total.",
    routineChannel: "Main agent thread",
    urgentChannel: "None",
    stayQuietWhen: "Outside the 1st-of-month audit.",
    term: "Ongoing",
    termType: "ongoing",
    reviewCadence: "Quarterly",
  },
  {
    id: "operator-chase-unpaid-invoices",
    category: "Founders and Operators",
    role: "Operator",
    responsibility: "Chase unpaid invoices",
    operationsSummary:
      "Read invoicing and the payments inbox. May send pre-approved, polite reminder templates. Anything else needs approval.",
    sources: ["Invoicing platform", "Payments inbox"],
    autonomousActions: ["Send pre-approved polite reminder templates"],
    approvalActions: ["Custom escalations, late fees, or pausing service"],
    prohibitedActions: [
      "Never deviate from pre-approved templates without approval",
    ],
    cadenceSummary: "Daily 9 AM. Trigger: an invoice 7 days past due.",
    timezone: "America/New_York",
    keyResult:
      "Every overdue invoice has had a reminder and has a next step. Days-to-paid trends down.",
    verificationMethod:
      "Confirm payment inbox has no unrecorded wire/check before sending any reminder.",
    engagementSummary:
      "Weekly summary. Message right away for anything over $5K and 30 days late.",
    routineChannel: "Main agent thread (weekly summary)",
    urgentChannel: "Main agent thread (instant for >$5K and 30 days late)",
    stayQuietWhen: "No invoice is >$5K & 30 days overdue outside the weekly summary.",
    term: "Ongoing",
    termType: "ongoing",
    reviewCadence: "Monthly",
  },
  {
    id: "marketing-monday-performance-report",
    category: "Marketing and Sales",
    role: "Marketing",
    responsibility: "Own the Monday performance report",
    operationsSummary:
      "Read analytics, ad accounts and the email platform (read-only). Writes one page.",
    sources: ["Analytics", "Ad accounts (read-only)", "Email platform (read-only)"],
    autonomousActions: ["Draft one-page weekly performance report"],
    approvalActions: ["Sharing externally or modifying ad campaigns"],
    prohibitedActions: ["Read-only access; never modify campaigns or budgets"],
    cadenceSummary: "Mondays at 8 AM.",
    timezone: "America/New_York",
    keyResult:
      "Week over week numbers plus 3 insights, each with a number and a source.",
    verificationMethod:
      "Verify week-over-week deltas and attach direct dashboard link to each insight.",
    engagementSummary: "Draft report to the team channel for review.",
    routineChannel: "Slack #marketing (team channel)",
    urgentChannel: "None",
    stayQuietWhen: "Outside Monday 8 AM delivery unless data connectors fail.",
    term: "Ongoing",
    termType: "ongoing",
    reviewCadence: "Monthly",
  },
  {
    id: "marketing-launch-day-monitoring",
    category: "Marketing and Sales",
    role: "Marketing",
    responsibility: "Run launch-day monitoring",
    operationsSummary:
      "Watch X, Reddit, Hacker News and Product Hunt for mentions. Logs everything and drafts replies. Never posts.",
    sources: ["X", "Reddit", "Hacker News", "Product Hunt"],
    autonomousActions: [
      "Log mentions with sentiment",
      "Draft reply options",
      "Route bug reports to engineering within 30 minutes",
    ],
    approvalActions: ["Posting public replies"],
    prohibitedActions: ["Never post publicly on its own"],
    cadenceSummary: "Every 15 minutes on launch day, then hourly for 3 days.",
    timezone: "America/New_York",
    keyResult:
      "Every mention logged with sentiment. Bug reports are routed to engineering within 30 minutes.",
    verificationMethod:
      "Deduplicate mention URLs and verify bug reports include reproduction link/context.",
    engagementSummary:
      "Launch channel for everything. Text only for a negative post going viral.",
    routineChannel: "Slack #launch",
    urgentChannel: "SMS / Text (negative post going viral only)",
    stayQuietWhen: "No new mentions since last check.",
    term: "72 hours, then stop",
    termType: "fixed_duration",
    reviewCadence: "Post-launch retrospective",
  },
  {
    id: "marketing-weekly-newsletter",
    category: "Marketing and Sales",
    role: "Marketing",
    responsibility: "Assemble the weekly newsletter draft",
    operationsSummary:
      "Read bookmarks, saved notes and last week's issue. Drafts in the newsletter editor. Never publishes.",
    sources: ["Bookmarks", "Saved notes", "Last week's issue", "Newsletter editor"],
    autonomousActions: ["Assemble full draft in the newsletter editor"],
    approvalActions: ["Scheduling or publishing the newsletter"],
    prohibitedActions: ["Never publish on its own"],
    cadenceSummary: "Thursdays at 2 PM.",
    timezone: "America/New_York",
    keyResult:
      "Draft in house voice. Every claim has a link, and every link is tested.",
    verificationMethod:
      "Open every link in the draft to verify it loads without 404/paywall errors.",
    engagementSummary: "Main thread with the draft link.",
    routineChannel: "Main agent thread",
    urgentChannel: "None",
    stayQuietWhen: "Outside Thursday 2 PM delivery unless bookmarks are empty.",
    term: "Ongoing",
    termType: "ongoing",
    reviewCadence: "Every Friday until voice is dialed in",
  },
  {
    id: "sales-no-deal-goes-quiet",
    category: "Marketing and Sales",
    role: "Sales",
    responsibility: "Make sure no deal goes quiet",
    operationsSummary:
      "Read the CRM and email. Drafts follow-ups. Sends only after approval.",
    sources: ["CRM", "Email"],
    autonomousActions: ["Identify stale deals", "Draft tailored follow-up emails"],
    approvalActions: ["Sending follow-up emails to prospects"],
    prohibitedActions: ["Never send emails without approval"],
    cadenceSummary: "Daily 8 AM. Trigger: no reply in 3 business days.",
    timezone: "America/New_York",
    keyResult: "Every open deal has a next step and a date.",
    verificationMethod:
      "Check both email threads and CRM notes so replied deals aren't falsely flagged.",
    engagementSummary: "Morning list of drafts ready to send.",
    routineChannel: "Main agent thread (morning list)",
    urgentChannel: "None",
    stayQuietWhen: "All open deals have recent activity or a scheduled next step.",
    term: "Ongoing",
    termType: "ongoing",
    reviewCadence: "Monthly",
  },
  {
    id: "sales-external-meeting-prep",
    category: "Marketing and Sales",
    role: "Sales",
    responsibility: "Prep me for every external meeting",
    operationsSummary:
      "Read the calendar, CRM history and the web. Writes a one-page brief.",
    sources: ["Calendar", "CRM history", "Web research"],
    autonomousActions: ["Research attendees and compile a one-page prep brief"],
    approvalActions: [],
    prohibitedActions: ["Read-only research; never email attendees or edit invites"],
    cadenceSummary: "60 minutes before any meeting with someone outside the company.",
    timezone: "America/New_York",
    keyResult:
      "Brief covers who they are, company news from the last 30 days, our last conversation and 3 good questions.",
    verificationMethod:
      "Confirm attendee domains are external and cite links for all recent company news.",
    engagementSummary: "Message 30 minutes before the meeting.",
    routineChannel: "Main agent thread (30 min before meeting)",
    urgentChannel: "None",
    stayQuietWhen: "No external meetings on the calendar.",
    term: "Ongoing",
    termType: "ongoing",
    reviewCadence: "Monthly",
  },
  {
    id: "engineering-triage-issues",
    category: "Engineering",
    role: "Engineer",
    responsibility: "Keep the issue tracker triaged",
    operationsSummary:
      "Read new GitHub issues and error alerts. May label, dedupe and try to reproduce in a Codex session. Never merges or closes customer issues.",
    sources: ["GitHub Issues", "Error monitoring alerts"],
    autonomousActions: [
      "Label and deduplicate issues",
      "Attempt reproduction in a Codex session",
    ],
    approvalActions: ["Merging fixes or closing customer-reported issues"],
    prohibitedActions: [
      "Never merge code",
      "Never close customer issues without approval",
    ],
    cadenceSummary: "On every new issue, plus an hourly error-spike check.",
    timezone: "UTC",
    keyResult:
      "Every new issue is labeled within 1 hour with repro steps or “can't reproduce”.",
    verificationMethod:
      "Attach exact repro command/log output or explain why reproduction failed.",
    engagementSummary:
      "Engineering channel. Text only for a production outage.",
    routineChannel: "Slack #engineering",
    urgentChannel: "SMS / Text (production outage only)",
    stayQuietWhen: "No new issues and error rates remain normal.",
    term: "Ongoing",
    termType: "ongoing",
    reviewCadence: "Every Friday",
  },
  {
    id: "engineering-patch-dependencies",
    category: "Engineering",
    role: "Engineer",
    responsibility: "Patch vulnerable dependencies",
    operationsSummary:
      "Read security advisories and dependency alerts. May open a branch and a PR with the upgrade and run tests. Never merges.",
    sources: ["Security advisories", "Dependabot / dependency alerts", "GitHub repo"],
    autonomousActions: [
      "Create branch and open upgrade PR",
      "Run automated test suite on the PR",
    ],
    approvalActions: ["Merging dependency PRs into main"],
    prohibitedActions: ["Never merge PRs"],
    cadenceSummary: "Daily 8 AM, plus right away for any critical advisory.",
    timezone: "UTC",
    keyResult:
      "A PR with passing tests, or a clear note on why tests fail.",
    verificationMethod:
      "Verify CI/test command exits 0 and paste exact failure summary if broken.",
    engagementSummary:
      "Engineering channel. Text for a critical issue in a production dependency.",
    routineChannel: "Slack #engineering",
    urgentChannel: "SMS / Text (critical production dependency advisory)",
    stayQuietWhen: "No new vulnerable dependencies detected.",
    term: "Ongoing",
    termType: "ongoing",
    reviewCadence: "Monthly",
  },
  {
    id: "engineering-release-notes",
    category: "Engineering",
    role: "Engineer",
    responsibility: "Write release notes",
    operationsSummary:
      "Read merged PRs since the last tag. Drafts customer-facing notes in plain language.",
    sources: ["GitHub merged PRs since last tag", "Docs repository"],
    autonomousActions: ["Draft customer-facing release notes"],
    approvalActions: ["Publishing the release notes or changelog"],
    prohibitedActions: ["Never publish release notes without review"],
    cadenceSummary: "When a new release tag is created.",
    timezone: "UTC",
    keyResult:
      "Every user-facing change is covered. No internal jargon. Links to docs where they exist.",
    verificationMethod:
      "Cross-check every merged PR since previous tag and verify doc links resolve.",
    engagementSummary: "Main thread with the draft.",
    routineChannel: "Main agent thread",
    urgentChannel: "None",
    stayQuietWhen: "No new release tag has been created.",
    term: "Ongoing",
    termType: "ongoing",
    reviewCadence: "Per release",
  },
  {
    id: "personal-inbox-zero",
    category: "Personal",
    role: "Personal",
    responsibility: "Run my inbox down to what needs me",
    operationsSummary:
      "Read email. May label, archive newsletters and receipts, and draft replies. Never sends or deletes.",
    sources: ["Email inbox"],
    autonomousActions: [
      "Apply labels",
      "Archive newsletters and receipts",
      "Draft replies for human-needed threads",
    ],
    approvalActions: ["Sending replies or deleting emails"],
    prohibitedActions: ["Never send emails", "Never delete emails"],
    cadenceSummary: "Hourly, 8 AM to 6 PM on weekdays.",
    timezone: "America/New_York",
    keyResult:
      "The inbox only holds things that need me, each with a draft ready.",
    verificationMethod:
      "Confirm zero non-receipt/non-newsletter personal threads were archived.",
    engagementSummary: "5 PM digest. Text only for VIPs marked urgent.",
    routineChannel: "Main agent thread (5 PM digest)",
    urgentChannel: "SMS / Text (VIPs marked urgent only)",
    stayQuietWhen: "No urgent VIP emails outside the 5 PM weekday digest.",
    term: "Ongoing, review in 2 weeks",
    termType: "ongoing",
    reviewCadence: "Review in 2 weeks",
  },
  {
    id: "personal-watch-trips",
    category: "Personal",
    role: "Personal",
    responsibility: "Watch my trips end to end",
    operationsSummary:
      "Read booking confirmations and the calendar. May add events and check in where allowed. Bookings and changes need approval.",
    sources: ["Email booking confirmations", "Google Calendar", "Airline status"],
    autonomousActions: ["Add travel events to calendar", "Check in where allowed"],
    approvalActions: ["New bookings, rebookings, or itinerary changes"],
    prohibitedActions: ["Never book, cancel, or pay for changes without approval"],
    cadenceSummary: "24 hours before each flight, plus any gate or time change.",
    timezone: "America/New_York",
    keyResult:
      "Every trip has flights, hotel and ground transport on the calendar. No missed check-ins.",
    verificationMethod:
      "Verify confirmation numbers, departure times, and time zones match bookings.",
    engagementSummary:
      "Text for gate changes and delays. Everything else in the main thread.",
    routineChannel: "Main agent thread",
    urgentChannel: "SMS / Text (gate changes and flight delays)",
    stayQuietWhen: "All flights are on time and calendar events are synced.",
    term: "Ends when the trip ends",
    termType: "milestone",
    reviewCadence: "After each trip",
  },
  {
    id: "personal-family-logistics",
    category: "Personal",
    role: "Personal",
    responsibility: "Keep family logistics on the calendar",
    operationsSummary:
      "Read school and activity emails. May add events and draft RSVPs.",
    sources: ["School emails", "Activity emails", "Shared family calendar"],
    autonomousActions: ["Add calendar events with reminders", "Draft RSVP replies"],
    approvalActions: ["Sending RSVPs or authorizing payments"],
    prohibitedActions: ["Never submit payments or send RSVPs without approval"],
    cadenceSummary: "Daily at 7 PM.",
    timezone: "America/New_York",
    keyResult:
      "Every date, form and payment deadline is on the shared calendar with a reminder.",
    verificationMethod:
      "Confirm event dates, times, locations, and deadline links match source email.",
    engagementSummary: "Evening digest only when something new came in.",
    routineChannel: "Main agent thread (evening digest)",
    urgentChannel: "None",
    stayQuietWhen: "Nothing new came in from school or activity senders.",
    term: "School year",
    termType: "fixed_date",
    reviewCadence: "Monthly",
  },
];

export const OFFICIAL_PRESETS: RocketsResponsibility[] = RAW_PRESETS.map((p) => ({
  ...p,
  status: "Proposed",
  checkLink: "",
  lastVerifiedRun: "",
  updatedAt: "2026-12-06T00:00:00.000Z",
}));

export function createBlankResponsibility(): RocketsResponsibility {
  return {
    id: `resp-${Date.now()}`,
    category: "Custom",
    role: "Operator",
    responsibility: "",
    operationsSummary: "",
    sources: [],
    autonomousActions: [],
    approvalActions: [],
    prohibitedActions: [],
    cadenceSummary: "",
    timezone: "America/New_York",
    keyResult: "",
    verificationMethod: "",
    engagementSummary: "",
    routineChannel: "Main agent thread",
    urgentChannel: "None",
    stayQuietWhen: "",
    term: "Ongoing",
    termType: "ongoing",
    reviewCadence: "Every Friday until in a rhythm",
    status: "Proposed",
    checkLink: "",
    lastVerifiedRun: "",
    updatedAt: new Date().toISOString(),
  };
}

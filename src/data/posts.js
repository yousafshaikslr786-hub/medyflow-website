// Blog post data.
// To add a new post, add a new object to this array — no CMS needed.
// `content` is an array of paragraphs (each rendered as its own <p>).

const posts = [
  {
    slug: "welcome-to-medyflow-ai",
    title: "Welcome to the MedYFlow AI Blog",
    excerpt:
      "Why we're building MedYFlow AI, and what we'll be sharing here — practical notes on patient recovery, missed follow-ups, and hospital operations.",
    date: "2026-09-16",
    author: "Yousaf Shaik",
    content: [
      "We're starting this blog to share what we're learning while building MedYFlow AI — an AI-powered Recovery Intelligence platform for hospitals.",
      "Most hospitals lose track of patients somewhere between a missed appointment and a follow-up that never happens. That gap costs hospitals revenue, and it costs patients continuity of care. It's the problem MedYFlow AI is built to close.",
      "Going forward, we'll use this space for practical, specific writing: how hospitals are using recovery intelligence day to day, what we're building next, and lessons from working closely with hospital teams. Not vague industry commentary — real notes from real work.",
      "If there's a topic on patient recovery, follow-up automation, or hospital operations you'd like us to cover, reach out at hello@medyflowai.com.",
    ],
  },
];

export default posts;

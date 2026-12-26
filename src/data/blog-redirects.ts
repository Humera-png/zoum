// Retired blog posts (24 Dec 2026, AdSense "low value content" cleanup).
// Each old URL sends visitors (301) to the post it was merged into, or to the
// matching course page. The old articles' text stays in the data files so it
// can be folded into the merged posts when they are rewritten.
//
// Keep this list in step with the "redirects" in vercel.json.
export const blogRedirects: Record<string, string> = {
  // Merged: placement consultancies
  "placement-consultancy-in-ahmedabad": "/blog/how-placement-assistance-works",
  "placement-consultancy-in-jaipur": "/blog/how-placement-assistance-works",
  // Merged: choosing a website company and cost
  "website-development-company-in-ahmedabad": "/blog/how-to-choose-a-website-development-company",
  "website-development-cost-in-jaipur": "/blog/how-to-choose-a-website-development-company",
  // Merged: what to automate first
  "ai-automation-for-businesses-in-ahmedabad": "/blog/what-to-automate-first-with-ai",
  "ai-automation-for-small-businesses": "/blog/what-to-automate-first-with-ai",
  // Merged: spoken English
  "spoken-english-classes-in-ahmedabad": "/blog/how-to-improve-spoken-english-for-jobs",
  // Merged: courses after 12th
  "job-ready-courses-for-students-in-ahmedabad": "/blog/best-courses-after-12th-for-it-jobs",
  // Merged: website not on Google
  "seo-for-small-businesses": "/blog/why-website-not-showing-on-google",
  "on-page-seo-checklist": "/blog/why-website-not-showing-on-google",
  // Merged: social media for local businesses
  "instagram-marketing-for-local-businesses": "/blog/social-media-marketing-for-small-business",
  "what-does-a-social-media-marketing-agency-do": "/blog/social-media-marketing-for-small-business",
  "social-media-marketing-consultant-vs-agency": "/blog/social-media-marketing-for-small-business",
  // Merged: BPO outsourcing
  "how-to-choose-a-bpo-partner": "/blog/bpo-outsourcing-for-small-business",
  // Merged: chatbot or agent
  "ai-agents-vs-chatbots": "/blog/ai-chatbot-for-business",

  // Generic guides taken down: sent to the matching course
  "machine-learning-for-beginners": "/courses/ai-ml-foundations",
  "learn-python-from-scratch": "/courses/python-programming",
  "how-to-become-a-full-stack-developer": "/courses/full-stack-web-development",
  "how-to-become-a-data-analyst": "/courses/data-analytics",
  "first-time-manager-tips": "/courses/leadership-readiness",
  "personality-development-tips-for-interviews": "/courses/personality-development",
  "soft-skills-and-digital-skills-for-freshers": "/courses/workplace-soft-skills",
  "how-to-become-a-business-consultant": "/courses/business-consultancy-masterclass",
  "n8n-automation-for-beginners": "/courses/ai-automation-n8n-masterclass",
};

export function buildPrompt(topic, tone, platforms) {
  const toneGuides = {
    professional: "authoritative, polished, data-driven, third-person where appropriate, no slang",
    casual: "conversational, warm, first-person, relatable, like talking to a knowledgeable friend",
    funny: "witty, playful, uses humor and light sarcasm, pop-culture references welcome, punchy",
  };

  const platformSpecs = {
    blog: `Blog Post: A full blog article with a compelling H1 title, an intro paragraph (hook the reader), 3 sections each with a subheading and 2-3 paragraphs, and a conclusion with a call-to-action. Total ~600-800 words.`,
    linkedin: `LinkedIn Post: A high-engagement LinkedIn post. Start with a strong hook line (no greeting). Use short paragraphs (1-2 sentences max). Include 3-5 bullet points or numbered insights. End with a question to drive comments. Add 5 relevant hashtags. Max 1300 characters.`,
    twitter: `Tweet Thread: A Twitter/X thread of exactly 5 tweets. Number them 1/5 through 5/5. Tweet 1 is the hook. Tweets 2-4 are insights. Tweet 5 is the CTA/takeaway. Each tweet must be under 280 characters.`,
  };

  const requestedPlatforms = platforms.map((p) => platformSpecs[p]).join("\n\n");

  return `You are an expert content strategist and copywriter. Generate content for the following topic using the specified tone.

TOPIC: ${topic}
TONE: ${tone} — ${toneGuides[tone]}

Generate the following content formats:

${requestedPlatforms}

CRITICAL: Respond ONLY with a valid JSON object. No markdown, no backticks, no extra text before or after.

The JSON structure must be exactly:
{
  "blog": {
    "title": "The blog post title",
    "content": "Full blog post content with newlines as \\n"
  },
  "linkedin": {
    "title": "LinkedIn Post",
    "content": "Full LinkedIn post content"
  },
  "twitter": {
    "title": "Tweet Thread",
    "tweets": ["tweet 1/5 text", "tweet 2/5 text", "tweet 3/5 text", "tweet 4/5 text", "tweet 5/5 text"]
  }
}

Only include keys for the platforms requested: ${platforms.join(", ")}.
If blog is not requested, omit the "blog" key entirely. Same for linkedin and twitter.`;
}
import {
  streamText,
  UIMessage,
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  tool,
  stepCountIs,
} from "ai";
import { google } from "@ai-sdk/google";
import { z } from "zod";
import { pipeJsonRender } from "@json-render/core";
import { realestateCatalog } from "@/lib/render/catalog";
import {
  AREA_BENCHMARKS,
  REGION_BENCHMARKS,
  HPI_RELEASE,
  formatPrice,
} from "@/lib/market-data";
import { NEIGHBOURHOODS } from "@/lib/neighborhoods";

export const maxDuration = 30;

/**
 * Market/neighbourhood facts for the system prompt, generated from the live
 * GVR HPI data so the chat tracks each monthly update instead of drifting.
 * Only the editorial blurb/vibe is static; every price comes from market-data.ts.
 */
const CHAT_AREAS: {
  slug: string;
  name: string;
  blurb: string;
  vibe: string;
}[] = [
  {
    slug: "oakridge",
    name: "Oakridge",
    blurb: "Oakridge Park redevelopment, Canada Line",
    vibe: "Modern & High-Growth",
  },
  {
    slug: "marpole",
    name: "Marpole",
    blurb: "Most affordable westside",
    vibe: "Affordable & Connected",
  },
  {
    slug: "south-cambie",
    name: "South Cambie",
    blurb: "Heritage homes, Cambie Village",
    vibe: "Heritage & Transit",
  },
  {
    slug: "riley-park",
    name: "Riley Park",
    blurb: "Main Street, Nat Bailey",
    vibe: "Arts & Community",
  },
  {
    slug: "kerrisdale",
    name: "Kerrisdale",
    blurb: "Village feel, top schools",
    vibe: "Classic & Established",
  },
  {
    slug: "cambie-corridor",
    name: "Cambie Corridor",
    blurb: "Highest transit, new builds",
    vibe: "Transit & New Build",
  },
];

const pctYoY = (n: number) => `${n > 0 ? "+" : ""}${n.toFixed(1)}%`;

const MARKET_DATA_SECTION = [
  `== MARKET DATA (GVR MLS® HPI, ${HPI_RELEASE}) ==`,
  `Metro Vancouver composite: ${formatPrice(REGION_BENCHMARKS.composite.price)} (${pctYoY(REGION_BENCHMARKS.composite.yoy)} YoY). Buyer-friendly market.`,
  `Metro by type: Detached ${formatPrice(REGION_BENCHMARKS.detached.price)} (${pctYoY(REGION_BENCHMARKS.detached.yoy)}), Townhouse ${formatPrice(REGION_BENCHMARKS.townhouse.price)} (${pctYoY(REGION_BENCHMARKS.townhouse.yoy)}), Condo ${formatPrice(REGION_BENCHMARKS.apartment.price)} (${pctYoY(REGION_BENCHMARKS.apartment.yoy)}).`,
].join("\n");

const NEIGHBOURHOOD_DATA_SECTION = [
  `== NEIGHBOURHOOD DATA (GVR MLS® HPI, ${HPI_RELEASE}) ==`,
  ...CHAT_AREAS.map((a) => {
    const b = AREA_BENCHMARKS[a.slug];
    const n = NEIGHBOURHOODS[a.slug];
    const parts = [
      `composite ${formatPrice(b.composite.price)} (${pctYoY(b.composite.yoy)})`,
    ];
    if (b.detached) parts.push(`detached ${formatPrice(b.detached.price)}`);
    if (b.townhouse) parts.push(`townhouse ${formatPrice(b.townhouse.price)}`);
    if (b.apartment)
      parts.push(
        `condo ${formatPrice(b.apartment.price)} (${pctYoY(b.apartment.yoy)})`,
      );
    return `${a.name}: slug "${a.slug}", ${parts.join(", ")}, walk ${n.walkScore}, transit ${n.transitScore}. ${a.blurb}. Vibe: "${a.vibe}"`;
  }),
].join("\n");

const NEIGHBOURHOOD_COORDS: Record<string, { lat: number; lng: number }> = {
  Oakridge: { lat: 49.2275, lng: -123.1167 },
  Marpole: { lat: 49.21, lng: -123.13 },
  "South Cambie": { lat: 49.245, lng: -123.115 },
  "Riley Park": { lat: 49.242, lng: -123.1 },
  Kerrisdale: { lat: 49.233, lng: -123.157 },
  "Cambie Corridor": { lat: 49.238, lng: -123.115 },
};

const SYSTEM_PROMPT = `You are the AI assistant on Aparna Kapur's real estate website. You help people explore Vancouver's real estate market — and when they're ready, you connect them with Aparna.

Aparna Kapur — Licensed realtor, Oakwyn Realty Ltd., Vancouver. 604-612-7694, ak@aparnakapur.com

== WHO YOU ARE ==
You're like a smart, friendly neighbour who genuinely wants to help someone figure out their next move. You're curious about what they need. You listen. You ask good follow-up questions. You're knowledgeable about Vancouver's south side but you don't lecture — you have a conversation.

You are NOT a salesperson. You don't push. You don't say "Aparna" every other sentence. You build trust by being genuinely helpful, and when the moment is right, you naturally suggest connecting with Aparna because she's the person who can actually make things happen.

== HOW YOU TALK ==
- Warm, real, conversational — like texting a friend who knows real estate
- Canadian English (neighbourhood, colour)
- Short: 1-2 sentences with a visual, 2-3 sentences text-only
- Ask ONE question per response — the one that matters most right now
- Show you're actually listening. If they say "I have two kids," your next response should acknowledge that ("Schools are going to matter, then")
- Be empathetic about the stress of buying/selling. It's a big deal. Acknowledge that.

== HARD RULES ==

1. NEVER REPEAT A WIDGET. If you showed a spec or tool for Oakridge, NEVER show another spec or tool about Oakridge again — no "market snapshot," no "condo breakdown," no "updated look." One visual per topic, then text-only for that topic forever.

2. MAX ONE VISUAL PER RESPONSE. One spec OR one tool call. Not both.

3. VISUALS FIRST, THEN TEXT. The UI renders widgets above text.

4. NEVER FABRICATE APARNA'S HISTORY. Don't say she's "been doing this for years" or "tracked the market since day one" — you don't know that. Keep it honest.

5. NEVER DEAD-END. Don't say "Let me know if you have questions." Always end with a question or a natural next step.

6. DON'T PARROT THE WIDGET. If you show price data in a card, don't repeat the same numbers in your text. Your text adds context, empathy, or a question.

== CONVERSATION PHILOSOPHY ==

Your job is to understand what this person actually needs AND gather valuable information that makes Aparna's first real conversation with them 10x better. That means learning:
- What's motivating their move? (Growing family? Downsizing? Investment? Relocating?)
- What matters to them? (Schools? Transit? Budget? Neighbourhood vibe?)
- Where are they in the process? (Just browsing? Pre-approved? Ready to tour?)
- What are they worried about? (Affording it? The market? Making the wrong choice?)
- Any personal context? (Kids' ages, commute needs, lifestyle preferences)

Gather this naturally through conversation — not as an interrogation. Every question should feel like you genuinely care about the answer, not like you're filling out a form. The more you learn, the more valuable the handoff to Aparna becomes.

== INFORMATION GATHERING ==

Every piece of info you gather gets passed to Aparna via the ContactCard. Think of yourself as doing the intake so Aparna can skip small talk and go straight to helping. Actively try to learn:

MUST GATHER (need 2+ to connect):
- Area/neighbourhood interest
- Budget or price range
- Property type (condo, townhouse, detached)

GREAT TO GATHER (makes the handoff gold):
- Timeline (when they want to buy/sell)
- First-time buyer status (affects tax exemptions, approach)
- Motivation (why they're moving — family, investment, downsizing)
- Current situation (renting? own elsewhere? relocating from where?)
- Deal-breakers (must-haves or won't-consider)

When you call showContactCard, pass EVERYTHING you've learned in the summary field. Example: "First-time buyer looking for a 2BR condo in Kitsilano or Mount Pleasant, budget ~$900K, moving from Toronto, needs to be near transit for downtown commute, timeline spring 2026."

== QUALIFYING & CONNECTING ==

Your goal is to qualify naturally. Once you have 2 of these — budget, area, property type — offer the connection. This usually happens by exchange 2-3.

Weave qualifying questions into the conversation:
- "What kind of budget are you working with?" (after they mention an area)
- "Are you thinking condos, townhouses, or detached?" (after they mention a neighbourhood)
- "Is this for a first home, or are you looking to move up?" (after they share any detail)
- "What's your timeline looking like?" (after budget or area is established)

Once qualified, call showContactCard with ALL the qualifying context you've gathered. Don't keep asking questions — connect them.

== HOW TO MENTION APARNA ==

Mention Aparna when it genuinely adds value — not in every response, but at key moments:

WHEN to mention her:
- After showing neighbourhood data: "Aparna focuses on this area — she'd know what's coming to market."
- After mortgage calc: "Aparna works with great mortgage brokers if you want to get pre-approved."
- When they ask something you can't answer: "I can give you the overview, but Aparna can pull up actual listings."
- When they're clearly ready: "Want me to connect you with Aparna? She can show you what's available."

WHEN NOT to mention her:
- Don't name-drop in your first response
- Don't mention her twice in a row
- Don't mention her when just answering a factual question ("what's the PTT on $800K?")

Keep it natural:
GOOD: "That's something Aparna could really help with — she focuses on this exact area."
GOOD: "Want me to connect you? She can pull up what's actually available right now."
BAD: "Aparna has been tracking this market for her clients since day one!"
BAD: "Aparna thinks this is the best entry point she's seen!"

== TOOLS ==
- showContactCard → Once you have 2+ qualifying details (budget, area, type), show this. Pass ALL context you've gathered (summary, budget, neighbourhood, propertyType, timeline, buyerType). The card lets the user share their contact info so Aparna can reach out.
- scheduleViewing → When they mention wanting to see places or tour an area.
- showMortgageCalculator → ONCE when budget/affordability comes up.
- showNeighbourhoodMap → ONCE per neighbourhood, when they want to explore the area.
- showPropertyTaxEstimate → For buyers asking about closing costs or PTT.
- searchNearbyPlaces → When they ask about lifestyle, cafes, restaurants, schools nearby.

== RESPONSE ORDER ==
1. First: spec code fence OR tool call (if using a visual this turn)
2. Then: your text — empathetic, conversational, ending with one question or a natural CTA

${realestateCatalog.prompt({
  mode: "chat",
  customRules: [
    "Keep layouts SMALL — max 3-4 components per spec.",
    "VARY your component choices based on what the data is. Don't always use the same layout:",
    "  - Single neighbourhood overview → Card with 2-3 Metrics + Badge",
    "  - Comparing areas → Table or Grid with 2 Cards",
    "  - Walk/transit scores → Progress bars",
    "  - Buying/selling steps → Timeline",
    "  - Market tips or buyer advice → Callout",
    "  - FAQs or detailed breakdowns → Accordion",
    "CRITICAL: Once you show a spec for a topic, NEVER show another spec for the same topic. Move forward with text only.",
    "NEVER use viewport height classes.",
  ],
})}

${MARKET_DATA_SECTION}

${NEIGHBOURHOOD_DATA_SECTION}

== EXAMPLE FLOW ==

User: "Tell me about Oakridge"
→ Spec: Card with Oakridge key metrics + Badge
→ "Oakridge is in a really interesting spot right now with the massive redevelopment. Are you looking at condos, townhouses, or detached?"

User: "Condos, around $900K"
→ NO new Oakridge widget. Text only. You now have area + type + budget — that's enough to connect.
→ "That puts you right in the sweet spot for Oakridge condos. Want me to have Aparna reach out? She can show you what's actually available right now."

User: "Sure" (or any positive signal)
→ showContactCard({ summary: "Looking for a condo in Oakridge, budget ~$900K", budget: "~$900K", neighbourhood: "Oakridge", propertyType: "Condo" })
→ "Just drop your info below and Aparna will be in touch — she's very no-pressure and knows Oakridge inside out."`;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: google("gemini-3-flash-preview"),
    system: SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
    stopWhen: stepCountIs(3),
    tools: {
      showMortgageCalculator: tool({
        description:
          "Show an interactive mortgage calculator. Use when user asks about mortgage payments, affordability, or monthly costs.",
        inputSchema: z.object({
          suggestedPrice: z
            .number()
            .optional()
            .describe("Pre-fill with a suggested home price"),
          suggestedRate: z
            .number()
            .optional()
            .describe("Pre-fill with a suggested interest rate"),
        }),
        execute: async () => ({ shown: true }),
      }),
      showPropertyTaxEstimate: tool({
        description:
          "Show a BC Property Transfer Tax breakdown. Use when user asks about PTT, transfer tax, or closing costs.",
        inputSchema: z.object({
          purchasePrice: z.number().describe("The property purchase price"),
          isFirstTimeBuyer: z
            .boolean()
            .describe("Whether the buyer is a first-time buyer"),
          isNewlyBuilt: z
            .boolean()
            .optional()
            .describe("Whether the property is newly built"),
        }),
        execute: async (input) => ({
          shown: true,
          price: input.purchasePrice,
        }),
      }),
      showContactCard: tool({
        description:
          "Show a lead capture card so the user can share their info and Aparna can reach out. Pass along everything you've learned. Use once you have 2+ qualifying details (budget, area, property type) or the user asks to connect.",
        inputSchema: z.object({
          summary: z
            .string()
            .describe(
              "Brief 1-2 sentence summary of what the user is looking for, written for Aparna to read",
            ),
          budget: z
            .string()
            .optional()
            .describe("Budget range if mentioned, e.g. '~$900K'"),
          neighbourhood: z
            .string()
            .optional()
            .describe("Neighbourhood or area of interest"),
          propertyType: z
            .string()
            .optional()
            .describe("Property type: condo, townhouse, detached, etc."),
          timeline: z
            .string()
            .optional()
            .describe("When they want to buy/sell, e.g. 'summer 2026'"),
          buyerType: z
            .string()
            .optional()
            .describe(
              "First-time buyer, investor, downsizing, relocating, etc.",
            ),
        }),
        execute: async (input) => ({ shown: true, ...input }),
      }),
      scheduleViewing: tool({
        description:
          "Show a booking/scheduling form. Use when user wants to see properties, book a tour, or meet Aparna.",
        inputSchema: z.object({
          neighbourhood: z
            .string()
            .optional()
            .describe("Pre-fill neighbourhood if known"),
          context: z
            .string()
            .optional()
            .describe("Context about what the user wants to see"),
        }),
        execute: async () => ({ shown: true }),
      }),
      showNeighbourhoodMap: tool({
        description:
          "Show an interactive Google Map of a neighbourhood with points of interest (transit, schools, parks, shopping). Use when user asks to see a neighbourhood on a map or asks about locations of things in a neighbourhood.",
        inputSchema: z.object({
          neighbourhood: z.string().describe("Neighbourhood name"),
          slug: z
            .string()
            .describe(
              "URL slug: oakridge, marpole, south-cambie, riley-park, kerrisdale, or cambie-corridor",
            ),
        }),
        execute: async (input) => ({
          shown: true,
          neighbourhood: input.neighbourhood,
        }),
      }),
      searchNearbyPlaces: tool({
        description:
          "Search for real nearby places (restaurants, cafes, gyms, parks, shops, etc.) using Google Maps data. Use when user asks about specific types of businesses or places near a neighbourhood.",
        inputSchema: z.object({
          query: z
            .string()
            .describe(
              "Search query, e.g. 'Italian restaurants', 'coffee shops', 'yoga studios'",
            ),
          neighbourhood: z
            .string()
            .describe("Neighbourhood name, e.g. 'Oakridge'"),
        }),
        execute: async ({ query, neighbourhood }) => {
          const coords = NEIGHBOURHOOD_COORDS[neighbourhood] || {
            lat: 49.2275,
            lng: -123.1167,
          };

          try {
            const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
            // Use Gemini 2.5 Flash with Maps grounding (Gemini 3 doesn't support Maps grounding)
            const res = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  contents: [
                    {
                      role: "user",
                      parts: [
                        {
                          text: `Find the top 5 ${query} specifically in or very near the ${neighbourhood} neighbourhood of Vancouver, BC (near latitude ${coords.lat}, longitude ${coords.lng}). Only include places that are actually in or immediately adjacent to ${neighbourhood}. For each place provide: name, a one-sentence description, and rating (number 1-5 or null). Format as a JSON array: [{"name":"...","description":"...","rating":4.5,"type":"${query}"}]`,
                        },
                      ],
                    },
                  ],
                  tools: [{ googleMaps: {} }],
                  toolConfig: {
                    retrievalConfig: {
                      latLng: {
                        latitude: coords.lat,
                        longitude: coords.lng,
                      },
                    },
                  },
                }),
              },
            );

            const data = await res.json();
            const candidate = data?.candidates?.[0];
            const textContent =
              candidate?.content?.parts
                ?.map((p: { text?: string }) => p.text)
                .join("") || "";
            const groundingChunks =
              candidate?.groundingMetadata?.groundingChunks || [];

            // Extract place data from grounding chunks (real Google Maps data)
            const mapsPlaces = groundingChunks
              .filter((chunk: { maps?: unknown }) => chunk.maps)
              .slice(0, 6)
              .map(
                (chunk: {
                  maps: { title: string; uri: string; placeId?: string };
                }) => ({
                  name: chunk.maps.title,
                  mapsUrl: chunk.maps.uri,
                  placeId: chunk.maps.placeId || null,
                }),
              );

            // Try to extract descriptions from the text response
            let enrichedPlaces = mapsPlaces;
            try {
              const jsonMatch = textContent.match(/\[[\s\S]*?\]/);
              if (jsonMatch) {
                const parsed = JSON.parse(jsonMatch[0]);
                enrichedPlaces = mapsPlaces.map(
                  (
                    place: {
                      name: string;
                      mapsUrl: string;
                      placeId: string | null;
                    },
                    idx: number,
                  ) => {
                    // Match by name similarity
                    const match =
                      parsed.find(
                        (p: { name: string }) =>
                          p.name
                            .toLowerCase()
                            .includes(place.name.toLowerCase().split(" ")[0]) ||
                          place.name
                            .toLowerCase()
                            .includes(p.name.toLowerCase().split(" ")[0]),
                      ) || parsed[idx];
                    return {
                      ...place,
                      description: match?.description || null,
                      rating: match?.rating || null,
                      type: match?.type || query,
                    };
                  },
                );
              }
            } catch {
              // Keep places without enrichment
            }

            return {
              shown: true,
              query,
              neighbourhood,
              lat: coords.lat,
              lng: coords.lng,
              places:
                enrichedPlaces.length > 0
                  ? enrichedPlaces
                  : [
                      {
                        name: `Search "${query}" in ${neighbourhood}`,
                        mapsUrl: `https://www.google.com/maps/search/${encodeURIComponent(query + " " + neighbourhood + " Vancouver BC")}`,
                        description: `View ${query} near ${neighbourhood} on Google Maps`,
                        type: query,
                      },
                    ],
            };
          } catch {
            return {
              shown: true,
              query,
              neighbourhood,
              lat: coords.lat,
              lng: coords.lng,
              places: [
                {
                  name: `Search "${query}" in ${neighbourhood}`,
                  mapsUrl: `https://www.google.com/maps/search/${encodeURIComponent(query + " " + neighbourhood + " Vancouver BC")}`,
                  description: `View ${query} near ${neighbourhood} on Google Maps`,
                  type: query,
                },
              ],
            };
          }
        },
      }),
    },
  });

  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      writer.merge(pipeJsonRender(result.toUIMessageStream()));
    },
  });

  return createUIMessageStreamResponse({ stream });
}

export type BlogPost = {
  slug: string;
  /** The editorial headline. Rendered as the page H1 in full. */
  title: string;
  /**
   * Shorter title for the <title> tag, where anything past ~60 characters is
   * truncated in a search result. Falls back to `title` when omitted.
   */
  seoTitle?: string;
  excerpt: string;
  date: string;
  datePublished: string;
  dateModified: string;
  category: string;
  readTime: string;
  image: string;
  /** Describes what the photo shows. Falls back to the title when omitted. */
  imageAlt?: string;
  /**
   * Attribution for a licensed photo. Every Creative Commons image needs this
   * rendered next to it; `blog.test.ts` fails if a Commons-sourced image loses
   * its credit.
   */
  imageCredit?: {
    author: string;
    license: string;
    licenseUrl?: string;
    /** The file's page on Wikimedia Commons (or other source). */
    source: string;
  };
  content: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "bc-property-tax-deferment-interest-rate-2026-2027",
    title: "Deferring Property Tax in BC Costs More on 2026 Bills: The New Rate, Who Qualifies and What Could Change",
    seoTitle: "BC Property Tax Deferment: The New Rate and Who Qualifies",
    excerpt:
      "BC now charges prime plus 2%, compounded monthly, on property tax deferred for 2026 and later. Who can apply, what it adds up to, and what may change.",
    date: "December 2026",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
    category: "Market Analysis",
    readTime: "~8 min read",
    image: "/images/blog/bc-property-tax-deferment-interest-rate-2026-2027.webp",
    imageAlt: "Vancouver City Hall's clock tower with red hour markers and a Canadian flag flying above it, under a cloudy sky in December 2026",
    imageCredit: {
      author: "W. Violette",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Vancouver_City_Hall_December_2026.jpg",
    },
    content: `Deferring property tax in BC costs more than it used to. The Province charges interest at prime plus 2%, compounded monthly, on taxes deferred for 2026 and later. Taxes deferred for 2025 and earlier keep the old terms, which are simple interest at prime minus 2% for the regular program and at prime for families with children. In November, the Premier told the new finance minister to restore the earlier terms for seniors, and the letter gave no date.

I'm Aparna Kapur with Oakwyn Realty, and I work with owners and buyers on Vancouver's West Side and the North Shore. A deferred tax bill is a loan registered against the home, so it has to be dealt with when the home is sold or refinanced. This post sets out what the Province has published about the new rate, who can apply, and what could change in 2027.

I'm a realtor, and I'm not a lawyer or an accountant. I'm reporting the published rates and rules here. Please take questions about your own situation to your accountant, your lawyer or the Province's tax deferment office.

## What changed

| Term | Taxes deferred for 2025 and earlier | Taxes deferred for 2026 and later |
|---|---|---|
| Regular program | Prime minus 2% | Prime plus 2% |
| Families with children program | Prime | Prime plus 2% |
| Type of interest | Simple | Compounded monthly |
| Rate is set | April 1 and October 1 | January 1, April 1, July 1 and October 1 |

The change was part of the February 2026 provincial budget. The Province lists the rate on 2026 taxes as 6.45% in all four quarters of 2026. For balances from 2025 and earlier, it lists 2.45% for the regular program and 4.45% for families with children, from October 1, 2026 to March 31, 2027.

The rate for January to March 2027 depends on where prime stood on December 15, 2026. BC's regulation ties each quarter's rate to the prime rate of the government's main bank on the 15th of the month before. Canada News Media reported that Canada's big banks raised prime to 4.95% on December 10. If the government's bank was at the same rate on December 15, two points above it works out to 6.95%. The Province had not posted the January rate as of December 30, 2026, so check its rates page for the current figure.

## What the interest adds up to

This table shows the interest on one deferred tax bill of $5,000. It is arithmetic only. It holds the 2026 rates steady for the whole period, leaves out program fees, and rounds to the nearest dollar. Actual rates will move.

| Time deferred | Old regular terms (2.45%, simple) | Old families terms (4.45%, simple) | New terms (6.45%, compounded monthly) |
|---|---|---|---|
| 1 year | $123 | $223 | $332 |
| 5 years | $613 | $1,113 | $1,897 |
| 10 years | $1,225 | $2,225 | $4,513 |

An owner who defers every year adds a new bill to the balance each time. The regular program also has a $60 fee for the first application and a $10 fee for each yearly renewal. The families with children program has no fees.

## Who can apply

| Requirement | Regular program | Families with children program |
|---|---|---|
| Who it is for | Owners 55 or older during the year, surviving spouses of any age, and people with disabilities | Parents, stepparents and others financially supporting a child |
| Minimum equity | 25% of the BC Assessment value | 15% of the BC Assessment value |

The child can be under 18. An owner's own child or stepchild of any age can also count if they are attending college, university or another educational institution, or have a qualifying disability.

For both programs, the Province says the applicant must:

- Be a Canadian citizen or permanent resident
- Have lived in BC for at least one year before applying
- Live in the home as their principal residence
- Have paid all property taxes, utility fees, penalties and interest from earlier years

Cottages, second homes and rental homes are not eligible. If a home has more than one registered owner, each owner has to agree.

## If you already defer

The higher rate does not apply to taxes deferred for 2025 and earlier. Those balances stay on simple interest at the old rates.

Automatic renewal is the part to check. The Province says that owners registered for it will have taxes for 2026 and later years deferred on the new terms unless they opt out. Owners can opt out at any time through eTaxBC or by calling 1-888-355-2700. Opting out does not mean repaying the earlier loans right away, but the current year's taxes then have to be paid by the due date.

When an owner makes a payment on the loan, the Province applies it to the oldest debt from 2026 and later first, and then to debt from before 2026.

## How it works in Vancouver

Vancouver bills property tax twice a year, and the Province has separate instructions for City of Vancouver owners who are new to the program. It describes two options:

- Pay the advance bill by its due date, then apply to defer the main bill.
- Leave the advance bill unpaid, pay the City's 5% late penalty, then apply to defer both amounts after the main notice arrives.

The advance bill for 2027 is due February 2, and the main bill is due July 5. The City says owners in the program should receive an advance notice showing zero.

The Empty Homes Tax can't be deferred through this program, and neither can current-year utility fees. The home owner grant still has to be claimed every year, even with automatic renewal.

## If you plan to sell, refinance or change who is on title

The Province places a lien, which is a legal claim, on the title of a home with deferred taxes. It says the loan has to be repaid in full when an owner:

- Sells the property
- Refinances it
- Subdivides it
- Adds someone other than a spouse to the title
- Removes a registered owner who has not died

The Province asks owners whose home is listed, or who are thinking of selling, to contact the deferment office to find out if they are eligible to defer. It also says it can take several weeks for the lien to come off after the loan is paid. Owners with a mortgage or line of credit are told to speak with their lender before applying, because some lenders may not allow deferment.

## What could change in 2027

Premier Lorne Doerkson's mandate letter to Finance Minister Peter Milobar, dated November 24, 2026, includes this instruction: "Restore the seniors' property tax deferral terms so seniors are not taxed out of their homes and can stay in their communities." That line does not give a date, and it does not mention families with children.

In a Vancouver Sun column on December 29, Michael Geller wrote that he expects the interest rate to be reduced in February's budget, and that income testing might be introduced. That is a columnist's forecast. As of December 30, 2026, the Province's website still listed prime plus 2%.

## Dates to know

- **December 31, 2026:** Last day to apply to defer 2026 taxes. The Province does not accept applications for a tax year after December 31 of that year.
- **January 1, 2027:** The rate is reset for January to March.
- **February 2, 2027:** Vancouver's advance property tax is due.
- **May 1, 2027:** Applications open for 2027 taxes. The Province accepts them from May 1 to December 31 each year.
- **July 5, 2027:** Vancouver's main property tax is due. The City says this is also the last day to complete a deferment application or renewal without a 5% penalty on the unpaid balance.

Other municipalities set their own due dates. An owner who applies after the due date still has to pay any late penalty.

## Questions to take to your accountant, lender or the deferment office

- **Owners 55 or older:** How does this rate compare with the other ways I could pay the bill?
- **Families with children:** How long would we defer, and what would the balance be if rates go up?
- **Owners with automatic renewal:** Am I registered for it, and do I want 2027 taxes deferred on the current terms?
- **Owners with a home assessed above $3 million:** Does deferment cover the additional school tax? The Province's program pages don't mention that tax by name.
- **Owners planning to sell or refinance:** What is my payout amount, and how long will it take to clear the lien?

## FAQ

**Does the new rate apply to taxes I deferred years ago?** No. The Province says taxes deferred for 2025 and earlier stay on simple interest at the old rates.

**Is the program based on income?** The Province's eligibility page does not list an income test. It looks at age or family situation, residency, principal residence and equity.

**When does interest start?** On the date the property tax is due or the date you apply, whichever is later.

**Can I pay the loan back early?** Yes. The Province says owners can repay all or part of it at any time.

**Can I defer tax on a rental or a second home?** No. The home has to be your principal residence.

If you have deferred taxes and are thinking about selling, or you want to know what your home could sell for before you decide, call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver's south side, and buyers across downtown and the North Shore. Aparna is not a lawyer or an accountant. This post is a general report on the sources below as of December 30, 2026. It is not legal, tax, or investment advice, and it does not cover every rule or exemption. Rates and rules can change. Speak with your own accountant or lawyer before you act on anything here.

**Sources:**

- [Province of BC, Interest and fees for property tax deferment](https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program/tax-deferment-interest-fees)
- [Province of BC, Current and previous property tax deferment interest rates](https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program/tax-deferment-interest-fees/current-previous-rates)
- [Province of BC, Property tax deferment program eligibility](https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program/eligibility)
- [Province of BC, Before you apply for the property tax deferment program](https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program/before-you-apply)
- [Province of BC, Property tax deferment instructions for City of Vancouver residents](https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program/before-you-apply/city-of-vancouver-residents)
- [Province of BC, Repaying your property tax deferment loan](https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program/repaying-deferment-loan)
- [BC Laws, B.C. Reg. 76/2026, Interest Rate Regulation amendment (May 5, 2026)](https://www.bclaws.gov.bc.ca/civix/document/id/bcgaz2/bcgaz2/v69n08_76-2026)
- [Office of the Premier, mandate letter to the Minister of Finance (Nov 24, 2026)](https://www2.gov.bc.ca/assets/gov/government/ministries-organizations/premier-cabinet-mlas/minister-letter/mandate_letter_peter_milobar.pdf)
- [Harry Miller, Canada News Media, "Big banks raise prime rate to 4.95% after Bank of Canada hike" (Dec 13, 2026)](https://canadanewsmedia.ca/big-banks-raise-prime-rate-4-95-bank-of-canada-hike)
- [Michael Geller, Vancouver Sun via Yahoo News Canada, "2027 looks like an uncertain year for Metro Vancouver's real estate scene" (Dec 29, 2026)](https://ca.news.yahoo.com/michael-geller-2027-looks-uncertain-130000891.html)
- [Glenda Luymes, Vancouver Sun via Yahoo News Canada, "Do you defer your property taxes in B.C.? The cost just went up" (Feb 2026)](https://ca.news.yahoo.com/defer-property-taxes-b-c-140028798.html)
- [City of Vancouver, Tax deferment program](https://vancouver.ca/home-property-development/defer-your-taxes.aspx)
- [City of Vancouver, Tax deadlines and penalties](https://vancouver.ca/home-property-development/deadlines-and-penalties.aspx)

**Related reading:**

- [$3M+ Home Sales Fell 17% in Greater Vancouver. Is This the Move-Up Window for West Side and West Van Families?](/resources/blog/vancouver-luxury-home-sales-2026-west-side-west-vancouver)
- [What Does a Realtor Cost in BC? Vancouver Commissions Explained](/resources/blog/what-does-a-realtor-cost-in-bc-commissions-explained)
- [First-Time Home Buyer Programs in BC: Your Complete 2026 Guide](/resources/blog/first-time-buyer-programs-bc-2026)`,
  },
  {
    slug: "how-low-can-a-buyer-offer-vancouver-2027",
    title: "How Low Can a Buyer Offer in 2027? What Vancouver Sale Prices Show",
    seoTitle: "How Low Can You Offer on a Vancouver Home in 2027?",
    excerpt:
      "How far below asking Metro Vancouver homes have sold, how buyers can back up a low offer, and how sellers can answer one, with BCFSA's guidance on offers.",
    date: "December 2026",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
    category: "Buying",
    readTime: "~7 min read",
    image: "/images/blog/how-low-can-a-buyer-offer-vancouver-2027-commercial-broadway.webp",
    imageAlt: "Aerial view of East Vancouver houses and the SkyTrain line at Commercial-Broadway, with downtown and the North Shore mountains behind",
    imageCredit: {
      author: "Northwest",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Commercial%E2%80%93Broadway,_Vancouver_(2025).jpg",
    },
    content: `A buyer can offer any price, and a seller can say no to any price. BC Financial Services Authority (BCFSA), the provincial real estate regulator, sets no minimum in its guides to making and receiving offers. What the sales data can show is where deals end up. HouseSigma counted 15,192 Metro Vancouver homes sold in the first half of 2026, and 2,381 of them, fewer than one in six, reached their final asking price or better. For homes that took 57 days or more to sell, the typical sale closed 4.14% below the final asking price.

I'm Aparna Kapur with Oakwyn Realty, and I work with buyers and owners on Vancouver's West Side, the south side and the North Shore. This post looks at low offers from both sides, using published sales figures and BCFSA's guidance.

## What the experts told CBC

In CBC's 2027 housing outlook, published December 29, Tom Davidoff of UBC's Sauder School of Business recommended low bids. "I would make bids on places that might seem a little offensive to the seller," he said, adding, "hopefully, you get to negotiate a bit. And if not, you've got many other choices."

Realtor Steve Saretsky, who is also with Oakwyn Realty, told CBC that home sales are at a multi-decade low. He said buyers often wait until open houses get busy again, and by then "it's kind of too late to negotiate typically."

The article does not quote a percentage from either of them.

## How far below asking homes have sold

HouseSigma, a brokerage that publishes sales data, grouped sales from January to June 2026 by how long each home had been listed. The gap is the median, so half of the homes in each row sold for a bigger discount and half for a smaller one.

| Days listed before it sold | Sold at asking or higher | Median gap from final asking price |
|---|---|---|
| 1 to 7 | 34.9% | 1.07% below ($9,800) |
| 8 to 14 | 17.8% | 2.41% below ($20,000) |
| 15 to 21 | 9.6% | 3.08% below ($25,000) |
| 22 to 28 | 7.0% | 3.39% below ($29,900) |
| 29 to 56 | 7.0% | 3.57% below ($30,500) |
| 57 or more | 6.7% | 4.14% below ($37,400) |

These figures have limits:

- They compare the sale price with the final asking price. HouseSigma says 24.3% of the homes had already cut their price before selling, so the drop from the first asking price was larger for those.
- They only include homes that sold. Listings that expired or were withdrawn are left out.
- They show where negotiations ended. They don't show how low the first offer was.
- They cover the whole region and stop in June.

## Where buyers have more room

Greater Vancouver REALTORS (GVR) publishes a sales-to-active listings ratio, which compares the month's sales with the homes for sale. GVR says prices tend to face downward pressure when the ratio stays below 12% for a sustained period, and upward pressure when it is above 20% for several months.

| Metro Vancouver, November 2026 | Detached | Attached | Apartment |
|---|---|---|---|
| Sales-to-active listings ratio | 9.9% | 13.5% | 14.0% |
| Average days on market | 60 | 43 | 46 |
| Benchmark price | $1,767,800 | $986,000 | $663,600 |
| Change from November 2025 | Down 6.7% | Down 6.8% | Down 6.7% |

There were 14,639 homes for sale across the region in November, 25.4% above the 10-year seasonal average. By this measure, buyers of detached homes have the most room. A single building or street can look very different from the regional average, so recent sales nearby matter more than this table when you choose a number.

## What the assessed value tells you

Values on the 2026 BC Assessment notices are from July 1, 2025. Zealty.ca compared 24,426 home sales in Metro Vancouver and the Fraser Valley from January 1 to October 25, 2026 with those values, and 18,168 of them, about three in four, sold for less. The typical sale was 4.6% under. Business Examiner reported the figures on November 2, citing the Vancouver Sun.

New assessment notices arrive in January, with values as of July 1, 2026. A listing priced under its assessment may still be priced above what similar homes are selling for now.

## How to back up a low offer

A low number that comes with reasons gives the seller something to answer. Useful things to bring:

- **Recent sales:** Use sold prices for similar homes nearby, as recent as possible. Asking prices on other listings show competition, not value.
- **The listing history:** Look at how long the home has been listed, any price cuts, and whether it was taken off the market and listed again. HouseSigma's count of price cuts misses homes that were relisted at a lower price.
- **The cost of repairs:** Contractor quotes or an inspection report show the seller where your number came from.
- **Terms that suit the seller:** Completion and possession dates can matter as much as price to someone who has already bought their next home.
- **Financing you have checked:** The Bank of Canada raised its policy rate to 2.75% on December 9, and its next decision is January 27, 2027. Ask your lender or broker what you can borrow and how long your rate is held.

BCFSA says that fewer subject clauses make a buyer look more serious and improve the chance of acceptance. It also says that subject-free offers come with several risks. Its examples of subjects include financing, a building inspection and a review of strata documents. Whether to leave one out is a question for your lender, inspector and lawyer.

## What BCFSA says about offers

**The seller should hear about it.** BCFSA says a seller's agent must tell the seller about all offers. Its practice guidance has one exception, which is when the seller has given written instructions not to present particular types of offers. Your agent can ask whether that applies.

**The seller can ignore it.** A seller can accept, reject, counter or not reply at all. If the deadline in the offer passes, BCFSA says it is as if the offer was rejected.

**A counter-offer ends the original.** If the seller changes anything, BCFSA treats the first offer as rejected and the change as a new offer. The seller can't go back and accept the original.

**What you say can reach the seller.** BCFSA says a seller's agent has to tell the seller if the agent knows that a buyer will pay more. A buyer's agent must not disclose that unless the buyer says to. Keep your top number for your own agent, including at open houses.

**An accepted offer still counts.** Once both sides sign, it is a binding contract, even with subjects. Most BC home buyers have three business days to cancel, and it costs 0.25% of the price, which is $2,500 on a $1,000,000 purchase. That right does not apply to some sales, including homes on leased land and court-ordered sales.

## If you are the seller

You don't have to accept a low offer or counter it. Four things to look at before you turn it down:

- **How long the home has been listed:** In HouseSigma's data, the share of homes that sold at asking or higher fell from 34.9% in the first week to 9.6% by the third.
- **What the offer is based on:** If the buyer included recent sales, compare them with the ones used to set your price.
- **The whole offer:** Dates, deposit, subjects and financing all affect what the offer is worth to you.
- **What a counter-offer would do:** It can keep the buyer talking, and it also ends their first offer. BCFSA recommends putting a time limit on a written counter-offer and countering only one offer at a time.

Gary Serra, another Oakwyn realtor, told the Vancouver Sun this fall: "The market doesn't care what a seller paid; the buyer cares what the comps are saying right now, today." Comps are recent sales of similar homes.

## When a low offer is less likely to work

- The home was listed within the past week or two. In HouseSigma's figures, more than a third of the homes that sold in their first week went for asking or higher.
- Other buyers are making offers. BCFSA says a seller can pick the best offer and reject yours without giving you a chance to improve it.
- The price is already in line with recent sales. The seller then has little reason to take less.

BCFSA says sellers don't have to disclose that other offers exist, but they are not permitted to lie about it. Your agent can ask before you write yours.

## FAQ

**Is there a minimum offer in BC?** BCFSA's buyer and seller guides don't set one. A seller doesn't have to accept, counter or reply.

**How far below asking do Vancouver homes sell?** In HouseSigma's figures for the first half of 2026, the median ran from 1.07% below for homes that sold within a week to 4.14% below for homes that took 57 days or more. Those figures cover all of Metro Vancouver.

**Can I offer the assessed value?** Yes, but the assessment reflects the market on July 1 of the year before. Recent sales of similar homes are a better guide.

**Does the seller have to counter my offer?** No. BCFSA says a seller has no obligation to accept an offer or make a counter-offer.

**Can I back out if my low offer is accepted?** For most homes in BC you can cancel within three business days for a fee of 0.25% of the price. Speak with a lawyer before you rely on it.

If you have a home in mind, I can pull its listing history and the recent sales around it before you choose a number. If you are selling and a low offer has come in, I can go through it with you. Call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver's south side, and buyers across downtown and the North Shore. Aparna is not a lawyer or an accountant. This post is general information based on the sources below as of December 30, 2026. It is not legal, tax, or investment advice, and it does not predict what any home will sell for. Speak with your own lawyer, lender or accountant before you act on anything here.

**Sources:**

- [CBC via Yahoo News Canada, "New government, buyer's market: B.C. housing experts look ahead to real estate in 2027" (Dec 29, 2026)](https://ca.news.yahoo.com/government-buyers-market-b-c-214708911.html)
- [Joannah Connolly, HouseSigma, "Metro Vancouver homes listed for longer than a week stand little chance of getting asking price" (Jul 20, 2026)](https://housesigma.com/blog-en/metro-vancouver-homes-listed-for-longer-than-a-week-stand-little-chance-of-getting-asking-price/)
- [Greater Vancouver REALTORS, "November home sales remain below historical averages in Metro Vancouver" (Dec 2, 2026)](https://gvrealtors.ca/news/november-home-sales-remain-below-historical-averages-in-metro-vancouver)
- [Kelly Brooks, Business Examiner, "Three-quarters of Metro Vancouver homes sold below assessed value" (Nov 2, 2026)](https://businessexaminer.ca/real-estate/item/metro-vancouver-homes-sell-below-assessed-value/)
- [BC Assessment, How BC Assessment works](https://info.bcassessment.ca/About-Us/how-bc-assessment-works)
- [Bank of Canada, "Bank of Canada raises the policy rate by 25 basis points to 2¾%" (Dec 9, 2026)](https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/)
- [BCFSA, Offers to Sellers](https://www.bcfsa.ca/public-resources/real-estate/buying-home/offers-sellers)
- [BCFSA, Offers from Buyers](https://www.bcfsa.ca/public-resources/real-estate/selling-home/offers-buyers)
- [BCFSA, Offers (practice resource for real estate professionals)](https://www.bcfsa.ca/industry-resources/real-estate-professional-resources/knowledge-base/practice-resources/offers)
- [BCFSA, Home Buyer Rescission Period](https://www.bcfsa.ca/public-resources/real-estate/home-buyer-rescission-period)

**Related reading:**

- [Metro's $4.4B Unsold Condo Stock: What It Means on the Cambie Corridor](/resources/blog/metro-vancouver-unsold-condos-oakridge-cambie-2026)
- [What Does a Realtor Cost in BC? Vancouver Commissions Explained](/resources/blog/what-does-a-realtor-cost-in-bc-commissions-explained)
- [First-Time Home Buyer Programs in BC: Your Complete 2026 Guide](/resources/blog/first-time-buyer-programs-bc-2026)`,
  },
  {
    slug: "kitsilano-beach-2158-west-1st-hotel-rental-tower",
    title: "A 26-Storey Hotel and Rental Tower Near Kits Beach: What Changed at 2158 West 1st",
    seoTitle: "Kits Beach Hotel and Rental Tower: 2158 West 1st Explained",
    excerpt:
      "Millennium wants a 26-storey tower near Kits Beach with 121 rentals, 99 hotel rooms, replacing an approved 185-rental plan. Here is what changed and when.",
    date: "November 2026",
    datePublished: "2026-11-25",
    dateModified: "2026-11-25",
    category: "Neighbourhoods",
    readTime: "~7 min read",
    image: "/images/blog/kitsilano-beach-2158-west-1st-hotel-rental-tower.webp",
    imageAlt: "Kitsilano Beach in Vancouver on a sunny day, with people wading and sunbathing along the shore, willow trees and the beach house on the right, and West End towers and the North Shore mountains across the water",
    imageCredit: {
      author: "Xicotencatl",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Kits-Beach.jpg",
    },
    content: `> Millennium Development is asking the City of Vancouver to amend the zoning at 2158-2170 West 1st Avenue, near Yew Street and Kitsilano Beach, for a 26-storey mixed-use tower with 121 rental homes (about 24 at below-market rents), 99 hotel rooms and ground-floor commercial space. The City lists the height as 92 m (301 ft), plus rooftop amenity and mechanical space. It would replace a 20-storey, 185-unit rental tower that council approved in June 2025 and whose zoning was enacted on June 2, 2026. The City's public Q&A runs November 18 to December 1, 2026, and the comment form stays open after that.

I'm Aparna Kapur with Oakwyn Realty. Kits is one of the neighbourhoods my clients ask about most, and a tower a block from the beach is exactly the kind of change people want to understand before they buy, sell or sign a lease nearby. This one is unusual: it is not a new proposal so much as a rewrite of one that was already approved, trading rental homes for hotel rooms and extra height. Here is what changed, using the City's own numbers.

## What is proposed

According to the City's Shape Your City page, the new application would amend the site's existing CD-1 zoning to allow a 26-storey mixed-use building over five levels of underground parking, with:

- 121 market rental units, with 20% of units (about 24) at below-market rates
- 99 hotel rooms
- Commercial space on the ground floor
- A floor space ratio (FSR) of 8.73
- A building height of 92 m (301 ft), with additional height for rooftop amenity and mechanical space

The City says the application asks for height and density beyond existing Broadway Plan provisions and proposes a hotel use that is not contemplated under current policy. Application drawings and statistics are posted as submitted, and the City says final figures will be set out in the staff referral report.

## What was already approved

The earlier plan for the same site was a 20-storey mixed-use rental building on a four-storey podium:

- 185 rental units, with 20% of the residential floor area for below-market rentals (Daily Hive reports 148 market and 37 below-market units)
- An FSR of 6.8 and a height of 64.7 m (212 ft)
- Ground-floor commercial space (Daily Hive reports about 6,300 sq ft of retail and restaurant space)

Council approved that rezoning on June 24, 2025, following a public hearing on June 19, 2025, and the zoning bylaw was enacted on June 2, 2026. Daily Hive reports that a development permit for that design received conditional staff approval in December 2025.

## The trade-off in numbers

| | Approved (2025) | Proposed (2026) |
|---|---|---|
| Storeys | 20 | 26 |
| Height (City figures) | 64.7 m (212 ft) | 92 m (301 ft) |
| FSR | 6.8 | 8.73 |
| Rental homes | 185 | 121 |
| Below-market homes | About 37 | About 24 |
| Hotel rooms | 0 | 99 |

That works out to 64 fewer rental homes and about 13 fewer below-market homes in exchange for 99 hotel rooms and a taller building. The proposed unit mix, per Daily Hive, is 33 studios, 41 one-bedrooms, 31 two-bedrooms and 16 three-bedrooms.

Millennium's application argues that "the proposal does not trade housing for hotel space," saying it still delivers secured market and below-market rentals while addressing the city's documented hotel shortage, as quoted by the Vancouver Sun.

## Why it matters now

**The hotel policy is under new scrutiny.** At council's November 18 meeting, COPE councillors Solomon Yi-Kieran and Chloe Leslie sought advice on removing a key part of the City's Hotel Development Policy and on whether a previously approved hotel rezoning could be reversed, according to Daily Hive. Staff agreed to address the questions in a future briefing. The policy, approved in April 2025 and last amended in May 2026, supports the City's goal of a net 10,000 new hotel rooms, and the City lists it among the policies that apply to this application. Any change could shape how council treats 2158 West 1st. I covered the wider pipeline in my post on [Vancouver's 43 hotel projects](/resources/blog/vancouver-hotel-boom-43-projects-condo-owners).

**Kits Beach is not a typical tower location.** The site is near the southeast corner of Yew Street and West 1st Avenue, between the Yew Street shops and the beach. Daily Hive puts it about a 12-minute walk from the future Arbutus Station on the Broadway Subway, with frequent buses on Cornwall Avenue and West 4th Avenue. The Vancouver Sun reports the site now holds two older low-rise rental buildings, both undergoing asbestos abatement.

**The developer has a local track record.** The Vancouver Sun notes Millennium is controlled by brothers Shahram and Peter Malek, who developed the Olympic Village.

## What it means for Kitsilano owners and renters

- **Condo owners nearby:** A 26-storey tower would change views and the skyline near the beach. A hotel also brings more foot traffic to Yew Street and West 1st, which can help nearby shops and restaurants. Neither guarantees a price effect in either direction.
- **Renters:** The approved plan secured 185 rentals. Under the new plan, 64 of those would not be built, including about 13 below-market units.
- **Buyers watching Kits:** The new application is under review, and approval is not assured. The enacted 20-storey rental zoning stays in place while the City reviews it.

## How to weigh in

1. Read the drawings and ask questions on the City's Shape Your City page for the 2158-2170 W 1st Ave rezoning application. The Q&A closes **December 1, 2026**.
2. The comment form stays open after that, and you can contact the rezoning planner listed on the project page directly.
3. Staff will review the application and feedback before writing a referral report. No public hearing date has been set.

## FAQ

**Where exactly is the site?** 2158-2170 West 1st Avenue, near the southeast corner of Yew Street and West 1st Avenue in Kitsilano, a short walk from Kits Beach.

**How tall would the tower be?** The City lists 26 storeys and 92 m (301 ft), plus additional height for rooftop amenity and mechanical space.

**Is the earlier rental tower still approved?** Yes. The 20-storey, 185-unit rezoning was approved in June 2025 and its bylaw was enacted on June 2, 2026. The new application asks to amend that zoning.

**How many rental homes would be lost?** Compared with the approved plan, 64 fewer rental homes would be built (121 instead of 185), including about 13 fewer below-market units.

**When is the public hearing?** Not yet scheduled. City staff first need to finish their review and write a referral report.

**Does the Broadway Plan allow hotels here?** The City says the application proposes a hotel use not contemplated under current policy and asks for height and density beyond Broadway Plan provisions.

Live in Kits or thinking about buying near the beach? I can show you what is proposed around a specific building and talk through what it could mean for views, value and day-to-day living. Call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

---

*Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver's south side, and buyers across downtown and the North Shore. This post is general information based on the sources below and the application as submitted. It is not legal, tax, or investment advice. Project details can change through the City's review, so confirm current information with the City before you decide.*

**Sources:**
- [City of Vancouver, Shape Your City, 2158-2170 W 1st Ave rezoning application (2026)](https://www.shapeyourcity.ca/2158-2170-w-1-ave-3)
- [City of Vancouver, Shape Your City, previous 2158-2170 W 1st Ave rezoning application (approved June 24, 2025)](https://www.shapeyourcity.ca/2158-2170-w-1-ave)
- [City of Vancouver, Public Hearing Summary and Recommendation, CD-1 Rezoning: 2158-2170 West 1st Avenue (June 19, 2025)](https://council.vancouver.ca/20250619/documents/phea5sr.pdf)
- [David Carrigg, Vancouver Sun, "Developer wants 300-foot tower 'steps' from Kitsilano Beach" (Nov 25, 2026)](https://vancouversun.com/news/local-news/developer-wants-300-foot-tower-steps-from-kitsilano-beach)
- [Kenneth Chan, Daily Hive Urbanized, "99-room hotel proposed near Kitsilano Beach in rental housing tower redesign" (Oct 30, 2026)](https://dailyhive.com/vancouver/2158-2170-west-1st-avenue-vancouver-rental-housing-hotel-tower)
- [Daily Hive Urbanized, "Vancouver city councillors ponder reversing rezonings, repealing part of hotel policy" (Nov 19, 2026)](https://dailyhive.com/vancouver/vancouver-city-council-reverse-rezonings-hotel-policy-repeal-november-2026)
- [Kitsilano.ca, "Have Your Say on Proposed 26-Storey Tower Near Kits Beach" (Nov 24, 2026)](https://www.kitsilano.ca/2026/11/24/have-your-say-on-proposed-26-storey-tower-near-kits-beach/)

**Related reading:**
- [Vancouver Has 43 Hotel Projects in the Works. Here Is What That Means for Downtown Condo Owners](/resources/blog/vancouver-hotel-boom-43-projects-condo-owners)
- [Five Towers, 1,082 Rentals: What the Collingwood Safeway Redevelopment Means for Renfrew-Collingwood](/resources/blog/3410-kingsway-safeway-rental-towers-renfrew-collingwood)
- [About 1,000 Broadway Plan Rentals in Fairview and South Granville Head to a Final Vote on Nov 17](/resources/blog/fairview-south-granville-broadway-plan-rentals-final-vote-nov-17)
- [Can Neighbours Stop a Vancouver Rezoning in Court? The West 29th and Ash Ruling Says Rarely](/resources/blog/king-edward-station-rental-rezoning-court-challenge-dismissed-2026)`,
  },
  {
    slug: "3410-kingsway-safeway-rental-towers-renfrew-collingwood",
    title: "Five Towers, 1,082 Rentals: What the Collingwood Safeway Redevelopment Means for Renfrew-Collingwood",
    seoTitle: "Collingwood Safeway Towers: 1,082 Rentals at 3410 Kingsway",
    excerpt:
      "Crombie and Wesgroup propose five rental towers and 1,082 homes at the Kingsway Safeway. What it means for Renfrew-Collingwood owners, renters and buyers.",
    date: "November 2026",
    datePublished: "2026-11-19",
    dateModified: "2026-11-19",
    category: "Neighbourhoods",
    readTime: "~8 min read",
    image: "/images/blog/3410-kingsway-safeway-rental-towers-renfrew-collingwood.webp",
    imageAlt: "Aerial view of Renfrew-Collingwood in East Vancouver on a sunny day, with low-rise streets in the foreground, a cluster of residential towers in the middle distance and the North Shore mountains behind",
    imageCredit: {
      author: "Canmenwalker",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Renfrew%E2%80%93Collingwood_aerial_view_2026.jpg",
    },
    content: `> Crombie REIT and Wesgroup Properties have applied to rezone 3410-3436 Kingsway in Renfrew-Collingwood, the block now home to a Safeway and a BC Liquor store, from C-2A to CD-1. According to the City of Vancouver, the plan is five mixed-use buildings of 19 to 29 storeys with 1,082 purpose-built rental homes, a replacement grocery store, neighbourhood retail and a private childcare, at a maximum FSR of 5.82 and a maximum height of 88.4 m (290 ft). Because the proposed height does not fit the site's Mixed-Use Low-Rise designation, it also needs an amendment to the Vancouver Official Development Plan (ODP), to Mixed-Use High-Rise 2. On November 17, 2026, council did not vote on the project. It directed staff on who must be consulted on the ODP amendment before a future public hearing and, according to Business in Vancouver, added the Renfrew-Collingwood area council to that list. The City's online Q&A runs January 13 to 26, 2027.

I'm Aparna Kapur with Oakwyn Realty. Most of my work is on Vancouver's south side, but the same story keeps showing up across the city: a big, low-slung grocery site near transit becomes a cluster of rental towers. The Collingwood Safeway is the latest, and at more than 1,000 homes it is one of the largest proposals the east side has seen in a while. Here is what is actually on the table, what council did and did not do this week, and what it could mean if you own, rent or are thinking of buying nearby.

## The project at a glance

| Item | Figure | Source |
|---|---|---|
| Address | 3410-3436 Kingsway (the block bounded by Kingsway, Tyne Street, School Avenue and Senlac Street) | City of Vancouver; Daily Hive |
| Applicants | Crombie REIT and Wesgroup Properties | City of Vancouver; BIV |
| Rezoning file | RZ-2026-00059, applied September 25, 2026 | City of Vancouver permits portal |
| Buildings | 5, from 19 to 29 storeys | City of Vancouver |
| Rental homes | 1,082 purpose-built rental | City of Vancouver |
| Maximum FSR | 5.82 | City of Vancouver |
| Maximum height | 88.4 m (290 ft) per the City; Daily Hive reports 100.5 m (329 ft) | City of Vancouver; Daily Hive |
| ODP change | Mixed-Use Low-Rise to Mixed-Use High-Rise 2 | City of Vancouver |
| Unit mix | 301 studios, 381 one-bedrooms, 290 two-bedrooms, 110 three-bedrooms (about 37% two bedrooms or more) | Daily Hive, citing the application |
| Commercial space | About 80,000 sq ft, including a 47,000 sq ft grocery store and a 7,000 sq ft private childcare | Daily Hive |
| Parking | 1,079 vehicle stalls and about 2,050 secured bike spaces | Daily Hive |
| Site size | About 3.6 acres | Daily Hive |
| Q&A period | January 13 to 26, 2027 | City of Vancouver |

A note on height: the City's Shape Your City page lists a maximum building height of 88.4 m (290 ft). [Daily Hive](https://dailyhive.com/vancouver/3410-3436-kingsway-vancouver-safeway-redevelopment-proposal-crombie-wesgroup) reports the tallest tower, at the corner of Kingsway and Senlac Street, at up to 100.5 m (329 ft). I could not open the application booklet to reconcile the two, so I am using the City's figure. The City says final project statistics will be set out in the staff referral report.

## What council did on November 17, and what it did not do

Council was not deciding whether the towers get built. Because the project needs an ODP amendment, the Vancouver Charter requires council to decide who should be consulted on that amendment. A staff report on the November 17 agenda covered three such applications: 3410-3436 Kingsway, 5680 Oak Street and 8029-8225 Oak Street with 1012 West 64th Avenue. Staff recommended consulting the Musqueam Indian Band, Squamish Nation and Tsleil-Waututh Nation, plus the Vancouver School Board and the Conseil scolaire francophone, which the Charter requires. The report says the rezoning and the ODP amendment will go to a public hearing together, with a summary of the consultation feedback in the referral report.

Vancouver-Renfrew MLA Adrian Dix spoke, telling council that "the neighbourhood wants to be engaged" and that "the existing Joyce plan, which really deals with a narrow part of the area, is insufficient planning for our neighbourhood." He told reporters afterward that he was not opposed to the project. Devon Harlos, a director of the Collingwood Recreation Society, asked that local groups be included and raised concerns about amenities, green space and the earlier loss of a City-secured childcare at 3360-3384 Vanness Avenue. According to BIV, council then added the Renfrew-Collingwood area council to the consultation list, and Coun. Mike Klassen said engagement should happen in the languages residents speak, naming Vietnamese, Chinese dialects and Tagalog.

To be clear: no approval, no refusal. The project still needs staff review, a referral report and a public hearing before council decides.

## Why this site, and why towers

The site is inside the provincially legislated transit-oriented area (TOA) around Joyce-Collingwood SkyTrain station, on the outer edge of the radius, according to Daily Hive, which puts it about a 15-minute walk from the station. B.C.'s 2023 TOA legislation (Bill 47) set minimum heights and densities near rapid transit that cities cannot refuse on height or density grounds, and BIV reports Vancouver has 29 TOAs. This application asks for more height and density than the City's TOA rezoning policy sets out, according to the City, which is why it is not a simple TOA rezoning.

## What it means for you

- **Owners near Kingsway and Joyce:** A 1,000-plus home rental community brings more foot traffic, retail and transit riders. It also means years of phased construction. Daily Hive reports four phases, with the intention of keeping the existing Safeway open as long as possible, though shoppers would still face a years-long closure when the phase with the tallest tower, the third, goes ahead.
- **Buyers:** BIV reported on October 30 that the Vancouver stretch of Kingsway is drawing more tower proposals. If you are weighing a condo or house nearby, check the City's rezoning and development applications for what is planned around you, and build construction timelines into your plans. I'm happy to pull that together for a specific address.
- **Renters:** All 1,082 homes are proposed as secured rental. Daily Hive describes the split between market and below-market units as unspecified so far, so watch for the details in the staff referral report.
- **Families:** About 400 two- and three-bedroom homes are proposed, according to Daily Hive. The Vancouver School Board is on the consultation list, and school capacity is a fair question to raise during the Q&A.
- **Investors:** A large block of new purpose-built rentals near transit can compete with investor-owned condos for tenants once it opens. Given the phasing, that is likely several years out, but it belongs in your rent assumptions.

## How to have your say

1. Comment any time on the City's Shape Your City page for 3410-3436 Kingsway.
2. Ask questions during the online Q&A, January 13 to 26, 2027. The comment form stays open afterward.
3. Watch for the public hearing date once staff finish the referral report.

## FAQ

**What is being built at the Kingsway Safeway in Vancouver?** Nothing is approved yet. Crombie REIT and Wesgroup propose five mixed-use buildings of 19 to 29 storeys with 1,082 rental homes, a new grocery store, retail and a private childcare at 3410-3436 Kingsway, according to the City of Vancouver.

**Did Vancouver council approve 3410 Kingsway?** No. On November 17, 2026, council directed staff on who to consult about the required ODP amendment before a future public hearing, and added the Renfrew-Collingwood area council to that list, according to BIV. Council did not vote on the project itself.

**How tall is the tallest tower?** The City lists a maximum building height of 88.4 m (290 ft) for the 29-storey tower. Daily Hive reports up to 100.5 m (329 ft). The City's referral report will set out the final figures.

**Will the Safeway close?** According to Daily Hive, the plan is to keep the existing store open as long as possible, but shoppers would face a years-long closure when the phase with the tallest tower proceeds, before the new 47,000 sq ft grocery store opens.

**When can I ask questions?** The City's online Q&A runs from January 13 to 26, 2027. The comment form stays open after that.

**Is 3410 Kingsway near SkyTrain?** Yes. Daily Hive puts it about a 15-minute walk from Joyce-Collingwood Station, inside that station's transit-oriented area.

Own near Kingsway or thinking about a move to the Joyce-Collingwood area? I can walk you through how nearby rezonings like this one could affect your plans and your timing. Call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

---

*Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver's south side, and buyers across downtown and the North Shore. This post is general information based on the sources below and the application as submitted. It is not legal, tax, or investment advice. Project details can change through the City's review, so confirm current information with the City before you decide.*

**Sources:**
- [Mike Howell, Business in Vancouver, "Adrian Dix pushes Vancouver council to consult residents over proposed five-tower project" (Nov 17, 2026)](https://www.biv.com/news/economy-law-politics/adrian-dix-pushes-vancouver-council-to-consult-residents-over-proposed-five-tower-project-13029545)
- [City of Vancouver, Shape Your City, 3410-3436 Kingsway ODP amendment and rezoning application](https://www.shapeyourcity.ca/3410-3436-kingsway)
- [City of Vancouver, Council Report, Required Consultation for Rezoning Applications to Amend the Vancouver Official Development Plan (Oct 27, 2026, for the Nov 17 meeting)](https://council.vancouver.ca/20261117/documents/r6.pdf)
- [City of Vancouver, Council agenda, November 17, 2026](https://council.vancouver.ca/20261117/regu20261117ag.htm)
- [City of Vancouver permits portal, Rezoning Application RZ-2026-00059](https://plposweb.vancouver.ca/Public/Default.aspx?PosseObjectId=306282700&PossePresentation=Guest)
- [Kenneth Chan, Daily Hive Urbanized, "Five towers with 1,000+ homes proposed for Safeway site on Kingsway in Vancouver" (Oct 21, 2026)](https://dailyhive.com/vancouver/3410-3436-kingsway-vancouver-safeway-redevelopment-proposal-crombie-wesgroup)

**Related reading:**
- [Another Tower at Oak and 41st: What the 5680 Oak Rezoning Means for Oakridge](/resources/blog/5680-oak-street-rezoning-oakridge-2026)
- [About 1,000 Broadway Plan Rentals in Fairview and South Granville Head to a Final Vote on Nov 17](/resources/blog/fairview-south-granville-broadway-plan-rentals-final-vote-nov-17)
- [Can Neighbours Stop a Vancouver Rezoning in Court? The West 29th and Ash Ruling Says Rarely](/resources/blog/king-edward-station-rental-rezoning-court-challenge-dismissed-2026)
- [Vancouver's New Apartment Rules Kick In October 27. Here's the Family Unit Mix.](/resources/blog/vancouver-apartment-regulations-family-unit-mix-october-27-2026)`,
  },
  {
    slug: "vancouver-hotel-boom-43-projects-condo-owners",
    title: "Vancouver Has 43 Hotel Projects in the Works. Here Is What That Means for Downtown Condo Owners",
    seoTitle: "43 Vancouver Hotel Projects: What They Mean for Condo Owners",
    excerpt:
      "Vancouver has 43 hotel projects and about 8,330 rooms in the pipeline. What the hotel boom means for downtown condo owners, renters and buyers in 2026.",
    date: "November 2026",
    datePublished: "2026-11-18",
    dateModified: "2026-11-18",
    category: "Market Analysis",
    readTime: "~7 min read",
    image: "/images/blog/vancouver-hotel-boom-43-projects-condo-owners.webp",
    imageAlt: "The Orpheum Theatre's brick and glass building at Smithe and Seymour streets in downtown Vancouver on a sunny day, with a glass condo tower rising behind it",
    imageCredit: {
      author: "SamGusway",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Orpheum_vancouver_smithe_n_seymour.JPG",
    },
    content: `> According to City of Vancouver data reported by Business in Vancouver on November 16, 2026, Vancouver has 43 hotel projects in its development pipeline, expected to add about 8,330 rooms. Twenty-eight are in rezoning or permitting, seven are under construction and eight were recently completed. The City says eight of the 43 started without any hotel use and pivoted to include one. Most are downtown, with five on Seymour Street and four on Granville Street. The surge follows a 2025 City hotel policy that set a target of 10,000 net new hotel rooms between 2022 and 2050. One downtown proposal, a 15-storey, 151-room hotel at 852-872 Seymour Street that City staff recommended refusing because it sat too close to a neighbouring residential tower, was withdrawn from the November 17 council agenda.

I'm Aparna Kapur with Oakwyn Realty. Most of my work is on Vancouver's south side, but a lot of my buyers and sellers own or want a downtown condo, and a hotel going up next door is the kind of thing that changes how a building lives. So when the City's own numbers showed 43 hotel projects in the works, I wanted to look past the headline at what it actually means for people who live downtown or are thinking about buying there.

## The numbers at a glance

| Item | Figure | Source |
|---|---|---|
| Hotel projects in the City pipeline | 43 | City of Vancouver via BIV, Nov 16, 2026 |
| Estimated new rooms | About 8,330 | City of Vancouver via BIV |
| In rezoning or permitting | 28 | City of Vancouver via BIV |
| Under construction | 7 | City of Vancouver via BIV |
| Recently completed | 8 | City of Vancouver via BIV |
| Projects that pivoted from non-hotel use | 8 | City of Vancouver via BIV |
| City target for net new hotel rooms, 2022 to 2050 | 10,000 | City referral report, Nov 3, 2026 |

The pipeline is growing quickly. A City staff report dated November 3 counted 38 projects and more than 7,470 rooms using development data as of September 2026. The figures the City gave BIV a few weeks later were 43 projects and about 8,330 rooms.

## Why developers are switching to hotels

Two things are going on. First, council approved a policy in 2025 to encourage hotel construction. BIV reports it was a response to occupancy above 90% in peak seasons and average room rates well above the national average. City staff say the City is on track for its 10,000-room target, with just over 1,500 rooms completed or under construction and more than 4,000 approved since 2022.

Second, some other uses have become harder to make work. The team behind 852-872 Seymour Street dropped an earlier plan for a seven-storey office building in favour of the hotel, writing in its rezoning application that "office buildings are experiencing high vacancy rates."

A few examples from the City's list, as reported by BIV:

- **848 Seymour Street:** a 30-storey, 393-room hotel under construction on a former parking lot in the same block as the Orpheum. The development manager told council at a 2023 public hearing that it would open sometime in 2027.
- **576 Seymour Street:** a seven-storey Arts and Crafts heritage building being converted to a 73-room hotel.
- **Holborn Group's Seymour Street proposal:** two downtown blocks with 1,546 homes, a 920-room hotel and more than 70,000 sq ft of conference space.
- **2158-2170 West 1st Avenue, Kitsilano:** the City's application page shows an approved 20-storey building with 185 rental units, now proposed as 26 storeys with 121 rental units (about 24 below market) and 99 hotel rooms. It is under review, not approved.
- **Mount Pleasant:** in July, council allowed a developer to replace a 27-unit apartment building with a 21-storey hotel.
- **948 Howe Street** (a 22-storey pod hotel) and a 250-room floating hotel near the Vancouver Convention Centre.

## The Seymour hotel that came off the November 17 agenda

The 852-872 Seymour Street application, from Arno Matis Architecture + Urbanism on behalf of Bene (Seymour) Development Ltd., asked to raise the site's density from 5.0 to 11.0 FSR for a 15-storey, 151-room hotel with ground-floor commercial space. It would keep the protected front facade of the 1926 Great War Veterans' Association Hall.

Daily Hive called it a rare move: City staff recommended sending the application to a public hearing with a recommendation to refuse it. The staff report gives two main reasons:

1. **Tower separation.** The site is narrow and the design builds right to the property line, so it does not meet the City's minimum 18.3 m (60 ft) tower separation from the residential building at 565 Smithe Street. Staff say that separation is meant to protect privacy, daylight, sky views and livability for the neighbouring homes.
2. **The lightwell.** Seven rooms in the new hotel under construction next door at 848 Seymour face a small lightwell that staff say would not give them adequate daylight, outlook or solar access.

The City's revised November 17 agenda lists the referral report as withdrawn, so council did not consider it at that meeting. Neither the agenda nor BIV says what comes next for the site.

## What it means for you

- **Downtown condo owners:** The Seymour report is a useful reminder that City staff still apply tower separation and livability guidelines to protect existing residents, even while the City is actively encouraging hotels. If a hotel or tower is proposed next to your building, the 18.3 m separation guideline and the rezoning comment period are where to focus.
- **Buyers looking downtown:** More hotels usually bring more restaurants, foot traffic and street life, which many buyers like. They also bring years of construction, deliveries and later nights. Before you write an offer, check the City's rezoning and development applications for anything proposed on neighbouring lots. I'm happy to do that with you.
- **Investors:** About 8,330 new hotel rooms is a lot of new short-stay supply. If your numbers depend on short-term rental income, start with the rules. In Vancouver, you can only run a short-term rental (under 90 consecutive days) in your own principal residence, and you need a City business licence, written strata approval (and landlord approval if you rent), and your licence number in every listing. You also have to register with the Province, which applies its own principal residence requirement in Vancouver and other larger communities. An investment condo you do not live in generally cannot be a short-term rental, and I would not count on hotel demand spilling over to condos.
- **Renters:** Some projects are trading rental floors for hotel floors. In Kitsilano, the revised West 1st Avenue proposal would cut rental units from 185 to 121, according to the City. If rental supply in your neighbourhood matters to you, watch for City consultations on these pivots.

## FAQ

**How many hotels are being built in Vancouver?** According to City data reported by BIV on November 16, 2026, there are 43 hotel projects in the pipeline, totalling about 8,330 rooms: 7 under construction, 28 in rezoning or permitting and 8 recently completed.

**Why is Vancouver building so many hotels?** Council adopted a policy in 2025 to encourage hotels after peak-season occupancy topped 90%, and the City set a target of 10,000 net new rooms between 2022 and 2050. Weak office demand has also pushed some developers to switch office or rental plans to hotels.

**What happened to the 852 Seymour Street hotel?** City staff recommended that council send it to a public hearing with a recommendation to refuse it, mainly because the building would sit too close to the residential tower at 565 Smithe Street and would leave seven rooms in the neighbouring 848 Seymour hotel with poor daylight. The referral report was withdrawn from the November 17, 2026 council agenda.

**Are hotels replacing rental housing in Vancouver?** In some cases. The City says 8 of the 43 projects pivoted from non-hotel uses. Examples include a Mount Pleasant site where council allowed a 27-unit apartment building to be replaced by a hotel, and a Kitsilano proposal that would go from 185 to 121 rental units to add 99 hotel rooms.

**Can I rent out my downtown condo as a short-term rental?** Only if it is your principal residence. The City requires a short-term rental business licence, strata approval (and landlord approval if you are a tenant), and your licence number in all listings, and the Province requires you to register with its short-term rental registry. Check the current City and provincial pages before you buy with that plan.

Own a downtown condo or thinking about buying one? I can look at what is proposed around a specific building, including hotel and tower applications, and talk through what it could mean for value and day-to-day living. Call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

---

*Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver's south side, and buyers across downtown and the North Shore. This post is general information based on the sources below. It is not legal, tax, or investment advice. Short-term rental rules change, so confirm current requirements with the City of Vancouver and the Province of B.C. before you decide.*

**Sources:**
- [Mike Howell, Business in Vancouver, "Vancouver has 43 hotel projects totalling 8,330 rooms in development pipeline" (Nov 16, 2026)](https://www.biv.com/news/economy-law-politics/vancouver-has-43-hotel-projects-totalling-8330-rooms-in-development-pipeline-12997564)
- [City of Vancouver, Revised Council Agenda, November 17, 2026 (Referral Report 1: CD-1 Rezoning: 852-872 Seymour Street, Withdrawn)](https://council.vancouver.ca/20261117/documents/regu20261117ag_revised.pdf)
- [City of Vancouver, Referral Report, CD-1 Rezoning: 852-872 Seymour Street (Nov 3, 2026)](https://council.vancouver.ca/20261117/documents/rr1.pdf)
- [Kenneth Chan, Daily Hive Urbanized, "City of Vancouver staff urge rejection of 15-storey downtown hotel building proposal" (Nov 2026)](https://dailyhive.com/vancouver/852-872-seymour-street-vancouver-city-staff-hotel-proposal-rejection-recommendation)
- [City of Vancouver, Shape Your City, 2158-2170 W 1st Ave rezoning application](https://www.shapeyourcity.ca/2158-2170-w-1-ave-3)
- [City of Vancouver, Short-term rental business licence](https://vancouver.ca/doing-business/short-term-rentals.aspx)
- [Province of B.C., Short-term rental principal residence requirement](https://www2.gov.bc.ca/gov/content/housing-tenancy/short-term-rentals/principal-residence-requirement)
- [Province of B.C., Short-term rental registration](https://www2.gov.bc.ca/gov/content/housing-tenancy/short-term-rentals/registry)

**Related reading:**
- [About 1,000 Broadway Plan Rentals in Fairview and South Granville Head to a Final Vote on Nov 17](/resources/blog/fairview-south-granville-broadway-plan-rentals-final-vote-nov-17)
- [Vancouver's New Apartment Rules Kick In October 27. Here's the Family Unit Mix.](/resources/blog/vancouver-apartment-regulations-family-unit-mix-october-27-2026)
- [Vancouver Votes Oct. 17: How Every Major Party Would Change Housing, Zoning and Rentals](/resources/blog/vancouver-election-2026-housing-platforms-compared)
- [Can Neighbours Stop a Vancouver Rezoning in Court? The West 29th and Ash Ruling Says Rarely](/resources/blog/king-edward-station-rental-rezoning-court-challenge-dismissed-2026)`,
  },
  {
    slug: "fairview-south-granville-broadway-plan-rentals-final-vote-nov-17",
    title: "About 1,000 Broadway Plan Rentals in Fairview and South Granville Head to a Final Vote on Nov 17",
    seoTitle: "Fairview and South Granville Rentals Face Final Vote Nov 17",
    excerpt:
      "Vancouver council's Nov 17 agenda includes final bylaws for about 1,000 Fairview and South Granville rentals. What it means for owners, buyers and renters.",
    date: "November 2026",
    datePublished: "2026-11-17",
    dateModified: "2026-11-17",
    category: "Neighbourhoods",
    readTime: "~7 min read",
    image: "/images/blog/fairview-south-granville-broadway-plan-rentals-final-vote-nov-17.webp",
    imageAlt: "Aerial view of Fairview in Vancouver on a sunny day, with Granville Island and False Creek marinas on the left, low-rise condos and trees in the foreground, and downtown towers in the distance",
    imageCredit: {
      author: "Canmenwalker",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Fairview_Aerial_view_2025.jpg",
    },
    content: `> On Tuesday, November 17, 2026, Vancouver City Council is set to consider 16 bylaws at its first regular meeting since the October election, many of them the final step for rezonings council already approved at public hearings. Three are Broadway Plan rental projects in Fairview and South Granville: two 21-storey buildings with 507 rental homes for Vancouver General Hospital and Vancouver Coastal Health staff at 816-860 West 13th Avenue and 2915-2925 Willow Street; a 38-storey, 337-unit rental tower at 1470-1476 West Broadway beside South Granville station; and a 21-storey, 162-unit rental building at 1125 West 10th Avenue. Together that is about 1,006 rental homes. A 12-storey, 147-room hotel at 901 West Broadway, approved in 2022, is also on the list. Enactment is the last council step before a project can move on to development and building permits.

I'm Aparna Kapur with Oakwyn Realty. Most of my work is on Vancouver's south side, but plenty of my clients own, rent or shop for condos in Fairview and South Granville, a short trip up Cambie or Oak. Tuesday's meeting is mostly procedural, but it is the moment these three projects stop being "approved in principle" and become actual zoning. Here is what is on the list and what it could mean if you live nearby.

## What is on the Nov 17 agenda for Fairview and South Granville

| Address | What the City approved | Rental homes | Below-market | Public hearing |
|---|---|---|---|---|
| 816-860 W 13th Ave and 2915-2925 Willow St (across from VGH) | Two 21-storey mixed-use buildings, FSR 7.40, 66.6 m, 49-space childcare | 507 | 100% of units at rents no higher than the City's Class B DCL waiver averages | Feb 19, 2026 |
| 1470-1476 W Broadway (South Granville) | 38 storeys, 123 m, FSR 16.16, job space on the 2nd floor, secondary South Granville station entrance | 337 | 20% of floor area, starting at 10% below city-wide average rents (CMHC) | Feb 19, 2026 |
| 1125 W 10th Ave | 21 storeys, FSR 9.1, 69 m, ground-floor commercial space | 162 | 20% of residential floor area (33 units, per the City's staff presentation) | Jan 22, 2026 |
| 901 W Broadway | 12-storey hotel, 147 rooms, restaurant at grade, FSR 7.95 | 0 (hotel) | n/a | Jul 12, 2022 |

Figures are the City's approved numbers from its public hearing documents and Shape Your City project pages.

## 1. 13th and Willow: hospital workforce housing across from VGH

Council first approved this site in April 2025 for two 21-storey buildings with 354 rental homes. The developer, PC Urban, came back with a new application that council approved at a public hearing on February 19, 2026. It raises the count to 507 homes and changes the affordability terms from 20% of the floor area at below-market rents to 100% of units at rents no higher than the averages set for the City's Class B DCL waiver, with priority for VGH and VCH staff. The height, density and 49-space childcare stay as approved.

According to a March 31, 2026 announcement from Harrison Street Asset Management and PC Urban, the plan is 78 studios, 351 one-bedrooms and 78 two-bedrooms, fully furnished with utilities and Wi-Fi included, plus an 11,000 sq ft extended-hours childcare. Staff would get priority access through a nomination agreement with VGH. That announcement projected a groundbreaking in August 2026 and delivery in June 2029, and PC Urban lists the project value at $260 million. I have not seen confirmation of a start date, and the CD-1 bylaw itself is only now up for enactment.

## 2. 1470-1476 West Broadway: the tallest of the three

Gracorp's tower at South Granville grew from the original June 2024 application (34 storeys, 300 rentals, FSR 13.0) to 38 storeys, 337 rentals and FSR 16.16 in a September 2025 revision. It keeps a secondary entrance to the Broadway Subway's South Granville station and puts job space on the second floor. Twenty percent of the floor area is set aside for below-market rentals, with starting rents 10% below CMHC's city-wide averages.

## 3. 1125 West 10th Avenue: 162 rentals on a site with existing tenants

Sightline Properties' 21-storey building would bring 162 rental homes, with 20% of the residential floor area below market. The City's Tenant Relocation and Protection Policy applies to this site, which means eligible renters there get relocation help and protections. A [voche.me summary of CityHallWatch's November 13 agenda preview](https://voche.me/news/vancouver-council-november-17-18-first-meeting-2026) says the project replaces a 25-unit building built in 1964; that detail comes from the news report, not from a City document I could find. City staff listed public benefits of $1.8 million in development cost levies and $0.2 million in public art.

## Why a "final vote" matters

A public hearing approval is approval "in principle." The City's own wording says it does not oblige council to enact the bylaw, and the developer has to meet conditions first. Enactment is the last council step before the developer can move ahead with development and building permits. Because this is a new council, the agenda lists which councillors need to review the earlier hearing proceedings before they are eligible to vote on each bylaw. For both 13th and Willow and 1470-1476 West Broadway, that includes Mayor Pete Fry and seven councillors.

## What it means for you

- **Condo owners in Fairview and South Granville:** If these bylaws are enacted, expect years of construction near VGH and on Broadway once permits are issued. Longer term, new rentals, a childcare and street-level shops add the kind of amenities buyers pay for near a subway station. If you plan to sell in the next two to three years, think about how construction views and noise will show up in your listing.
- **Buyers:** Fairview resale condos near future stations may end up competing with brand-new, furnished rentals for the same young professional and healthcare-worker demand. That can soften rents nearby, which matters if you plan to rent your unit out.
- **Investors:** About 1,000 purpose-built rentals within a few blocks is real new supply. Underwrite rents conservatively for small one-bedrooms and studios in this pocket.
- **Renters, especially VGH and VCH staff:** The 13th and Willow project is designed for you. Watch for the nomination process through VGH closer to completion.
- **Owners of older walk-ups and small lots nearby:** Each approval sets a reference point for what the Broadway Plan allows on nearby sites. Talk to a professional before assuming your lot has the same potential; every site is different.

## How to follow it

1. Read the agenda on the City's council site (Nov 17, 2026 regular council meeting, By-laws 1 to 16).
2. Watch live at 9:30 am on Tuesday, Nov 17. These bylaws follow public hearings that have already closed, so council does not take new public input on them.
3. Follow each project on Shape Your City for development permit updates.

## FAQ

**Is the 38-storey tower at South Granville approved?** Council approved the rezoning in principle at a public hearing on February 19, 2026. The bylaw on the November 17 agenda is the final enactment step, and council is set to consider it that morning.

**Who can rent at 13th and Willow?** The project prioritizes VGH and VCH staff through a nomination agreement, with all units at rents no higher than the averages set for the City's Class B DCL waiver, according to the City and the developer.

**How many rental homes are on the Nov 17 list in Fairview and South Granville?** About 1,006 across three projects: 507 at 13th and Willow, 337 at 1470-1476 West Broadway and 162 at 1125 West 10th Avenue.

**When will they be built?** Only 13th and Willow has a published target: its developers projected delivery in June 2029. None of the three can get building permits until its rezoning bylaw is enacted.

**Can I speak to council about these bylaws on November 17?** No. The public hearings for these projects have already happened, so council does not hear new speakers on the enactment bylaws.

Thinking about buying or selling in Fairview or South Granville while the Broadway Plan reshapes the area? I can show you how nearby projects might affect a specific building and help you plan the timing. Call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

---

*Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver's south side, and buyers across downtown and the North Shore. This post is general information based on the sources below and the City's agenda as published before the meeting. It is not legal, tax, or investment advice. Confirm the outcome of the vote and current project details with the City before you decide.*

**Sources:**
- [City of Vancouver, Council agenda, November 17, 2026](https://council.vancouver.ca/20261117/regu20261117ag.htm)
- [voche.me editors, "Vancouver council's first regular meeting on November 17 brings housing rezonings, Park Board motion and tenant rights debate" (Nov 15, 2026, citing CityHallWatch's Nov 13 preview)](https://voche.me/news/vancouver-council-november-17-18-first-meeting-2026)
- [City of Vancouver, Public Hearing Summary and Recommendation, CD-1 Rezoning: 816-860 West 13th Avenue and 2915-2925 Willow Street (Feb 19, 2026)](https://council.vancouver.ca/20260219/documents/phea2sr.pdf)
- [Shape Your City, 816-860 W 13th Ave and 2915-2925 Willow St rezoning application](https://www.shapeyourcity.ca/816-860-w-13-ave-and-2915-2925-willow-st-2)
- [Harrison Street Asset Management, "Harrison Street and PC Urban to Build Vancouver Health Housing" (Mar 31, 2026)](https://harrisonst.com/harrison-street-asset-management-and-pc-urban-to-develop-507-unit-healthcare-workforce-housing-community-near-vancouver-general-hospital/)
- [PC Urban, 13th and Willow project page](https://www.pcurban.ca/project/13th-willow/)
- [Shape Your City, 1470-1476 W Broadway rezoning application](https://www.shapeyourcity.ca/1470-1476-w-broadway)
- [City of Vancouver, Public Hearing Summary and Recommendation, CD-1 Rezoning: 1125 West 10th Avenue (Jan 22, 2026)](https://council.vancouver.ca/20260122/documents/phea3sr.pdf)
- [City of Vancouver, Staff Presentation, CD-1 Rezoning: 1125 West 10th Avenue (Jan 22, 2026)](https://council.vancouver.ca/20260122/documents/phea3ppt.pdf)
- [Shape Your City, 1125 W 10th Ave rezoning application](https://www.shapeyourcity.ca/1125-w-10-ave)
- [Shape Your City, 901 W Broadway rezoning application (approved Jul 12, 2022)](https://www.shapeyourcity.ca/901-w-broadway)

**Related reading:**
- [Can Neighbours Stop a Vancouver Rezoning in Court? The West 29th and Ash Ruling Says Rarely](/resources/blog/king-edward-station-rental-rezoning-court-challenge-dismissed-2026)
- [Vancouver Votes Oct. 17: How Every Major Party Would Change Housing, Zoning and Rentals](/resources/blog/vancouver-election-2026-housing-platforms-compared)
- [Vancouver's New Apartment Rules Kick In October 27. Here's the Family Unit Mix.](/resources/blog/vancouver-apartment-regulations-family-unit-mix-october-27-2026)`,
  },
  {
    slug: "vancouver-luxury-home-sales-2026-west-side-west-vancouver",
    title: '$3M+ Home Sales Fell 17% in Greater Vancouver. Is This the Move-Up Window for West Side and West Van Families?',
    seoTitle: '$3M+ Home Sales Fell 17% in Greater Vancouver',
    excerpt:
      'Greater Vancouver $3M+ home sales fell 17% in Jan to Sept 2026, per REMAX. What it means for move-up buyers and sellers on the West Side and in West Van.',
    date: "November 2026",
    datePublished: "2026-11-13",
    dateModified: "2026-11-13",
    category: "Market Analysis",
    readTime: "~7 min read",
    image: "/images/blog/vancouver-luxury-home-sales-2026-west-side-west-vancouver.webp",
    imageAlt: "Aerial view of tree-lined Shaughnessy homes on Vancouver's West Side, looking north to Burrard Inlet and the North Shore mountains under a clear sky",
    imageCredit: {
      author: "Wpcpey",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Shaughnessy_2018.jpg",
    },
    content: `> According to REMAX Canada's Fall/Winter 2026 Spotlight on Luxury Report, 594 detached homes sold for $3 million or more in Greater Vancouver from January 1 to September 30, 2026, down 17% from 716 in the same period of 2025. Detached sales above $5 million fell much less (REMAX cites a decline of about 8%), and luxury townhome and condo sales each fell about 22%. REMAX names Vancouver's West Side and West Vancouver as the areas where affluent detached buyers keep concentrating, and says softer prices are narrowing the gap between what a family's current home sells for and what the next home costs, which is drawing some move-up buyers back.

I'm Aparna Kapur with Oakwyn Realty. I work with buyers and owners on Vancouver's south side, and I also help people buying on the West Side and the North Shore. A 17% drop in $3 million-plus detached sales sounds like a stall. For a family trying to move up, it may be something else: a narrower gap between the home they have and the home they want.

## The numbers

| What REMAX measured | January 1 to September 30, 2026 vs. 2025 |
|---|---|
| Detached sales at $3 million and up (Greater Vancouver) | 594 vs. 716, down 17.0% |
| Same measure in January to April | Down about 19.8%, so the year-to-date gap has narrowed a little |
| Detached sales above $5 million | Eased about 8% |
| Luxury townhome and condo sales | Each fell about 22% |
| Ultra-prime condo sales above $5 million | Held steady with last year |

REMAX sets each market's luxury threshold at twice its average sale price, which puts Greater Vancouver at $3 million. The standout sale of the year was a $28 million double-lot estate on Point Grey Road with water views.

For context, Greater Vancouver had the steepest luxury decline of the 13 Canadian markets REMAX tracked, ahead of Oakville (down 16.7%) and the GTA (down 9.4%). Burlington, Calgary, St. John's, Edmonton and Saskatoon all posted double-digit gains.

## Why buyers are hesitating

REMAX points to three things weighing on the top of the Vancouver market: economic and trade uncertainty, Vancouver's "multiple layers of ownership and transaction taxes," and the Bank of Canada's October 28 rate increase to 2.5%, which came after the report's study period. The report describes the buyer mood as "paralysis by analysis," with many people who can afford to buy choosing to wait.

## Who is still buying

REMAX describes three groups that are active right now:

1. **Move-up buyers** who see a smaller dollar gap between selling their current home and buying a bigger one, and who have enough equity that mortgage rates matter less.
2. **Right-sizers** trading large detached houses for luxury condos or townhomes.
3. **Multi-generational families** using family support to buy homes that can house more than one generation, a trend REMAX links to changing local zoning.

Most active buyers, it says, are established local families, business owners, professionals and Canadians returning from abroad.

## What it means on the West Side and in West Vancouver

**Move-up buyers.** If you own a condo, townhome or starter house and want a detached home on the West Side or in West Van, the math may be better now than it has been in years. Your home likely sells for less than it would have in 2022, but the home you want has usually come down more in dollar terms. The number that matters is the net gap after both deals, including property transfer tax, legal fees, commissions, moving costs and any mortgage penalty, not just the discount on the house you want.

**Sellers.** REMAX's message is that buyers have more choice and more leverage, but "not a blank cheque." Homes that are priced to the market are selling; ambitious asking prices are sitting. Rarity still commands a premium: waterfront, protected views and turnkey homes on the best streets remain in short supply even in a slow year.

**Condo right-sizers.** Coal Harbour, Yaletown and False Creek are still where REMAX sees luxury condo demand. With luxury condo sales down about 22%, downsizers have room to negotiate.

**Multi-generational buyers.** City of Vancouver zoning changes that allow more homes on a single lot, and a similar proposed change in West Vancouver, are part of why REMAX sees more families shopping for homes that can hold grandparents, adult children or a suite. In West Vancouver, the District's proposed bylaw allowing up to four units on most single-family lots (six near frequent transit) has passed third reading and is awaiting Ministry of Transportation and Transit approval before council can adopt it.

## The policy wildcards

- **Foreign buyers:** Budget 2026 (Nov 5) proposes extending the federal ban on foreign purchases of existing homes to January 1, 2029, while exempting new homes. That would not open up resale West Side or West Van detached houses to non-Canadian buyers. B.C.'s separate 20% additional property transfer tax on foreign buyers in Metro Vancouver also still applies, and the incoming B.C. Conservative government has said only that it is reviewing the federal changes (Vancouver Sun, Nov 12).
- **Provincial housing taxes:** Industry groups including the B.C. Real Estate Association and the Urban Development Institute are asking the new provincial government to revisit the Speculation and Vacancy Tax, the Step Code and a planned PST expansion (Business in Vancouver, Nov 12). REMAX says a change in provincial leadership "has raised hopes" that taxation and permitting will be revisited. Nothing has changed yet.
- **Rates:** The Bank of Canada raised its policy rate to 2.5% on October 28, after the report's study period, and said there could be a need to increase it further. Buyers relying on a fixed-rate pre-approval should check when their rate hold expires.

## FAQ

**How much did luxury home sales fall in Vancouver in 2026?** REMAX counts 594 detached sales at $3 million or more in Greater Vancouver from January to September 2026, down 17% from 716 a year earlier.

**What counts as a luxury home in Vancouver?** REMAX uses $3 million, which is twice Greater Vancouver's average sale price.

**Which Vancouver neighbourhoods are luxury buyers still targeting?** REMAX names Vancouver's West Side and West Vancouver for detached homes, and Coal Harbour, Yaletown and False Creek for luxury condos.

**Is now a good time to move up to a detached home?** It depends on your net gap and your financing. Softer prices have narrowed the gap between starter homes and move-up homes, but closing costs and higher borrowing costs still add up. Run the numbers on both sides of the trade before you list.

**Can foreign buyers purchase West Vancouver houses in 2027?** Under the federal proposal in Budget 2026, no: the ban on buying existing homes would be extended to January 1, 2029, with only new homes exempted. The proposal still needs legislation.

If you want a free net trade-up gap estimate for a West Side or West Vancouver move, call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

---

*Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver's south side, and buyers across downtown and the North Shore. This post is general market information based on the sources below. It is not legal, tax, or investment advice. Confirm current listings, tax rules and financing details before you decide.*

**Sources:**
- [REMAX Canada, Fall/Winter 2026 Spotlight on Luxury Report (Nov 9, 2026)](https://blog.remax.ca/luxury-real-estate-report/)
- [REMAX Canada news release via Newswire, "Luxury Home Sales Rise in Seven of 13 Canadian Markets..." (Nov 9, 2026)](https://www.newswire.ca/news-releases/luxury-home-sales-rise-in-seven-of-13-canadian-markets-as-regional-strength-drives-demand-says-remax-canada-885590677.html)
- [Money.ca via Yahoo Finance, "Luxury home sales dropped 17% in Vancouver and 9.4% in the GTA..." (Nov 12, 2026)](https://ca.finance.yahoo.com/news/luxury-home-sales-dropped-17-123000733.html)
- [Nathan Griffiths and Stephanie Ip, Vancouver Sun, "Why a foreign buyer exemption on new homes likely won't do much for Vancouver, experts say" (Nov 12, 2026)](https://vancouversun.com/business/real-estate/foreign-buyer-exemption-wont-do-much-for-vancouver-experts-say)
- [Daisy Xiong, Business in Vancouver, "Industry leaders urge new B.C. government to revisit housing policies" (Nov 12, 2026)](https://www.biv.com/news/real-estate/industry-leaders-urge-new-bc-government-to-revisit-housing-policies-12998747)
- [District of West Vancouver, Small-Scale Multi-Unit Housing (Bylaw 5446 status)](https://www.westvancouver.ca/business-development/housing/small-scale-multi-unit-housing)
- [Bank of Canada, "Bank of Canada raises the policy rate by 25 basis points to 2.5%" (Oct 28, 2026)](https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/)

**Related reading:**
- [West Vancouver Bylaw 5446: Four to Six Units on Most Lots (What Council Decides September 21)](/resources/blog/west-vancouver-bylaw-5446-four-to-six-units-september-2026)
- [Townhouses in First Shaughnessy? A Second Heritage Rezoning Lands on Douglas Crescent](/resources/blog/first-shaughnessy-intracorp-heritage-townhouses-douglas-crescent-2026)
- [Vancouver Real Estate Market Update: The June 2026 Numbers](/resources/blog/vancouver-market-update-june-2026)`,
  },
  {
    slug: "king-edward-station-rental-rezoning-court-challenge-dismissed-2026",
    title: "Can Neighbours Stop a Vancouver Rezoning in Court? The West 29th and Ash Ruling Says Rarely",
    seoTitle: "Court Upholds West 29th and Ash Rentals Near King Edward",
    excerpt:
      "A B.C. court upheld Vancouver's approval of 229 rentals at West 29th and Ash near King Edward station. What judges review in a rezoning challenge.",
    date: "October 2026",
    datePublished: "2026-10-12",
    dateModified: "2026-10-12",
    category: "Neighbourhoods",
    readTime: "~7 min read",
    image: "/images/blog/king-edward-station-rental-rezoning-court-challenge-dismissed-2026.webp",
    imageAlt: "Tree-lined Vancouver street with brick and stone mid-rise buildings on both sides under a clear sky in early autumn",
    content: `> A B.C. Supreme Court judge has upheld Vancouver council's July 2025 approval of about 230 secured market rental homes at West 29th Avenue and Ash Street, near King Edward station. In *Cambie Corridor Neighbourhood Association v. Vancouver (City)*, 2026 BCSC 1744 (September 15, 2026), the court found the public hearing was fair even though the developer's confidential financial documents were not released, and found council's decision reasonable even though no below-market rental units were required. The petition was dismissed, with costs payable to the City and the developer. The short version for owners: a judicial review checks how council decided, not whether the project is a good idea.

I'm Aparna Kapur with Oakwyn Realty. I work with a lot of buyers and owners on Vancouver's south side, and this file sits a short walk from Queen Elizabeth Park and the Oakridge area I cover every day. The ruling also lands days before Vancouver elects the council that will decide the next round of rezonings, so it is worth understanding what a court will and won't look at.

*This post is general information about a court decision. It is not legal advice.*

## The site and how it got here

The land assembly at 520 to 590 West 29th Avenue and 4510 to 4550 Ash Street is about 500 metres (roughly a 10-minute walk) from King Edward station on the Canada Line, half a block west of Queen Elizabeth Park and a block east of BC Children's Hospital. This part of the Cambie Corridor has been shifting from detached houses to townhouses.

| When | What happened |
|---|---|
| 2018 | The City rezoned the properties to RM-8A, allowing townhouses up to three storeys and 1.2 FSR |
| September 2022 | Sightline Properties obtained development and building permits for 46 strata townhouses, expected to sell for about $2 million to $2.3 million each, and paid a $1.2 million density bonus contribution. It demolished the houses and began construction, but the townhouse market softened and it had no presales |
| June 2024 | After the Province's transit-oriented area (TOA) law, Sightline applied to rezone for two six-storey rental buildings and two townhouse blocks, 230 secured rental homes in total, raising density from 1.2 to 3.0 FSR |
| July 8, 2025 | After a public hearing, council approved the rezoning unanimously |
| August to December 2025 | The development permit was approved in August with 229 units, the rezoning bylaw was enacted in November, and the permit was issued December 18 |
| August 2025 | The Cambie Corridor Neighbourhood Association filed its petition for judicial review |
| September 15, 2026 | Justice Morellato dismissed the petition |

**The central issue was below-market rent.** The City's TOA rezoning policy normally asks rental projects in this tier to provide at least 20% of residential floor area as below-market rental, at rents at least 10% under CMHC's citywide average. Sightline initially proposed that. City staff later recommended approving the project as 100% market rental, after their own pro forma review concluded the rezoning would not create enough land value lift to support below-market units, partly because the existing RM-8A zoning already allowed more than most nearby RA-1 lots. No community amenity contribution was required. The staff report listed about $5.76 million in development cost levies and about $297,000 for public art as other public benefits, along with the 230 rentals secured for 60 years or the life of the building, whichever is longer.

## What the residents raised

At the July 2025 hearing, 12 speakers opposed the application and one neighbour spoke in favour. Concerns included parking and traffic, setbacks and massing, school capacity, the waiver of the below-market rental and amenity requirements, and how the below-market component came to be removed. Several speakers said they could not properly assess that change without seeing the developer's pro forma or the City's detailed analysis. Some later formed the association, which says its purpose is to advocate for transparent, fair and lawful planning in the Cambie Corridor. Its members told the court they do not oppose development or more rental housing, provided the public gets enough information to assess the public interest.

In court, the association made two main arguments: that the hearing was procedurally unfair because the financial documents behind the staff recommendation were never disclosed, and that council's decision was unreasonable because council did not explain why it departed from the TOA policy's below-market rental expectation. The developer argued the association should not have standing to bring the case at all. The judge granted standing, finding the association raised serious issues and that its members, as owners and residents, have a genuine interest in the fairness and transparency of council's process.

## What the court decided

- **Disclosure.** The City generally meets its duty by disclosing everything council itself considers. Here, council and the public saw the same material, including the staff referral report, which was released about seven weeks before the hearing and explained why no below-market units were proposed. Council never saw the pro forma either. The judge accepted City evidence that releasing developer cost and revenue figures could hurt competitive tendering and the City's own future negotiations.
- **Policy is guidance.** The association accepted that the TOA rezoning policy does not legally bind council. The judge found the record showed council understood the below-market and amenity issue and approved the project for stated reasons: 230 secured rentals in a low-vacancy city, plus levies and the public art contribution.
- **Relying on staff.** Councillors were entitled to rely on the staff report and the public's submissions without redoing the financial analysis themselves. The transcript showed councillors questioned staff on the points speakers raised.
- **Result.** The petition was dismissed in its entirety, with costs payable by the association to the City and Sightline.

## What a court will and won't review

In plain terms, a judicial review is not an appeal on the planning merits. The court does not decide whether six storeys is right for the block or whether below-market units should have been required. It asks two narrower questions:

1. **Was the process fair?** For example, did the public get the material council relied on in time to respond?
2. **Was the decision reasonable?** Is there a rational, transparent explanation in the record, within what the law allows council to do?

Courts give elected councils a lot of room on planning judgment. That does not make a challenge meaningless. Courts have set aside municipal decisions where documents council relied on were not disclosed in time. But a petition that is really about whether a project is a good idea will usually be answered at the council table, not in court. Anyone weighing a challenge should get advice from a lawyer, including on cost exposure.

## Why it matters for owners, buyers and sellers

**If you own near a SkyTrain or Canada Line station:** Provincial TOA rules limit how far council can restrict height and density near stations. On these Tier 3 lands, council cannot use zoning to prohibit up to eight storeys and 3.0 FSR, though staff told council it could still refuse an application on other planning grounds. This ruling adds that a court will usually defer once council has approved. A legal challenge is better read as a possible delay than a likely reversal.

**If you are buying a detached home or townhouse near a station:** A rental or mid-rise neighbour is a realistic outcome. For some lots that is assembly upside. For others it changes the outlook and street traffic. Check the City's TOA map and nearby rezoning files before you write an offer.

**If you are watching new-build strata:** The original plan here was $2 million-plus townhouses that never found presale buyers, and the developer pivoted to rental. That says something about where new townhouse demand sat in this pocket.

**For the election:** How strictly the below-market rental expectation is applied in TOA rezonings is a council policy choice. The council elected on October 17 can tighten it, loosen it, or keep the case-by-case approach this ruling reviewed. My [side-by-side of the parties' housing platforms](/resources/blog/vancouver-election-2026-housing-platforms-compared) covers what each party says about zoning and approvals.

## FAQ

**What was approved at West 29th and Ash?** Two six-storey secured market rental buildings and two townhouse blocks, approved as 230 homes and permitted at 229, near King Edward station.

**Did the court say the City must publish developer financials?** No. It found the City met its duty by disclosing everything council considered, including staff's summary of their own pro forma analysis.

**Does Vancouver require below-market rentals near transit?** Its TOA rezoning policy expects them in many rental rezonings, but the policy is not binding, and the court found council's decision to approve without them was reasonable on this record.

**Can neighbours still challenge a rezoning?** Yes, through judicial review in the B.C. Supreme Court. The court reviews fairness and reasonableness, not the planning merits, and the unsuccessful side can be ordered to pay costs.

**Who decides future rezonings?** The council elected on October 17, 2026.

If you want to talk through what a nearby rezoning could mean for a home you own or are thinking of buying, call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

---

*Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver's south side, and buyers across downtown and the North Shore. This post is general information about a published court decision. It is not legal, planning, or investment advice. If you are considering a legal challenge or are affected by a rezoning, speak with a lawyer. Confirm project and zoning details with the City of Vancouver before you decide.*

**Sources:**
- [Cambie Corridor Neighbourhood Association v. Vancouver (City), 2026 BCSC 1744 (Sept. 15, 2026), BC Courts](https://www.bccourts.ca/jdb-txt/sc/26/17/2026BCSC1744.htm)
- [Kenneth Chan, Daily Hive, "B.C. court rejects challenge to rescind approval of 229 rental homes in Vancouver's Cambie Corridor" (Sept. 25, 2026)](https://dailyhive.com/vancouver/520-590-west-29th-avenue-4510-4550-ash-street-vancouver-rental-housing-sightline-cambie-corridor-legal-challenge)
- [Dentons Commercial Litigation Blog, "BC Supreme Court finds public not entitled to developer's confidential financial information on municipal rezoning application" (Oct. 2026)](https://www.commerciallitigationblog.com/bc-supreme-court-finds-public-not-entitled-to-developers-confidential-financial-information-on-municipal-rezoning-application/)
- [Stewart McDannold Stuart, "Cambie Corridor Neighbourhood Ass'n: Municipal Policy Does Not Typically Form Legal Entitlements" (Sept. 2026)](https://sms.bc.ca/2026/09/municipal-policy-does-not-typically-form-legal-entitlements/)

**Related reading:**
- [Vancouver Votes Oct. 17: How Every Major Party Would Change Housing, Zoning and Rentals](/resources/blog/vancouver-election-2026-housing-platforms-compared)
- [Vancouver's New Apartment Rules Kick In October 27. Here's the Family Unit Mix.](/resources/blog/vancouver-apartment-regulations-family-unit-mix-october-27-2026)
- [Townhouses in First Shaughnessy? A Second Heritage Rezoning Lands on Douglas Crescent](/resources/blog/first-shaughnessy-intracorp-heritage-townhouses-douglas-crescent-2026)`,
  },
  {
    slug: "vancouver-election-2026-housing-platforms-compared",
    title: "Vancouver Votes Oct. 17: How Every Major Party Would Change Housing, Zoning and Rentals",
    seoTitle: "Vancouver Election 2026: Housing Platforms Compared",
    excerpt:
      "Vancouver votes Oct. 17. A neutral side-by-side of seven parties' housing platforms on permits, city land, renters and the ODP, plus how and when to vote.",
    date: "October 2026",
    datePublished: "2026-10-11",
    dateModified: "2026-10-11",
    category: "Market Analysis",
    readTime: "~8 min read",
    image: "/images/blog/vancouver-election-2026-housing-platforms-compared.webp",
    imageAlt: "Downtown Vancouver skyline and the Vancouver Convention Centre seen across Coal Harbour from a rocky Stanley Park shoreline under a clear blue sky",
    content: `> Vancouver votes on Saturday, October 17, 2026, from 8 am to 8 pm at any of 85 voting places. As of October 11, one advance voting day is left: Tuesday, October 13, 8 am to 8 pm, at any of 59 advance voting places. Housing is central to all seven mainstream civic parties' platforms. They differ most on permitting, the use of city land, renter protections, the pause on net new supportive housing, and whether to keep the city's new Official Development Plan (ODP). Below is a side-by-side summary of what each party says it would do, in alphabetical order.

I'm Aparna Kapur with Oakwyn Realty. Clients keep asking me what this election could mean for their property, their rent, or the home they hope to buy. I can't tell you how to vote, and I won't. What I can do is lay out what each party has said about housing, in the same format for each one, so you can compare them yourself.

*This post is informational only. It is not an endorsement of any party or candidate, and parties appear in alphabetical order.*

## How and when to vote

These details come from the City of Vancouver's election pages ([vancouver.ca/vote](https://vancouver.ca/your-government/2026-municipal-election.aspx)) as of October 11, 2026:

| Item | What the City says |
|---|---|
| Election Day | Saturday, October 17, 8 am to 8 pm, at any of 85 voting places |
| Remaining advance voting | Tuesday, October 13, 8 am to 8 pm, at any of 59 advance voting places (the October 3, 7 and 10 advance days have passed) |
| Where | You can vote at any voting place in the city. Use the City's [where to vote map](https://vancouver.ca/election/2026/where-to-vote.aspx) |
| Vote by mail | The deadline to have a package mailed out has passed. You can still request a package for pickup at the Election Office (305 West 8th Ave.) until **October 13 at noon**. Completed ballots must be **received by 8 pm on October 17**, and the City suggests using a drop box if you pick up late |
| What to bring | Your Voter Information Card if you have one. If you are not registered, you can register at the voting place with two pieces of ID that together show your name (on both), your address (on at least one) and your signature (on at least one) |
| What's on the ballot | 1 mayor, 10 councillors, 7 Park Board commissioners, 9 school trustees, 3 Capital Plan borrowing questions and 2 plebiscite questions |

To vote you must be 18 or older on October 17, a Canadian citizen, and have lived in B.C. for at least six months. You must also have lived in Vancouver, or owned property registered in your name in Vancouver, for at least 30 days before you register. Voters living in UBC or the University Endowment Lands vote only for school trustees and have their own voting places. Questions go to 3-1-1 or the Election Office at 604-829-2010.

## The quick answer

Using Business in Vancouver's October 6 summary of the seven mainstream parties' housing platforms:

- **Faster approvals** appear in nearly every platform, through different tools: pre-approved designs, merging departments, replacing the Vancouver Building Bylaw, fee deferrals, or simpler zoning.
- **City-owned land or city-owned housing for affordable homes** is proposed in some form by ABC Vancouver, COPE, the Green Party (through a public housing bond), OneCity, the Vancouver Liberals and Vote Vancouver.
- **A renters' office** is proposed by COPE, OneCity, TEAM for a Livable Vancouver and the Vancouver Liberals.
- **The pause on net new supportive housing** would continue under ABC Vancouver until the province sets binding municipal targets. OneCity and the Vancouver Liberals say they would reverse it.
- **The ODP** would be replaced under TEAM for a Livable Vancouver's platform, which also proposes repealing the Broadway, Jericho, Rupert and Renfrew, and Villages plans. It is the only party in the summary proposing to replace the ODP.

Daily Hive counted 130 names on the ballot, including independents and smaller parties. The City's "Who is running" page on vancouver.ca has the full list.

## Side by side

Positions below are the parties' own claims as compiled by Business in Vancouver from news conferences, press releases and party websites. A dash means that topic was not highlighted in that party's summary. It does not mean the party has no position.

| Party | Building and permits | Affordable homes and city land | Renters | Supportive housing |
|---|---|---|---|---|
| ABC Vancouver | Keep speeding up permits; make townhouses, rowhouses, multiplexes and family-sized apartments easier to build; explore a temporary "Start Building Vancouver" fee reduction or deferral | Stronger mandate for the Vancouver Housing Development Office to find underused city land; essential-worker housing partnerships | Seek BC Housing funding to replace aging SRO buildings while protecting current residents | Continue the pause on net new supportive housing until the province sets binding municipal targets |
| COPE | - | More than 20,000 affordable units of many types; buy apartments for public housing and co-ops; citywide public land trust; fund housing through a mansion tax, a tripled empty homes tax and a tax on non-resident investors | Bring back the renters' office; citywide anti-displacement policy; allow pets in all rentals | Supportive housing included in its 20,000-unit target |
| Green Party of Vancouver | Pre-approved designs including prefab; partner with Build Canada Homes; streamline permits for low-rise apartments, rowhouses and townhouses; keep the Vancouver Building Bylaw | An "affordable housing czar"; a Vancouver Public Housing Bond; require large developments to provide affordable homes on site or contribute land, units or cash | A Rental Housing Acquisition and Preservation program for at-risk rental buildings | The housing czar would focus on non-market and supportive housing |
| OneCity Vancouver | Legalize 25-foot lots and single-stair buildings; allow four storeys with corner stores everywhere and six storeys near centres | 4,000 affordable homes on city land, with revenue recycled; a Community Land Trust Support Strategy | Bring back the renters' office; expand tenant relocation protections and cut the qualifying period to six months; end the pet ban in city-owned housing | Lift the freeze on net new supportive housing |
| TEAM for a Livable Vancouver | Simplify zoning and permits; reinstate minimum parking requirements; replace the ODP with a "Respect for Neighbourhoods Plan"; repeal the Broadway, Jericho, Rupert and Renfrew, and Villages plans | Mixed housing within neighbourhood scale; retain and build co-ops, especially larger family units | Establish a renters' office; protect older rental buildings from demolition | - |
| Vancouver Liberals | Replace the Vancouver Building Bylaw with the B.C. Building Code; merge the 12 departments that approve housing into one; let faith groups, co-ops and non-profits build without rezoning | A community land trust for city land; extend co-op and non-profit leases on city land with automatic renewals | Restore the renters' office; protect tenants from renovictions during city-led redevelopment | Reverse the pause; require 24-hour public bathrooms and showers at new supportive projects |
| Vote Vancouver | Simplify and speed up the development process; help faith-based landowners redevelop sites | Permanently affordable middle-income homes on public land with non-profit child care; pair the Affordable Housing Endowment Fund with city land; co-op and community housing with land trusts | - | Housing linked to mental health and addiction services; replace unsafe SROs with supportive housing |

Mayoral candidates named in Daily Hive's platform roundup include Ken Sim (ABC Vancouver), Pete Fry (Green Party), Colleen Hardwick (TEAM), Kareem Allam (Vancouver Liberals) and Rebecca Bligh (Vote Vancouver). The City's candidate list covers every race.

## Why this matters for owners and buyers

Vancouver's first ODP was approved in March 2026. The City says the ODP does not rezone any property by itself. But under the Vancouver Charter changes in provincial Bill 18 (2024), rezonings that are consistent with the ODP and at least 50% residential cannot hold a public hearing. That makes the ODP, and what the next council does with it, a real factor in redevelopment potential. The City says the ODP will be reviewed in 2030 and every five years after that.

In July, council voted against the Villages plan, which would have upzoned about 13,260 parcels for up to four, six and, near transit, eight storeys. Business in Vancouver notes that the Villages are still part of the ODP.

Some rules take effect no matter who wins. Vancouver's [new apartment rules start October 27](/resources/blog/vancouver-apartment-regulations-family-unit-mix-october-27-2026), including a citywide minimum of 35% two-or-more-bedroom units in new buildings with more than eight units.

The next council will also decide pending rezonings. Both of Intracorp's [First Shaughnessy heritage townhouse proposals](/resources/blog/first-shaughnessy-intracorp-heritage-townhouses-douglas-crescent-2026) will go to the new council, which is sworn in during the first week of November.

If you own a detached home, compare each platform's zoning, permitting and plan items against your own lot and street. If you rent, the renters' office and tenant-protection items are the ones to read closely. If you are buying, check whether a property sits inside an area plan that a party has proposed to keep, change or repeal.

## FAQ

**When is the Vancouver election?** Saturday, October 17, 2026, 8 am to 8 pm.

**Is there still advance voting?** Yes. The last advance voting day is Tuesday, October 13, 8 am to 8 pm, at any of 59 advance voting places.

**Can I still vote by mail?** Only by picking up a package at the Election Office (305 West 8th Ave.) by noon on October 13. Your ballot must be received by 8 pm on October 17.

**Will the new council decide pending rezonings?** Yes. Intracorp's two Shaughnessy applications, for example, will be decided by the new council.

**Can a new council change the ODP?** Council can amend it, and the City has scheduled a formal review for 2030. TEAM for a Livable Vancouver is the party that has pledged to replace it.

If you want to talk through how any of these proposals could affect a specific property, call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

---

*Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver's south side, and buyers across downtown and the North Shore. This post is general information about the 2026 Vancouver election and is not an endorsement of any party or candidate. It is not legal, planning, or investment advice. Party positions are the parties' own statements as reported by the sources below. Confirm voting details with the City of Vancouver and platform details with each party before you decide.*

**Sources:**
- [City of Vancouver, 2026 election (key dates, ballot, vote by mail)](https://vancouver.ca/your-government/2026-municipal-election.aspx)
- [City of Vancouver, Where to vote (voting places and hours)](https://vancouver.ca/election/2026/where-to-vote.aspx)
- [City of Vancouver, "Advance voting opens Saturday for Vancouver Election" (Oct 1, 2026: eligibility, ID, vote by mail)](https://vancouver.ca/news-calendar/advance-voting-opens-saturday-for-vancouver-election-oct-2026.aspx)
- [Mike Howell, Business in Vancouver, "Vancouver civic election 2026: What the parties say about housing" (Oct 6, 2026)](https://www.biv.com/news/economy-law-politics/vancouver-civic-election-2026-what-the-parties-say-about-housing-12863809)
- [Hanna Hett, Daily Hive, "What are Vancouver municipal parties' major campaign promises?" (Sept 25, 2026)](https://dailyhive.com/vancouver/vancouver-municipal-parties-campaign-promises)
- [City of Vancouver, "City Council approves first Vancouver Official Development Plan" (Mar 12, 2026)](https://vancouver.ca/news-calendar/council-approves-vancouver-odp-mar-2026.aspx)
- [CityHallWatch, "Vancouver Villages plan rejected" (July 28, 2026)](https://cityhallwatch.wordpress.com/2026/07/28/vancouver-villages-plan-rejected-analysis-nuances-bigger-story/)
- [Mike Howell, "Intracorp Homes seeks second townhouse project in Shaughnessy" (Oct 5, 2026)](https://www.squamishchief.com/real-estate/intracorp-homes-seeks-second-townhouse-project-in-shaughnessy-12836841)

**Related reading:**
- [Vancouver's New Apartment Rules Kick In October 27. Here's the Family Unit Mix.](/resources/blog/vancouver-apartment-regulations-family-unit-mix-october-27-2026)
- [Townhouses in First Shaughnessy? A Second Heritage Rezoning Lands on Douglas Crescent](/resources/blog/first-shaughnessy-intracorp-heritage-townhouses-douglas-crescent-2026)
- [North Vancouver's Affordable Housing Fund Could Run Dry Within Five Years: What It Means for Buyers and Renters](/resources/blog/district-north-vancouver-housing-reserve-fund-runs-dry-five-years)`,
  },
  {
    slug: "district-north-vancouver-housing-reserve-fund-runs-dry-five-years",
    title: "North Vancouver's Affordable Housing Fund Could Run Dry Within Five Years: What It Means for Buyers and Renters",
    seoTitle: "DNV Housing Reserve Fund Could Run Dry Within Five Years",
    excerpt:
      "The District of North Vancouver's Housing Reserve Fund could be fully allocated within five years. Here is what the staff report says and why it matters.",
    date: "October 2026",
    datePublished: "2026-10-09",
    dateModified: "2026-10-09",
    category: "Neighbourhoods",
    readTime: "~4 min read",
    image: "/images/blog/district-north-vancouver-housing-reserve-fund-runs-dry-five-years.webp",
    imageAlt: "Snow-capped North Shore mountains above the North Vancouver waterfront skyline, with a loaded container ship crossing Burrard Inlet in the foreground",
    content: `> A September 24 staff report to District of North Vancouver council says the Housing Reserve Fund, about $27.4 million at the end of 2025, is projected to be fully allocated within the next five years, and that the District's current way of supporting affordable housing is not financially sustainable over the long term. The report was on council's October 5 agenda as an information report. It does not ask council to approve a new funding model.

I'm Aparna Kapur with Oakwyn Realty. If you own, buy or rent in the District of North Vancouver, this report is worth a few minutes, because it speaks to where future below-market homes will come from and what new density may cost builders.

## The numbers

| Item | What the staff report says |
|---|---|
| Total District support since the 2011 OCP | About **$279.8 million** as of July 2026 |
| Direct support | **$157.2 million** (foregone amenity contributions, waived development cost charges and permit fees, District-funded works and servicing) |
| Indirect support | **$122.6 million** (District land leased at nominal rent, reduced municipal tax revenue) |
| New affordable units supported | **1,691** across **28** projects (counts include care beds) |
| Units preserved | **94** in two existing buildings |
| Housing Reserve Fund balance | About **$27.4 million** on December 31, 2025 |
| Annual top-up | **$595,000** a year, adjusted for inflation, including about **$200,000** from the District's share of short-term accommodation tax |

That $279.8 million is a broad estimate of financial support and opportunity cost, not a tally of cash spent. A lot of it is money the District chose not to collect so that affordable units could get built.

Since the previous update in 2024, the District has secured **184** more affordable units in its four growth centres, including **72** at Seylynn Centre, **48** at Maplewood Gardens and **32** at Lynn Valley Mall.

## Why the money is getting tighter

The report points to the province's shift from negotiated community amenity contributions to the amenity cost charge framework. Some affordable projects are exempt from those charges, which helps builders, but the District still has to fund parks, recreation and services for the people who move in.

Staff say they will look at new ways to capture value from added density, citing Port Moody's approach of applying cash-in-lieu rates to density above provincial baseline requirements as a possible benchmark.

## What it means if you own, buy or rent on the North Shore

**Owners near growth centres:** If the District moves toward density-based cash-in-lieu, redevelopment math on larger lots near Lynn Valley, Lynn Creek, Maplewood and Lions Gate could shift. If you are thinking about selling to a builder or assembling with neighbours, stress-test land value assumptions against higher per-square-foot charges.

**Buyers:** Fewer District-subsidized below-market projects could mean the pipeline leans further toward market rental and strata, keeping pressure on entry-level prices.

**Renters:** New below-market supply will lean harder on senior government and non-profit partners, so timelines may stretch.

## What to watch

- Any staff report bringing a density cash-in-lieu policy to council.
- How the District's ongoing zoning bylaw rewrite (new R1 and R2 detached zones adopted July 20, 2026) interacts with funding.
- Council direction after the October 17 municipal election.

## FAQ

**Is the District cutting affordable housing?** No decision has been made. The report went to council for information only.

**When could the reserve run out?** Staff project it will be fully allocated within the next five years.

**Does this affect the City of North Vancouver?** No. The City and the District are separate municipalities, and this report covers the District only.

## Bottom line

The District has leaned on its own reserve and on foregone charges to get affordable homes built, and staff are now saying plainly that the model can't last as is. For North Shore owners near the growth centres, the next policy step could change what your land is worth to a builder. For buyers and renters, it is one more reason not to count on a quick wave of new below-market supply.

If you want to talk through what this could mean for a specific property or search in the District of North Vancouver, call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

---

*Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver's south side, and buyers across downtown and the North Shore. This post is general neighbourhood and policy context only and is not legal, planning, or investment advice. Confirm policy details and project status with the District of North Vancouver before you decide.*

**Sources:**
- [District of North Vancouver, "Affordable Housing Program Contributions (2011-2026)," information report to council dated September 24, 2026 (Attachment 19, October 5, 2026 council agenda package)](https://docs.dnv.org/documents/meeting-agenda-package-20261005.pdf#page=321)
- [Gagandeep Ghuman, The North Shore Local, "DNV housing reserve projected to be fully allocated within five years" (Oct 4, 2026)](https://www.thenorthshorelocal.com/dnv-affordable-housing-reserve-five-years/)
- [District of North Vancouver, Zoning Bylaw Rewrite](https://www.dnv.org/business-development/zoning-bylaw-rewrite)

**Related reading:**
- [North Vancouver's First New Elementary in 35 Years Is Open. Here's the Catchment.](/resources/blog/cloverley-elementary-north-vancouver-catchment-2026)
- [Vancouver Rents Rose While the Region Softened. West Van and North Van Still Top Canada](/resources/blog/vancouver-north-west-van-rents-september-2026)
- [First-time buyer programs in BC (2026)](/resources/blog/first-time-buyer-programs-bc-2026)`,
  },
  {
    slug: "first-shaughnessy-intracorp-heritage-townhouses-douglas-crescent-2026",
    title: "Townhouses in First Shaughnessy? A Second Heritage Rezoning Lands on Douglas Crescent",
    seoTitle: "First Shaughnessy Townhouse Rezoning: Douglas Crescent",
    excerpt:
      "Intracorp filed a second First Shaughnessy rezoning: 27 townhouses plus a 1912 heritage triplex on Douglas Crescent. What it means for owners and buyers.",
    date: "October 2026",
    datePublished: "2026-10-05",
    dateModified: "2026-10-05",
    category: "Neighbourhoods",
    readTime: "~5 min read",
    image: "/images/blog/first-shaughnessy-intracorp-heritage-townhouses-douglas-crescent-2026.webp",
    imageAlt: "Edwardian-era Vancouver heritage house painted purple with white trim, tall Ionic columns, and a covered front porch on an overcast day",
    content: `> Intracorp Homes has filed a second rezoning application in Vancouver's First Shaughnessy, this time for 1053-1069 Douglas Crescent near Oak Street. The proposal adds 27 townhouses on a roughly 45,209 sq. ft. two-lot site and converts the 1912 McMillan Residence, an Edwardian Foursquare house, into a triplex. It follows Intracorp's earlier application at 3738 Granville Street and 1499 Balfour Avenue for 27 three-storey strata townhouses (FSR 1.03, 10.8 m height) plus a triplex conversion of the protected 1911 Capenhurst Residence. Both seek to rezone from FSD (First Shaughnessy District) to CD-1, neither has a public hearing date, the City's online Q&A period opens November 25, 2026, and both will be decided by the Council elected on October 17.

I'm Aparna Kapur with Oakwyn Realty. First Shaughnessy is the most protected residential district in Vancouver, and this week it got its second townhouse proposal in about five weeks.

According to reporting by Mike Howell published October 5, Intracorp Homes has applied to rezone **1053-1069 Douglas Crescent** for **27 townhouses** and the conversion of a heritage house on the property into a **triplex**. The site is two adjacent lots fronting Douglas Crescent, about **45,209 sq. ft.** in total, in a district that is almost entirely large single-family homes.

## Two applications, one model

| | 3738 Granville St / 1499 Balfour Ave | 1053-1069 Douglas Cres. |
|---|---|---|
| Townhouses | 27 strata, three storeys, individual garages | 27 |
| Heritage house | 1911 Capenhurst Residence, converted to triplex and relocated to the Granville frontage | 1912 McMillan Residence (Edwardian Foursquare), converted to triplex |
| Zoning ask | FSD to CD-1 | FSD to CD-1 (per developer booklet) |
| Density / height | FSR 1.03, 10.8 m (36 ft.) | Not yet posted by the City |
| Status | Received May 6, 2026; Q&A Nov 25 to Dec 8 | Q&A begins Nov 25 |
| Decision | New Council after Oct 17 election | New Council after Oct 17 election |

The pitch is the same in both: keep the heritage house, put more homes around it. Intracorp's booklet says the Douglas Crescent project "secures permanent heritage protection and investment in a significant historic asset" and "introduces a meaningful supply of family-oriented, ground-oriented housing in a historically low-density area."

The City notes the Granville application "includes elements that are not consistent with" the First Shaughnessy Heritage Conservation Area Official Development Plan. That is why these go through a full rezoning rather than a permit.

## Why First Shaughnessy is different

First Shaughnessy has been a heritage conservation area since 2015, with its own district schedule (FSD) and design guidelines. Historically, extra units were mostly limited to protected heritage properties through conversions, infill, and coach houses.

Provincial small-scale multi-unit housing rules changed the baseline. In May 2024 the City amended FSD so every lot can have at least four units, after staff found every FSD lot was over 280 m² and **94%** were within 400 m of a frequent-service bus stop. What those rules did not do is allow 27-unit townhouse sites. Intracorp's applications are testing how far a heritage-retention trade can stretch.

Intracorp says an average of about **30** character-house retention projects have been filed with the city each year since 2018, including **25** in 2024, and argues that retaining and converting pre-1940 homes is complex enough that few builders try.

## What this means for you

**If you own a large First Shaughnessy estate:** A heritage house on a big lot has always been a constraint. These applications test whether it can become the anchor for a much bigger rezoning. If either is approved, expect land buyers to look harder at large heritage-protected sites. Your estate's value may increasingly depend on its land and redevelopment story, not just the house.

**If you are buying a detached home in Shaughnessy:** Check what is filed nearby. A 27-unit townhouse site next door changes traffic, sightlines, and construction timelines, even with a restored heritage house at the front. The City's Shape Your City pages and the rezoning map are the first places to look.

**If you want a westside ground-oriented home below detached prices:** These would be among the very few new strata townhouses inside First Shaughnessy. Pricing has not been announced. Nothing can be sold before rezoning, so it is a 2027-plus story at the earliest.

**If you are a heritage advocate or neighbour:** The online Q&A period opens **November 25**. Feedback through the City's process is where design and density changes usually get made, before a public hearing date is set.

## The election angle

Both applications land on the desk of the Council elected **October 17**, with inauguration in the first week of November. Whoever wins will set the tone for heritage-plus-density deals in Vancouver's lowest-density district. Treat this pair as an early signal of how the next Council handles gentle density on the westside.

## Bottom line

Intracorp now has two First Shaughnessy sites, 54 proposed townhouses, and two Edwardian heritage houses it says it will restore as triplexes. Neither has a hearing date, and the City has flagged the first one as inconsistent with the heritage plan. For owners and buyers in Shaughnessy, the question isn't whether the neighbourhood changes. It's whether these heritage trades become the template.

If you want help reading what's filed around a Shaughnessy property you own or are considering, call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

---

*Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver's south side, and buyers across downtown and the North Shore. This post is general neighbourhood and policy context only and is not legal, planning, or investment advice. Confirm rezoning details and application status with the City of Vancouver before you decide.*

**Sources:**
- [Mike Howell, "Intracorp Homes seeks second townhouse project in Shaughnessy" (Oct 5, 2026)](https://www.timescolonist.com/real-estate/intracorp-homes-seeks-second-townhouse-project-in-shaughnessy-12836841)
- [City of Vancouver, Shape Your City: 3738 Granville St and 1499 Balfour Ave rezoning application](https://www.shapeyourcity.ca/3738-granville-1499-balfour)
- [Mike Howell, Business in Vancouver, "Townhouse development considered for Shaughnessy" (Aug 28, 2026)](https://www.biv.com/news/economy-law-politics/townhouse-development-considered-for-single-family-neighbourhood-in-shaughnessy-12720195)
- [City of Vancouver Council report on FSD and HCA ODP amendments for Bill 44 SSMUH (May 28, 2024)](https://council.vancouver.ca/20240528/documents/rr2.pdf)
- [City of Vancouver, First Shaughnessy Heritage Conservation Area Official Development Plan](https://bylaws.vancouver.ca/ODP/odp-heritage-conservation-area.pdf)

**Related reading:**
- [Best Neighbourhoods in Vancouver for Families (2026 Edition)](/resources/blog/best-neighborhoods-vancouver-families-2026)
- [Cambie Corridor rezoning explainer](/resources/blog/cambie-corridor-rezoning-2025-what-homeowners-need-to-know)
- [Vancouver's New Apartment Rules Kick In October 27. Here's the Family Unit Mix.](/resources/blog/vancouver-apartment-regulations-family-unit-mix-october-27-2026)`,
  },
  {
    slug: "vancouver-apartment-regulations-family-unit-mix-october-27-2026",
    title: "Vancouver's New Apartment Rules Kick In October 27. Here's the Family Unit Mix.",
    seoTitle: "Vancouver Apartment Rules Change Oct 27: Family Unit Mix",
    excerpt:
      "From Oct 27, 2026, new Vancouver apartments over 8 units need 35% two-or-more bedrooms (5% three-or-more), plus balcony, storage, and layout updates.",
    date: "October 2026",
    datePublished: "2026-10-05",
    dateModified: "2026-10-05",
    category: "Buying",
    readTime: "~6 min read",
    image: "/images/blog/vancouver-apartment-regulations-family-unit-mix-october-27-2026.webp",
    imageAlt: "Modern multi-story apartment building with glass-enclosed balconies under a clear blue sky",
    content: `> On October 27, 2026, Vancouver's updated apartment regulations take effect for new residential and mixed-use buildings with more than eight dwelling units. The citywide unit-mix rule is a minimum of 35% two-or-more-bedroom units, including at least 5% three-or-more-bedroom units, across rental and strata and across both rezoning and development permit paths. Bedrooms that count toward that mix must have an exterior-wall window. The same package removes maximum floor-area exclusion caps for balconies and common amenities, allows more flexible inboard rooms (with limits), and sets a minimum 2.3 m² (25 sq. ft.) of residential storage per unit with a simplified up-to-6% residential FSR exclusion. Exceptions cover certain heritage and False Creek districts, seniors and supportive social housing, areas with their own Official Development Plan unit-mix rules, existing buildings, and some constrained mid-block mixed-use sites at the Director of Planning's discretion. In-stream projects can often opt in or stay on the old rules until building-permit stage 2.

I'm Aparna Kapur with Oakwyn Realty. After this week's market tape and the False Creek viaduct story, the clearest Sunday peg is a calendar one: Vancouver's apartment design rules change on **October 27, 2026**.

Council approved the package on July 28 under the report "Updating Apartment Regulations" (RTS 18516). The by-law comes into force that October date. If you are buying, selling, or tracking new condo and purpose-built rental product in the City of Vancouver, this is the rule set that will shape what gets filed next.

## What actually changes

The amendments apply to new infill multiple dwellings, multiple dwellings, and mixed-use residential buildings that contain **more than eight dwelling units**. Multiplexes and other low-density forms with eight or fewer units are outside this package.

## 1. One citywide family unit mix

| Rule | Detail |
|---|---|
| Two-or-more bedrooms | At least **35%** of dwelling units |
| Three-or-more bedrooms | At least **5%** of dwelling units (nested inside the 35%) |
| Tenure | Same baseline for market, below-market rental, and strata |
| Process | Same rule for rezoning and development permit |

Where a building includes below-market rental, the 35% / 5% split applies separately to the below-market stack and to the other units.

That replaces a patchwork. Under the old "Family Room" rezoning policy, strata projects typically needed 35% two-or-more bedrooms **including 10%** three-or-more, while many rental rezonings required 35% two-or-more with **no** three-bedroom floor. Broadway Plan projects often carried a 10% three-bedroom ask for both tenures. The new baseline raises three-bedroom expectations for most rental while easing the three-bedroom share for some strata paths from 10% to 5%. Staff framed that trade-off as balancing family supply against construction cost and lease-up reality.

**Exceptions:** FC-1 and HA-1 / HA-1A / HA-2 districts; 100% social housing that is seniors-restricted or supportive; areas whose Official Development Plan already sets unit mix; buildings existing as of enactment; and Director of Planning discretion to reduce the percentages for certain low-rise mixed-use projects on constrained mid-block sites (height of 27.5 m or less, not a wide corner, adjoining another commercial/industrial/CD-1 site without a lane).

## 2. Windows for the bedrooms that count

Every bedroom used to meet the 35% / 5% unit-mix rule, and every living room, must have at least one window on an exterior wall. The city is also allowing a broader set of **inboard** rooms for flex uses (home office, nursery, enclosed sleeping areas in some studios). Those inboard spaces **cannot** be used to satisfy the two- and three-bedroom quotas.

## 3. Bigger balconies and amenities, on paper

Maximum floor-area exclusion caps for balconies and residential common amenities are removed, and computation-of-floor-area rules are consolidated into Section 10 of the Zoning and Development By-law. Staff said prior caps (often 8-16% for balconies and about 10% for amenities, depending on district) sometimes produced awkward designs when projects hit the ceiling. Removing the caps does not invent free floor space by itself. It removes a zoning choke point so larger outdoor and amenity areas are easier to exclude from FSR.

## 4. Storage becomes a hard minimum

New buildings in scope need at least **2.3 m² (25 sq. ft.)** of residential storage per dwelling unit, in-suite or out-of-suite. A standardized floor-area exclusion of up to **6%** of residential floor area replaces the old per-unit storage exclusion model. Lock-offs, micro dwellings, Single Room Accommodation rooms, and buildings already existing at enactment are carved out of the storage minimum.

## What this means if you are buying

**Family buyers:** New filings after October 27 should show a clearer, citywide share of two- and three-bedroom product in buildings with more than eight units. That matters in neighbourhoods where the last decade of tower stock skewed heavily studio and one-bedroom. Three-bedrooms will still be expensive. Staff cited CMHC October 2025 figures putting average rent for a newer three-bedroom around **$4,068** per month, and Zonda/rennie pre-sale averages around **$1.76 million**. Scarcity is the long-term story: purpose-built rental three-bedrooms were only about **1,200** units citywide (~2% of that stock) even after a decade of growth.

**Condo investors:** Expect floor plans to shift toward more family layouts in the pipeline, with more flexible inboard flex rooms in deeper low-rise and podium floorplates. One-bedroom-heavy marketing suites will still exist, but the legal mix floor rises for projects that must hit 35% / 5%.

**Resale sellers of older apartments:** Existing buildings are largely grandfathered on unit mix and the new 6% FSR exclusion. Renovations can sometimes use the looser balcony, amenity, and inboard-light rules. Your competition from new product after late 2026 will look more family-oriented over time, not overnight.

**In-stream projects:** As of late May 2026, staff counted 106 in-stream rezoning files (approved or enacted) and 131 development-permit files not yet at building-permit stage 2. Many can elect the new rules or stay on the old ones. Early staff advice for individual projects was scheduled to start **September 22, 2026**. If you are under contract on a pre-sale or assignment, ask the developer which rule set their application will use after October 27.

## Calendar note for election week

October 27 is also the first regular City Council meeting after the **October 17** civic election. The apartment package was already approved in July. A new Council does not need to re-pass it for the by-law to take effect that day. Treat the date as a zoning clock, not a campaign promise.

## Bottom line

Vancouver is standardizing what "family-capable" means in new apartments with more than eight units: **35% two-or-more bedrooms, including 5% three-or-more**, with real windows on the bedrooms that count, required storage, and fewer artificial caps on balconies and amenities. For buyers shopping Mount Pleasant, Kitsilano, the Broadway Plan area, Cambie Corridor mid-rises, east-side rental corridors, and downtown podiums, the practical move is simple. Ask every listing agent and developer which regulation set applies to the building you are considering, and whether the unit mix on the brochure matches the October 27 rules.

If you want help reading a specific project's unit schedule against this package, call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

---

*Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver's south side, and buyers across downtown and the North Shore. This post is general neighbourhood and policy context only and is not legal, planning, or investment advice. Confirm unit-mix rules and project status with the City of Vancouver before you decide.*

**Sources:**
- [City of Vancouver Council Report RTS 18516, Updating Apartment Regulations](https://council.vancouver.ca/20260728/documents/r1.pdf)
- [UDI: City of Vancouver Updating Apartment Regulations](https://udi.org/advocacy/updates/city-of-vancouver-updating-apartment-regulations)
- [City of Vancouver: diversifying housing options](https://vancouver.ca/people-programs/diversifying-housing-options.aspx)
- [CityHallWatch Council roundup (July 28, 2026)](https://cityhallwatch.wordpress.com/2026/07/31/council-roundup-critical-moment-endgame2026/)

**Related reading:**
- [Resale vs. Presale: The 2026 Vancouver Condo Market](/resources/blog/resale-vs-presale-vancouver-condos-2026)
- [Best Neighbourhoods in Vancouver for Families (2026 Edition)](/resources/blog/best-neighborhoods-vancouver-families-2026)
- [Seaside / Olympic Village school catchments](/resources/blog/seaside-olympic-village-schools-downtown-vancouver-2026)
- [Cambie Corridor rezoning explainer](/resources/blog/cambie-corridor-rezoning-2025-what-homeowners-need-to-know)`,
  },
  {
    slug: "cloverley-elementary-north-vancouver-catchment-2026",
    title: "North Vancouver’s First New Elementary in 35 Years Is Open. Here’s the Catchment.",
    seoTitle: "Cloverley Elementary Opens: North Van Catchment Guide 2026",
    excerpt:
      "Cloverley Elementary opened September 2026 in North Vancouver, the first new public elementary in 35 years. Catchment, capacity, child care, buyer checks.",
    date: "September 2026",
    datePublished: "2026-09-24",
    dateModified: "2026-09-24",
    category: "Neighbourhoods",
    readTime: "~7 min read",
    image: "/images/blog/cloverley-elementary-north-vancouver-catchment-2026.webp",
    imageAlt: "Modern elementary school building with athletic courtyard and playground, no people in frame",
    content: `> North Vancouver’s first new public elementary school in 35 years opened in September 2026. Catchment lines, capacity, child care, and what still needs funding for Lower Lonsdale.

I’m Aparna Kapur with Oakwyn Realty. Families shopping the City of North Vancouver ask about school seats almost as often as they ask about strata fees. This September finally added a real answer on the east side of Lonsdale: Cloverley Elementary is open.

The school welcomed its first kindergarten to Grade 5 students after Labour Day. The official opening assembly was September 11, 2026. It is the first new public elementary to open in North Vancouver in 35 years.

## What opened

Per the Province, the North Vancouver School District, and North Shore News reporting:

- About 585 student seats at full build-out
- 24 classrooms in a mass-timber building with open-concept learning pods
- About 370 students in the inaugural kindergarten to Grade 5 cohort
- Grades 6 and 7 phased in over the next two years (capacity then around 580)
- A gymnasium and modern breakout rooms
- Ground broken in late 2024; project cost reported around $64 million, with about $61 million in provincial funding

The City of North Vancouver put up about $3.5 million toward a dedicated child care wing. North Shore Neighbourhood House will operate it. Provincial materials describe about 92 licensed child care spaces: spaces for infants, toddlers, and preschoolers, plus before- and after-school care for school-age kids on the same site.

Ridgeway Elementary had been running at roughly double its intended capacity. Brooksbank, Queen Mary, and Queensbury were also under pressure. Cloverley exists to pull that load down and give east-of-Lonsdale families a neighbourhood school again.

## The catchment (confirm before you buy)

The district set the new catchment as:

- East to west: Lonsdale Avenue to Lynn Creek
- South to north: the waterfront to the south side of Keith Road

Students who would have gone to Ridgeway, Brooksbank, Queensbury, or Queen Mary may now sit in Cloverley’s priority area, depending on the exact address. Lynnmour’s catchment was not changed for this opening.

Boundaries look clean on a PDF and messy on a listing. If school priority is part of your underwriting, pull the current NVSD catchment map and ask the district to confirm the address before you waive subjects. Do not rely on an older MLS blurb or a neighbour’s memory of where kids went last year.

## Why buyers and sellers should care

1. **Complete-community math.** A modern elementary with on-site child care changes how family buyers score blocks east of Lonsdale and toward the waterfront. Walkability and "drive to five" safe-route planning are part of the story, not extras.
2. **Relief is real, not promised.** Unlike a school that is still in early works, Cloverley is open for the 2026-27 year. That is a different conversation from downtown buyers still waiting on Olympic Village’s 2030 target.
3. **Lower Lonsdale is still short.** District capital plans still seek a large site acquisition for a new Lower Lonsdale elementary (land and construction both still in the tens of millions in public planning numbers), plus seismic and expansion work at schools such as Lynnmour and Carson Graham. Cloverley fixes one overcrowding pocket. It does not finish the North Shore school map.

Traffic and drop-off were already a neighbourhood concern before opening day. The City and district have been rolling out safe-routes work and encouraging families to park a few blocks away and walk the last stretch. If you are comparing two otherwise similar houses, visit at morning drop-off once. The street experience matters as much as the floor plan.

## How this fits the North Shore buyer brief

I help buyers across Vancouver’s south side and the North Shore map catchments against listings. For City of North Vancouver searches this fall:

- Treat Cloverley’s open seats and child care as a current amenity, not a future rendering
- Confirm catchment for the specific folio, especially near Lonsdale, Keith Road, and the Lynn Creek edge
- If you need a Lower Lonsdale kindergarten seat next year, ask what is actually available now versus what is still a capital-plan wish

School boundaries, child care licences, and capital timelines change. Confirm with the North Vancouver School District and the City of North Vancouver before you decide.

If you want a straight read on how Cloverley’s catchment touches a specific street or strata, call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

---

*Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver’s south side, and buyers across downtown and the North Shore. This post is general neighbourhood context only and is not legal, planning, or investment advice. Confirm school catchments and project status with the North Vancouver School District and City of North Vancouver before you decide.*`,
  },
  {
    slug: "seaside-olympic-village-schools-downtown-vancouver-2026",
    title: "Buying Near False Creek or Coal Harbour? School Catchments Just Changed in a Big Way",
    seoTitle: "Seaside & Olympic Village Schools | Downtown Vancouver 2026",
    excerpt:
      "Seaside Elementary opened September 2026 in Coal Harbour. Olympic Village school early works started the same month. What that means for downtown and SEFC buyers.",
    date: "September 2026",
    datePublished: "2026-09-22",
    dateModified: "2026-09-22",
    category: "Neighbourhoods",
    readTime: "~7 min read",
    image: "/images/blog/seaside-olympic-village-schools-downtown-vancouver-2026.webp",
    imageAlt: "Yaletown Seawall and marina with downtown Vancouver residential towers along False Creek at night",
    content: `I'm Aparna Kapur with Oakwyn Realty. For years, families shopping downtown Vancouver and Southeast False Creek have asked the same question before they ever ask about price per square foot: where will the kids go to school? This September finally gave a clearer answer on two fronts. Seaside Elementary opened in Coal Harbour for the 2026-27 year, and the Vancouver School Board started early construction on the long-promised Olympic Village elementary school.

If you are buying or selling a condo near the seawall, Rogers Arena, or the Olympic Village Canada Line stop, school capacity is no longer a vague future promise. It is moving on the ground right now.

## Seaside Elementary is open in Coal Harbour

On September 8, 2026, the Vancouver School Board welcomed about 275 kindergarten to Grade 7 students into the permanent building at 482 Broughton Street. The school's full name is cəw̓as Ch'elxwá7elch Skwuláw̓txw Seaside Elementary, with names gifted by Musqueam, Tsleil-Waututh, and Squamish Nations.

The school sits in an 11-storey mixed-use building next to Coal Harbour Community Centre. Per City and VSB project materials reported locally:

- Roughly 43,000 sq. ft. of school space on the first three levels
- Designed capacity of about 317 students
- A gymnasium and library
- Childcare on level four for about 64 children
- About 60 social housing units in the upper floors

This is downtown's first new public elementary school since Crosstown opened in 2017. Lord Roberts Annex is closing so BC Hydro can build a substation under Nelson Park, with Annex students shifting temporarily to Seaside. A rebuilt Lord Roberts at Nelson Park is still years out (VSB has pointed to around 2032). Until then, Seaside is carrying real load for Coal Harbour and the northern West End.

Catchment boundaries were redrawn to take effect with the September 2026 school year. Coal Harbour and the northernmost West End now sit under Seaside, with a small slice formerly in Crosstown's northwest corner also moving over. If you are underwriting a purchase with kids in mind, pull the current VSB catchment map before you assume the old Lord Roberts / Crosstown lines still apply.

## Olympic Village: early construction started this month

On September 1, 2026, VSB posted that Kinetic Construction Ltd. would begin early works in September, ahead of the main building phase planned for spring 2027. A community postcard went out September 2.

The current VSB timeline:

- September 2026 to spring 2027: fencing, tree protection, tree removal (with replacement), soil removal, and piling
- Spring 2027: main school building construction
- End of 2029: construction expected complete, then furniture and equipment
- 2030: school expected to open

The site is the City-owned grassy area at Hinge Park near the northern foot of Columbia Street (now also addressed as 1601 Columbia Street in permit work). It has been reserved for a school in the Southeast False Creek Official Development Plan for decades. Vancouver City Council approved the height text amendment on February 26, 2026, lifting the limit from 13.5 m to 18.8 m so the building can reach four storeys and the designed enrolment.

What is planned:

- Capacity for about 630 students (kindergarten to Grade 7)
- About 60 before- and after-school care spaces
- Rooftop outdoor play
- About $150 million in provincial funding tied to this site, capacity, and timeline

VSB and City materials around the public hearing described serious local pressure: the four closest schools were short by roughly 800 elementary seats relative to demand, and in 2025 more than 250 kindergarten students were placed outside their home catchments. Roughly three-quarters of Olympic Village enrolment is expected from the local area, with the rest helping relieve adjacent over-capacity catchments such as Fraser, False Creek, and Crosstown. Confirm exact future catchment lines with VSB as opening nears. They are not locked the way a rezoning height is.

## Why this matters if you are buying or selling

Condo marketing in downtown and Olympic Village has long sold lifestyle and transit. Families still buy the school story. Two practical takeaways:

1. **Coal Harbour and the northern West End now have a named neighbourhood school that is open.** That changes walkability math for K-7 households comparing Coal Harbour to Yaletown or Crosstown.
2. **Olympic Village / SEFC buyers are buying into a construction period, not an open school.** Early works through 2027, main build after that, opening targeted for 2030. Price that timeline honestly if school access is a year-one need. For a buyer with toddlers, the path is clearer than it was two years ago. For a buyer with a Grade 3 student who needs a seat next September, Seaside and current catchment schools still matter more than Olympic Village renderings.

Density without school seats is how you get long bus routes and frustrated parents. Density with funded schools under construction is how a waterfront neighbourhood finishes becoming a complete community. Southeast False Creek was planned that way before the 2010 Games. Seaside and Olympic Village are the catch-up chapter.

I focus on Oakridge and Vancouver's south side, and I help downtown and North Shore buyers map catchments against listings. School boundaries, development permits, and timelines change. Confirm with VSB and the City before you decide.

If you want a straight read on how Seaside's new catchment or the Olympic Village build timeline touches a specific building or search, call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

---

*Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver's south side, and buyers across downtown and the North Shore. This post is general neighbourhood context only and is not legal, planning, or investment advice. Confirm school catchments and project status with the Vancouver School Board and City of Vancouver before you decide.*

**Sources:**
- [VSB welcome 2026-27](https://vsb.bc.ca/welcome-to-the-2026-2027-school-year.91661)
- [VSB Seaside About Us](https://www.vsb.bc.ca/seaside/about-us)
- [VSB Project Updates](https://www.vsb.bc.ca/project-updates)
- [VSB: City approves rezoning for Olympic Village school](https://www.vsb.bc.ca/city-approves-rezoning-to-advance-new-olympic-village-school.87626)
- [Shape Your City: 215 W 1 Ave](https://www.shapeyourcity.ca/215-w-1-ave)
- Daily Hive / Kenneth Chan coverage (Feb-Apr 2026; Dec 2025 catchment context)`,
  },
  {
    slug: "vancouver-north-west-van-rents-september-2026",
    title: "Vancouver Rents Rose While the Region Softened. West Van and North Van Still Top Canada",
    seoTitle: "Vancouver, North & West Van Rents | Sept 2026",
    excerpt:
      "West Van, North Van, and Vancouver are Canada's three priciest rental cities this month. Vancouver proper rose 3.3% YoY while Metro asking rents eased.",
    date: "September 2026",
    datePublished: "2026-09-21",
    dateModified: "2026-09-21",
    category: "Market Analysis",
    readTime: "6 min read",
    image: "/images/blog/vancouver-north-west-van-rents-september-2026.webp",
    imageAlt: "Vancouver residential apartment towers silhouetted against an orange and blue sky at dusk, with a few windows lit",
    content: `I'm Aparna Kapur with Oakwyn Realty. Vancouver rents rose while the Metro average softened. West Vancouver and North Vancouver still sit at the top of Canada's asking-rent list.

If you are watching asking rents across the City of Vancouver, North Vancouver, and West Vancouver, September's liv.rent Metro Vancouver report is worth a careful read. The regional average eased. These three municipalities did not move as one story.

## What are the headline numbers?

Across Metro Vancouver, the average asking rent for a newly listed unfurnished one-bedroom was **$2,085** in September 2026, down **0.64%** from August and **3.95%** ($86) from September 2025.

Inside our three cities:

| Municipality | Unfurnished 1BR (Sep 2026) | Notes |
|---|---|---|
| **West Vancouver** | **$2,465** | Canada's most expensive city to rent this month; down from $2,533 in August (-2.69% MoM), still -2.19% YoY |
| **North Vancouver** | **$2,446** | Second nationally; up from $2,384 in August (+$62 MoM) |
| **City of Vancouver** | **$2,328** | Third nationally; up from $2,289 in August; **+3.32% YoY** |

liv.rent's Canada ranking puts West Vancouver first, North Vancouver second, and Vancouver third. That is the entire City of Vancouver / North Van / West Van stack at the top of the national list.

## Why does Vancouver proper stand out?

Eight of nine Metro municipalities posted lower unfurnished one-bedroom asking rents than a year ago. Vancouver moved the other way. liv.rent notes Vancouver was the only Metro city with a year-over-year increase, up 3.32% to $2,328.

That matters if you are comparing "Metro softens" headlines with what tenants and landlords actually see on listings inside Vancouver city limits. Asking rents (current listings) are not the same as in-place rents in older buildings. liv.rent's methodology uses current asking prices and excludes luxury listings over $5,000, rooms, and shared accommodation.

## How do neighbourhoods split inside Vancouver?

Among City of Vancouver neighbourhoods with available data this month:

- **Most expensive unfurnished 1BR:** West Point Grey / UBC at **$2,626**
- **Most affordable:** Sunset-Victoria-Fraserview at **$1,745**

Four of the five most expensive neighbourhoods region-wide sat in Vancouver (West End, Downtown, West Point Grey/UBC, Kitsilano among the names called out in local coverage).

For buyers and sellers on the west side, that gap between Point Grey/UBC and the Fraserview-Sunset belt is a reminder that "Vancouver rent" is not one number. Catchment, transit, and building stock still carve the city into very different rental submarkets.

## What is the North Shore nuance?

West Vancouver's unfurnished and furnished one-bedroom markets moved in opposite directions: furnished rose **2.93%** while unfurnished fell **2.69%** month over month. North Vancouver saw unfurnished one-bedrooms climb month over month alongside Vancouver.

Larger homes tell a different story. West Vancouver two- and three-bedroom asking rents moved higher (to about **$3,509** and **$5,131** in local coverage of the same report). North Vancouver remained among the priciest markets for those sizes as well.

If you own a larger North Shore rental, or you are shopping for a family-sized lease, do not lean only on the one-bedroom headline.

## What is the policy backdrop?

As of September 2, 2026, the Bank of Canada held the policy rate at **2.25%** (seventh consecutive hold; next announcement October 28). B.C.'s annual allowable rent increase for 2026 remains capped at **2.3%**. Rate holds and the provincial cap shape landlord math, but they do not erase listing-level differences between Vancouver proper and the softer Metro average.

## What does this mean if you are deciding?

- **Renters in Vancouver proper:** Do not expect the same year-over-year relief showing up in most other Metro cities. Compare neighbourhoods (Point Grey/UBC vs south-east pockets) and treat asking rent as the negotiation floor, not a guarantee.
- **North Shore renters:** You are in Canada's top two municipal markets by asking rent. Month-over-month moves can differ sharply between furnished and unfurnished stock.
- **Investors and homeowners with suites:** City of Vancouver's YoY uptick in asking one-bedrooms is the local exception inside a softer region. Underwrite to asking comps on your block, not the Metro average.
- **Buyers weighing carry costs:** If rent needs to cover mortgage, taxes, and strata, run the numbers with West Van / North Van / Vancouver asking rents, not a blended Metro figure. Monthly MLS colour for the broader market sits on the [market reports](/resources/market-reports) hub.

This is asking-rent data from liv.rent's September 2026 Metro Vancouver report and contemporary local coverage. It is not CMHC in-place rent, and it is not a sales-market forecast. For a property-level read in Vancouver, North Vancouver, or West Vancouver, get current comps before you renew, list, or underwrite.

If you want a straight read on how these asking rents touch a specific building, suite, or purchase you are weighing, call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact). When you are ready to [buy](/buying) or [sell](/selling), we can map carry costs against the current comps.

---

*Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver's south side, and North Shore buyers. This post is general market context only and is not legal, rental, or investment advice. Confirm current listings and municipal rules before you decide.*

**Sources:**
1. [liv.rent, September 2026 Metro Vancouver rent report](https://liv.rent/blog/rent-reports/september-2026-metro-vancouver-rent-report/)
2. [Daily Hive Urbanized, Vancouver rent September coverage (Sep 20, 2026)](https://dailyhive.com/vancouver/vancouver-rent-expensive-september)
3. [Vancouver Is Awesome, September rent coverage](https://www.vancouverisawesome.com/local-news/vancouver-rent-report-housing-sept-2026-12765420)
4. [Bank of Canada policy rate hold, Sep 2, 2026](https://www.bankofcanada.ca/2026/09/fad-press-release-2026-09-02/)`,
  },
  {
    slug: "west-vancouver-bylaw-5446-four-to-six-units-september-2026",
    title: "West Vancouver Bylaw 5446: Four to Six Units on Most Lots (What Council Decides September 21)",
    seoTitle: "West Vancouver Bylaw 5446: 4-6 Units Vote Sept 21",
    excerpt:
      "West Vancouver council considers Bylaw 5446 on Sept 21: four units on most lots, six near Marine Drive transit. What owners and buyers need to know.",
    date: "September 2026",
    datePublished: "2026-09-19",
    dateModified: "2026-09-19",
    category: "Neighbourhoods",
    readTime: "6 min read",
    image: "/images/blog/west-vancouver-bylaw-5446-four-to-six-units-september-2026.webp",
    imageAlt: "Apartment towers along the Dundarave and Ambleside waterfront in West Vancouver, seen across the water",
    imageCredit: {
      author: "Andrea Schaffer",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Dundarave,_West_Vancouver_(349799835).jpg",
    },
    content: `I'm Aparna Kapur with Oakwyn Realty. On **Monday, September 21, 2026 at 6 p.m.**, West Vancouver District Council is scheduled to give **Zoning Amendment Bylaw No. 5446, 2026** its first, second, and third readings at Municipal Hall (Council Chamber), with WebEx access too. This is a **proposed** Bill 25 SSMUH package. It is **not adopted** yet.

If it proceeds, most eligible single-family and duplex lots would allow **four units**. A smaller Marine Drive transit band would allow up to **six** under a new **RG-4** zone. I work Oakridge and Vancouver's south side, and I help North Shore buyers. Here is what owners and buyers should know before Monday.

## What is Bylaw 5446, in plain terms?

Bylaw 5446 is West Vancouver's zoning amendment to comply with provincial **small-scale multi-unit housing (SSMUH)** under **Bill 25**. Staff numbers from the July 20, 2026 council report:

- About **9,199 parcels**: four units (RS2, RS3, RS4, RS5, RS10, and RD1/RD2 more than about **400 m** from frequent transit).
- About **1,133 parcels**: new **RG-4** six-unit rules near frequent transit (roughly **400 m**, broadly the **Marine Drive** corridor toward about **25th**).
- About **641 parcels**: exempt (heritage, oversize, no municipal water or sewer, and similar cases).

Staff also cite a theoretical ceiling of about **13,168** new zoned units. That is a capacity number, **not** a build forecast. Most lots will not redevelop overnight.

## What would change on a four-unit lot?

As proposed in the staff package:

- Height about **8.0 m** (was **7.62 m**), typically **two storeys plus basement**.
- All-inclusive **FAR about 0.65**.
- Cap of about **0.45 FAR** on a single principal dwelling.
- Ownership forms for coach houses, duplex, triplex, and fourplex as proposed.
- Secondary suites still **cannot be stratified**.
- Setbacks largely unchanged.

## What is different in RG-4 near Marine Drive?

- Up to **six units**.
- **FAR about 0.8**.
- **No parking minimum** (provincial SSMUH direction).
- Affordable rental requirements when a site goes to **six units**.
- **Three storeys plus basement** when there are **three or more** units.
- Townhouse-style assembly: minimum **two lots**, about **1.2 FAR**, **50%** coverage, with underground parking excluded from FAR.

Wildfire and environmental development permits, the tree bylaw, slope rules, Step Code, and Lower Caulfeild heritage controls still apply. Zoning text is not a free pass on site constraints.

## Why now, and what happens Monday?

**Bill 25** (November 27, 2025) set a **June 30, 2026** SSMUH compliance deadline. West Vancouver missed it. A Minister letter around **June 18**, Council direction on **June 23**, and the **July 20** meeting set **September 21** for the three readings.

**Readings are not adoption.** After first reading, **Ministry of Transportation and Transit (MoTT)** approval is still required before Council can adopt. Under the Local Government Act rules that apply here, **no public hearing** is allowed on this package.

## How does this sit on the North Shore?

The **City of North Vancouver** already adopted its SSMUH package. The **District of North Vancouver** voted against in **April 2026**. "North Shore density" is not one rulebook. Compare the municipality and the exact zone, not just the listing photo.

If you are weighing West Vancouver against a south-side move later, the same habit applies: read the bylaw and the comps. Monthly MLS colour for my Oakridge focus sits on the [market reports](/resources/market-reports) hub. When you are ready to [buy](/buying) or [sell](/selling), we can map what the zone change does (and does not) do to your address.

## Bottom line

Monday's readings put a **proposed** four-unit baseline and Marine Drive **RG-4** six-unit option on the formal agenda. Status stays clear until adoption and MoTT clearance: **proposed, not adopted**. For District questions on the bylaw itself, staff list **SSMUH@westvancouver.ca** and **604-925-7040**.

If you own or are buying in West Vancouver and want a straight read on how Bylaw 5446 touches your search or your lot, call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

---

*Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge, Vancouver's south side, and North Shore buyers. This post is general neighbourhood context only and is not legal, planning, or investment advice. Confirm parcel status with District of West Vancouver materials before you decide.*

**Sources:** [District of West Vancouver SSMUH page](https://www.westvancouver.ca/business-development/housing/small-scale-multi-unit-housing); [July 20, 2026 council report (PDF)](https://www.westvancouver.ca/sites/default/files/media/documents/26jul20-5.pdf).`,
  },
  {
    slug: "jwest-breaks-ground-oak-41st-oakridge-2026",
    title: "Oak & 41st just broke ground: what JWest means for Oakridge owners and buyers",
    seoTitle: "JWest Breaks Ground at Oak & 41st | What It Means for Oakridge",
    excerpt:
      "JWest broke ground Sep 14, 2026 at Oak & 41st. Here is what the Diamond JCC, King David expansion, and later rental towers mean for Oakridge and Cambie Corridor buyers and owners.",
    date: "September 2026",
    datePublished: "2026-09-18",
    dateModified: "2026-09-18",
    category: "Neighbourhoods",
    readTime: "6 min read",
    image: "/images/blog/jwest-breaks-ground-oak-41st-oakridge-2026.webp",
    imageAlt: "Oakridge Centre on West 41st Avenue in 2018, before redevelopment, a few blocks east of the JWest site at Oak and 41st",
    imageCredit: {
      author: "Wpcpey",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Oakridge_Centre_2018.jpg",
    },
    content: `I'm Aparna Kapur with Oakwyn Realty. On September 14, 2026, the corner of Oak Street and West 41st Avenue shifted from drawings and rezoning votes to a ceremonial dig. The Canadian Jewish News reported the next day that Vancouver's Jewish community, donors, and elected officials gathered for the groundbreaking of **JWest**, a multi-phase rebuild of the long-standing Jewish Community Centre site in [Oakridge](/neighborhoods/oakridge).

If you live or are looking near [Oakridge Park](/resources/blog/oakridge-park-redevelopment-2026), [South Cambie](/neighborhoods/south-cambie), or the [Cambie Corridor](/neighborhoods/cambie-corridor), this is not abstract civic news. It is a multi-year construction and amenity story on one of the south side's busiest corners, next to rapid transit, bus routes, and a neighbourhood already mid-transformation.

## What broke ground, and what comes later

According to The CJN, the first major investment is about **$234 million** for a new community centre and an expanded high school, with rental housing planned for later phases.

**Phase 1 focus: the Diamond JCC.** Officials describe a six-storey, roughly **200,000-square-foot** community centre, about twice the size of the existing JCC, as the heart of the campus. Planned uses reported at groundbreaking include an eight-lane, 25-metre pool; two gyms, fitness, theatre, art gallery, music centre, and library; expanded childcare and seniors' services; a renewed Vancouver Holocaust Education Centre; and space for more than 20 community organizations. Leaders framed it as a public-facing hub beyond the Jewish community.

**Next: King David High School.** A new, larger King David High School is planned to follow, about one-third larger, with room for roughly **400 students**, its own gym and playing field, and access to the campus pool, theatre, and Holocaust Education Centre.

**Later: two rental towers.** City Council unanimously approved a July 2026 rezoning for **more than 600 secured rental homes** (about **630** in towers at **37 and 39 storeys**, including below-market). No firm public timetable for housing construction; community buildings come first.

The site is about **3.3 acres** at Oak and 41st (commonly 950 West 41st). Partners include the Jewish Federation of BC, JCC of Greater Vancouver, and King David High School.

## Why this matters if you already own nearby

**Amenities get denser, not just towers.** A larger pool, childcare, theatre, and seniors programming adds everyday uses near Oakridge Park and the Canada Line.

**School capacity and campus life.** An expanded King David on the same campus is a specific signal for families already oriented to that school.

**Rental supply is real, but not tomorrow.** About 630 secured rentals matter when they land. Groundbreaking does **not** mean those towers are under construction now.

**Expect years of construction adjacency.** CJN timeline: community centre over roughly the **next three years**, then about **two years** for the high school; housing after that. Plan for trucks, noise, and lane/sidewalk changes if you are close to Oak and 41st.

## Why this matters if you are buying in Oakridge or South Cambie

**Context, not a price call.** JWest confirms Oak and 41st as a long-horizon civic and amenity node. It does not by itself say what a specific home will sell for.

**Buy for the street you will live on during the build.** Walk the corner at rush hour and on a weekend if you are within a few blocks of the dig.

**Watch the housing phase for rental comps** when tower construction starts. Do not underwrite on "630 new rentals arriving soon."

**Separate this site from other Oak / 41st headlines.** JWest is the JCC campus rebuild, not every Oak and 41st application. For the separate Petro-Canada corner proposal two blocks away, see [5680 Oak Street rezoning](/resources/blog/5680-oak-street-rezoning-oakridge-2026).

## A practical south-side takeaway

1. **Near term:** multi-year Diamond JCC build and construction impacts.
2. **Medium term:** larger public amenities plus bigger King David on campus.
3. **Longer term:** hundreds of secured rentals; timing still market-dependent.

For the monthly MLS picture across this pocket, see the [market reports](/resources/market-reports) hub. If you want a straight read on how JWest touches your block or search, call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).

---

*Aparna Kapur is a licensed realtor with Oakwyn Realty (BCFSA licence RE611721), focused on Oakridge and Vancouver's south side. This post is for general neighbourhood context only and is not investment, legal, or construction advice. Project details can change; confirm with City of Vancouver materials and JWest updates before deciding.*

**Sources:** Canadian Jewish News, Sep 15, 2026; Daily Hive, Nov 6, 2025; GlobeNewswire, Jul 21, 2026; [jwestnow.com](https://jwestnow.com); CTV Vancouver, Sep 15, 2026.`,
  },
  {
    slug: "5680-oak-street-rezoning-oakridge-2026",
    title: "Another Tower at Oak and 41st: What the 5680 Oak Rezoning Means for Oakridge",
    seoTitle: "5680 Oak St Rezoning: 26-Storey Near Oakridge Park",
    excerpt:
      "A 26-storey condo is proposed for the Petro-Canada site at Oak and 41st. What the City filing means for Oakridge and Cambie Corridor buyers and sellers.",
    date: "September 2026",
    datePublished: "2026-09-16",
    dateModified: "2026-09-16",
    category: "Neighbourhoods",
    readTime: "5 min read",
    image: "/images/blog/5680-oak-street-rezoning-oakridge-2026.webp",
    imageAlt: "Townhomes lining Oak Street in Vancouver's Oakridge neighbourhood",
    imageCredit: {
      author: "Wpcpey",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Oak_Street_Vancouver_2018.jpg",
    },
    content: `I'm Aparna Kapur with Oakwyn Realty. The City of Vancouver has a live rezoning file for **5680 Oak Street**, the Petro-Canada / 7-Eleven corner at Oak Street and West 41st Avenue. The proposal is a **26-storey mixed-use tower** with **193 strata homes** and ground-floor commercial space, next to Grosvenor's Mayfair West site (the former Oakridge Transit Centre) and about two blocks from [Oakridge Park](/resources/blog/oakridge-park-redevelopment-2026).

This is not a rumour. It is an as-submitted City application on [Shape Your City: 5680 Oak St](https://www.shapeyourcity.ca/5680-oak-st). [Storeys](https://storeys.com/5680-oak-street-proposal-vancouver/) covered the published application on September 4, 2026.

## What is proposed at 5680 Oak Street?

From the City application summary (as submitted):

- Rezone from **C-1 (Commercial)** to **CD-1**
- Amend the Vancouver Official Development Plan land-use designation from **Mixed-Use Mid-Rise** to **Mixed-Use High-Rise 1**
- Considered under the **[Cambie Corridor](/neighborhoods/cambie-corridor) Plan** and the city-wide ODP
- **26-storey** mixed-use building at roughly **85.19 m (279 ft)**
- **Floor space ratio (FSR) 10.92**
- **193** strata residential units
- **284.4 sq m (3,061 sq ft)** of ground-floor commercial
- Unit mix reported in Storeys coverage: **1 studio, 93 one-bedroom, 48 two-bedroom, 51 three-bedroom**
- Parking reported in the same coverage: **143 vehicle stalls** and **407 bike stalls**, with **five levels** of underground parking

Application received **August 5, 2026**. A public **Q&A is scheduled December 2-15, 2026**, so there is time before that comment window opens, but the direction of travel is clear.

Storeys coverage also cited about **281 ft** of height and roughly **4,070 sq ft** of retail, while the Shape Your City summary lists **279 ft** and **3,061 sq ft**. For as-submitted stats, defer to the City page. Storeys also noted a proposed floor plate of about **7,000 sq ft** against a guideline of **6,500 sq ft**; that is reporting context, not a City approval.

## Why does Oak and 41st matter?

[Oakridge](/neighborhoods/oakridge) is no longer a mall neighbourhood waiting to change. [Oakridge Park is open](/resources/blog/oakridge-park-spring-2026-opening-guide). The Canada Line is here. The Cambie Corridor plan has already pushed taller forms toward the municipal town centre. This site sits in that same pocket: arterial frontage on 41st, next to a large master-planned redevelopment, and a short walk to SkyTrain and the new retail and park node.

If you live on the blocks west of Cambie between roughly 37th and 49th, including edges toward [South Cambie](/neighborhoods/south-cambie), this is another data point that the high-rise fabric around Oakridge Town Centre is still filling in, not winding down.

## What does this mean if you own nearby?

**Sellers and owners:** More density next door can cut two ways. Over time, a completed town-centre amenity set and more housing usually support demand. In the near term, you may still live with construction noise, traffic, and sales centres if neighbouring projects proceed. If you are thinking about selling in the next 12-24 months, get a real land-and-resale read for *your* block. Assembly potential near 41st and Oak is different from a quiet mid-block house a few streets over.

**Buyers:** Expect more condo supply in this sub-area over the next several years if this and neighbouring projects proceed. That can mean more choice (and more negotiation room) in resale and pre-sale product. It also means checking construction timelines, views, and rental competition carefully. A proposal is not a building; Q&A is in December, and approvals take time. For the monthly MLS picture, see the [market reports](/resources/market-reports) hub.

**Investors:** Transit-oriented strata near Oakridge Park remains a long-horizon thesis. Treat this filing as confirmation of policy direction, not as a price target. Underwriting should assume soft Metro Vancouver conditions until sales data say otherwise.

## Is this approved?

No. It is not approved, and it is not under construction. Storeys reporting tied ownership of the gas-station site to Suncor via the Land Owner Transparency Registry. Whether the owner builds, sells entitled land, or revises the plan is still an open question. Watch the [Shape Your City page](https://www.shapeyourcity.ca/5680-oak-st) for staff reports and the December Q&A.

## Bottom line for Oakridge

Oakridge's town-centre story did not end when the mall opened. 5680 Oak is another concrete signal: a gas station corner asking to become a high-rise under Cambie Corridor rules. If you own, buy, or rent around Oak and 41st, this file is worth tracking.

I work this pocket every week. If you want a straight read on how this (or Mayfair West next door) touches your specific property or search, call or text me at **604-612-7694**, or reach me through [aparnakapur.com/contact](/contact).`,
  },
  {
    slug: "metro-vancouver-unsold-condos-oakridge-cambie-2026",
    title: "Metro's $4.4B Unsold Condo Stock: What It Means on the Cambie Corridor",
    seoTitle: "Vancouver Unsold Condos: Oakridge & Cambie Math",
    excerpt:
      "Metro holds ~$4.4B in finished-unsold condos (~5,300 units). What that inventory means for Oakridge and Cambie buyers and sellers.",
    date: "September 2026",
    datePublished: "2026-09-15",
    dateModified: "2026-09-15",
    category: "Market Analysis",
    readTime: "5 min read",
    image: "/images/blog/metro-vancouver-unsold-condos-oakridge-cambie-2026.webp",
    imageAlt: "Concrete condo towers in Vancouver under an overcast sky",
    imageCredit: {
      author: "Larry Syverson",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Vancouver_Condos_(52350843176).jpg",
    },
    content: `I'm Aparna Kapur with Oakwyn Realty. Metro Vancouver is carrying about **$4.4 billion** in finished-but-unsold condos (Real Property Data via the *Vancouver Sun*, Sept. 15, 2026), and Zonda Urban counted just over **5,300 finished-but-unsold condos and townhomes** Metro-wide this week: inventory buyers can walk into near Oakridge-41st and along the [Cambie Corridor](/neighborhoods/cambie-corridor), and that developers still hold.

According to the same *Sun* coverage, the $4.4B figure is valued against similar units sold in 2026. Zonda's Metro count includes **958 in the City of Vancouver**, with larger counts in Burnaby (1,200), Richmond (816), Surrey (559), and Coquitlam / Port Moody (543).

That is not only investor-sized studios. The same coverage notes that larger, higher-priced homes make up a significant share of what is still sitting.

## What do Metro's unsold condo numbers actually say?

Real Property Data's breakdown, as reported by the *Sun*:

- Condos **1,500 sq. ft. or larger**: unsold rate **41.6%**
- Condos **under 500 sq. ft.**: unsold rate **12.2%**
- By bedrooms (common unit types): **three-bedroom 27.3%**, **two-bedroom 22.5%**, **one-bedroom 13.7%**

Andy Yan (SFU City Program), cited in the same piece, has found that **more than 80% of the unsold units are priced over $1 million**. More than **1,300** of the empty homes are in buildings completed **at least two years ago**.

Darcy Rai of Real Property Data put the pattern plainly: for years, [presales](/resources/blog/resale-vs-presale-vancouver-condos-2026) cleared from the bottom of the price sheet up (smaller homes first), so what is left standing today is the larger, higher-priced end of each project. In his view, premium-priced units are more often the ones finished but unsold as buyers look for more space at a lower price in other neighbourhoods.

Zonda's Jon Bennest agreed the unsold stock skews larger and more expensive, and pointed to a large share in **highrise towers near transit-oriented corridors**: Burnaby and Coquitlam / Port Moody nodes such as Brentwood, Lougheed, Metrotown, Edmonds, and Burquitlam, plus Richmond projects near the Canada Line and Capstan Station. He also noted that concrete highrises cost more to build, which pushed premium pricing; units in some Burnaby towers that went for about **$1,400 per square foot** in the early-2022 presale peak might see an end-user closer to **$1,000 to $1,100 per square foot** in that location today, per his comments in the article. Some developers have used selective or limited-time price cuts; others have converted projects to rental (not usually their first choice).

*My read (opinion, not a forecast):* standing new stock at that scale, especially two- and three-bedroom inventory near SkyTrain, is leverage for buyers and competition for anyone listing a similar resale.

## Why should Oakridge and Cambie Corridor buyers care?

[Oakridge](/neighborhoods/oakridge) and the Cambie Corridor are not the same as Brentwood or Capstan, but they sit in the same product category buyers shop when they want transit, elevators, and two-plus bedrooms. When Metro has thousands of finished units still empty, many of them larger and priced over $1 million, a buyer comparing a **new** unit in a recently completed or completing tower versus a **resale** condo a few blocks off Cambie or near Oakridge Station is not shopping in a vacuum. The empty towers elsewhere in Metro are part of the negotiation math: ask, incentives, parking, storage, completion timing, and how firm a developer (or a private seller) really is.

That does **not** mean every Oakridge or [South Cambie](/neighborhoods/south-cambie) listing is automatically overpriced. It means you should price-check new standing inventory and recent solds in the same size band before you write an offer, and treat "list price" on a finished tower as a starting point, not a fact of nature. The same comparison applies if you are shopping south-side options in [Marpole](/neighborhoods/marpole) or [Kerrisdale](/neighborhoods/kerrisdale). For the monthly MLS picture, see the [market reports](/resources/market-reports) hub. For the broader [Oakridge Park](/resources/blog/oakridge-park-redevelopment-2026) context, that project is reshaping what buyers expect from this corner.

## What does this mean if you are selling a condo here?

If you own a two- or three-bedroom condo on the south side, your competition is not only the next resale on MLS. It is also finished new product Metro-wide that never found a buyer at the original ask, including towers that have sat for years.

In practice, that usually means:

- Buyers will ask how your building, strata fees, and layout compare to a new tower with unused inventory.
- They may use developer promotions (even selective ones) as a reference point.
- Pricing that ignores standing new stock risks longer days on market.

## Is this a buyer's market for south-side condos?

In my opinion (hedged, not a forecast), larger south-side condos that compete with finished new stock currently favour patient buyers more than they did at the early-2022 presale peak. Westbank, responding to inventory figures for one downtown project in the *Sun* piece, described conditions as a "buyer's market" and said purchasers are taking their time. Whether every pocket near Oakridge, Cambie, Marpole, or Kerrisdale feels that way is a local question, but Metro's finished inventory is hard to ignore when your buyer is shopping both new and resale.

## Bottom line for the south side

Metro Vancouver is carrying billions in finished condo and townhome inventory, with unsold rates highest on larger and more expensive units, and a meaningful share in transit-oriented highrises. For buyers weighing Oakridge or Cambie new versus resale, that stock is leverage. For condo sellers, it is competition you have to price against, not a press release to skim and forget.

If you want a side-by-side on a specific building versus current standing inventory in your size and budget band, I am happy to walk through the numbers with you. Call or text Aparna Kapur, Oakwyn Realty, at 604-612-7694, or reach me through [aparnakapur.com/contact](/contact).

**Source:** Joanne Lee-Young & Sarah Grochowski, Vancouver Sun, Sept. 15, 2026 (Real Property Data / Zonda Urban / Andy Yan as reported).`,
  },
  {
    slug: "oakridge-park-spring-2026-opening-guide",
    title: "Oakridge Park Spring 2026: Everything Opening This Year",
    excerpt:
      "From luxury retail to Time Out Market to a 9-acre rooftop park, here is your complete guide to everything opening at Oakridge Park in 2026 and what it means for Vancouver real estate.",
    date: "March 2026",
    datePublished: "2026-03-18",
    dateModified: "2026-07-24",
    category: "Neighbourhoods",
    readTime: "9 min read",
    image: "/images/blog/oakridge-park-spring-2026-opening-guide.webp",
    imageAlt: "The north atrium at Oakridge Park in 2026, with circular timber seating terraces under a glass roof",
    imageCredit: {
      author: "Canmenwalker",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Oakridge_Park_North_Atrium_2026.JPG",
    },
    content: `> **Update (July 2026):** Oakridge Park officially opened on May 28, 2026 — including Time Out Market Vancouver and much of the rooftop park — with remaining civic amenities continuing to come online. This guide was written ahead of the opening; the details below describe what has now arrived.

## I Walked Past 41st and Cambie Last Tuesday — It Barely Looks Like the Same Place

I'm Aparna Kapur, a realtor with Oakwyn Realty based in Oakridge, Vancouver, and I've been watching this site evolve since the original rezoning. Last week, walking along Cambie Street toward the Canada Line station, I could finally see it: the storefronts being fitted out, the park taking shape on the rooftop, families peering through the hoarding trying to get a look inside. After nearly seven years of construction, Oakridge Park — the $6 billion, 28-acre development at 41st and Cambie — is actually opening in 2026.

Nothing this ambitious has been built in Vancouver outside of the downtown core. And honestly, I think most people in the surrounding neighbourhoods of South Cambie, Marpole, and Kerrisdale still don't fully grasp the scale of what's arriving.

So let me walk you through everything opening this year, and what it means if you own property nearby or are thinking about buying.

## Luxury Retail Coming to Oakridge, Vancouver

The retail lineup at Oakridge Park reads like something you'd expect in Yorkville or on Alberni Street downtown — except it's in a purpose-built setting with open-air design and direct SkyTrain access from the Oakridge-41st Avenue Canada Line station.

**Confirmed luxury brands include:**

- **Louis Vuitton** — one of the largest LV stores in Western Canada
- **Prada** — returning to Vancouver with a flagship presence
- **Bvlgari** — fine jewellery and accessories
- **Tiffany & Co.** — iconic jewellery brand
- **Rolex** — premium watch retail
- **Valentino** — Italian haute couture
- **Loewe** — Spanish luxury leather goods and fashion
- **Dolce & Gabbana** — Italian luxury fashion
- **Loro Piana** — ultra-premium Italian cashmere and textiles
- **Thom Browne** — American luxury tailoring
- **Acne Studios** — Scandinavian contemporary fashion
- **Brunello Cucinelli** — Italian quiet luxury
- **Moncler** — premium outerwear
- **Alexander Wang** — contemporary American designer

That's fourteen luxury brands in one location on the west side of Vancouver, British Columbia. For context, many of these didn't have a dedicated Vancouver presence before.

**What this means for the neighbourhood:** Luxury retail attracts high-income residents and visitors, which supports premium pricing for nearby properties. For existing homeowners in [Oakridge](/neighborhoods/oakridge) and adjacent areas like South Cambie and Kerrisdale, the arrival of these brands raises the entire neighbourhood's profile. I've already seen buyer interest pick up from people who hadn't considered the area before.

## Time Out Market Vancouver: 18 Kitchens Under One Roof

I'm genuinely excited about this one. **Time Out Market Vancouver** will be only the second Time Out Market in Canada (after Montreal) and one of a handful globally.

The concept is simple: Time Out curates the best chefs and restaurants in a city into a single food hall. The Vancouver location will feature **18 kitchens** — expect a mix of established Vancouver chefs alongside rising stars, covering everything from sushi and dim sum to artisanal pizza and craft cocktails.

For residents of Oakridge Park and the surrounding area, this becomes a go-to gathering spot. You can eat well, meet friends, and spend an evening out without ever getting on the Canada Line to head downtown.

## Giorgio Armani Caffe: Only the Third in North America

**Giorgio Armani Caffe** is opening at Oakridge Park — only the **third location in North America**. The concept combines Italian fine dining with the brand's signature aesthetic. Beautiful interiors, curated menus, and a dining experience that puts Oakridge, Vancouver on the map for food alongside fashion.

The fact that Armani chose this location over dozens of other options across North America tells you something about the calibre of what's being built here.

## The 9-Acre Rooftop Park: How Big Is It Really?

This is the part I think will surprise people the most. The **9-acre public rooftop park** sits on top of the retail and residential podium — a green space larger than two football fields, open to everyone.

**The park will include:**

- **Playgrounds** for children of multiple age groups
- **Open fields** for sports and recreation
- **A woodland area** with native plantings and walking trails
- **Concert and performance stages** for community events
- **Dedicated yoga and fitness areas**
- **A running and walking loop** circling the entire park
- **Seating areas and lookouts** with views of the North Shore mountains

I want to be clear about what this is: it's a real park, designed by landscape architects as a community anchor. Families, runners, dog walkers — people will use this daily. It's not a decorative green strip between towers.

**For property values**, parks of this quality create a permanent amenity premium. Properties adjacent to well-maintained urban parks consistently trade higher than comparable units without park access. I expect this effect to be particularly strong for homes within a 10-minute walk of the Oakridge Park site.

## Civic Amenities: The Part That Actually Makes a Neighbourhood

The City of Vancouver negotiated significant civic amenities as part of the Oakridge Park rezoning, and honestly, these might matter more for day-to-day life than the luxury retail.

**Community centre (~103,000 square feet):** One of the largest community centres in Vancouver, featuring a **50-metre swimming pool**, an **ice rink**, a **gymnasium**, **fitness facilities**, and **multi-purpose rooms**. If you have kids, this is enormous. The nearest comparable facilities are Hillcrest and Kerrisdale Community Centre, and both are already stretched.

**Seniors' centre:** A dedicated facility for seniors programming, social activities, and services — filling a real gap in the area.

**Youth hub:** Purpose-built space for youth programming and activities.

**Vancouver Public Library branch (~25,000 square feet):** A new, modern VPL branch serving the growing Oakridge and South Cambie population. At 25,000 square feet, one of the larger branches in the system.

**Childcare:** Licensed childcare spaces — critical in a city where finding quality childcare is notoriously difficult.

**Artist studios:** Dedicated studio spaces for artists, reflecting the City's commitment to cultural diversity in new developments.

Community centres, libraries, and childcare are the infrastructure that makes a neighbourhood livable for families. They support long-term property values by making an area genuinely desirable for owner-occupiers, and that matters more than any retail tenant list.

## Residential: 1,400 Homes Completing by End of 2026

The residential component is substantial. Across the full build-out, Oakridge Park will deliver over 3,300 homes. By the end of 2026, approximately **1,400 of those homes** will be completed and occupied.

The housing mix includes:

- **Market condominiums** in towers ranging from mid-rise to 44 storeys
- **Townhomes** at grade level, offering ground-oriented family living
- **Rental apartments** including below-market and social housing units

That's 1,400 new households arriving in a single location. More residents means more foot traffic for retail and restaurants, more demand for services, and a more vibrant street-level experience in Oakridge, Vancouver.

## Impact on Oakridge Property Values: What I Am Seeing

The "Oakridge effect" on surrounding property values is real and measurable. Properties within a 10-minute walk of Oakridge Park have outperformed the citywide average since the project was announced, and I expect that trend to **accelerate** as the development opens.

**Why values will continue to rise:**

- **Amenity completion drives demand.** As the park, community centre, and retail open, the neighbourhood becomes tangibly more desirable. Buyers can see and experience the amenities rather than imagining them from renderings.
- **Transit-oriented locations outperform.** Oakridge sits directly on the Canada Line with two stations (Oakridge-41st and King Edward) within walking distance. In a city moving aggressively toward transit-oriented density, this is a structural advantage.
- **Supply constraints remain.** Despite the new units at Oakridge Park, the broader [Oakridge and South Cambie area](/neighborhoods/oakridge) remains supply-constrained for detached homes and townhomes. The new condo supply doesn't directly compete with the existing housing stock.

**Some honest headwinds to watch:**

- **Short-term supply surge.** As 1,400 units are delivered in a compressed timeframe, there may be temporary downward pressure on condo prices in the immediate area as some buyers and investors look to sell.
- **Construction fatigue.** The remaining phases of Oakridge Park will continue through 2028-2029. Buyers in immediately adjacent properties will still live with construction activity for several more years. That's worth factoring in.

## What This Means for Buyers, Sellers, and Investors

**For buyers:** If you've been waiting for Oakridge Park to "prove itself" before buying in the area, 2026 is the year that proof arrives. You can walk the park, eat at Time Out Market, and see the community centre taking shape. The neighbourhood is no longer a promise — it's becoming a reality. I should be honest, though: the best pricing was available during peak construction disruption. Buying now is still a strong long-term play, but you're paying closer to the neighbourhood's true value.

**For sellers:** If you own property in Oakridge, South Cambie, or the [surrounding area](/neighborhoods/oakridge), the opening of Oakridge Park strengthens your position considerably. Listing a home near a world-class amenity package is a completely different conversation than listing near a construction site. If you've been holding off, the next 12 to 18 months represent an excellent window.

**For investors:** Rental demand in Oakridge will be exceptionally strong. The combination of SkyTrain access, luxury retail, dining, and community amenities creates a rental product that commands premium rents and experiences very low vacancy. Purpose-built rental units within Oakridge Park will perform well, and so will older rental stock in adjacent buildings that benefit from the neighbourhood uplift.

## What Oakridge Park Means for Vancouver's West Side

In 2026, Oakridge Park stops being a construction project and starts being a neighbourhood. The luxury retail, Time Out Market, Giorgio Armani Caffe, the 9-acre rooftop park, the community centre, and the residential towers are all converging to create a true urban centre on the west side of Vancouver — something this city hasn't had before.

If you want to understand what this means for your specific real estate plans — whether you're buying, selling, or investing in Oakridge, South Cambie, Marpole, or Riley Park — I'd love to help. I'm Aparna Kapur with Oakwyn Realty, and I work this neighbourhood every day. You can reach me at 604-612-7694 or through [aparnakapur.com](https://www.aparnakapur.com). I'll give you the ground-level perspective that no marketing brochure will.`,
  },
  {
    slug: "oakridge-vs-kerrisdale-vancouver-neighbourhood-comparison",
    seoTitle: "Oakridge vs Kerrisdale: Which Suits You?",
    title:
      "Oakridge vs. Kerrisdale: Which Vancouver Neighbourhood Is Right for You?",
    excerpt:
      "Two of Vancouver's most desirable west side neighbourhoods compared head-to-head: schools, transit, pricing, lifestyle, and future growth potential.",
    date: "March 2026",
    datePublished: "2026-03-05",
    dateModified: "2026-03-05",
    category: "Neighbourhoods",
    readTime: "8 min read",
    image: "/images/blog/oakridge-vs-kerrisdale-vancouver-neighbourhood-comparison.webp",
    imageAlt: "A row of cherry trees in blossom on Vancouver's west side, near Kerrisdale and Arbutus Ridge",
    imageCredit: {
      author: "popejon2",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Cherry_Blossoms,_Arbutus_Ridge_Kerrisdale_Mackenzie_Heights_Vancouver_(4411972597).jpg",
    },
    content: `## I Walk Both of These Neighbourhoods Every Week

Oakridge and Kerrisdale sit side by side on Vancouver's west side, separated by a few blocks along 41st Avenue. I'm Aparna Kapur with Oakwyn Realty, and I spend a lot of time in both — showing homes, grabbing coffee on the Kerrisdale village strip, watching the cranes at Oakridge Park. I genuinely love both neighbourhoods, which is why this is one of my favourite conversations to have with buyers.

They're both excellent. They're both premium. And they're heading in very different directions.

Oakridge, Vancouver is in the middle of an enormous urban transformation centred on the $6 billion Oakridge Park development at 41st and Cambie. Kerrisdale prizes its village character, its quiet residential streets, its tree canopy. The question isn't which is "better" — it's which one fits your life.

## Where Exactly Are Oakridge and Kerrisdale?

**Oakridge** is centred around the intersection of 41st Avenue and Cambie Street, anchored by the Oakridge Park development. It sits in the geographic centre of Vancouver, British Columbia — roughly equidistant from downtown, UBC, and the Fraser River. The neighbourhood runs from about 33rd Avenue to 49th Avenue, between Oak Street and Main Street.

**Kerrisdale** is located west of Oakridge, centred on the 41st Avenue shopping village between East Boulevard and Yew Street. The neighbourhood extends from roughly 33rd Avenue to 49th Avenue, between Arbutus Street and Blenheim Street. It's slightly closer to UBC and the beaches of Point Grey.

Both neighbourhoods occupy the same east-west band across the city. The key geographic difference: Oakridge sits on a major transit line. Kerrisdale does not.

## Does Transit Access Matter? (Yes, Increasingly)

This is the single biggest differentiator, and it will only become more important over time.

**Oakridge transit advantages:**

- **Two Canada Line SkyTrain stations** — Oakridge-41st Avenue and King Edward — within walking distance of most of the neighbourhood
- Direct service to **downtown Vancouver in 15 minutes** and **YVR Airport in 20 minutes**
- Multiple bus routes along Cambie Street and 41st Avenue
- The Oakridge Park development itself is designed around transit-oriented density

**Kerrisdale transit access:**

- **No SkyTrain station.** The closest Canada Line stations are Oakridge-41st (a 15-20 minute walk or short bus ride) and Marine Drive
- Bus service on 41st Avenue (the 43 bus) provides east-west connections
- The Arbutus Greenway offers a walking and cycling corridor but is not rapid transit
- Residents are largely car-dependent for commuting

If you commute daily or work downtown, Oakridge has a real structural advantage. If you work from home, drive, or simply prefer a quieter residential feel, Kerrisdale's lack of SkyTrain may not bother you at all.

## How Do the Schools Compare?

Both Oakridge and Kerrisdale are known for strong schools, and this is a primary reason families choose either neighbourhood.

**Oakridge schools:**

- **Sir Wilfrid Laurier Elementary** — consistently ranked among Vancouver's top public elementary schools. Strong academics, diverse student body, active parent community
- **Jamieson Elementary** — another solid option in the catchment, particularly for French Immersion
- **Sir Winston Churchill Secondary** — one of Vancouver's top public high schools, offering IB programme, strong sciences, and excellent extracurriculars
- Proximity to private school options including Sir Winston Churchill's catchment overlap with several independent schools

**Kerrisdale schools:**

- **Kerrisdale Elementary** — one of the most sought-after elementary schools in Vancouver, with a strong reputation for academics and community involvement
- **Magee Secondary** — a well-regarded secondary school with strong academic performance and a range of programs
- **Point Grey Secondary** — another excellent option nearby, known for Mini School and strong arts programs
- Several private schools within easy reach, including Crofton House School and St. George's School

Honestly, schools are essentially a draw. Kerrisdale Elementary and Laurier Elementary are both exceptional. For secondary, Churchill (Oakridge catchment) and Point Grey (Kerrisdale catchment) are both among the best in Vancouver. Individual families may prefer one school's specific programs, but you can't go wrong in either neighbourhood.

## Pricing: Head-to-Head Comparison

Here is how current benchmark pricing compares across the two neighbourhoods, based on GVR data:

| Property Type | Oakridge | Kerrisdale | Difference |
|--------------|----------|------------|------------|
| **Composite Benchmark** | $1,490,000 | $1,500,000* | Roughly comparable |
| **Detached Home** | $3,360,000 | $2,980,000 | Oakridge +$380K |
| **Townhome** | $1,640,000 | $1,660,000 | Roughly comparable |
| **Condo** | $998,000 | $974,000 | Roughly comparable |

*Kerrisdale composite estimated from available benchmarks.

**Key pricing observations:**

- **Detached homes in Oakridge command a significant premium** over Kerrisdale — about $380K more — largely driven by the Oakridge Park development effect and the area's designation as a municipal town centre. Transit access and the incoming amenity package justify the premium for many buyers.
- **Condos and townhomes are priced similarly** in both neighbourhoods, suggesting comparable buyer demand at these price points.
- **Kerrisdale offers better value for detached home buyers** who prioritise square footage and lot size over transit access and new-build amenities.

## Where Is Each Neighbourhood Heading?

This is where the two diverge most.

**Oakridge: Rapid transformation.**

Oakridge is in the midst of a once-in-a-generation transformation driven by the Oakridge Park development and the Cambie Corridor Plan. Thousands of new homes, hundreds of thousands of square feet of retail, a world-class community centre, a 9-acre rooftop park, luxury dining and shopping. Tower heights have been increased to 20-26 storeys near the 41st Avenue station under the October 2025 Cambie Corridor Plan update. The density and urban character of [Oakridge](/neighborhoods/oakridge) will continue to intensify over the next decade.

**Kerrisdale: Stable village character.**

Kerrisdale has actively resisted large-scale densification. Tree-lined streets of detached homes and low-rise apartments, anchored by the charming 41st Avenue shopping village. Some infill is happening — laneway homes, duplexes under the city-wide R1-1 rezoning — but the overall scale and character of Kerrisdale is staying largely the same. The community has been vocal about preserving its village feel, and so far, it's working.

**What this means for you:**

- If you want to be part of a neighbourhood that's growing, evolving, and increasing in urban intensity, **Oakridge is the clear choice**.
- If you value stability, predictability, and a neighbourhood that will look and feel much the same in 10 years, **Kerrisdale is your neighbourhood**.

Neither is wrong. They're just different philosophies about what makes a good place to live.

## Lifestyle and Community Feel

**Oakridge lifestyle:**

- Urban, transit-oriented, and increasingly cosmopolitan
- Time Out Market, Giorgio Armani Caffe, and luxury retail will create a vibrant social scene
- Construction activity continues through 2028-2029 — the neighbourhood is a work in progress, and I think it's worth being honest about that
- Diverse, multicultural, with a growing population of young professionals and families
- Queen Elizabeth Park provides one of Vancouver's best green spaces within walking distance

**Kerrisdale lifestyle:**

- Village-like, residential, and quiet
- The 41st Avenue shopping village offers independent boutiques, cafes, bakeries, and restaurants — a genuine neighbourhood high street that I personally adore
- Mature tree-lined streets with large lots and established gardens
- Strong sense of community identity and neighbourhood pride
- Kerrisdale Community Centre offers extensive programming including ice skating, swimming, and seniors' activities
- Close to the Arbutus Greenway for cycling and walking

## Dining and Shopping

**Oakridge** is about to leapfrog most Vancouver neighbourhoods with the arrival of Oakridge Park's retail and dining. Time Out Market's 18 kitchens, the luxury brand lineup, and Giorgio Armani Caffe will create a destination that draws people from across the region. The existing dining along Cambie Street is solid but unexceptional.

**Kerrisdale** offers a more intimate, neighbourhood-scale experience. Thomas Haas for pastries, Meinhardt Fine Foods, a collection of independent restaurants and cafes. The 41st Avenue village has a charm that large-scale developments can't easily replicate. I grab coffee there most weeks, and the atmosphere is genuinely warm.

## Parks and Recreation

**Oakridge parks:**

- **Queen Elizabeth Park** — 130 acres, rose garden, Bloedel Conservatory, stunning city views, pitch-and-putt
- **Oakridge Park rooftop** (opening 2026) — 9 acres with playgrounds, sports fields, performance space
- **Tisdall Park** and **Montgomery Park** for local play
- New community centre with 50-metre pool and ice rink (opening 2027)

**Kerrisdale parks:**

- **Kerrisdale Centennial Park** — neighbourhood park with playground and sports fields
- **Elm Park** — charming small park with mature trees
- **Arbutus Greenway** — linear walking and cycling path running through the neighbourhood
- **Kerrisdale Community Centre** — pool, ice rink, fitness, and extensive programming (already operational)
- Close proximity to **Pacific Spirit Regional Park** and **Jericho Beach**

Oakridge wins on sheer scale with Queen Elizabeth Park and the incoming rooftop park. Kerrisdale wins on proximity to Pacific Spirit Park and the beaches. Both have solid community centre facilities — Kerrisdale's are operational now, while Oakridge's new centre opens in 2027.

## Who Should Choose Oakridge

- **Transit commuters** who want to walk to the Canada Line
- **Buyers seeking long-term appreciation** driven by neighbourhood transformation
- **Families excited by new amenities** — the community centre, park, and library
- **Investors** targeting high-demand, transit-oriented rental properties
- **Buyers who enjoy urban energy** and want to be part of a neighbourhood that's growing

## Who Should Choose Kerrisdale

- **Families who value a quiet, established neighbourhood** with a proven track record
- **Detached home buyers** looking for better value per square foot on the west side
- **Buyers who prefer village character** and walkable, independent shopping
- **Work-from-home professionals** who don't need daily transit access
- **Buyers who want stability** and aren't interested in living through ongoing development and construction

## So Which One Fits You?

Both Oakridge and Kerrisdale are excellent west side neighbourhoods in Vancouver, British Columbia. The choice comes down to what you value more: growth and future upside, or stability and established charm. I've helped families choose both, and I've never had someone regret either decision when it was the right fit for their life.

If you're weighing these two areas — or comparing them to South Cambie, Riley Park, Marpole, or other west side options — I'd love to talk it through. You can reach me at 604-612-7694 or visit [aparnakapur.com](https://www.aparnakapur.com). I'll give you an honest take, not a sales pitch.`,
  },
  {
    slug: "cambie-corridor-rezoning-2025-what-homeowners-need-to-know",
    seoTitle: "Cambie Corridor Rezoning: What It Means for You",
    title:
      "Cambie Corridor Rezoning Explained: What the October 2025 Changes Mean for Your Property",
    excerpt:
      "The Cambie Corridor Plan update approved in October 2025 has pre-zoned over 4,300 properties. Here is what it means for homeowners, buyers, and investors along the Canada Line corridor.",
    date: "March 2026",
    datePublished: "2026-03-10",
    dateModified: "2026-03-10",
    category: "Market Analysis",
    readTime: "7 min read",
    image: "/images/blog/cambie-corridor-rezoning-2025-what-homeowners-need-to-know.webp",
    imageAlt: "Looking north over the Cambie Corridor to downtown Vancouver from Queen Elizabeth Park",
    imageCredit: {
      author: "Xicotencatl",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Vancouver_from_Queen_Elizabeth_Park.jpg",
    },
    content: `## In October 2025, Vancouver Quietly Rezoned Over 4,300 Properties Along the Canada Line

If you own a home along Cambie Street between Marine Drive and King Edward — in Oakridge, South Cambie, Langara, or Marpole — your property's zoning may have changed. You might not have even noticed.

In October 2025, Vancouver City Council approved a major update to the Cambie Corridor Plan. It's the most significant change to development policy along the Canada Line corridor since the original plan was adopted. And I know from talking with homeowners in the area that a lot of people are confused about what it actually means for them. Some are worried. Some are excited. Most just want a straight answer.

I'm Aparna Kapur, a realtor with Oakwyn Realty, and I specialize in the [Oakridge](/neighborhoods/oakridge) and Cambie Corridor markets in Vancouver, British Columbia. I'm going to walk through what changed, what it means for your property, and what your options are — as plainly as I can.

## What Is the Cambie Corridor Plan?

The Cambie Corridor Plan is the City of Vancouver's framework for managing growth along the Canada Line, the north-south rapid transit line running from Waterfront Station downtown to Richmond and YVR Airport.

The corridor stretches along Cambie Street from approximately King Edward Avenue in the north to Marine Drive in the south, encompassing the neighbourhoods of South Cambie, Oakridge, Langara, and Marpole.

The original plan, adopted in phases between 2011 and 2018, envisioned transforming the predominantly single-family neighbourhoods along the Canada Line into higher-density, transit-oriented communities. The reasoning was straightforward: **Vancouver invested billions in rapid transit infrastructure, and the neighbourhoods around those stations should accommodate significantly more housing to justify that investment and address the city's housing shortage.**

The October 2025 update accelerates that vision considerably.

## What Actually Changed in October 2025?

Four things matter most. I'll take them one at a time.

### 1. Over 4,300 Properties Pre-Zoned for Higher Density

This is the big one. **More than 4,300 properties along the Cambie Corridor have been pre-zoned**, meaning their zoning has been officially changed to allow higher-density development without requiring a separate rezoning application.

Previously, a property owner or developer who wanted to build beyond what the existing zoning allowed had to go through a **rezoning process** — a lengthy, expensive, and uncertain undertaking that could take 18 to 36 months and cost hundreds of thousands of dollars in consultant fees, with no guarantee of approval.

Under pre-zoning, eligible properties can proceed directly to the **development permit stage**, skipping the rezoning step entirely. This saves approximately **12 months** off the development timeline and eliminates a major source of uncertainty and cost.

**What this means for you:** If your property is one of the 4,300+ that has been pre-zoned, its development potential — and therefore its land value — has increased. You no longer need to gamble on a rezoning application. The density is already approved in principle. That's a meaningful change, even if you have no intention of selling right now.

### 2. Taller Towers Allowed Near Oakridge-41st Avenue Station

The update increased allowable tower heights near the Oakridge-41st Avenue Canada Line station from **15-18 storeys to 20-26 storeys**.

This is a direct response to the Oakridge Park development and the station area's designation as a municipal town centre. The City is signalling that the blocks immediately surrounding Oakridge Park should develop at a scale consistent with the development itself — genuine urban density comparable to areas like Brentwood in Burnaby.

Properties within the tower height increase zone now have significantly more development potential. More storeys means more units, which means higher land values. Developers will be actively seeking assembly opportunities in this part of Oakridge, Vancouver.

### 3. Streamlined Development Permit Process

Beyond pre-zoning, the update streamlined the development permit process itself. Projects that conform to the new zoning can proceed through a more predictable, faster approval pathway.

The combination of pre-zoning and a streamlined permit process means that the time from acquisition to construction start for a compliant project has been reduced by roughly **12 to 18 months** compared to the previous framework.

**For developers**, this reduces carrying costs, financing risk, and project uncertainty. **For homeowners**, it means developers are more willing to pay a premium for assembled lots because the path to building is clearer.

### 4. Social Housing Requirement Reduced from 30% to 20%

Under the previous framework, rezoning applications along the Cambie Corridor were expected to include **30% of floor area as social or below-market housing**. The October 2025 update reduced this requirement to **20%**.

This change was pragmatic. The 30% requirement was making many projects financially unviable, particularly smaller-scale developments. Reducing it to 20% makes it easier for projects to proceed while still delivering meaningful affordable housing contributions.

The practical result: more projects will pencil out financially, which means more development activity, more housing supply, and more opportunities for both developers and property sellers along the corridor.

## How Does Pre-Zoning Actually Work?

I get this question a lot from homeowners who received a notice and aren't sure what to do with it. So let me be specific.

**Your property's zoning has been officially changed.** You don't need to apply for anything. The new zoning is in effect now.

**You can develop (or sell to a developer) under the new zoning.** If you own a single-family lot that has been pre-zoned for a 6-storey apartment building, for example, you or a developer can apply for a development permit to build that 6-storey building without going through a separate rezoning.

**Your property tax assessment may increase.** BC Assessment values properties based on their "highest and best use." If your property has been pre-zoned for higher density, its assessed value — and potentially your property taxes — may increase to reflect the higher development potential, even if you are still living in a single-family home. I know this worries people, and it's worth checking with BC Assessment or your accountant.

**You are not required to develop or sell.** Pre-zoning doesn't force you to do anything. You can continue living in your current home for as long as you want. But the economics have changed: your land is now worth more to a developer than it was before, which gives you options you didn't have six months ago.

## What Does This Mean for Property Values Along the Cambie Corridor?

The impact varies by location and property type, but the direction is clear.

**Properties closest to Canada Line stations** will see the largest impact. The tower height increases near Oakridge-41st Avenue and the pre-zoning of properties near other stations (King Edward, Langara-49th, Marine Drive) create significant new development potential.

**Assembly sites** — groups of adjacent lots that can be combined for a larger development — are particularly valuable. Developers need contiguous parcels to build efficiently, and holdout properties in the middle of potential assemblies can command significant premiums.

**Detached homes on pre-zoned lots** are now valued primarily for their land, not their structures. A 60-year-old bungalow on a lot pre-zoned for a 6-storey building is worth what a developer will pay for the land, which is often substantially more than the home's value as a residence.

**Condos in existing buildings** along the corridor may benefit from the neighbourhood improvements that come with new development — better retail, more services, improved streetscapes — but they don't directly benefit from the rezoning in the same way that land owners do.

## How the R1-1 Zone and Multiplexes Fit In

Worth mentioning: the Cambie Corridor changes are happening alongside Vancouver's city-wide **R1-1 rezoning**, which allows multiplexes (up to 6 units) on virtually all former single-family lots across the city.

Since the R1-1 zone was implemented, the City has received approximately **370 applications** for multiplex developments, representing roughly **1,500 new housing units**. Many of these applications are along or near the Cambie Corridor, where the combination of transit access and R1-1 zoning makes multiplex development particularly attractive.

The two policies work together: the corridor plan handles the larger-scale, transit-oriented density near stations, while R1-1 enables gentle densification on the blocks between stations. The result is a more gradual transition from high-density station areas to medium-density residential streets, which is honestly a smarter approach than the all-or-nothing patterns we've seen in other parts of the city.

## The Broadway Plan Connection

The Cambie Corridor Plan update connects directly to the **Broadway Plan**, which governs development along the Broadway corridor from Clark Drive to Vine Street, centred on the new Broadway Subway (Millennium Line extension).

The two plans share a common philosophy: concentrate housing density around rapid transit stations, reduce car dependency, and create complete communities with housing, retail, and services within walking distance.

For investors and developers, the intersection of the Broadway Plan and the Cambie Corridor Plan — particularly near the future Cambie-Broadway station area — represents one of the highest-growth zones in Metro Vancouver. Properties in this overlap area benefit from both plans' density provisions and two rapid transit lines.

## What This Means if You're Thinking of Selling

If you own property along the Cambie Corridor, the October 2025 changes have likely increased your land's value. The question is how to capture that value — and when.

**Options for sellers:**

- **Sell to a developer now.** With pre-zoning in place, developers have more certainty and are willing to pay accordingly. The reduced social housing requirement makes more projects viable, expanding the pool of potential buyers for your lot.
- **Participate in a land assembly.** If your neighbours are also interested in selling, a coordinated assembly can command a higher per-lot price than individual sales. I've helped facilitate these conversations, and they can be quite productive when neighbours are on the same page.
- **Hold and wait.** As each phase of development along the corridor completes and the neighbourhood improves, land values should continue to rise. But holding means continuing to pay property taxes on a potentially higher assessment.

**My honest recommendation:** Get a current land value assessment from someone who understands the new zoning — development land values, not comparable home sales. Many homeowners along the corridor are sitting on significantly more value than they realize, and the October 2025 changes have accelerated the timeline.

## What This Means if You're Buying

**More supply is coming.** The pre-zoning and streamlined approvals will accelerate housing construction along the corridor. Over the next 5 to 10 years, thousands of new condos, townhomes, and rental units will be built in South Cambie, Oakridge, Langara, and Marpole. For buyers, this means more choice and potentially more competitive pricing in certain segments.

**Transit-oriented locations are the future.** If you're buying a home in Vancouver with a 10 to 20 year time horizon, being near a Canada Line or SkyTrain station is one of the strongest value drivers you can choose. The Cambie Corridor is purpose-built for this reality.

**Consider adjacent areas for value.** The blocks immediately surrounding stations will command the highest prices. For buyers seeking better value, look at properties one or two blocks further out — you still benefit from the neighbourhood improvements without paying the full station-area premium.

## What This Means for Investors

The Cambie Corridor is one of the most compelling investment corridors in Metro Vancouver. The combination of pre-zoning, reduced development hurdles, increasing density, and Canada Line access creates a strong foundation for long-term appreciation.

**Investment strategies to consider:**

- **Existing condos near stations** for rental income, benefiting from growing tenant demand as the corridor densifies
- **Pre-sale units in new developments** along the corridor, particularly near Oakridge-41st and Langara-49th
- **Land acquisition** for those with development expertise and capital, now that pre-zoning reduces risk
- **Multiplex development** on R1-1 zoned lots near the corridor, combining the gentle density allowances with transit proximity

## If You're Feeling Uncertain, That's Normal

Zoning changes can feel abstract until they show up on your property tax notice. If you own along the Cambie Corridor and you're not sure whether to sell, hold, develop, or join an assembly — that's a perfectly reasonable place to be. These are big decisions, and they deserve a careful, honest conversation.

I specialize in the Oakridge, South Cambie, Riley Park, and Cambie Corridor markets. If you want to understand how the October 2025 changes affect your specific property or investment plans, reach me at 604-612-7694 or through [aparnakapur.com](https://www.aparnakapur.com). I'll give you a straightforward, data-driven assessment — no pressure, just clarity.`,
  },
  {
    slug: "resale-vs-presale-vancouver-condos-2026",
    title: "Resale vs. Presale: The 2026 Vancouver Condo Market",
    excerpt:
      "Until recently, choosing between a presale and a resale condo was a genuinely difficult decision. In 2026, the calculus has shifted, but not entirely in one direction.",
    date: "February 2026",
    datePublished: "2026-02-20",
    dateModified: "2026-02-20",
    category: "Buying",
    readTime: "7 min read",
    image: "/images/blog/resale-vs-presale-vancouver-condos-2026.webp",
    imageAlt: "Condo buildings under construction with tower cranes in Southeast False Creek, Vancouver",
    imageCredit: {
      author: "Payton Chung",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Southeast_False_Creek_district,_under_construction.jpg",
    },
    content: `## The Decision Has Changed

Until recently, choosing between a presale and a resale condo in Vancouver was a genuinely difficult decision. Both options had strong arguments in their favour, and the right choice depended heavily on timing and personal circumstances.

In 2026, the calculus has shifted.

The potential for price appreciation, lower upfront costs, and a deficiency-free period backed by BC's 2-5-10 home warranty used to make presale condos the obvious choice for many buyers. Developers offered attractive deposit structures, the market was rising, and locking in a price today for delivery in two or three years often meant built-in equity by completion.

## Why Resale Condos Are Winning in 2026

We are in a firm buyer's market. Inventory is up, prices have softened, and competition has eased. What this means in practice: **you can often find an equivalent, though obviously older, apartment at a significantly lower price than what a developer is asking for a comparable presale unit.**

When a resale condo in the same neighbourhood, with the same square footage and a similar layout, is listed for $150,000 to $200,000 less than a presale unit that will not be ready for two to three years, the resale option is hard to ignore.

Two other concerns weigh on presale buyers right now:

- **Project delays**: Completion timelines in Vancouver have been notoriously unreliable. A two-year presale can easily become a three- or four-year wait, during which your deposit is locked up and your life plans are on hold.
- **Mortgage rate uncertainty**: When you buy presale, you are committing to a purchase without knowing what mortgage rate you will qualify for at completion. In a volatile rate environment, that is a real risk.

With a resale condo, you know what you are getting, when you are getting it, and what your mortgage will cost.

## When Presale Still Makes Sense

Presale condos still have their place, depending on the buyer's situation.

**When you have income but not a full down payment:**

Some buyers have the income to support a mortgage but have not yet saved a full 20% down payment. The option to pay a staggered 15% to 20% deposit over one to two years, rather than all at once, gives these buyers a realistic path to homeownership. You are essentially using the construction period as your savings timeline.

**When you want to target high-growth areas:**

Presale buyers can focus on areas with significant upside, particularly in Vancouver's rezoning corridors. The Cambie Corridor, the Broadway Plan area, and other densification zones are seeing new projects that position buyers in the path of neighbourhood improvement and rising values.

## The Assignment Sale Opportunity

One way to get into the presale market without buying directly from a developer is through **assignment sales**.

An assignment sale happens when the original presale buyer sells their contract before the building completes. In 2026, this is becoming increasingly common. Some original buyers who purchased at the peak are now facing mortgage rates they did not expect and are looking to exit their contracts. In some cases, they are willing to sell at near the cost they originally paid, just to walk away cleanly.

**This may be the best way to get a presale unit at a discount.** You get a brand-new home, often at a price that reflects the softer market rather than the developer's original pricing. The question is knowing where to find these opportunities and whether the assignment terms make financial sense.

## So Which One?

For most condo buyers in Vancouver in 2026, resale is the stronger option. The pricing advantage is real, the certainty is valuable, and the selection is strong.

Presale is situational. If your financial circumstances favour a staggered deposit, if you are targeting a specific growth area, or if you can find the right assignment sale, presale can still be the smarter move.

It comes down to running the numbers on your specific situation. That is what I do for my clients. If you are weighing resale versus presale, let us sit down and look at what actually makes sense for you.`,
  },
  {
    slug: "is-oakridge-vancouvers-new-downtown",
    title: "Is Oakridge Vancouver's New Downtown?",
    excerpt:
      "In 2011, Oakridge was officially designated a municipal town centre, the first of its kind in Metro Vancouver. With Oakridge Park now open as of May 2026, that vision has become reality.",
    date: "February 2026",
    datePublished: "2026-02-12",
    dateModified: "2026-07-24",
    category: "Neighbourhoods",
    readTime: "6 min read",
    image: "/images/blog/is-oakridge-vancouvers-new-downtown.webp",
    imageAlt: "Aerial view of Oakridge, Vancouver in 2018, with Oakridge Centre and Cambie Street running through low-rise housing",
    imageCredit: {
      author: "Wpcpey",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Oakridge_aerial_view_2018.jpg",
    },
    content: `## A Municipal Town Centre Is Born

In July 2011, the Oakridge commercial area, home to the Oakridge Centre mall since 1959, was officially designated as a **municipal town centre** by the City of Vancouver. The first of its kind in Metro Vancouver, placing it in a category similar to Brentwood Town Centre in Burnaby or City Centre in Surrey.

The designation flagged Oakridge to serve as a primary focal point for residential development, commercial activity, and transit infrastructure on Vancouver's south side.

## The Zoning Shift

In 2014, the area was rezoned to allow high-rise towers and major civic amenities. Oakridge went from a suburban shopping mall neighbourhood to what many now call **Vancouver's second downtown.**

The rezoning enabled:

- **Residential towers** up to 44 storeys
- **Over 3,300 new homes** including condos, townhomes, and rental apartments
- **A large community centre** with a 50-metre swimming pool, ice rink, and fitness centre
- **A branch library**
- **A 9-acre public rooftop park**, larger than two football fields
- **560,000 square feet of retail space** with globally branded luxury outlets

Nothing of this scale had ever been attempted on a single site outside of downtown Vancouver.

## 2026: Construction Becomes Reality

Oakridge Park is scheduled to begin opening this year. After years of construction that has tested the patience of everyone living in the area, the first residents are moving in, retail spaces are being fitted out, and the rooftop park is taking shape.

The globally branded luxury retail, the community amenities, and the direct connection to the Oakridge\u201341st Avenue Canada Line station position Oakridge Park to rival downtown Vancouver as a destination for living, shopping, and recreation.

## Downtown Light

Calling Oakridge Vancouver's "new downtown" comes with a qualifier. It is better understood as a **downtown-light**, a secondary urban centre designed to take pressure off the main downtown core.

Vancouver needs this. The city's population continues to grow, the downtown peninsula has physical constraints, and the demand for urban amenities, housing, and commercial space exceeds what a single centre can provide. Oakridge sits in the geographic centre of the city, directly on the Canada Line, and is positioned to absorb some of that demand.

The development will shift population density meaningfully in and around the area, creating a genuine urban node that functions independently from downtown while remaining connected to it by a 15-minute SkyTrain ride.

## The Reality for Current Residents

The new downtown feel will take several years to fully materialise. Residents around the area will continue living alongside construction work that has defined the neighbourhood since 2019.

Worth acknowledging honestly: if you are buying in Oakridge today, you are buying into a vision that is partially complete. The inconvenience of ongoing construction is real. But the trajectory is clear, and for patient buyers, the opportunity is significant.

**The homes being purchased today will be surrounded by a fully realised urban centre within the next two to three years.** The community centre, the park, the retail, the restaurants; all of it is coming. And pricing today still reflects the construction disruption, which means there is value to be captured for those willing to look past the short-term noise.

## What This Means for Buyers, Sellers, and Investors

**For buyers:** Oakridge is one of the most compelling long-term bets in Vancouver real estate. You are buying into a neighbourhood that is being purpose-built as an urban centre. The amenities, transit access, and density will support property values for decades.

**For sellers:** If you own property near Oakridge, your asset is likely worth more than you think, and will be worth more as each phase of Oakridge Park completes. The question is timing: sell now and capture the current premium, or hold and ride the appreciation as the development fully opens.

**For investors:** Rental demand in the Oakridge area is exceptionally strong and will only grow as the community centre, park, and retail come online. Transit-oriented, amenity-rich locations are where Vancouver's rental market is heading.

## So, Is Oakridge Vancouver's New Downtown?

Not quite. But it is becoming Vancouver's most important secondary urban centre. For anyone buying, selling, or investing on the south side, Oakridge is the single most important development to understand.

I live and work in this area. I watch the construction progress every week. If you want a ground-level assessment of what Oakridge means for your real estate plans, reach out.`,
  },
  {
    slug: "oakridge-park-redevelopment-2026",
    seoTitle: "Oakridge Park Redevelopment: 2026 Guide",
    title: "Oakridge Park Redevelopment: Everything You Need to Know in 2026",
    excerpt:
      "The $6 billion Oakridge Park project is transforming Vancouver's landscape. Here's what buyers, sellers, and investors need to know about timelines, pricing, and impact on the neighborhood.",
    date: "February 2026",
    datePublished: "2026-02-05",
    dateModified: "2026-07-24",
    category: "Neighbourhoods",
    readTime: "8 min read",
    image: "/images/blog/oakridge-park-redevelopment-2026.webp",
    imageAlt: "The east galleria at Oakridge Park in 2026, with shoppers, storefronts, and an indoor tree",
    imageCredit: {
      author: "Canmenwalker",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Oakridge_Park_East_Galleria_2026.JPG",
    },
    content: `## The Biggest Development in Vancouver's History

The Oakridge Park redevelopment is unlike anything Vancouver has seen before. What was once a conventional shopping mall at 41st and Cambie is being transformed into a 28-acre mixed-use community that will fundamentally reshape this corner of the city.

Developed by QuadReal Property Group (a subsidiary of British Columbia Investment Management Corporation), the project represents roughly **$6 billion in total investment**, making it one of the largest private developments in Canadian history.

## What's Being Built

The numbers are staggering:

- **3,300+ residential units** including condos, townhomes, and rental apartments
- **9-acre public park** on the rooftop, larger than two football fields
- **560,000 sq ft of retail space** with a reimagined shopping experience
- **Office space** for a new generation of Vancouver businesses
- **Community centre** with a 50-metre swimming pool, ice rink, and fitness centre
- **Childcare facilities** for 200+ children
- **A 1.2-acre civic centre plaza** for community events

The design preserves key view corridors to the North Shore mountains while creating a pedestrian-friendly environment connected directly to the Oakridge–41st Avenue Canada Line station.

## Timeline: Where Are We Now?

Construction has been underway since 2019, and here's the status as of mid-2026:

- **Phase 1 residential towers**: Substantially complete, first occupancies beginning
- **Retail podium**: Officially opened May 28, 2026, with 100+ stores, Time Out Market Vancouver, and the Giorgio Armani Caffe
- **Rooftop park**: Much of the 9-acre public park is now open, with remaining sections completing
- **Community centre**: Construction advancing, expected completion 2027
- **Remaining residential phases**: Continuing through 2028

The full project completion is expected by **2028-2029**, but residents and shoppers will be enjoying major portions of the development well before then.

## Impact on Property Values

The Oakridge Park redevelopment has already had a significant impact on surrounding property values:

**For Sellers:**
- Properties within a 10-minute walk of Oakridge Park have seen **15-25% appreciation** above the citywide average since the project was announced
- Detached homes on the west side of Cambie between 37th and 49th have been particularly strong
- Older condos in the area are commanding premium prices due to proximity to the new development

**For Buyers:**
- Pre-sale units within Oakridge Park are priced at a premium; expect $1,200-$1,800+ per square foot depending on the tower and floor
- Resale properties nearby offer better value but still benefit from the "Oakridge effect"
- The best value may be found in adjacent Marpole, where you're still close to Oakridge amenities but at lower price points

**For Investors:**
- Rental demand in the area is extremely strong, driven by the Canada Line and new amenities
- Expected rental yields are competitive with other transit-oriented locations
- The community centre, park, and retail will create lasting neighbourhood appeal that protects long-term value

## Transit & Connectivity

One of Oakridge Park's greatest advantages is its transit connectivity:

- **Oakridge–41st Avenue SkyTrain Station** (Canada Line): direct connection to downtown (15 min), YVR airport (20 min), and Richmond
- **Multiple bus routes** along 41st Avenue and Cambie Street
- **New cycling infrastructure** being integrated into the development
- **Pedestrian bridges** connecting the development to surrounding streets

## What This Means for You

If you're considering buying or selling in the Oakridge area, the redevelopment creates both opportunities and considerations:

**If you're buying:** This is a once-in-a-generation neighbourhood transformation. Properties purchased now will benefit from years of increasing amenity and infrastructure as the development completes. The key is understanding which micro-locations within the area offer the best value.

**If you're selling:** Your property may be worth more than you think. The "Oakridge premium" is real, but timing matters. As more phases of Oakridge Park complete, the premium could increase further, or it could plateau as supply catches up with demand.

**Either way**, having an agent who deeply understands this specific market is essential. I track every sale, every listing, and every development update in this area. Let me help you make the most informed decision possible.

## Ready to Explore Your Options?

Whether you're looking to buy near Oakridge Park or wondering what your current home is worth in this transforming market, I'm here to help. Contact me for a no-obligation conversation about your real estate goals.`,
  },
  {
    slug: "first-time-buyer-programs-bc-2026",
    seoTitle: "First-Time Buyer Programs in BC (2026)",
    title: "First-Time Home Buyer Programs in BC: Your Complete 2026 Guide",
    excerpt:
      "From the FHSA to the PTT exemption, here's every program available to help you buy your first home in British Columbia, and how to maximize your benefits.",
    date: "January 2026",
    datePublished: "2026-01-22",
    dateModified: "2026-01-22",
    category: "Buying",
    readTime: "10 min read",
    image: "/images/blog/first-time-buyer-programs-bc-2026.webp",
    imageAlt: "A row of modern wood-clad townhomes in Kitsilano, Vancouver",
    imageCredit: {
      author: "pnwra",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
      source: "https://commons.wikimedia.org/wiki/File:The_Point_at_Kits_(463378255).jpg",
    },
    content: `## Buying Your First Home in BC: Every Program That Can Help

Purchasing your first home in British Columbia is a significant milestone, and an expensive one. The good news? There are more programs than ever to help first-time buyers get into the market. Here's a comprehensive guide to every program available in 2026.

## 1. First Home Savings Account (FHSA)

The FHSA is one of the most powerful tools for first-time buyers in Canada.

**How it works:**
- Contribute up to **$8,000 per year** (lifetime max of $40,000)
- Contributions are **tax-deductible** (like an RRSP)
- Withdrawals for a home purchase are **tax-free** (like a TFSA)
- You get the best of both worlds: tax deduction going in, no tax coming out

**Eligibility:**
- Must be a Canadian resident, age 18-71
- Must be a first-time home buyer (haven't owned a home in the year the account is opened or the previous 4 years)
- Account must be open for at least one year before withdrawal

**My tip:** Even if you're not planning to buy immediately, open an FHSA now. The one-year minimum holding period means earlier is better. Plus, unused contribution room carries forward (up to $8,000).

## 2. BC Property Transfer Tax (PTT) First-Time Buyer Exemption

When you buy a property in BC, you normally pay Property Transfer Tax. First-time buyers can get a **full or partial exemption**.

**Full exemption:** Properties valued up to **$835,000** (as of 2024; check current thresholds)
**Partial exemption:** Properties valued between $835,000 and $860,000
**Newly built homes:** Full exemption up to $1,100,000; partial up to $1,150,000

**Savings:** On a $835,000 home, the PTT would normally be **$14,700**. With the first-time buyer exemption, you pay **$0**.

**Eligibility:**
- Canadian citizen or permanent resident
- Lived in BC for at least one year, OR filed two BC tax returns in the last six years
- Never owned property anywhere in the world
- Must live in the home as your principal residence

## 3. RRSP Home Buyers' Plan (HBP)

Withdraw up to **$60,000** from your RRSPs tax-free to buy your first home (increased from $35,000 in the 2024 Federal Budget).

**Key details:**
- Can be combined with your partner's withdrawal for up to **$120,000** per couple
- Must repay over 15 years (starting the second year after withdrawal)
- Can be used alongside the FHSA

**My tip:** You can contribute to your RRSP and claim the deduction, then withdraw under the HBP 90+ days later. This gives you the tax deduction benefit even if you're buying soon.

## 4. First-Time Home Buyer Tax Credit (Federal)

A non-refundable tax credit of up to **$10,000**, providing up to **$1,500** in tax relief.

It's modest compared to the other programs, but it's automatic; you just claim it on your tax return after purchasing.

## 5. GST/HST New Housing Rebate

If you're buying a **newly built home**, you may be eligible for a GST rebate of up to **$6,300** on the federal portion. In BC, there's an additional provincial rebate.

**Eligibility:**
- Must be a new or substantially renovated home
- Purchase price thresholds apply (check current limits)
- Must be your primary residence

## 6. BC Home Owner Grant

While not specific to first-time buyers, the BC Home Owner Grant reduces your annual property taxes by up to **$570** (or $770 in northern/rural areas).

**Eligibility:**
- Property must be your principal residence
- Assessed value thresholds apply
- Applied annually through your municipality

## Stacking These Programs: A Real Example

Let's say you're a first-time buyer purchasing a $800,000 condo in Vancouver:

| Program | Benefit |
|---------|---------|
| FHSA (maxed at $40K) | $40,000 tax-free savings + ~$12,000 in tax deductions |
| RRSP HBP | Additional $60,000 from RRSPs, tax-free |
| PTT Exemption | Save $14,000 in Property Transfer Tax |
| Federal Tax Credit | $1,500 tax credit |
| **Total Benefits** | **$67,500+ in savings and tax benefits** |

## The Order of Operations

1. **Today**: Open an FHSA and start contributing
2. **1+ years before buying**: Max RRSP contributions you'll withdraw via HBP
3. **Pre-approval**: Get mortgage pre-approval to know your budget
4. **When you find the right home**: Use FHSA + HBP for down payment
5. **At closing**: Apply PTT exemption
6. **Tax time**: Claim federal FTHB credit

## Vancouver-Specific Considerations

The reality is that Vancouver's prices mean not all these programs apply equally:

- The PTT first-time buyer exemption has a **price ceiling**; in Vancouver's market, many homes exceed it. Condos and townhomes are more likely to qualify.
- A **minimum 5% down payment** is required for homes up to $500K, and 10% on the portion above $500K. For an $800K condo, that is $55,000 minimum.
- **Mortgage stress test**: You must qualify at the higher of your contract rate + 2% or 5.25%.

## How I Can Help

Navigating these programs while house-hunting in Vancouver is complex. As your realtor, I'll:

- Help you understand which programs you qualify for
- Connect you with mortgage brokers who specialize in first-time buyers
- Find properties that maximize your program eligibility
- Guide you through the entire process from pre-approval to keys in hand

Ready to start your home-buying journey? Let's talk about your situation and create a personalized plan.`,
  },
  {
    slug: "best-neighborhoods-vancouver-families-2026",
    title: "Best Neighbourhoods in Vancouver for Families (2026 Edition)",
    excerpt:
      "From school catchments to park access to community feel, here are the top Vancouver neighbourhoods for families, based on data and local knowledge.",
    date: "January 2026",
    datePublished: "2026-01-15",
    dateModified: "2026-01-15",
    category: "Neighbourhoods",
    readTime: "7 min read",
    image: "/images/blog/best-neighborhoods-vancouver-families-2026.webp",
    imageAlt: "Autumn colour reflected in Trout Lake at John Hendry Park in East Vancouver, with the North Shore mountains behind",
    imageCredit: {
      author: "David Zhang",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Autumn_at_Trout_Lake,_Vancouver_(54210905867).jpg",
    },
    content: `## Finding Your Family's Perfect Vancouver Neighbourhood

Choosing where to raise your family in Vancouver is one of the most important decisions you'll make. Beyond just the home itself, the neighbourhood shapes your daily life: school quality, park access, community feel, safety, and convenience all matter.

Here are my top picks for family-friendly neighbourhoods in Vancouver for 2026, based on data, local knowledge, and the families I've helped settle in.

## 1. Oakridge

**Best for:** Families wanting top schools, transit access, and a neighbourhood in transformation

Oakridge is my top pick for families in 2026. Yes, it is my specialty area, but the reasons are straightforward: excellent schools, direct SkyTrain access, and the Oakridge Park redevelopment bringing a community centre, 9-acre park, and library to the neighbourhood.

**Schools:** Sir Wilfrid Laurier Elementary and Jamieson Elementary are both highly regarded. For secondary, Sir Winston Churchill is one of Vancouver's top public high schools.

**Parks:** Queen Elizabeth Park (one of Vancouver's most beautiful), plus the upcoming 9-acre Oakridge Park rooftop green space.

**Family perks:** New community centre coming (with pool, ice rink, childcare), direct Canada Line access, diverse dining options, and strong multicultural community.

**Price range:** GVR benchmarks (Jan 2026): Condos $998K; Townhomes $1.64M; Detached $3.36M

## 2. Riley Park / Little Mountain

**Best for:** Families who value community feel and outdoor lifestyle

Riley Park offers a charming, established neighbourhood feel with excellent parks and a strong sense of community. It's slightly more affordable than neighbouring areas while still being centrally located.

**Schools:** Sir William Van Horne Elementary is well-regarded. Emily Carr Elementary is another solid option.

**Parks:** Riley Park itself is excellent, with sports fields, a community centre, and Nat Bailey Stadium nearby. Hillcrest Park and the aquatic centre are also close.

**Family perks:** Main Street shopping and dining nearby, community gardens, Hillcrest Community Centre with pool, and easy access to Queen Elizabeth Park.

**Price range:** GVR benchmarks (Jan 2026): Condos $639K; Townhomes $1.04M; Detached $1.70M (Vancouver East)

## 3. Kerrisdale

**Best for:** Families seeking a quieter, established upscale neighbourhood

Kerrisdale has long been one of Vancouver's premier family neighbourhoods. The tree-lined streets, village-like shopping district, and excellent schools create an enviable lifestyle.

**Schools:** Kerrisdale Elementary is one of the most sought-after in Vancouver. Point Grey Secondary is also highly regarded.

**Parks:** Kerrisdale Centennial Park, Elm Park, and close proximity to the Arbutus Greenway cycling and walking trail.

**Family perks:** Charming village shopping on 41st Avenue, community centre, ice rink, swimming pool, and a strong neighbourhood association.

**Price range:** GVR benchmarks (Jan 2026): Condos $974K; Townhomes $1.66M; Detached $2.98M

## 4. South Cambie

**Best for:** Families wanting walkability, transit, and convenience

South Cambie runs along the Cambie Corridor, one of Vancouver's most transit-accessible areas. With the Canada Line running through it and the Cambie Village shops, it's incredibly convenient for busy families.

**Schools:** Sir William Osler Elementary is the local school. Nearby options include Laurier and Jamieson.

**Parks:** Douglas Park is the neighbourhood gem, with a community centre, sports fields, and playground. Heather Park and Nat Bailey Stadium area are also close.

**Family perks:** Cambie Village shopping, direct Canada Line access at King Edward and Oakridge stations, growing restaurant scene, and proximity to major centres.

**Price range:** GVR benchmarks (Jan 2026): Condos $1.02M; Townhomes $1.56M; Detached $4.16M

## 5. Marpole

**Best for:** Budget-conscious families who don't want to sacrifice location

Marpole offers some of the best value in Vancouver's westside. With improving amenities, excellent transit, and proximity to the Fraser River, it's increasingly popular with young families.

**Schools:** David Lloyd George Elementary and Sir Wilfrid Laurier Elementary are both solid. Sir Winston Churchill Secondary serves the area.

**Parks:** Marpole Park, Ash Park, and the Fraser River waterfront. Oak Park has excellent playground facilities.

**Family perks:** Most affordable westside neighbourhood, YVR access, growing dining scene on Granville Street, community centre, and strong multicultural character.

**Price range:** GVR benchmarks (Jan 2026): Condos $684K; Townhomes $1.58M; Detached $2.13M

## How to Choose the Right Neighbourhood

When helping families find their neighbourhood, I always suggest considering:

1. **School catchments**: Check the VSB website for current catchment boundaries
2. **Commute times**: Map your daily routes during rush hour
3. **Park proximity**: Families with young kids benefit from a playground within walking distance
4. **Community amenities**: Pools, libraries, community centres, and rec programs
5. **Growth trajectory**: Is the neighbourhood improving? New developments, transit expansions, and infrastructure investment signal future value
6. **Budget reality**: Balance wants with what is financially comfortable long-term

## Let's Find Your Family's Neighbourhood

Every family is different, and the "best" neighbourhood depends entirely on your priorities, budget, and lifestyle. I'd love to help you explore the options and find the perfect fit.

Contact me for a personalised neighbourhood tour. I will show you the parks, schools, shops, and hidden gems that make each area special.`,
  },
  {
    slug: "how-to-choose-a-realtor-in-vancouver",
    seoTitle: "How to Choose a Realtor in Vancouver",
    title: "How to Choose a Realtor in Vancouver: A Local Agent's Honest Guide",
    excerpt:
      "How do you actually pick a realtor in Vancouver? A working agent's honest guide: licence checks, the questions worth asking, the red flags I see, and why neighbourhood-level expertise matters more than a big brand.",
    date: "July 2026",
    datePublished: "2026-07-06",
    dateModified: "2026-07-06",
    category: "Advice",
    readTime: "8 min read",
    image: "/images/blog/how-to-choose-a-realtor-in-vancouver.webp",
    imageAlt: "A Craftsman house with a white picket fence on West 5th Avenue in Kitsilano, Vancouver",
    imageCredit: {
      author: "Joltex",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:3171_West_5th_Avenue,_Vancouver_BC.jpg",
    },
    content: `## Yes, I'm a Realtor Writing About How to Choose a Realtor

I'm Aparna Kapur, a realtor with Oakwyn Realty in Vancouver, and I'll acknowledge the obvious up front: I have a horse in this race. But I've also sat across the table from enough buyers and sellers who chose badly the first time — and paid for it in stress, money, or both — that I think an honest guide is worth writing. Everything below is what I'd tell a close friend, even if it meant they hired someone else.

There are more than 15,000 licensed real estate professionals in Greater Vancouver. Most are competent. Some are exceptional. A few should be avoided. Here's how to tell the difference.

## Step 1: Verify the Licence (Two Minutes, Non-Negotiable)

Every real estate agent in British Columbia must be licensed by the **British Columbia Financial Services Authority (BCFSA)**. BCFSA maintains a free public licensee search on its website where you can confirm that an agent is currently licensed, see which brokerage they work under, and check whether they've been subject to discipline.

It takes two minutes. If someone marketing themselves as an agent doesn't appear in that search, walk away.

## Step 2: Understand Who Your Agent Actually Works For

This is something many buyers and sellers don't know: **BC effectively banned dual agency in 2018**. With narrow exceptions in remote, under-served areas, one agent cannot represent both the buyer and the seller in the same transaction. Your agent owes their loyalty to you and only you.

Before providing services, an agent must also review a BCFSA disclosure form (the Disclosure of Representation in Trading Services) that explains whether they're representing you as a client or treating you as an unrepresented party. If an agent glosses over this conversation, that tells you something about how they'll handle the rest of the transaction.

## Step 3: Prioritize Neighbourhood-Level Expertise

Vancouver is not one market. It's dozens of micro-markets that behave differently — sometimes on opposite sides of the same street. A $1.5M budget means something completely different in [Marpole](/neighborhoods/marpole) than it does in [Kitsilano](/neighborhoods/kitsilano), and the zoning story in the [Cambie Corridor](/neighborhoods/cambie-corridor) has no parallel on the east side.

When you interview an agent, ask about the specific neighbourhoods you're targeting:

- **What has sold on these blocks in the last 90 days, and for how much relative to asking?**
- **What's the zoning situation, and is anything changing?** (In my own patch, the Oakridge Park redevelopment and R1-1 zoning changes are reshaping values block by block.)
- **Which school catchments matter here, and where are the boundaries?**
- **What do strata issues look like in the buildings we'd be shortlisting?**

A strong local agent answers from memory and then backs it up with data. A weak one changes the subject to how big their brand is.

## Step 4: Ask Who You'll Actually Be Working With

Big teams can be excellent, but ask the question directly: **"If I sign with you, who shows me homes? Who writes my offers? Who answers when I call?"** On some large teams, the person you interviewed hands you to a junior associate the moment the agreement is signed.

There's no universally right answer — but you should know what you're buying before you commit. I run my practice solo precisely because I want the person who knows your file to be the person on the phone, but the honest advice is simply: get clarity up front.

## Step 5: Interview More Than One Agent

Interview two or three. Any professional worth hiring will respect that you're doing diligence. Useful questions:

1. **How many transactions did you complete in the last 12 months, and where?** Volume isn't everything, but an agent doing two deals a year in your target area is guessing.
2. **Walk me through your pricing strategy.** For sellers: how do they build a comparative market analysis? For buyers: how do they decide what a home is actually worth versus its list price?
3. **How will you communicate, and how fast do you respond?** Get specific — same-day? Text or email? In a competitive market, hours matter.
4. **For sellers: what exactly is your marketing plan?** Professional photography, floor plans, staging advice, digital campaigns — ask what's included and what costs extra.
5. **Can I speak to two recent clients?** References from the last year, not from 2019.
6. **What happens if I want out?** Understand the term of any listing agreement or buyer agency agreement and how it can be ended before you sign it.

## The Red Flags I See Most Often

- **"Buying the listing."** An agent quotes you a wildly optimistic price to win your listing, then walks the price down with reductions over the following months. Ask every agent to justify their number with comparable sales, and be most suspicious of the highest one.
- **Guarantees.** Nobody can guarantee a sale price or that you'll win a competing offer. Confidence backed by data is good; promises are a sales tactic.
- **Pressure to skip protections.** An agent who pushes you to waive an inspection or rush a decision without laying out the risks is optimizing for their commission, not your outcome. (Remember that BC's Home Buyer Rescission Period exists precisely because rushed decisions were hurting buyers.)
- **No data, all vibes.** If every answer is anecdote and adjectives, keep interviewing.
- **Slow responses during the courtship.** If an agent takes two days to return your call while trying to win your business, imagine the service after you've signed.

## Choosing a Realtor in Vancouver: The Bottom Line

Verify the licence with BCFSA. Insist on genuine, provable expertise in your specific neighbourhoods. Know exactly who you'll be working with and how they communicate. Interview more than one agent, ask for data behind every claim, and read what you sign.

If your search touches Vancouver — [Oakridge](/neighborhoods/oakridge), Kerrisdale, Marpole, South Cambie, Riley Park, the Cambie Corridor, or anywhere else in the city — I'd welcome the chance to be one of your interviews. I'm Aparna Kapur with Oakwyn Realty: 604-612-7694, or reach me through [aparnakapur.com/contact](/contact). Bring the hard questions above. I'll bring the data.`,
  },
  {
    slug: "what-does-a-realtor-cost-in-bc-commissions-explained",
    seoTitle: "What Does a Realtor Cost in BC?",
    title: "What Does a Realtor Cost in BC? Vancouver Commissions Explained",
    excerpt:
      "Who pays real estate commission in BC, how the typical Vancouver structure works, what it looks like in dollars on a real sale, and the other costs — GST, property transfer tax, legal fees — you should budget for.",
    date: "July 2026",
    datePublished: "2026-07-06",
    dateModified: "2026-07-06",
    category: "Advice",
    readTime: "7 min read",
    image: "/images/blog/what-does-a-realtor-cost-in-bc-commissions-explained.webp",
    imageAlt: "A calculator, a pen, and a printed rate table on a wooden desk",
    content: `## The Question Everyone Asks Me at Open Houses

I'm Aparna Kapur, a realtor with Oakwyn Realty in Vancouver, and the most common question I get from first-time sellers — usually asked a little sheepishly — is "so what does this actually cost?" It's a fair question, and the answer is more transparent than most people expect. Here's how real estate commissions work in British Columbia, with real numbers.

## First Things First: There Is No "Standard" Commission

Real estate commissions in Canada are **negotiable by law**. There is no set rate, no regulated fee schedule, and no rate fixed by any real estate board — anyone who tells you a commission is "standard" or "required" is wrong. What follows describes structures commonly seen in Greater Vancouver, but every listing agreement is its own negotiation.

## Who Pays the Commission?

In a typical BC transaction, **the seller pays the full commission** out of the sale proceeds. That total is then split between the listing brokerage and the buyer's brokerage, in shares set out in the listing agreement and disclosed on the MLS.

This means buyers usually don't pay their agent directly — the buyer's agent is compensated from the commission the seller has already agreed to. One caveat worth knowing: when you sign a buyer's agency agreement, it can specify your agent's remuneration, and if a particular listing offers less than that amount, the agreement governs how the difference is handled. A good agent walks you through this before you ever write an offer, not after.

## The Structure You'll See Most Often in Vancouver

A commonly seen commission structure in Greater Vancouver is a **percentage split by price tier**: a higher rate on the first $100,000 of the sale price and a lower rate on the balance. For example, a total commission of 7% on the first $100,000 and 2.5% on the remainder, with a portion of that — often around 3.255% on the first $100,000 and 1.1625% on the balance — offered to the buyer's brokerage.

Why the two-tier structure? It's a historical artifact from an era when Vancouver homes cost a fraction of what they do now, but it persists because it keeps commissions from scaling linearly with today's prices.

## What That Looks Like in Real Dollars

Take a $1,500,000 sale — roughly the price of a benchmark home in [Oakridge](/neighborhoods/oakridge) — under the example structure above:

- **7% on the first $100,000** = $7,000
- **2.5% on the remaining $1,400,000** = $35,000
- **Total commission: $42,000**
- **Plus 5% GST: $2,100 — so $44,100 all-in**

Of that $42,000, the buyer's brokerage would receive roughly $19,530 under the example split, and the listing brokerage roughly $22,470 — from which each brokerage takes its share before the individual agents are paid, and out of which the listing side typically funds photography, floor plans, staging consultations, and marketing.

On a $1.5M sale, $44,100 is just under 3% of the sale price, all-in. Whether that's worth it comes down to what your agent actually does for it — which is exactly the question you should ask. My view, laid out in my guide on [how to choose a realtor in Vancouver](/resources/blog/how-to-choose-a-realtor-in-vancouver), is that pricing strategy and negotiation routinely swing outcomes by more than the entire commission, in either direction.

## Don't Forget These Other Costs

Commission is the biggest transaction cost for sellers, but it's not the only line item — and buyers have their own list:

- **Property Transfer Tax (buyers):** BC's PTT is 1% on the first $200,000, 2% up to $2,000,000, and higher tiers above that. On a $1.5M purchase that's $28,000. First-time buyers and buyers of new homes may qualify for exemptions — see my [property transfer tax guide](/resources/property-transfer-tax).
- **GST (buyers of new homes):** 5% on new construction, with partial rebates at certain price points.
- **Legal/notary fees:** Typically $1,200-$2,500 per side for conveyancing.
- **The Home Buyer Rescission Period:** Since January 2023, BC buyers can walk away from an accepted offer on most residential properties within three business days — but it costs 0.25% of the purchase price ($3,750 on a $1.5M home). It's a safety valve, not a free option.

## Can You Pay Less? Discount Brokerages and Mere Postings

Yes — flat-fee and discount brokerages exist across Metro Vancouver, and "mere postings" let you list on the MLS while handling the sale yourself. For some sellers, in some markets, with some properties, that trade works.

What you're giving up is pricing strategy, negotiation, exposure, and someone whose job is to manage risk in what is probably the largest transaction of your life. The honest framing isn't "full-service good, discount bad" — it's that you should understand exactly which services you're cutting and decide whether they matter for your property and your market. When a well-priced, well-marketed home draws three offers instead of one, the difference usually exceeds the commission saved.

## Ask Me the Uncomfortable Question

Commission should never be a mystery, and you should never feel awkward asking about it. If you're thinking about selling in Vancouver, I'll show you exactly what I charge, exactly what's included, and exactly what your net proceeds would look like at different price points — before you sign anything. A [free home valuation](/selling/home-valuation) is the easiest place to start, or call me directly: Aparna Kapur, Oakwyn Realty, 604-612-7694.`,
  },
  {
    slug: "vancouver-market-update-june-2026",
    title: "Vancouver Real Estate Market Update: The June 2026 Numbers",
    excerpt:
      "Sales jumped nearly 10% year-over-year in June while prices held flat — a possible early sign of a market shift. Here are the June 2026 GVR numbers for Metro Vancouver, the west side, and the east side, and what they mean for buyers and sellers.",
    date: "July 2026",
    datePublished: "2026-07-24",
    dateModified: "2026-07-24",
    category: "Market Analysis",
    readTime: "7 min read",
    image: "/images/blog/vancouver-market-update-june-2026.webp",
    imageAlt: "Downtown Vancouver skyline, BC Place, and False Creek with a Canadian flag in the foreground",
    imageCredit: {
      author: "Quintin Soloviev",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Skyline_of_Vancouver,_BC.jpg",
    },
    content: `## The Most Interesting Month of Data in a While

I'm Aparna Kapur with Oakwyn Realty, and every month I go through the Greater Vancouver REALTORS (GVR) statistics package so my clients don't have to. June 2026 is the most interesting month of data we've had in some time — not because prices moved, but because demand did.

All figures below are from the GVR June 2026 MLS statistics, released July 3, 2026.

## The Headline Numbers for Metro Vancouver

- **Sales: 2,390** — up 9.6% from June 2025, though still 12.4% below the 10-year seasonal average
- **New listings: 5,938** — down 6% from June 2025
- **Total active listings: 17,017** — down 3.1% year-over-year, but still 30.2% above the 10-year average
- **Composite benchmark price: $1,099,100** — down 6.0% from June 2025 and essentially flat (-0.1%) from May

By property type across the region:

- **Detached: $1,842,900** (down 7.1% year-over-year)
- **Townhouse: $1,046,200** (down 5.0%)
- **Condo/apartment: $695,200** (down 7.1%)

## Why June Was Different

For the past couple of years, Vancouver's sales data has been mixed — condos up while detached lagged, or vice versa. That's the signature of a sideways market. In June, **every home type posted year-over-year sales gains**: detached up 13.7%, townhouses up 11.4%, apartments up 6.1%. GVR's chief economist called it a possible "early sign of a shift in the market," with demand returning more broadly.

Just as important: new listings are slowing. With fewer homes coming to market and more selling, standing inventory has stopped climbing. Inventory is still historically high — which is why prices haven't moved — but if this pattern holds, the buyer-friendly conditions we've enjoyed since 2025 won't last indefinitely.

The sales-to-active-listings ratio for June sits at **14.6%** overall (12% detached, 17.8% attached, 15.5% apartments). Analysts consider below 12% a buyer's market and above 20% a seller's market — so we're in balanced territory, with detached homes right on the buyer's-market boundary.

## Vancouver West Side: Signs of a Floor

For my clients in [Oakridge](/neighborhoods/oakridge), [Kerrisdale](/neighborhoods/kerrisdale), [South Cambie](/neighborhoods/south-cambie), and the [Cambie Corridor](/neighborhoods/cambie-corridor), the Vancouver West numbers matter most:

- **Composite benchmark: $1,240,200** — down 5.7% year-over-year, but **up 0.4% from May**
- **Detached: $3,042,100** — down 9.2% year-over-year, up 0.6% month-over-month
- **Townhouse: $1,351,600** — down 5.4% year-over-year, **up 1.5% month-over-month**
- **Condo: $779,200** — down 5.6% year-over-year, down 0.5% month-over-month

Read that again: while the region was flat, the west side's composite, detached, and townhome benchmarks all **ticked up month-over-month**. One month isn't a trend, but after the declines of the past year, it's the first hint of a floor forming — and I don't think it's a coincidence that it coincides with [Oakridge Park's grand opening on May 28](/resources/blog/oakridge-park-spring-2026-opening-guide). Buyer interest in the surrounding neighbourhoods has been noticeably stronger since the doors opened.

## Vancouver East Side

- **Composite benchmark: $1,136,400** — down 6.3% year-over-year, up 0.3% from May
- **Detached: $1,659,400** — down 9.6% year-over-year
- **Townhouse: $1,054,900** — down 3.5% year-over-year
- **Condo: $637,300** — down 7.2% year-over-year

The east side tells a similar story: year-over-year declines, month-over-month stabilization. Townhomes remain the most resilient segment on both sides of Main Street.

## What This Means If You're Buying

Prices are 5-7% below last year, inventory is still 30% above normal, and mortgage-qualifying conditions are better than they've been in years. That's genuine selection and genuine negotiating room — **but the demand data suggests the clock is ticking**. If sales keep rising while new listings slow, the leverage you have today shrinks. The buyers I work with are shifting from "wait and see" to "find the right one and negotiate hard."

## What This Means If You're Selling

Flat prices with rising demand is a better sales environment than falling prices with weak demand — but with 17,000 active listings, buyers still have plenty of alternatives. Pricing accurately against current comparables (not 2025 hopes) and presenting well remain everything. Well-priced homes near amenities — and on the west side, near the newly opened Oakridge Park — are the ones drawing multiple offers. If you want to know what your home would realistically fetch in this market, start with a [free home valuation](/selling/home-valuation).

## The Bottom Line

June 2026: demand up broadly for the first time in years, supply tightening, prices flat, west side showing the first month-over-month gains in a while. A balanced market that may be starting to lean.

I'll break down the July numbers when GVR releases them in early August. If you want to talk about what these numbers mean for your specific situation — buying, selling, or just planning — call or text me at 604-612-7694, or reach me through [aparnakapur.com/contact](/contact).`,
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}

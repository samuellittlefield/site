// All portfolio content lives here. Edit copy in this file; layout lives in components/.
// Anything in [BRACKETS] is a placeholder that still needs Samuel's words.

export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: { lead?: string; text: string }[] }
  | {
      type: 'bars'
      caption: string
      label: string
      max: number
      bars: { label: string; value: number; display: string; emphasis?: boolean }[]
    }
  | {
      type: 'table'
      caption: string
      align?: 'left'
      head: string[]
      rows: { cells: string[]; emphasis?: number[] }[]
    }
  | { type: 'placeholder'; text: string }
  | {
      type: 'trail'
      steps: { label: string; title: string; quote: string; fact: string; href: string; linkText: string }[]
    }
  | {
      type: 'board'
      title: string
      note: string
      tickets: {
        id: string
        kind: 'Behavior' | 'Data'
        title: string
        route: string
        agent: string
        reviewer: string
        me: string
        outcome: string
        href: string
      }[]
    }

export type Section = {
  id: string
  title: string
  blocks: Block[]
  note?: string
}

export type Project = {
  slug: string
  no: string
  title: string
  field: string
  /** Metronome tick spacing: slow = years, fast = hours. */
  tempo: 'slow' | 'steady' | 'fast'
  /** Case study hero figure (Story 5). Styled by tempo: slow = green, fast = lime mark. */
  hero?: {
    value: string
    unit?: string
    caption: string
    /** Optional bar: the figure against a baseline, both in percent. */
    meter?: { value: number; baseline: number; baselineLabel: string }
  }
  /** Case study hero graphic: a workflow drawn as stages. Used in place of a hero figure. */
  flow?: {
    caption: string
    legend: { claude: string; people: string }
    steps: { name: string; actor: string; kind: 'claude' | 'people' | 'edge' }[]
  }
  year: string
  summary: string
  deck: string
  stack: string
  meta: { label: string; value: string; href?: string }[]
  links: { label: string; href: string }[]
  image?: { src: string; alt: string; caption: string }
  /** Homepage plate text for projects with no screenshot. */
  plateQuote?: string
  /** Small label above plateQuote. Defaults to "Internal tool · Demo on request". */
  plateLabel?: string
  /** Homepage lead treatment, used by whichever project is first in the list. */
  lead?: {
    kicker: string
    stat: { from: string; to: string; caption: string }
  }
  sections: Section[]
}

export const projects: Project[] = [
  {
    slug: 'rutabaga',
    no: '01',
    title: 'Rutabaga',
    field: 'Cycling',
    tempo: 'steady',
    lead: {
      kicker: 'Route data you can trust',
      stat: {
        from: '23%',
        to: '8%',
        caption:
          'The steepest pitch on one of my routes: what Ride with GPS showed, versus the same climb re-measured against USGS survey data.',
      },
    },
    hero: {
      value: '33',
      unit: 'feet',
      caption: 'How often Rutabaga re-measures a route against USGS 1-meter elevation data.',
    },
    year: '2026',
    summary:
      'Re-measures a bike route against USGS survey data, so the climbing total and steep pitches are ones you can trust, then builds a one-page ride sheet for the group: map, dirt and pavement, climbs, water and restrooms.',
    deck: 'How steep is that climb, really? A route checker that re-measures every 33 feet against USGS survey data and turns the result into one page for the group ride.',
    stack: 'JavaScript · Vercel Functions · USGS 3DEP · OpenStreetMap',
    meta: [
      { label: 'Role', value: 'Solo project' },
      { label: 'Year', value: '2026' },
      { label: 'Sources', value: 'USGS 3DEP elevation, OpenStreetMap, Ride with GPS' },
      { label: 'Built with', value: 'JavaScript, Vercel Functions' },
      { label: 'Status', value: 'Live ↗', href: 'https://rutabaga.samuellittlefield.com/' },
    ],
    links: [{ label: 'Try it', href: 'https://rutabaga.samuellittlefield.com/' }],
    image: {
      src: '/work/rutabaga.jpg',
      alt: 'Rutabaga route check: climbing, distance, high point and steepest pitch, a Briones closure check, and an elevation profile with steep pitches marked',
      caption: 'The route check on the built-in example ride, with every pitch of 10% or more marked.',
    },
    sections: [
      {
        id: 'why',
        title: 'Why I built it',
        blocks: [
          {
            type: 'p',
            text: "Route planners often show steep walls that aren't there. Ride with GPS put one of my climbs at 23%. Re-measured against USGS survey data, it is about 8%. When the numbers that decide whether a group can handle a ride are that far off, the planning around them is guesswork.",
          },
        ],
        note: 'Elevation comes from USGS 3DEP, the national 1-meter survey, so the tool works anywhere in the United States.',
      },
      {
        id: 'how',
        title: 'How it works',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Read the route.',
                text: 'Paste a Ride with GPS link, public or shared, or drop in a GPX file.',
              },
              {
                lead: 'Re-measure it.',
                text: 'The track is resampled every 10 meters (33 feet), checked against USGS elevation, smoothed, and searched for steep pitches at the threshold the rider picks.',
              },
              {
                lead: 'Check access.',
                text: 'OpenStreetMap tags flag stretches closed to bikes, and the Briones bike closure is checked against the ride date.',
              },
              {
                lead: 'Build the ride page.',
                text: 'One 1080-pixel sheet with the map, the profile, dirt and pavement, the hardest climbs, and water and restrooms within 150 meters of the route, ready to send as an image or PDF.',
              },
            ],
          },
          {
            type: 'p',
            text: 'It runs almost entirely in the browser. Three small server steps fetch what browsers can’t read directly, and nothing is stored.',
          },
        ],
      },
      {
        id: 'limits',
        title: "What the data can't tell you",
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Data dips.',
                text: 'Culverts and creek crossings can look like steep pitches. The tool labels likely ones "Likely data dip" instead of hiding them.',
              },
              {
                lead: 'Water is unconfirmed.',
                text: 'Fountains and restrooms come from OpenStreetMap, and fountains are sometimes off.',
              },
              {
                lead: 'Surface is inferred on GPX files.',
                text: 'GPX carries no surface, so dirt and pavement come from OpenStreetMap tags.',
              },
              {
                lead: 'Public services get busy.',
                text: 'When the water lookup times out, the ride page builds without it and says so.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'almanac-grid',
    lead: {
      kicker: 'Permitting and the grid',
      stat: {
        from: '36%',
        to: '12%',
        caption:
          'Share of BLM solar right-of-way applications decided within 12 months: filed 2016 to 2020, versus filed 2021 to 2025.',
      },
    },
    no: '02',
    title: 'Almanac Grid',
    field: 'Energy',
    tempo: 'slow',
    hero: { value: '92%', caption: 'Open BLM solar applications more than 60 days past the §1402 deadline in 2026, against 68% over 2016 to 2025.', meter: { value: 92, baseline: 68, baselineLabel: '2016 to 2025' } },
    year: '2026',
    summary:
      'A free tracker of where U.S. clean energy projects get stuck: federal land permits, grid connections, new transmission and, for wind, the military’s radar review. It started before BAAJA became law, so it can measure what the law changes.',
    deck: 'What stands between a proposed power plant and a built one? A public record of the gates a U.S. clean energy project has to clear, and where projects stall at each.',
    stack: 'Python · FastAPI · PostgreSQL',
    meta: [
      { label: 'Role', value: 'Solo project' },
      { label: 'Year', value: '2026' },
      { label: 'Sources', value: 'BLM case records, LBNL queue data, Defense Department court filings' },
      { label: 'Built with', value: 'Python, FastAPI, PostgreSQL' },
      { label: 'Status', value: 'Live ↗', href: 'https://almanac.samuellittlefield.com/' },
    ],
    links: [{ label: 'Visit the site', href: 'https://almanac.samuellittlefield.com/' }],
    image: {
      src: '/work/almanac-grid.jpg',
      alt: 'Almanac Grid overview page: where U.S. clean energy projects get stuck, with one headline figure for each of four gates',
      caption: 'The overview page: one figure for each gate Almanac Grid tracks.',
    },
    sections: [
      {
        id: 'why',
        title: 'Why I built it',
        blocks: [
          {
            type: 'p',
            text: "BAAJA, the permitting reform law signed on December 3, 2026, aims to speed up federal decisions on energy projects. Reading the bill with Claude, I found no central record of the projects it would affect, so nothing to measure that aim against. Almanac Grid is that record, scored against the law's own test.",
          },
          { type: 'p', text: 'Developers and litigators look like its first real readers.' },
        ],
        note: 'Land permits cover BLM’s western states. Grid connection and transmission cover Arizona, Colorado, Nevada, New Mexico and Utah. The radar review covers onshore wind nationally.',
      },
      {
        id: 'gates',
        title: 'Five gates',
        blocks: [
          {
            type: 'p',
            text: 'A proposed power plant has to clear five gates at the same time before it runs, and it can fail at any of them. Almanac Grid measures the first two, maps who plans the third and tracks the fourth, so that whatever BAAJA changes can be measured against how things worked before it.',
          },
          {
            type: 'table',
            align: 'left',
            caption: 'Table 1. The path to power, and the BAAJA sections that change each gate.',
            head: ['Gate', 'Almanac Grid', 'BAAJA'],
            rows: [
              { cells: ['1. Land permit', 'Measures BLM decisions', '§1402 deadlines'] },
              { cells: ['2. Grid connection', 'Measures the queue', '§2106, §2110, §2111'] },
              { cells: ['3. New lines', 'Maps the planners', '§225 joint planning'] },
              { cells: ['4. Radar review (wind)', 'Tracks the Defense Department’s backlog', '—'] },
              { cells: ['5. Buyer and financing', 'Not measured', 'None'] },
            ],
          },
        ],
        note: 'The site opens with one figure for each of the four gates it tracks. A project moves from proposed to built only when all five are open.',
      },
      {
        id: 'decisions',
        title: 'Decisions that shaped it',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'The law is framing, not the foundation.',
                text: "When I started, BAAJA wasn't law, so the dataset had to be useful on its own. Now that it is, the dataset is the record its deadlines get measured against.",
              },
              {
                lead: 'Check the data exists before scoping.',
                text: 'FERC and BLM records are reachable. Army Corps wetlands permits are mostly behind FOIA, so they wait until there is demand worth that wait.',
              },
              {
                lead: "A data model that isn't shaped like one agency.",
                text: "Each project can carry many agency actions, so a pipeline's FERC certificate and its BLM right-of-way attach to the same project. That is what makes total time-to-permit across agencies measurable.",
              },
              {
                lead: 'Stay out of crowded markets.',
                text: 'Geospatial siting tools already have incumbents, so they are out of scope.',
              },
            ],
          },
        ],
        note: 'Every number on the site traces back to a frozen, checksummed snapshot of the data.',
      },
      {
        id: 'records',
        title: "What the records don't say",
        blocks: [
          {
            type: 'p',
            text: 'Public agency data has gaps, and an honest tracker says so up front. The Solar page opens with four caveats before it shows a single chart.',
          },
          {
            type: 'list',
            items: [
              {
                lead: 'The clock starts on arrival, not completeness.',
                text: 'BLM records when it received an application, not when it was complete enough to process, so every elapsed time overstates delay.',
              },
              {
                lead: 'Denial rates are lower bounds.',
                text: 'BLM closed many cases without recording a grant, rejection or withdrawal.',
              },
              {
                lead: '"Decided" is not "approved."',
                text: 'It means any final disposition: granted, rejected, withdrawn or closed.',
              },
              {
                lead: 'The numbers are small.',
                text: "11 to 76 solar applications a year, so a few cases move a year's percentage by several points.",
              },
            ],
          },
        ],
        note: 'BLM closed 20% of the solar decisions, and 38% of the wind decisions, with no reason recorded.',
      },
      {
        id: 'found',
        title: 'What it found',
        blocks: [
          {
            type: 'p',
            text: 'Solar decisions slowed sharply after 2020. BLM grants about the same share of applications as before; what changed is that far fewer get resolved at all.',
          },
          {
            type: 'bars',
            label:
              'Share of BLM solar applications decided within 12 months, by year filed: 2016 35%, 2017 9%, 2018 44%, 2019 36%, 2020 40%, 2021 20%, 2022 8%, 2023 11%, 2024 10%, 2025 10%.',
            caption:
              'Fig. 1. Percent of BLM solar applications decided within 12 months, by year filed. 2016 to 2020 in grey, 2021 to 2025 in green. 2025 is partial.',
            max: 50,
            bars: [
              { label: '’16', value: 35.3, display: '35' },
              { label: '’17', value: 9.1, display: '9' },
              { label: '’18', value: 44.4, display: '44' },
              { label: '’19', value: 36.4, display: '36' },
              { label: '’20', value: 39.5, display: '40' },
              { label: '’21', value: 20.0, display: '20', emphasis: true },
              { label: '’22', value: 7.9, display: '8', emphasis: true },
              { label: '’23', value: 10.8, display: '11', emphasis: true },
              { label: '’24', value: 9.8, display: '10', emphasis: true },
              { label: '’25', value: 10.3, display: '10', emphasis: true },
            ],
          },
          {
            type: 'table',
            caption: 'Table 2. Status of solar applications 36 months after filing.',
            head: ['Filed', 'Granted', 'Rejected', 'Withdrawn', 'Still pending'],
            rows: [
              { cells: ['2016–19', '10%', '21%', '30%', '37%'] },
              { cells: ['2020–22', '9%', '3%', '15%', '63%'], emphasis: [2, 4] },
              { cells: ['2023', '6%', '10%', '18%', '66%'] },
            ],
          },
          {
            type: 'p',
            text: 'The grid-connection gate is narrower still. At the end of 2025, the five states had 918 active grid-connection requests for 260 GW, and 21% of that capacity had a signed interconnection agreement. Of the capacity requested from 2000 to 2020, only 8.3% was built by the end of 2025, against 12.8% nationally.',
          },
          {
            type: 'p',
            text: 'Some projects are stuck between gates. At least four solar projects on federal land in California, about 1.6 GW, hold a signed grid-connection agreement and have waited 63 to 68 months for a BLM decision. Up to 15 more may be in the same position. For wind, the Defense Department told a federal court that about 263 onshore projects were still in its radar review on December 4, 2026.',
          },
        ],
        note: 'In 2026, 92% of open BLM solar applications were more than 60 days past the §1402 deadline, against 68% over 2016 to 2025.',
      },
      {
        id: 'matters',
        title: 'Why it matters now',
        blocks: [
          {
            type: 'p',
            text: "BAAJA became law on December 3, 2026. Section 1402 sets deadlines for federal permit decisions, and from June 1, 2027, a developer can sue over a pattern of missed ones. Almanac Grid froze a baseline on November 17, 2026, 16 days before the law was signed, so every later refresh is measured against how each gate stood before it. The site says plainly that its figures are not a finding under the law.",
          },
        ],
        note: 'The baseline is a dated, citable download: every figure, the input files and checksums.',
      },
      {
        id: 'learned',
        title: 'What I learned',
        blocks: [
          {
            type: 'p',
            text: "What I'm still working out is how the pace of past decisions will shape the pace of future ones. Solar, the case I analyzed most closely, shows the problem: BLM isn't turning more projects down, it's leaving them undecided. For solar applications filed in 2020–22, the share rejected within three years fell to 3% from 21%, while the share still pending rose to 63% from 37%.",
          },
          {
            type: 'p',
            text: 'BAAJA’s deadlines are meant to shrink that purgatory, and most of their effect will likely show up in court, in how projects get litigated. How much the new rules actually change outcomes is still an open question, and answering it is what Almanac Grid is built for.',
          },
        ],
      },
    ],
  },
  {
    slug: 'pge-rate-comparer',
    no: '03',
    title: 'PG&E Rate Comparer',
    field: 'Energy',
    tempo: 'slow',
    hero: { value: '$178', unit: 'a year', caption: 'Saved by moving the sample household to E-TOU-D from E-TOU-C, the plan it is on today.' },
    year: '2026',
    summary:
      "Prices a household's hourly usage under each PG&E residential plan, splits delivery from community choice generation charges, and checks the model against real bills. It now runs entirely in the browser, so a household's data never leaves its device.",
    deck: "What would one household's electricity actually cost on each PG&E plan? A rate model built on real hourly usage, with every rate cited, that now runs in the browser on anyone's own file.",
    stack: 'Python · pandas · Pyodide',
    meta: [
      { label: 'Role', value: 'Solo project' },
      { label: 'Year', value: '2026' },
      { label: 'Source', value: 'Green Button usage, PG&E and MCE tariffs' },
      { label: 'Built with', value: 'Python, pandas, Pyodide' },
      { label: 'Status', value: 'Sample report ↗', href: 'https://pge.samuellittlefield.com/' },
    ],
    links: [{ label: 'Sample report', href: 'https://pge.samuellittlefield.com/' }],
    image: {
      src: '/work/pge-rate-comparer.jpg',
      alt: 'PG&E rate comparison report for a synthetic sample household',
      caption: 'The comparison report, run on a synthetic sample household.',
    },
    sections: [
      {
        id: 'why',
        title: 'Why I built it',
        blocks: [
          {
            type: 'p',
            text: "I built this to learn the energy business from the inside of my own bill. What mattered most wasn't which plan came out cheapest. It was how little the customer decides. MCE chooses where my power comes from, PG&E delivers it, and the City of Richmond adds its taxes on top. Even the choice of rate plan leaves little room to save by changing how or when you use power. The tool makes that system visible: one household's real usage, priced line by line, with every rate cited.",
          },
        ],
        note: 'MCE is a community choice aggregator: it supplies the power, while PG&E delivers it and sends the bill.',
      },
      {
        id: 'how',
        title: 'How it works',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Parse.',
                text: "Reads PG&E's Green Button exports, the hourly usage file any customer can download, and handles their quirks: daylight saving gaps, overlapping files and estimated reads.",
              },
              {
                lead: 'Price.',
                text: 'Prices a full year under E-TOU-C, E-TOU-D and E-1, plus E-ELEC as a labeled what-if. Every rate lives in a data file with its source and effective date.',
              },
              {
                lead: 'Check.',
                text: 'Reconciles the model against 20 real bills before trusting it.',
              },
              {
                lead: 'Ask what-ifs.',
                text: 'Balcony solar scenarios, and whether to stay with MCE or return to PG&E for generation.',
              },
              {
                lead: 'Run it on your own file.',
                text: "The same Python engine runs in a web page through Pyodide. Drop in a Green Button export and the report is computed in that browser tab. The file is never uploaded, and the public sample runs on a synthetic household built from NREL ResStock data.",
              },
            ],
          },
        ],
        note: "The cost column in PG&E's own usage export runs 10 to 40% below the real bill, so the tool ignores it.",
      },
      {
        id: 'labels',
        title: 'Call every number what it is',
        blocks: [
          { type: 'p', text: 'Every figure in the report carries a label for how it was derived.' },
          {
            type: 'list',
            items: [
              { lead: 'Verified.', text: 'Every input is cited and checked against a real bill.' },
              { lead: 'Modeled.', text: 'Computed from cited rates, not yet checked against a bill.' },
              { lead: 'Inferred.', text: 'Estimated from the data, and never used as a rate.' },
              { lead: 'Not determinable.', text: 'Said out loud instead of guessed.' },
            ],
          },
          { type: 'p', text: 'Anything short of verified tells the reader what would verify it.' },
        ],
      },
      {
        id: 'sample',
        title: 'Sample result',
        blocks: [
          {
            type: 'p',
            text: 'For the sample household, E-TOU-D comes out about $178 a year cheaper than E-TOU-C, the plan it is on today.',
          },
          {
            type: 'table',
            caption:
              "Table 1. Modeled annual cost for the synthetic sample household at current rates. E-ELEC is a what-if: it requires a qualifying technology the household doesn't have.",
            head: ['Plan', 'Annual cost', 'vs E-TOU-C'],
            rows: [
              { cells: ['E-TOU-C', '$4,031.95', '—'] },
              { cells: ['E-TOU-D', '$3,853.46', '−$178.49'], emphasis: [1, 2] },
              { cells: ['E-1', '$4,106.35', '+$74.40'] },
              { cells: ['E-ELEC (what-if)', '$3,701.10', '−$330.85'] },
            ],
          },
        ],
      },
      {
        id: 'learned',
        title: 'What I learned',
        blocks: [
          {
            type: 'p',
            text: 'The biggest surprise was who supplies my power. Most of the electricity I use comes from MCE, a provider that barely comes up when people complain about PG&E. I have no case against MCE. What surprised me is that a system can be built so the customer never sees who is behind most of their power.',
          },
          {
            type: 'p',
            text: "Letting other households run the same analysis came next, and it now works: the engine runs on their own file without it leaving their device. Opening it to the public and widening it across PG&E's territory are the next steps. I'm also testing a theory about balcony solar. Credits for power sent back to the grid have fallen so far that it may make more sense to offset what you use than to export a surplus. A small, cheap panel aimed at one appliance could beat rooftop solar and the loan that often comes with it.",
          },
        ],
      },
    ],
  },
  {
    slug: 'house-polling',
    no: '04',
    title: '2026 House Polling',
    field: 'Elections',
    tempo: 'fast',
    hero: { value: '6', unit: 'sources', caption: 'VoteHub and Economist/YouGov polls, Wikipedia candidate lists, FEC fundraising, and Kalshi and Polymarket odds, on one page.' },
    year: '2026',
    summary:
      'All 435 House districts as an equal-size hex cartogram, with approval tracking, issue polling, and candidates and fundraising for every district.',
    deck: 'Where was the House heading in 2026? Every district on one map, built from public polling, candidate filings and prediction markets.',
    stack: 'React · FastAPI · PostgreSQL',
    meta: [
      { label: 'Role', value: 'Solo project' },
      { label: 'Year', value: '2026' },
      { label: 'Sources', value: 'VoteHub, Wikipedia, FEC, Economist/YouGov, Kalshi, Polymarket' },
      { label: 'Built with', value: 'React, FastAPI, PostgreSQL' },
      { label: 'Status', value: 'Live ↗', href: 'https://news-site-aggregator.vercel.app/polls' },
    ],
    links: [{ label: 'Visit', href: 'https://news-site-aggregator.vercel.app/polls' }],
    image: {
      src: '/work/house-polling.jpg',
      alt: '2026 House polling page with approval tracking and a hex cartogram of all 435 districts',
      caption: 'The polling page, with the district cartogram below the national numbers.',
    },
    sections: [
      {
        id: 'why',
        title: 'Why I built it',
        blocks: [
          {
            type: 'p',
            text: 'I wanted to see whether scattered public polling on the 2026 midterms could be pulled into one picture of where the House was heading. The site stops short of a forecast and leaves that call to the reader. Building it changed how I saw public data: there is far more of it than I expected, and Claude can extract it well. The hard part is keeping it comparable. Redistricting redrew district lines between 2024 and 2026, so the baseline behind every comparison had to be rebuilt. That lesson shaped every project that followed.',
          },
        ],
        note: 'Every district is drawn the same size and colored by its 2024 presidential lean.',
      },
      {
        id: 'how',
        title: 'How it works',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Map.',
                text: 'All 435 districts as an equal-size hex cartogram. Click any district for its candidates and fundraising.',
              },
              {
                lead: 'District polls.',
                text: "Two streams: Wikipedia's 2026 House pages for all 50 states, and VoteHub's district polls.",
              },
              {
                lead: 'Matching.',
                text: "Candidates are matched to FEC records by name, never by a feed's own party label. Ambiguous matches are skipped, not guessed.",
              },
              {
                lead: 'National picture.',
                text: 'Approval and generic-ballot averages from VoteHub, weekly Economist/YouGov crosstabs, and market-implied control of Congress from Kalshi and Polymarket.',
              },
            ],
          },
        ],
      },
      {
        id: 'bug',
        title: 'A bug worth telling',
        blocks: [
          {
            type: 'p',
            text: "In July 2026, the site's own House model gave Democrats a 36% chance of winning control while Kalshi's market gave them 83%. The model had silently fallen back to a 2024 baseline with no live polling in it.",
          },
          {
            type: 'p',
            text: "The fix was a three-step fallback, from live polling to a stored polling aggregate to the 2024 baseline, plus a label on the model card that says which one it's using.",
          },
        ],
        note: 'The model card now warns readers whenever it falls back to the 2024 baseline.',
      },
      {
        id: 'learned',
        title: 'What I learned',
        blocks: [
          {
            type: 'p',
            text: 'The July bug taught me the most. My model gave Democrats a 36% chance of winning the House while prediction markets said 83%, and nothing on the page explained the gap. The model had quietly fallen back to 2024 data. The fix was technical, but the lesson was about trust: when a number can come from more than one place, the reader needs to see which one they are looking at. The same idea runs through the labels on every figure in my PG&E tool.',
          },
          {
            type: 'p',
            text: 'With the midterms over, the natural next step is to score the polling averages against the results.',
          },
        ],
      },
    ],
  },
  {
    slug: 'situation-monitor',
    no: '05',
    title: 'Situation Monitor',
    field: 'News',
    tempo: 'fast',
    hero: { value: '5', unit: 'minutes', caption: 'How often the fastest feed, earthquakes, refreshes. The slowest, natural events, refreshes every 6 hours.' },
    year: '2026',
    summary:
      'A live dashboard of what is happening right now: trending topics, hazards, weather alerts, prediction markets and internet outages, with AI summaries.',
    deck: 'What is the internet paying attention to right now? A live dashboard built from the most-trafficked public signals.',
    stack: 'FastAPI · React · PostgreSQL · APScheduler · Groq',
    meta: [
      { label: 'Role', value: 'Solo project' },
      { label: 'Year', value: '2026' },
      { label: 'Sources', value: '20+ public feeds' },
      { label: 'Built with', value: 'FastAPI, React, PostgreSQL, Groq' },
      { label: 'Status', value: 'Live ↗', href: 'https://news-site-aggregator.vercel.app/' },
    ],
    links: [{ label: 'Visit', href: 'https://news-site-aggregator.vercel.app/' }],
    image: {
      src: '/work/situation-monitor.jpg',
      alt: 'Situation Monitor dashboard with trending topics, polling, markets, hazards and weather',
      caption: 'The dashboard on November 25, 2026.',
    },
    sections: [
      {
        id: 'why',
        title: 'Why I built it',
        blocks: [
          {
            type: 'p',
            text: 'Situation Monitor asks a simple question: what is the internet paying attention to right now? It pulls the most-trafficked public signals, from Google Trends and Wikipedia page views to Reddit, onto one screen. I built it early in my work with Claude, and it showed me that the question itself is moving. LLMs are changing how trending topics get measured, and even where people discuss them.',
          },
        ],
        note: 'Feeds refresh on their own clocks, from every 5 minutes for earthquakes to every 6 hours for natural events.',
      },
      {
        id: 'reads',
        title: 'What it reads',
        blocks: [
          {
            type: 'list',
            items: [
              { lead: 'Attention.', text: 'Google Trends, Wikipedia page views, Reddit and the New York Times.' },
              { lead: 'News.', text: 'GDELT, Google News and NewsAPI.' },
              {
                lead: 'Hazards and nature.',
                text: "USGS earthquakes, FAA airport delays, National Weather Service alerts, Open-Meteo and NASA's natural-event tracker.",
              },
              { lead: 'Markets.', text: 'Kalshi and Polymarket.' },
              { lead: 'Internet.', text: 'Status pages for 13 major online services.' },
            ],
          },
          {
            type: 'p',
            text: 'Every source follows one pattern: fetch on a schedule, store, serve through an API. Groq writes the summaries.',
          },
        ],
      },
      {
        id: 'run',
        title: 'How it is run',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Specs first.',
                text: 'Every feature starts as four documents planned with Claude: a feature plan, acceptance criteria, an implementation plan and test cases.',
              },
              { lead: 'Tests and CI.', text: 'Every change runs the test suite before it merges.' },
              {
                lead: 'Source health.',
                text: 'Each scheduled job records whether its last run worked, so a feed that quietly stops shows up on a status page.',
              },
              {
                lead: 'Boundaries.',
                text: 'A test fails the build if the elections code and the monitor code start depending on each other, which keeps the polling site ready to become its own app.',
              },
            ],
          },
        ],
      },
      {
        id: 'learned',
        title: 'What I learned',
        blocks: [
          {
            type: 'p',
            text: 'The hardest part wasn\'t any one feed. It was keeping more than 20 of them honest. Sources fail quietly: an API changes or a page moves, and a dashboard keeps showing yesterday\'s picture as if it were today\'s. Recording each job\'s last good run turned that hidden failure into a visible one.',
          },
          {
            type: 'p',
            text: 'Running it like a product, with a plan, acceptance criteria and test cases written before any code, is what let it keep growing without breaking. That is the same process I bring to work.',
          },
        ],
      },
    ],
  },
  {
    slug: 'project-oracle',
    plateQuote: 'One shared record of a project, from first signal to Jira epic.',
    no: '06',
    title: 'Project Oracle',
    field: 'Workflow',
    tempo: 'steady',
    flow: {
      caption: 'Six stages from first signal to Jira epic. Claude drafts each document, and people approve it before the project moves on.',
      legend: { claude: 'Claude drafts', people: 'People approve' },
      steps: [
        { name: 'Signal', actor: 'Agent or PM', kind: 'edge' },
        { name: 'Shared record', actor: 'Claude', kind: 'claude' },
        { name: 'Charter', actor: 'Stakeholders', kind: 'people' },
        { name: 'Requirements', actor: 'Claude', kind: 'claude' },
        { name: 'Design', actor: 'PM + engineering', kind: 'people' },
        { name: 'Jira epic', actor: 'Engineering', kind: 'edge' },
      ],
    },
    year: '2026',
    summary:
      'A Claude-powered product workflow that carries one record of a project from first signal to Jira epic.',
    deck: 'A Claude-powered workflow that keeps every team on a project working from one shared record.',
    stack: 'Claude · Jira · Confluence',
    meta: [
      { label: 'Role', value: 'Product manager' },
      { label: 'Year', value: '2026' },
      { label: 'Built with', value: 'Claude, Jira, Confluence' },
      { label: 'Status', value: 'Internal tool, public walkthrough below' },
    ],
    links: [],
    sections: [
      {
        id: 'why',
        title: 'Why I built it',
        blocks: [
          {
            type: 'p',
            text: "On most projects, the PM is the only person holding the whole picture. Every stakeholder's needs pass through them, and they rewrite that picture into specs, updates and tickets for each team along the way. Project Oracle replaces that relay with a shared record. The PM gathers everything a project learns in one place, Claude turns it into each document the team reviews, and the approved plan becomes engineering's tickets. Every team works from the same stream of information, from the first conversation to the first commit.",
          },
        ],
      },
      {
        id: 'how',
        title: 'How it works',
        blocks: [
          { type: 'p', text: 'Claude carries the context forward. People approve every stage.' },
          {
            type: 'list',
            items: [
              { lead: 'A project starts.', text: 'Either the escalation agent surfaces something bigger than one ticket, or a named project is assigned.' },
              { lead: 'The context gets one home.', text: 'Prior art and meeting notes collect in a dedicated Claude project.' },
              { lead: 'Stakeholders review a charter.', text: 'That material becomes the project charter, the first Confluence document. Leadership, engineering and customer success review it as the proposal.' },
              { lead: 'Approval unlocks requirements.', text: 'The verified charter goes back to Claude, which turns it into product requirements in Confluence.' },
              { lead: 'Product and engineering negotiate the design.', text: 'Neither side hands it to the other finished.' },
              { lead: 'A ratified design becomes an epic.', text: 'It lands in Jira as individual tickets, and the standard development process takes over.' },
            ],
          },
        ],
      },
      {
        id: 'run',
        title: 'See it run',
        blocks: [
          {
            type: 'p',
            text: "Oracle runs on my employer's systems, so I can't link to it. The same pattern runs in public on 2026 House Polling, my election site: eight changes so far, each taken through four documents before any code. Here is one of them, from start to finish.",
          },
          {
            type: 'trail',
            steps: [
              {
                label: '01 · Feature plan',
                title: 'Kalshi markets silently stopped ingesting',
                quote: '“Found nothing because there was nothing” and “found nothing because we could not ask” must not look identical.',
                fact: 'Diagnosis from live evidence',
                href: 'https://github.com/samuellittlefield/News-Site-Aggregator/blob/main/docs/features/kalshi-fetch-failure/01-feature-plan.md',
                linkText: 'Read the plan',
              },
              {
                label: '02 · Acceptance criteria',
                title: 'What done means, before anyone builds',
                quote: 'AC-3: An empty fetch never retires existing markets. Retirement is meaningful only relative to a fetch that actually returned markets.',
                fact: '9 criteria',
                href: 'https://github.com/samuellittlefield/News-Site-Aggregator/blob/main/docs/features/kalshi-fetch-failure/02-acceptance-criteria.md',
                linkText: 'Read the criteria',
              },
              {
                label: '03 · Implementation plan',
                title: 'Evidence first, then the fix',
                quote: 'Read Railway logs for “Kalshi fetch failed.” Note the status code. Everything else follows from it.',
                fact: 'Files, order of work, risks',
                href: 'https://github.com/samuellittlefield/News-Site-Aggregator/blob/main/docs/features/kalshi-fetch-failure/03-implementation-plan.md',
                linkText: 'Read the plan',
              },
              {
                label: '04 · Test cases',
                title: 'Every criterion gets a test',
                quote: 'TC-1: Not success with item_count: 0. That is today’s bug and the reason nobody noticed for a day.',
                fact: '13 test cases',
                href: 'https://github.com/samuellittlefield/News-Site-Aggregator/blob/main/docs/features/kalshi-fetch-failure/04-test-cases.md',
                linkText: 'Read the tests',
              },
              {
                label: '05 · Merged',
                title: 'Pull request #16',
                quote: 'Fix silent success on total fetch failure, and empty-fetch retirement.',
                fact: '40 lines of fix, 143 lines of tests',
                href: 'https://github.com/samuellittlefield/News-Site-Aggregator/pull/16',
                linkText: 'See the code',
              },
            ],
          },
        ],
      },
      {
        id: 'context',
        title: 'Context',
        blocks: [
          {
            type: 'list',
            items: [
              { lead: 'My team.', text: 'Three product managers and about 15 engineers, represented by an engineering manager and director, work from Oracle.' },
              { lead: 'Adoption.', text: 'I presented it to six engineering and PM teams. Each adopted part of the workflow and iterated from there.' },
              { lead: 'Deadline.', text: 'The first version was built to a three-week demo deadline.' },
              { lead: 'Launches.', text: 'When a feature ships, I emulate onboarding for its internal or external users, which leads to much higher adoption.' },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'escalation-agent',
    plateQuote: 'The agent does the digging. People make the calls.',
    no: '07',
    title: 'Escalation Agent',
    field: 'Agents',
    tempo: 'fast',
    hero: {
      value: '20–30',
      unit: 'escalations a week',
      caption: 'Investigated by the agent before a person picks them up.',
    },
    year: '2026',
    summary:
      'A pair of Claude agents that investigate customer escalations each week, with a person approving every call that is not obvious.',
    deck: 'Can an agent do the digging on a customer escalation, and leave the judgment to people? Two Claude agents in production on my team.',
    stack: 'Claude · Jira · Confluence · Looker',
    meta: [
      { label: 'Role', value: 'Product manager' },
      { label: 'Year', value: '2026' },
      { label: 'Built with', value: 'Claude, Jira, Confluence, Looker' },
      { label: 'Status', value: 'Internal tool, public walkthrough below' },
    ],
    links: [],
    sections: [
      {
        id: 'agent',
        title: 'How it works',
        blocks: [
          {
            type: 'p',
            text: 'The agent does the digging. People make the calls. Each week, 20 to 30 escalations reach my team from customer support, already categorized and queued. A Claude agent works through the queue on a schedule. It reads each ticket, checks Jira and Confluence for prior cases, then investigates. For a behavior question, it reads the codebase to decide whether the product is working as designed or has a bug. For a data question, it rebuilds the event\'s history from Looker. A second agent reviews every finding and decides whether a response is ready or a PM needs to look. When it finds a bug, it drafts the ticket, and I approve it before it reaches engineering. A shared board tracks where every ticket stands.',
          },
        ],
      },
      {
        id: 'run',
        title: 'See it run',
        blocks: [
          {
            type: 'p',
            text: "The board at work tracks real customer tickets, so I can't show it. This is a rebuild of it, replaying five real incidents from 2026 House Polling, my public election site, as if each had arrived as an escalation. Open any ticket to follow it through the agent, the reviewer and me.",
          },
          {
            type: 'board',
            title: 'Escalation board · replay',
            note: 'Rebuilt for this page. Each finding is taken from that incident’s own investigation notes, and each outcome links to the code that shipped.',
            tickets: [
              {
                id: 'ESC-01',
                kind: 'Data',
                title: 'The House forecast shows 96.2% Democratic with no market number beside it.',
                route: 'Bug → engineering',
                agent: 'The Kalshi job recorded success with zero markets. The same query run by hand returns four live markets, so the fetch is failing quietly, and the empty result retired every stored market.',
                reviewer: 'Clear evidence of a defect. Drafts a bug ticket with the reproduction attached.',
                me: 'Approved the ticket and sent it to engineering.',
                outcome: 'Fixed in pull request #16',
                href: 'https://github.com/samuellittlefield/News-Site-Aggregator/pull/16',
              },
              {
                id: 'ESC-02',
                kind: 'Data',
                title: 'Economist/YouGov polls haven’t updated in weeks.',
                route: 'Bug → engineering',
                agent: 'The newest stored report is 46 days old, and every run since has recorded success with zero items. A newer YouGov poll sits on the same host, so YouGov is still publishing and our discovery step is broken.',
                reviewer: 'Clear evidence of a defect. Drafts a bug ticket.',
                me: 'Approved the ticket and sent it to engineering.',
                outcome: 'Fixed in pull request #13',
                href: 'https://github.com/samuellittlefield/News-Site-Aggregator/pull/13',
              },
              {
                id: 'ESC-03',
                kind: 'Behavior',
                title: 'Why doesn’t any district show polling?',
                route: 'Bug → engineering',
                agent: 'Reads the scraper: it looks for per-district Wikipedia pages that don’t exist for 2026, and Wikipedia returns that error as a success, so it fails silently for every district. Real polls sit inside the state pages.',
                reviewer: 'Not working as designed. Drafts a bug ticket.',
                me: 'Approved the ticket and sent it to engineering.',
                outcome: 'Fixed in pull request #8',
                href: 'https://github.com/samuellittlefield/News-Site-Aggregator/pull/8',
              },
              {
                id: 'ESC-04',
                kind: 'Behavior',
                title: 'The forecast says 36% Democratic while the market says 83%.',
                route: 'Bug → engineering',
                agent: 'The model reports a swing of exactly zero, the hardcoded fallback. It fell back to the 2024 baseline with no live polling applied, and nothing on screen says so.',
                reviewer: 'Not working as designed. Drafts a bug ticket.',
                me: 'Approved the ticket and sent it to engineering.',
                outcome: 'Fixed in pull request #11',
                href: 'https://github.com/samuellittlefield/News-Site-Aggregator/pull/11',
              },
              {
                id: 'ESC-05',
                kind: 'Data',
                title: 'Is the approval average current?',
                route: 'PM decision',
                agent: 'Our ingest is healthy. The upstream approval feed stopped at August 28, so the 21-day average is draining and will soon rest on one pollster.',
                reviewer: 'Working as designed, but misleading. Not an obvious response, so it goes to a PM.',
                me: 'Took it over. Decided the page should say how old the data is, and wrote it up as a feature.',
                outcome: 'Shipped as staleness labels in pull request #15',
                href: 'https://github.com/samuellittlefield/News-Site-Aggregator/pull/15',
              },
            ],
          },
        ],
      },
      {
        id: 'results',
        title: 'What it delivers',
        blocks: [
          {
            type: 'p',
            text: 'It drafts a response for about half of tickets, and about a third of those move toward resolution. Most responses point the submitter in a direction, ask for more information, or help them solve it themselves. Nothing closes until the submitter or support confirms it.',
          },
        ],
      },
      {
        id: 'fails',
        title: 'Where it fails',
        blocks: [
          {
            type: 'p',
            text: 'The first version had no reviewer, and it hallucinated. Adding a second agent to check every finding was the biggest fix. The failures that remain are failures of judgment: it misreads tickets, trusts a submitter\'s claim it should verify, and follows bad information wherever it leads. Choosing the right tables in Looker was an early weakness until I wrote it a guide to our Looker tables and naming conventions.',
          },
          {
            type: 'p',
            text: "It isn't autonomous, and in my view it hasn't earned that yet. Getting it there is the work in progress.",
          },
        ],
      },
      {
        id: 'context',
        title: 'Context',
        blocks: [
          {
            type: 'list',
            items: [
              { lead: 'Feeds Project Oracle.', text: 'When an escalation points to something bigger than one ticket, it can start an Oracle project.' },
            ],
          },
        ],
      },
    ],
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export function nextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}

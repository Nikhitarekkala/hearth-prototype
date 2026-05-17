// Per-decision detail used by the Decisions screen.
// Selecting a chip drives every number on the right side.

export const DECISIONS = {
  italy: {
    id: 'italy',
    chip: 'Take the Italy trip ($4,200)',
    title: 'The Italy trip — $4,200, August 2026',
    verdict: { label: 'Yes, with caveats', tone: 'ochre', confidence: 82 },
    reasoning:
      'Your weighted pipeline carries you through August with $3,200 of cushion. The Acme close on May 8 is the load-bearing event — if it slips past June, you’d be funding the trip from your buffer, which is fine but tighter. The Northbound pitch is upside, not budgeted.',
    impact: [
      { label: 'Runway',         value: '47 → 32 days',    note: 'Tightens, still safe',     tone: 'ochre' },
      { label: 'Buffer health',  value: '$5,400 → $3,100', note: 'Below comfort line',       tone: 'ochre' },
      { label: 'Goal timing',    value: 'Trip funded',     note: 'August trip on schedule',  tone: 'forest' },
    ],
    clearYes: [
      'Northbound says yes (decision due Friday)',
      'Move Italy to September — adds $1,800 buffer',
      'Cut discretionary by $120/wk through July',
    ],
    alternatives: [
      { label: 'Move to September', verdict: 'Clear yes', confidence: 94, tone: 'forest' },
      { label: 'Shorten to 10 days', verdict: 'Clear yes', confidence: 91, tone: 'forest' },
      { label: 'Keep as planned',    verdict: 'Yes, with caveats', confidence: 82, tone: 'ochre' },
    ],
  },

  lease: {
    id: 'lease',
    chip: 'Sign a $2,400/mo lease',
    title: 'New lease — $2,400/mo, July start',
    verdict: { label: 'Yes — once Acme closes', tone: 'ochre', confidence: 76 },
    reasoning:
      'A $2,400/mo lease bumps your fixed costs from $3,400 to $5,800 — a 70% jump. Your pipeline supports it, but only with Acme’s May 8 close on time. Hearth recommends signing after Acme funds, or finding a $1,800 option that keeps your buffer healthier.',
    impact: [
      { label: 'Monthly fixed costs', value: '$3,400 → $5,800',          note: 'Up 70%',             tone: 'ochre' },
      { label: 'Runway',              value: '47 → 28 days',             note: 'Buffer holds 4 mo.', tone: 'ochre' },
      { label: 'Italy goal',          value: 'Aug 12 → Sep 2',           note: 'Pushes 3 weeks',     tone: 'clay'  },
    ],
    clearYes: [
      'Wait until Acme funds (May 8) — then it’s a clean yes',
      'Find a $1,800 option — keeps Italy on schedule',
      'Add a roommate — splits the burden in half',
    ],
    alternatives: [
      { label: 'Wait for Acme close',       verdict: 'Clear yes',          confidence: 92, tone: 'forest' },
      { label: 'Find a $1,800 alternative', verdict: 'Easy yes',           confidence: 96, tone: 'forest' },
      { label: 'Sign now at $2,400',        verdict: 'Yes, with caveats',  confidence: 76, tone: 'ochre'  },
    ],
  },

  macbook: {
    id: 'macbook',
    chip: 'Buy a new MacBook ($2,800)',
    title: 'New MacBook — $2,800',
    verdict: { label: 'Yes, easily', tone: 'forest', confidence: 94 },
    reasoning:
      'A one-time $2,800 hit lands inside your next Acme deposit. Your buffer doesn’t flinch, your runway barely moves, and the tax write-off offsets about $780 of it. Buy it.',
    impact: [
      { label: 'Runway',         value: '47 → 43 days',     note: 'Negligible',          tone: 'forest' },
      { label: 'Buffer health',  value: '$5,400 (held)',    note: 'From next deposit',   tone: 'forest' },
      { label: 'Tax offset',     value: '~$780 back',       note: 'Business deduction',  tone: 'forest' },
    ],
    clearYes: [
      'It already is — no caveats needed',
      'Buying refurb saves $400 (still clean)',
      'Time it after Acme funds (May 8) for max buffer',
    ],
    alternatives: [
      { label: 'Buy refurb instead',  verdict: 'Easy yes',  confidence: 98, tone: 'forest' },
      { label: 'Wait for Acme close', verdict: 'Easy yes',  confidence: 97, tone: 'forest' },
      { label: 'Buy now, new',        verdict: 'Yes, easily', confidence: 94, tone: 'forest' },
    ],
  },

  pause: {
    id: 'pause',
    chip: 'Pause work for September',
    title: 'Pause work for September',
    verdict: { label: 'Tight, but doable', tone: 'ochre', confidence: 68 },
    reasoning:
      'A four-week pause means no inflows but your fixed costs continue. Your buffer carries about four weeks at current spend — exactly the size of the gap. The trip in August would consume most of the cushion. Either pause OR Italy, not both.',
    impact: [
      { label: 'Buffer end of Sept', value: '$5,400 → $400', note: 'Bone dry',           tone: 'clay'  },
      { label: 'Runway entering Oct', value: '47 → 18 days',  note: 'Very thin',          tone: 'clay'  },
      { label: 'Resume by',           value: 'Oct 5',         note: 'First retainer due', tone: 'ochre' },
    ],
    clearYes: [
      'Land Northbound (adds $7,500 of cushion)',
      'Skip Italy — keeps buffer above $3,800',
      'Take 2 weeks instead of 4 — buffer stays above $2,800',
    ],
    alternatives: [
      { label: 'Take 2 weeks instead', verdict: 'Yes, with caveats', confidence: 84, tone: 'ochre' },
      { label: 'Pause + skip Italy',   verdict: 'Yes, with caveats', confidence: 80, tone: 'ochre' },
      { label: 'Full 4-week pause',    verdict: 'Tight, but doable', confidence: 68, tone: 'ochre' },
    ],
  },
}

// Recent decisions — clicking one loads it into the right side too.
export const RECENT_DECISIONS = [
  { id: 'dental',    label: '$1,200 dental work — March 12',          verdict: 'Yes, easily',       tone: 'forest' },
  { id: 'tax-q1',    label: 'Quarterly tax payment — March 31',       verdict: 'On time',           tone: 'forest' },
  { id: 'equipment', label: '$8K equipment upgrade — Feb 10',         verdict: 'Yes, with caveats', tone: 'ochre'  },
  { id: 'summer',    label: 'Take fewer projects in summer — Feb 1',  verdict: 'Not yet',           tone: 'clay'   },
]

// Past decisions get richer detail too so clicking one shows real data.
export const RECENT_DETAIL = {
  dental: {
    title: '$1,200 dental work — March 12',
    verdict: { label: 'Yes, easily', tone: 'forest', confidence: 96 },
    reasoning: 'A small one-time hit during a strong month. Buffer absorbed it without a ripple. The expense was tax-deductible under HSA, recovering ~$280 of it.',
    impact: [
      { label: 'Buffer after',   value: '$6,200',  note: 'Above target',   tone: 'forest' },
      { label: 'Runway after',   value: '45 days', note: 'No real change', tone: 'forest' },
      { label: 'HSA offset',     value: '$280 back', note: 'Reimbursed',   tone: 'forest' },
    ],
    clearYes: ['Already actioned — no further caveats apply.'],
    alternatives: [],
  },
  'tax-q1': {
    title: 'Quarterly tax payment — March 31',
    verdict: { label: 'On time', tone: 'forest', confidence: 100 },
    reasoning: 'Your tax reserve had already accrued enough to cover Q1. Hearth auto-paid the IRS the morning it was due — no buffer impact.',
    impact: [
      { label: 'Reserve drawn',  value: '$7,800',  note: 'Full Q1 payment',     tone: 'forest' },
      { label: 'Reserve after',  value: '$8,400',  note: 'Already accrued Q2',  tone: 'forest' },
      { label: 'Buffer impact',  value: '—',       note: 'None',                tone: 'forest' },
    ],
    clearYes: ['Auto-paid by Hearth on the due date. No action needed from you.'],
    alternatives: [],
  },
  equipment: {
    title: '$8K equipment upgrade — Feb 10',
    verdict: { label: 'Yes, with caveats', tone: 'ochre', confidence: 78 },
    reasoning: 'A meaningful spend that you split across two months. Buffer took a hit but tax write-offs covered ~$2,400 of it. Looking back, this was the right call.',
    impact: [
      { label: 'Buffer dip',     value: '$5,400 → $3,800', note: 'Recovered by April', tone: 'ochre' },
      { label: 'Tax write-off',  value: '$2,400 back',     note: 'Section 179',        tone: 'forest' },
      { label: 'Recovery time',  value: '6 weeks',         note: 'Buffer restored',    tone: 'forest' },
    ],
    clearYes: ['Already actioned.'],
    alternatives: [],
  },
  summer: {
    title: 'Take fewer projects in summer — Feb 1',
    verdict: { label: 'Not yet', tone: 'clay', confidence: 41 },
    reasoning: 'Hearth flagged that taking fewer projects this summer would shrink your buffer below the comfort line by mid-August. Without Northbound or another retainer, you’d be running thin into Q4.',
    impact: [
      { label: 'Projected buffer',  value: '$5,400 → $1,800',  note: 'Below comfort',    tone: 'clay'  },
      { label: 'Q4 runway',         value: '47 → 19 days',     note: 'Risky entry to Q4',tone: 'clay'  },
      { label: 'Italy goal',        value: 'Funded',           note: 'Still possible',   tone: 'forest' },
    ],
    clearYes: [
      'Land Northbound first — then revisit',
      'Add one retainer to replace the lost project income',
      'Defer until Q1 next year when the pipeline is stronger',
    ],
    alternatives: [],
  },
}

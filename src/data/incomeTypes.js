// Single source of truth for everything that branches off Screen 1's selection.
// Setup, Forecast, and Recommendation all read from here so adding a new
// income type (or tweaking copy) is a single-file change.

export const INCOME_TYPES = {
  // ────────────────────────────────────────────────────────────────────
  freelance: {
    id: 'freelance',
    label: 'Project-based freelance',

    setup: {
      title: 'Tell us about your active projects',
      sub: 'Add the work you have lined up. You can edit anything later.',
      fields: ['Client', 'Project', 'Value', 'Payment date', 'Status'],
      rows: [
        ['Acme Co.',        'Website redesign',      '$8,500',     'Jun 15, 2026', 'Active'],
        ['Maple Studios',   'Brand retainer',        '$3,500/mo',  'Recurring',    'Active'],
        ['Foster & Co.',    'Logo + identity',       '$4,200',     'Jun 18, 2026', 'Pending'],
      ],
      addLabel: '+ Add a project',
    },

    forecast: {
      headline: 'Here’s your next 90 days of expected income.',
      sub: 'A Gantt-style view of your active projects, plotted on your calendar.',
      highlight: 'What if the Acme project slips 30 days? Tap to simulate.',
      chart: 'gantt',
    },

    recommendation: {
      eyebrow: 'Hearth’s first take',
      title: 'You can comfortably spend',
      amount: '$1,840',
      amountUnit: 'this week',
      reason:
        'Based on your pipeline, you can afford about $1,840 in discretionary spending this week. If the Acme deal slips, that drops to $1,520.',
      foot: 'You’ll see this number update every day on your Home screen.',
      alts: [
        { amount: '$1,520', amountUnit: 'if Acme slips',  reason: 'If Acme slips past June, your weekly spendable drops to $1,520. Your buffer keeps everything else on track.' },
        { amount: '$2,100', amountUnit: 'if Acme closes', reason: 'If Acme closes on time AND Northbound says yes, your weekly spendable rises to $2,100 — with $1,800 more in your buffer.' },
      ],
    },
  },

  // ────────────────────────────────────────────────────────────────────
  commission: {
    id: 'commission',
    label: 'Commission-based',

    setup: {
      title: 'Tell us about your pipeline',
      sub: 'The deals you’re working. Hearth weights them by likelihood.',
      fields: ['Deal', 'Commission', 'Close date', 'Likelihood'],
      rows: [
        ['123 Oak St — listing',     '$14,000', 'Jun 30, 2026', '70%'],
        ['Maple Heights duplex',     '$11,500', 'Jul 22, 2026', '55%'],
        ['Riverside condo — buyer',  '$8,200',  'Aug 18, 2026', '30%'],
      ],
      addLabel: '+ Add a deal',
    },

    forecast: {
      headline: 'Three versions of your next quarter.',
      sub: 'Worst case, expected, and best case — based on your pipeline.',
      highlight: 'If 2 of 3 deals close, you’ll have $25,500. If all 3 close, $33,700.',
      chart: 'fan',
    },

    recommendation: {
      eyebrow: 'Hearth’s first take',
      title: 'Even your worst case is covered',
      amount: '$3,500',
      amountUnit: 'set aside next close',
      reason:
        'Even in your worst-case quarter, you’ll cover essentials. Consider setting aside $3,500 from your next closed deal for taxes — Hearth can auto-skim it the day it lands.',
      foot: 'Your buffer grows during strong months, then pays you a steady salary in slow ones.',
      alts: [
        { amount: '$1,800', amountUnit: 'if only 1 deal closes', reason: 'If only the 70% deal closes, set $1,800 aside for taxes — still safely on track for Q3.' },
        { amount: '$5,200', amountUnit: 'if all 3 close',         reason: 'If all three close, increase your tax skim to $5,200 and direct $3,000 of overage into your buffer for the slow stretch ahead.' },
      ],
    },
  },

  // ────────────────────────────────────────────────────────────────────
  mixed: {
    id: 'mixed',
    label: 'Mixed income',

    setup: {
      title: 'Tell us about your base + variable',
      sub: 'Your salary is the floor. We’ll layer the variable on top.',
      fields: ['Source', 'Amount', 'Frequency', 'Kind'],
      rows: [
        ['Senior designer at Strato',  '$5,200/mo', 'Monthly',  'Base'],
        ['Etsy shop — print sales',    '~$800/mo',  'Variable', 'Side'],
        ['Speaking + workshops',       '~$600/mo',  'Variable', 'Side'],
      ],
      addLabel: '+ Add a source',
    },

    forecast: {
      headline: 'Your stable base, plus what you make on top.',
      sub: 'Six months at a glance. Salary is the floor; variable layers on top.',
      highlight: 'Your variable income covered 32% of discretionary spending last month.',
      chart: 'stackedBar',
    },

    recommendation: {
      eyebrow: 'Hearth’s first take',
      title: 'Treat variable as fuel',
      amount: '60%',
      amountUnit: 'routed to goals',
      reason:
        'Your salary covers fixed costs. Treat variable income as savings and investment fuel — we suggest auto-routing 60% of it to your goals and letting 40% land in checking.',
      foot: 'You can change the split anytime in Goals & Buffer.',
      alts: [
        { amount: '40%', amountUnit: 'more in checking',     reason: 'If you want more cash on hand, route 40% to goals and keep 60% in checking. You’ll hit your goal 2 months later but enjoy more day-to-day flex.' },
        { amount: '80%', amountUnit: 'fast-tracked to goals', reason: 'If you’re feeling aggressive, route 80% to goals. You’ll hit your savings target 5 weeks early — at the cost of tighter weekly spend.' },
      ],
    },
  },

  // ────────────────────────────────────────────────────────────────────
  multiple: {
    id: 'multiple',
    label: 'Multiple streams',

    setup: {
      title: 'Tell us about your income streams',
      sub: 'Every stream you have. Recurring or one-off, anything you earn.',
      fields: ['Stream', 'Type', 'Typical amount', 'Frequency'],
      rows: [
        ['YouTube AdSense',         'Recurring', '$1,200/mo', 'Monthly'],
        ['Newsletter sponsorships', 'Recurring', '$600/mo',   'Monthly'],
        ['Consulting projects',     'Variable',  '~$2,500/mo','Varies'],
        ['Etsy shop',               'Recurring', '$800/mo',   'Monthly'],
      ],
      addLabel: '+ Add a stream',
    },

    forecast: {
      headline: 'Where your money actually comes from.',
      sub: 'A 6-month view of every stream, stacked side by side.',
      highlight: 'YouTube is your biggest stream, but the newsletter is growing fastest.',
      chart: 'stackedArea',
    },

    recommendation: {
      eyebrow: 'Hearth’s first take',
      title: 'More stable than it feels',
      amount: '12%',
      amountUnit: 'monthly variance',
      reason:
        'Your income is more stable than it feels — across all streams, you’ve averaged $5,100/mo with only 12% variance over the past six months. The diversification is doing real work.',
      foot: 'If one stream goes quiet, the others usually cover it.',
      alts: [
        { amount: '4 streams', amountUnit: 'load-balancing your runway', reason: 'If consulting goes quiet, YouTube + newsletter + Etsy still cover 78% of your fixed costs. Add a 5th stream and that rises to 95%.' },
        { amount: '$5,100/mo', amountUnit: 'true average', reason: 'Your true average is $5,100/mo across all streams. With Hearth smoothing, your checking account sees $4,900/mo like clockwork.' },
      ],
    },
  },
}

// Helper: read ?type= and return the variant. Falls back to freelance for
// unknown values so we never render an empty screen.
export function getVariant(typeParam) {
  return INCOME_TYPES[typeParam] || INCOME_TYPES.freelance
}

export const interventions = [
  [
    "Operator training and process monitoring",
    "Log bath conditions to reduce repeat runs",
    "Low capital · routine logs",
    "Check shade consistency",
    "Calibrate meters",
    "Audit repeat batches",
    [5, 2, 5, 5, 5],
  ],
  [
    "Low liquor-ratio dyeing",
    "Reduce bath volume per kg to save water and heat",
    "High capital · adapt recipes",
    "Check levelness",
    "Service pumps",
    "Trial each fabric and dye",
    [2, 5, 2, 3, 2],
  ],
  [
    "Counter-current washing",
    "Route cleaner final rinse water upstream to reduce intake",
    "Moderate capital · balance flows",
    "Check carryover",
    "Clean filters",
    "Test rinse conductivity and fastness",
    [3, 4, 3, 3, 3],
  ],
  [
    "Heat recovery",
    "Preheat incoming water with warm effluent to save fuel",
    "Moderate capital · match schedules",
    "Avoid cross-contamination",
    "Descale exchanger",
    "Measure temperature and fouling",
    [3, 4, 3, 4, 3],
  ],
  [
    "Water reuse and recycling",
    "Treat effluent for reuse to reduce withdrawals",
    "High capital · monitor chemistry",
    "Check residual colour and salts",
    "Replace membranes",
    "Test permeate and product colour",
    [1, 5, 1, 2, 1],
  ],
] as const;
export const profiles = [
  [
    "Traditional artisan workshop",
    "Limited space and specialist support. Start with manual records.",
    [5, 2, 5, 4, 5],
  ],
  [
    "Small mechanized textile enterprise",
    "Shared operators and batch equipment. Trial one line.",
    [4, 4, 3, 5, 3],
  ],
  [
    "Medium-sized manufacturing enterprise",
    "Multiple lines and a maintenance team. Test recovery at scale.",
    [2, 5, 2, 5, 2],
  ],
] as const;

/** Local rate presets used by the calculator dropdowns (percent values). */

export interface LocalPreset {
  label: string;
  rate: number;
}

export const INDIANA_COUNTIES: LocalPreset[] = [
  ['Adams', 1.6], ['Allen', 1.59], ['Bartholomew', 1.75], ['Benton', 1.79],
  ['Blackford', 2.5], ['Boone', 1.71], ['Brown', 2.5234], ['Carroll', 2.4733],
  ['Cass', 2.95], ['Clark', 2], ['Clay', 2.35], ['Clinton', 2.65],
  ['Crawford', 1.65], ['Daviess', 1.5], ['Dearborn', 1.4], ['Decatur', 2.45],
  ['DeKalb', 2.13], ['Delaware', 1.5], ['Dubois', 1.2], ['Elkhart', 2],
  ['Fayette', 2.82], ['Floyd', 1.89], ['Fountain', 2.1], ['Franklin', 1.7],
  ['Fulton', 2.88], ['Gibson', 1.3], ['Grant', 2.75], ['Greene', 2.35],
  ['Hamilton', 1.1], ['Hancock', 1.94], ['Harrison', 1], ['Hendricks', 1.7],
  ['Henry', 2.02], ['Howard', 2.35], ['Huntington', 1.95], ['Jackson', 2.1],
  ['Jasper', 2.864], ['Jay', 2.5], ['Jefferson', 1.03], ['Jennings', 2.5],
  ['Johnson', 1.4], ['Knox', 1.7], ['Kosciusko', 1], ['LaGrange', 1.65],
  ['Lake', 1.5], ['LaPorte', 1.65], ['Lawrence', 1.75], ['Madison', 2.25],
  ['Marion', 2.02], ['Marshall', 1.25], ['Martin', 2.5], ['Miami', 2.4],
  ['Monroe', 2.205], ['Montgomery', 2.65], ['Morgan', 2.72], ['Newton', 1],
  ['Noble', 1.75], ['Ohio', 2], ['Orange', 1.75], ['Owen', 2.5],
  ['Parke', 2.65], ['Perry', 1.4], ['Pike', 1.2], ['Porter', 0.5],
  ['Posey', 1.45], ['Pulaski', 2.85], ['Putnam', 2.3], ['Randolph', 3],
  ['Ripley', 2.38], ['Rush', 2.15], ['St. Joseph', 1.75], ['Scott', 2.16],
  ['Shelby', 1.7], ['Spencer', 0.8], ['Starke', 1.71], ['Steuben', 1.99],
  ['Sullivan', 1.7], ['Switzerland', 1.45], ['Tippecanoe', 1.38], ['Tipton', 2.6],
  ['Union', 2.75], ['Vanderburgh', 1.25], ['Vermillion', 1.5], ['Vigo', 2],
  ['Wabash', 2.9], ['Warren', 2.12], ['Warrick', 1], ['Washington', 2],
  ['Wayne', 1.25], ['Wells', 2.1], ['White', 2.32], ['Whitley', 1.6829],
].map(([label, rate]) => ({ label: label as string, rate: rate as number }));

export const MARYLAND_COUNTY_PRESETS: LocalPreset[] = [
  { label: 'Worcester County', rate: 2.25 },
  { label: 'Washington County', rate: 2.95 },
  { label: 'Baltimore City', rate: 3.2 },
  { label: 'Anne Arundel County (top rate)', rate: 3.2 },
  { label: 'Montgomery County (top rate)', rate: 3.3 },
  { label: 'Dorchester County', rate: 3.3 },
  { label: 'Kent County', rate: 3.3 },
];

export const KENTUCKY_LOCAL_PRESETS: LocalPreset[] = [
  { label: 'Louisville Metro — resident', rate: 2.2 },
  { label: 'Louisville Metro — nonresident', rate: 1.45 },
  { label: 'Lexington-Fayette', rate: 2.25 },
];

export const ALABAMA_LOCAL_PRESETS: LocalPreset[] = [
  { label: 'Birmingham', rate: 1 },
  { label: 'Bessemer', rate: 1 },
  { label: 'Auburn', rate: 1 },
  { label: 'Gadsden', rate: 2 },
];

export const PENNSYLVANIA_LOCAL_PRESETS: LocalPreset[] = [
  { label: 'Most municipalities', rate: 1 },
  { label: 'Philadelphia — resident', rate: 3.73 },
  { label: 'Philadelphia — nonresident', rate: 3.42 },
];

export const DELAWARE_LOCAL_PRESETS: LocalPreset[] = [
  { label: 'Wilmington', rate: 1.25 },
];

export const MISSOURI_LOCAL_PRESETS: LocalPreset[] = [
  { label: 'Kansas City', rate: 1 },
  { label: 'St. Louis', rate: 1 },
];

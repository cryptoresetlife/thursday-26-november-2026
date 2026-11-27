// Thursday 26 November 2026. Every item below was checked against an article published on 26 Nov whose text puts
// the event on that Thursday (Al Jazeera /2026/11/26/, France 24 20261126-, Euronews /2026/11/26/, ABC /2026-11-26/,
// Arab News, Kyiv Independent, Moscow Times, Korea Herald, Focus Taiwan, Dawn, nippon.com, RNZ, NBC, CBS, ESPN).
// Left out on purpose because they belong to other days: Trump's tariff proposal itself, the chip-stock crash and
// the Giza fire (25 Nov), Trump's healthcare remark (24 Nov), the Savasleyka strike (25 Nov), Colombia and BRICS
// (25 Nov), Brazil's "unacceptable" reply to the tariffs (25 Nov).
// `at` is [longitude, latitude] for the masthead map; `topic` feeds the subject count.
export const EDITION = {
  weekday: 'THURSDAY',
  dayNumber: '26',
  monthYear: 'NOV 2026',
  full: 'Thursday 26 November 2026',
  brief: '26 Nov 2026',
  ordinal: 'DAY 330 OF 2026',
  outlets: 'Al Jazeera, France 24, Euronews, ABC Australia, Arab News, Kyiv Independent, NBC, ESPN and others',
};

// the three biggest stories, each with a large drawing
export const LEADS = [
  { region: 'mideast', scene: 'hormuz', topic: 'shipping', at: [56.3, 26.4], where: 'Strait of Hormuz',
    head: 'Two oil tankers hit sea mines, Iran says',
    body: 'Iran’s Revolutionary Guards say both ships exploded and caught fire north of Khasab, Oman. One is a supertanker carrying more than 2 million barrels of crude.' },
  { region: 'europe', scene: 'summit', topic: 'diplomacy', at: [4.35, 50.85], where: 'Brussels · EU summit',
    head: 'EU leaders split over €45bn loan for Ukraine',
    body: 'Day one ends with no deal. Merz wants all 27 to pay; Czechia, Hungary and Slovakia seek an opt-out.' },
  { region: 'africa', scene: 'ebola', topic: 'health', at: [29.5, 1.5], where: 'DR Congo · Ebola',
    head: 'Ebola cases pass 12,000 in DR Congo',
    body: 'Government data: 12,021 infections and 5,904 deaths in 8 of 26 provinces, as fighting hampers the response.' },
];

// twelve smaller stories, each with its own small drawing (two rows of six)
export const SPOTS = [
  { region: 'asia', scene: 'rate', topic: 'economy', at: [127, 37.5], where: 'Seoul · Bank of Korea',
    head: 'Korea lifts rate to 3.25%', body: 'Up 0.25 points; growth forecast raised to 3.9%.' },
  { region: 'asia', scene: 'depot', topic: 'disaster', at: [100.6, 13.7], where: 'Bangkok',
    head: 'Blast at Bangchak oil depot', body: '9 hurt, 4 seriously; the refinery shuts down.' },
  { region: 'europe', scene: 'sinking', topic: 'disaster', at: [1.4, 39.5], where: 'Off Ibiza, Spain',
    head: 'Diesel tanker sinks; 1 dead', body: 'Med Emre carried 7,000 tonnes; 17 crew aboard.' },
  { region: 'americas', scene: 'parade', topic: 'weather', at: [-74, 40.7], where: 'New York · Thanksgiving',
    head: 'No Macy’s parade on the day', body: 'Winds push the 100th parade to Saturday.' },
  { region: 'asia', scene: 'reply', topic: 'trade', at: [116.4, 39.9], where: 'Beijing · Tokyo · Singapore',
    head: 'Partners reject US tariff plan', body: 'China: “a pretext for protectionism”.' },
  { region: 'world', scene: 'rebound', topic: 'markets', where: 'Markets',
    head: 'Stocks bounce after AI rout', body: 'Taiwan +2.5%, DAX +2.1%; Wall St shut.' },
  { region: 'americas', scene: 'outage', topic: 'weather', at: [-77.4, 37.5], where: 'US East Coast',
    head: 'Storm cuts power to 900,000', body: 'Over 460 flights cancelled; record tides.' },
  { region: 'mideast', scene: 'drones', topic: 'war', at: [47.9, 29.3], where: 'Kuwait',
    head: '2 Italians die in drone attack', body: 'Killed by debris; Iran denies sending drones.' },
  { region: 'africa', scene: 'ballot', topic: 'elections', at: [-15.6, 11.9], where: 'Guinea-Bissau',
    head: 'Junta delays vote to 2028', body: 'The 6 Dec elections are put off by decree.' },
  { region: 'asia', scene: 'mineflood', topic: 'disaster', at: [106.6, -6.6], where: 'West Java, Indonesia',
    head: 'Mine flood toll rises to 13', body: '325 rescuers search the Pongkor gold mine.' },
  { region: 'americas', scene: 'gridiron', topic: 'sport', at: [-83, 42.3], where: 'NFL · Thanksgiving',
    head: 'All 3 games won at the death', body: 'Eagles erase a 21-point Dallas lead.' },
  { region: 'world', scene: 'chess', topic: 'sport', at: [6.1, 46.2], where: 'Geneva · Chess',
    head: 'World title game 3 drawn', body: 'Gukesh and Sindarov level at 1.5–1.5.' },
];

// short items, one column per region
export const REGIONS = [
  { key: 'europe', name: 'EUROPE', items: [
    { topic: 'war', at: [35.3, 47.2], where: 'Ukraine', line: 'Russian strikes cut power in 7 regions' },
    { topic: 'war', at: [37.6, 55.7], where: 'Russia–Ukraine', line: 'War dead exchanged: 250 and 22 bodies' },
    { topic: 'aviation', at: [10.7, 59.9], where: 'Norway', line: 'Norse Atlantic cancels all flights' },
    { topic: 'politics', at: [2.35, 48.86], where: 'Paris', line: 'Bardella denies antisemitic messages' },
  ] },
  { key: 'mideast', name: 'MIDDLE EAST', items: [
    { topic: 'war', at: [34.4, 31.4], where: 'Gaza', line: 'Israeli strikes kill 8, one a senior official' },
    { topic: 'war', at: [42.6, 16.9], where: 'Jazan', line: 'Attack on Aramco refinery kills a worker' },
    { topic: 'courts', at: [44.4, 33.3], where: 'Baghdad', line: '8 French IS members get life' },
    { topic: 'politics', at: [44, 36.2], where: 'Erbil', line: 'Thousands protest border takeover' },
  ] },
  { key: 'africa', name: 'AFRICA', items: [
    { topic: 'courts', at: [37, 0.05], where: 'Kenya', line: 'Court halts Ebola quarantine site' },
    { topic: 'security', at: [9.5, 12.2], where: 'Nigeria', line: 'Night raid on Jigawa village kills 5' },
    { topic: 'politics', at: [38.7, 9], where: 'Ethiopia', line: 'MPs press Abiy on civilian killings' },
    { topic: 'migration', at: [31.5, -26.5], where: 'Eswatini', line: 'BBC: UK secretly sent a refugee' },
  ] },
  { key: 'asia', name: 'ASIA', items: [
    { topic: 'weapons', at: [125.7, 39], where: 'Pyongyang', line: 'Kim urges wider nuclear deployment' },
    { topic: 'disaster', at: [85.3, 27.7], where: 'Nepal', line: 'Flood missing to be declared dead' },
    { topic: 'education', at: [139.7, 35.7], where: 'Japan', line: '359,424 pupils refuse school, a record' },
    { topic: 'disaster', at: [120.5, 24], where: 'Taiwan', line: 'Freeway pile-up kills 3, injures 16' },
  ] },
  { key: 'americas', name: 'AMERICAS', items: [
    { topic: 'politics', at: [-80, 26.7], where: 'Trump', line: 'Calls GDP data “FAKE”, wants a probe' },
    { topic: 'space', at: [-99.1, 19.4], where: 'Mexico', line: 'Seeks US talks on SpaceX debris' },
    { topic: 'economy', at: [-58.4, -34.6], where: 'Argentina', line: 'Central bank reform passes 141–0' },
    { topic: 'markets', at: [-46.6, -23.5], where: 'Brazil', line: 'Bovespa stock index jumps 4.3%' },
  ] },
  { key: 'oceania', name: 'OCEANIA', items: [
    { topic: 'energy', at: [149.1, -35.3], where: 'Canberra', line: 'Senate passes gas reservation law' },
    { topic: 'climate', at: [133, -25], where: 'Australia', line: 'Emissions fell 1.3% in a year' },
    { topic: 'tech', at: [153, -27.5], where: 'Flight Centre', line: 'Customer records breached' },
    { topic: 'education', at: [174.8, -41.3], where: 'New Zealand', line: '10,516 must re-sit glitch-hit exam' },
  ] },
  { key: 'world', name: 'WORLD', items: [
    { topic: 'rights', at: [80.6, 7.9], where: 'UN', line: 'No one tried for Sri Lanka aid killings' },
    { topic: 'science', at: [11.5, 55.5], where: 'Science', line: 'Soured milk marked Stone Age pots' },
    { topic: 'sport', at: [11.3, 44.5], where: 'Davis Cup', line: 'Britain beat Germany 2–1' },
    { topic: 'sport', at: [-8.7, 42.2], where: 'Football', line: 'Bournemouth win 5th Europa game' },
  ] },
];

// Data for VoteScope Morocco. Generated from the project's cleaned datasets.
// Sources: elections.ma (Ministry of the Interior), Association Tafra (CC BY 4.0),
// listeselectorales.ma (electoral roll, 10 July 2026), HCP (unemployment).

export type PartyResult = {
  party: string;
  name: string;
  seats: number;
  local: number | null;
  regional: number | null;
  votes: number | null;
  voteShare: number | null;
};

export const allParties: Record<number, PartyResult[]> = {
 "2016": [
  {
   "party": "PJD",
   "name": "Justice and Development Party",
   "seats": 125,
   "local": 98,
   "regional": 27,
   "votes": null,
   "voteShare": null
  },
  {
   "party": "PAM",
   "name": "Authenticity and Modernity Party",
   "seats": 102,
   "local": 81,
   "regional": 21,
   "votes": null,
   "voteShare": null
  },
  {
   "party": "PI",
   "name": "Istiqlal Party",
   "seats": 46,
   "local": 35,
   "regional": 11,
   "votes": null,
   "voteShare": null
  },
  {
   "party": "RNI",
   "name": "National Rally of Independents",
   "seats": 37,
   "local": 28,
   "regional": 9,
   "votes": null,
   "voteShare": null
  },
  {
   "party": "MP",
   "name": "Popular Movement",
   "seats": 27,
   "local": 20,
   "regional": 7,
   "votes": null,
   "voteShare": null
  },
  {
   "party": "USFP",
   "name": "Socialist Union of Popular Forces",
   "seats": 20,
   "local": 14,
   "regional": 6,
   "votes": null,
   "voteShare": null
  },
  {
   "party": "UC",
   "name": "Constitutional Union",
   "seats": 19,
   "local": 15,
   "regional": 4,
   "votes": null,
   "voteShare": null
  },
  {
   "party": "PPS",
   "name": "Party of Progress and Socialism",
   "seats": 12,
   "local": 7,
   "regional": 5,
   "votes": null,
   "voteShare": null
  },
  {
   "party": "MDS",
   "name": "Democratic and Social Movement",
   "seats": 3,
   "local": 3,
   "regional": 0,
   "votes": null,
   "voteShare": null
  },
  {
   "party": "FGD",
   "name": "Federation of the Democratic Left",
   "seats": 2,
   "local": 2,
   "regional": 0,
   "votes": null,
   "voteShare": null
  },
  {
   "party": "PUD",
   "name": "Party of Unity and Democracy",
   "seats": 1,
   "local": 1,
   "regional": 0,
   "votes": null,
   "voteShare": null
  },
  {
   "party": "PGVM",
   "name": "Moroccan Green Left Party",
   "seats": 1,
   "local": 1,
   "regional": 0,
   "votes": null,
   "voteShare": null
  }
 ],
 "2021": [
  {
   "party": "RNI",
   "name": "National Rally of Independents",
   "seats": 102,
   "local": null,
   "regional": null,
   "votes": 2099036,
   "voteShare": 0.2766
  },
  {
   "party": "PAM",
   "name": "Authenticity and Modernity Party",
   "seats": 87,
   "local": null,
   "regional": null,
   "votes": 1400122,
   "voteShare": 0.1845
  },
  {
   "party": "PI",
   "name": "Istiqlal Party",
   "seats": 81,
   "local": null,
   "regional": null,
   "votes": 1278420,
   "voteShare": 0.1685
  },
  {
   "party": "USFP",
   "name": "Socialist Union of Popular Forces",
   "seats": 34,
   "local": null,
   "regional": null,
   "votes": 598293,
   "voteShare": 0.0788
  },
  {
   "party": "MP",
   "name": "Popular Movement",
   "seats": 28,
   "local": null,
   "regional": null,
   "votes": 534292,
   "voteShare": 0.0704
  },
  {
   "party": "PPS",
   "name": "Party of Progress and Socialism",
   "seats": 22,
   "local": null,
   "regional": null,
   "votes": 387869,
   "voteShare": 0.0511
  },
  {
   "party": "UC",
   "name": "Constitutional Union",
   "seats": 18,
   "local": null,
   "regional": null,
   "votes": 418679,
   "voteShare": 0.0552
  },
  {
   "party": "PJD",
   "name": "Justice and Development Party",
   "seats": 13,
   "local": null,
   "regional": null,
   "votes": 322758,
   "voteShare": 0.0425
  },
  {
   "party": "MDS",
   "name": "Democratic and Social Movement",
   "seats": 5,
   "local": null,
   "regional": null,
   "votes": 126399,
   "voteShare": 0.0167
  },
  {
   "party": "FFD",
   "name": "Front of Democratic Forces",
   "seats": 3,
   "local": null,
   "regional": null,
   "votes": 70218,
   "voteShare": 0.0093
  },
  {
   "party": "AFG",
   "name": "Alliance of the Federation of the Left",
   "seats": 1,
   "local": null,
   "regional": null,
   "votes": 83130,
   "voteShare": 0.011
  },
  {
   "party": "PSU",
   "name": "Unified Socialist Party",
   "seats": 1,
   "local": null,
   "regional": null,
   "votes": 60313,
   "voteShare": 0.0079
  }
 ],
 "2026": [
  {
   "party": "PAM",
   "name": "Authenticity and Modernity Party",
   "seats": 97,
   "local": 85,
   "regional": 12,
   "votes": 1043781,
   "voteShare": 0.213
  },
  {
   "party": "RNI",
   "name": "National Rally of Independents",
   "seats": 66,
   "local": 57,
   "regional": 9,
   "votes": 718630,
   "voteShare": 0.1466
  },
  {
   "party": "PI",
   "name": "Istiqlal Party",
   "seats": 65,
   "local": 52,
   "regional": 13,
   "votes": 751672,
   "voteShare": 0.1534
  },
  {
   "party": "PJD",
   "name": "Justice and Development Party",
   "seats": 54,
   "local": 44,
   "regional": 10,
   "votes": 696031,
   "voteShare": 0.142
  },
  {
   "party": "MP",
   "name": "Popular Movement",
   "seats": 29,
   "local": 20,
   "regional": 9,
   "votes": 356172,
   "voteShare": 0.0727
  },
  {
   "party": "USFP",
   "name": "Socialist Union of Popular Forces",
   "seats": 26,
   "local": 15,
   "regional": 11,
   "votes": 327741,
   "voteShare": 0.0669
  },
  {
   "party": "PPS",
   "name": "Party of Progress and Socialism",
   "seats": 19,
   "local": 10,
   "regional": 9,
   "votes": 247154,
   "voteShare": 0.0504
  },
  {
   "party": "UC",
   "name": "Constitutional Union",
   "seats": 17,
   "local": 13,
   "regional": 4,
   "votes": 225121,
   "voteShare": 0.0459
  },
  {
   "party": "MDS",
   "name": "Democratic and Social Movement",
   "seats": 8,
   "local": 4,
   "regional": 4,
   "votes": 170472,
   "voteShare": 0.0348
  },
  {
   "party": "AG",
   "name": "Left Alliance",
   "seats": 8,
   "local": 3,
   "regional": 5,
   "votes": 134379,
   "voteShare": 0.0274
  },
  {
   "party": "FFD",
   "name": "Front of Democratic Forces",
   "seats": 2,
   "local": 0,
   "regional": 2,
   "votes": 45988,
   "voteShare": 0.0094
  },
  {
   "party": "P.EQUITE",
   "name": "Equity Party",
   "seats": 2,
   "local": 1,
   "regional": 1,
   "votes": 21551,
   "voteShare": 0.0044
  },
  {
   "party": "PND",
   "name": "Neo-Democrats Party",
   "seats": 1,
   "local": 0,
   "regional": 1,
   "votes": 28882,
   "voteShare": 0.0059
  },
  {
   "party": "PUD",
   "name": "Party of Unity and Democracy",
   "seats": 1,
   "local": 1,
   "regional": 0,
   "votes": 24731,
   "voteShare": 0.005
  }
 ]
};

export type Constituency = {
  name: string;
  region: string;
  province: string;
  urban: boolean;
  seats: number;
  lists: number;
  t16: number | null;
  t21: number;
  t26: number;
  votes26: number;
  lead21: string;
  lead26: string;
  elected: string;
  margin: number;
};

export const constituencies: Constituency[] = [{"name": "Fahs-Anjra", "region": "Tanger-Tétouan-Al Hoceïma", "province": "Fahs - Anjra", "urban": false, "seats": 2, "lists": 15, "t16": 58.0, "t21": 70.1, "t26": 53.5, "votes26": 20206, "lead21": "RNI", "lead26": "RNI", "elected": "RNI - PAM", "margin": 12}, {"name": "M'diq-Fnideq", "region": "Tanger-Tétouan-Al Hoceïma", "province": "M'Diq - Fnideq", "urban": true, "seats": 2, "lists": 14, "t16": 39.7, "t21": 40.8, "t26": 26.7, "votes26": 21596, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - PJD", "margin": 574}, {"name": "Ouezzane", "region": "Tanger-Tétouan-Al Hoceïma", "province": "Ouezzane", "urban": false, "seats": 3, "lists": 15, "t16": 59.8, "t21": 66.5, "t26": 50.0, "votes26": 60511, "lead21": "RNI", "lead26": "RNI", "elected": "RNI - PAM - PI", "margin": 1603}, {"name": "Tétouan", "region": "Tanger-Tétouan-Al Hoceïma", "province": "Tétouan", "urban": false, "seats": 5, "lists": 17, "t16": 38.5, "t21": 36.0, "t26": 28.9, "votes26": 64676, "lead21": "RNI", "lead26": "RNI", "elected": "RNI - PJD - PAM - MP - PI", "margin": 1484}, {"name": "Larache", "region": "Tanger-Tétouan-Al Hoceïma", "province": "Larache", "urban": false, "seats": 4, "lists": 19, "t16": 44.0, "t21": 52.9, "t26": 37.6, "votes26": 68542, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - PI - MP - PPS", "margin": 282}, {"name": "Al Hoceïma", "region": "Tanger-Tétouan-Al Hoceïma", "province": "Al Hoceima", "urban": false, "seats": 4, "lists": 14, "t16": 42.8, "t21": 52.8, "t26": 37.4, "votes26": 69328, "lead21": "PI", "lead26": "USFP", "elected": "USFP - RNI - PAM - MP", "margin": 471}, {"name": "Chefchaouen", "region": "Tanger-Tétouan-Al Hoceïma", "province": "Chefchaouen", "urban": false, "seats": 4, "lists": 17, "t16": 52.4, "t21": 64.0, "t26": 41.9, "votes26": 72061, "lead21": "RNI", "lead26": "PI", "elected": "PI - PAM - RNI - USFP", "margin": 719}, {"name": "Tanger-Assilah", "region": "Tanger-Tétouan-Al Hoceïma", "province": "Tanger - Assilah", "urban": true, "seats": 5, "lists": 22, "t16": 36.6, "t21": 33.0, "t26": 25.5, "votes26": 82188, "lead21": "UC", "lead26": "PJD", "elected": "PJD - PAM - MP - PI - RNI", "margin": 3472}, {"name": "Jerada", "region": "Oriental", "province": "Jerada", "urban": false, "seats": 2, "lists": 14, "t16": 44.6, "t21": 60.3, "t26": 40.5, "votes26": 22987, "lead21": "PAM", "lead26": "RNI", "elected": "RNI - PAM", "margin": 2944}, {"name": "Taourirt", "region": "Oriental", "province": "Taourirt", "urban": false, "seats": 2, "lists": 16, "t16": 38.5, "t21": 49.5, "t26": 30.1, "votes26": 31789, "lead21": "RNI", "lead26": "MP", "elected": "MP - PAM", "margin": 794}, {"name": "Figuig", "region": "Oriental", "province": "Figuig", "urban": false, "seats": 3, "lists": 15, "t16": 48.4, "t21": 67.3, "t26": 46.9, "votes26": 32265, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - RNI - MP", "margin": 116}, {"name": "Guercif", "region": "Oriental", "province": "Guercif", "urban": false, "seats": 2, "lists": 16, "t16": 44.8, "t21": 58.4, "t26": 38.7, "votes26": 32319, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - PI", "margin": 30}, {"name": "Driouch", "region": "Oriental", "province": "Driouch", "urban": false, "seats": 3, "lists": 12, "t16": 44.1, "t21": 58.7, "t26": 33.3, "votes26": 36406, "lead21": "RNI", "lead26": "RNI", "elected": "RNI - PAM - PI", "margin": 1394}, {"name": "Berkane", "region": "Oriental", "province": "Berkane", "urban": false, "seats": 3, "lists": 15, "t16": 42.2, "t21": 51.9, "t26": 38.0, "votes26": 47564, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - PI - RNI", "margin": 2893}, {"name": "Oujda-Angad", "region": "Oriental", "province": "Oujda - Angad", "urban": true, "seats": 4, "lists": 24, "t16": 33.5, "t21": 24.8, "t26": 25.4, "votes26": 51134, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - PJD - PI - RNI", "margin": 1580}, {"name": "Nador", "region": "Oriental", "province": "Nador", "urban": false, "seats": 4, "lists": 17, "t16": 31.4, "t21": 45.5, "t26": 24.3, "votes26": 58020, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - UC - RNI - PJD", "margin": 140}, {"name": "Ifrane", "region": "Fès-Meknès", "province": "Ifrane", "urban": false, "seats": 2, "lists": 19, "t16": 47.8, "t21": 63.5, "t26": 44.4, "votes26": 31579, "lead21": "RNI", "lead26": "MP", "elected": "MP - PAM", "margin": 129}, {"name": "Moulay Yacoub", "region": "Fès-Meknès", "province": "Moulay-Yacoub", "urban": false, "seats": 2, "lists": 15, "t16": 55.1, "t21": 73.9, "t26": 47.4, "votes26": 32781, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - PI", "margin": 2410}, {"name": "El Hajeb", "region": "Fès-Meknès", "province": "El-Hajeb", "urban": false, "seats": 2, "lists": 19, "t16": 48.3, "t21": 70.0, "t26": 36.5, "votes26": 34392, "lead21": "PI", "lead26": "PAM", "elected": "PAM - PJD", "margin": 970}, {"name": "Fès-Nord", "region": "Fès-Meknès", "province": "Fès", "urban": true, "seats": 4, "lists": 21, "t16": 38.8, "t21": 27.4, "t26": 26.4, "votes26": 40317, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - MP - PAM - PI", "margin": 1621}, {"name": "Boulemane", "region": "Fès-Meknès", "province": "Boulemane", "urban": false, "seats": 3, "lists": 14, "t16": 53.1, "t21": 75.5, "t26": 57.5, "votes26": 47336, "lead21": "RNI", "lead26": "RNI", "elected": "RNI - PPS - PAM", "margin": 402}, {"name": "Fès-Sud", "region": "Fès-Meknès", "province": "Fès", "urban": true, "seats": 4, "lists": 20, "t16": 39.3, "t21": 28.2, "t26": 27.6, "votes26": 50286, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - MP - PAM - RNI", "margin": 1247}, {"name": "Taounate-Tissa", "region": "Fès-Meknès", "province": "Taounate", "urban": false, "seats": 3, "lists": 14, "t16": 46.8, "t21": 70.4, "t26": 46.5, "votes26": 56562, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - RNI - PPS", "margin": 5137}, {"name": "Sefrou", "region": "Fès-Meknès", "province": "Sefrou", "urban": false, "seats": 3, "lists": 16, "t16": 43.7, "t21": 64.2, "t26": 50.8, "votes26": 63669, "lead21": "RNI", "lead26": "MDS", "elected": "MDS - PAM - RNI", "margin": 1543}, {"name": "Karia-Ghafsai", "region": "Fès-Meknès", "province": "Taounate", "urban": false, "seats": 3, "lists": 14, "t16": 56.1, "t21": 74.5, "t26": 53.6, "votes26": 63780, "lead21": "RNI", "lead26": "RNI", "elected": "RNI - PAM - PI", "margin": 6635}, {"name": "Taza", "region": "Fès-Meknès", "province": "Taza", "urban": false, "seats": 5, "lists": 20, "t16": 44.1, "t21": 57.6, "t26": 40.9, "votes26": 81840, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - PPS - RNI - PI - PJD", "margin": 360}, {"name": "Meknès", "region": "Fès-Meknès", "province": "Meknès", "urban": true, "seats": 6, "lists": 23, "t16": 40.1, "t21": 37.4, "t26": 33.2, "votes26": 94364, "lead21": "PI", "lead26": "PJD", "elected": "PJD - MP - UC - PI - PAM - RNI", "margin": 1429}, {"name": "Rabat-Chellah", "region": "Rabat-Salé-Kénitra", "province": "Rabat", "urban": true, "seats": 3, "lists": 19, "t16": 43.3, "t21": 36.6, "t26": 39.6, "votes26": 33030, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - PJD - USFP", "margin": 165}, {"name": "Salé-Al Jadida", "region": "Rabat-Salé-Kénitra", "province": "Salé", "urban": true, "seats": 3, "lists": 20, "t16": 36.4, "t21": 35.9, "t26": 28.1, "votes26": 37561, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - PAM - PI", "margin": 2880}, {"name": "Rabat-Océan", "region": "Rabat-Salé-Kénitra", "province": "Rabat", "urban": true, "seats": 4, "lists": 18, "t16": 41.7, "t21": 31.8, "t26": 34.3, "votes26": 40515, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - PJD - AG - MP", "margin": 17}, {"name": "Salé-Médina", "region": "Rabat-Salé-Kénitra", "province": "Salé", "urban": true, "seats": 4, "lists": 21, "t16": 36.5, "t21": 26.4, "t26": 26.1, "votes26": 40648, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - PAM - MP - PI", "margin": 3001}, {"name": "Khémisset-Oulmès", "region": "Rabat-Salé-Kénitra", "province": "Khémisset", "urban": false, "seats": 3, "lists": 20, "t16": 42.9, "t21": 54.2, "t26": 41.4, "votes26": 51100, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - PPS - MP", "margin": 986}, {"name": "Sidi Slimane", "region": "Rabat-Salé-Kénitra", "province": "Sidi Slimane", "urban": false, "seats": 3, "lists": 20, "t16": 44.5, "t21": 57.2, "t26": 44.4, "votes26": 52478, "lead21": "UC", "lead26": "UC", "elected": "UC - PAM - PJD", "margin": 408}, {"name": "Gharb", "region": "Rabat-Salé-Kénitra", "province": "Kénitra", "urban": false, "seats": 3, "lists": 15, "t16": 46.8, "t21": 64.6, "t26": 42.3, "votes26": 60053, "lead21": "RNI", "lead26": "RNI", "elected": "RNI - UC - PAM", "margin": 1878}, {"name": "Tiflet-Rommani", "region": "Rabat-Salé-Kénitra", "province": "Khémisset", "urban": false, "seats": 3, "lists": 17, "t16": 52.2, "t21": 65.0, "t26": 46.4, "votes26": 60443, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - MDS - RNI", "margin": 285}, {"name": "Skhirat-Témara", "region": "Rabat-Salé-Kénitra", "province": "Skhirate - Temara", "urban": true, "seats": 4, "lists": 20, "t16": 45.7, "t21": 46.8, "t26": 35.3, "votes26": 67293, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - PAM - UC - PI", "margin": 151}, {"name": "Kénitra", "region": "Rabat-Salé-Kénitra", "province": "Kénitra", "urban": false, "seats": 4, "lists": 20, "t16": 36.5, "t21": 43.8, "t26": 28.4, "votes26": 75109, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - MDS - RNI - UC", "margin": 93}, {"name": "Sidi Kacem", "region": "Rabat-Salé-Kénitra", "province": "Sidi-Kacem", "urban": false, "seats": 5, "lists": 19, "t16": 45.6, "t21": 67.8, "t26": 43.9, "votes26": 90346, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - RNI - MP - PI - USFP", "margin": 1310}, {"name": "Azilal-Demnate", "region": "Béni Mellal-Khénifra", "province": "Azilal", "urban": false, "seats": 3, "lists": 12, "t16": 51.1, "t21": 73.2, "t26": 42.6, "votes26": 41261, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - RNI - PI", "margin": 439}, {"name": "Bzou-Ouaouizeght", "region": "Béni Mellal-Khénifra", "province": "Azilal", "urban": false, "seats": 3, "lists": 16, "t16": 51.4, "t21": 70.4, "t26": 46.6, "votes26": 52079, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - USFP - UC", "margin": 509}, {"name": "Khénifra", "region": "Béni Mellal-Khénifra", "province": "Khénifra", "urban": false, "seats": 3, "lists": 19, "t16": 45.5, "t21": 57.5, "t26": 43.4, "votes26": 68160, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - MP - PI", "margin": 1445}, {"name": "Fquih Ben Salah", "region": "Béni Mellal-Khénifra", "province": "Fquih Ben Salah", "urban": false, "seats": 4, "lists": 19, "t16": 37.8, "t21": 50.7, "t26": 33.0, "votes26": 71036, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - RNI - USFP - PI", "margin": 1984}, {"name": "Khouribga", "region": "Béni Mellal-Khénifra", "province": "Khouribga", "urban": false, "seats": 6, "lists": 22, "t16": 35.6, "t21": 50.6, "t26": 41.3, "votes26": 91014, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - PI - USFP - PJD - UC - MP", "margin": 981}, {"name": "Béni Mellal", "region": "Béni Mellal-Khénifra", "province": "Beni-Mellal", "urban": false, "seats": 6, "lists": 20, "t16": 41.4, "t21": 54.3, "t26": 39.6, "votes26": 93640, "lead21": "RNI", "lead26": "PI", "elected": "PI - PAM - PPS - USFP - PJD - AG", "margin": 1077}, {"name": "Al Fida-Mers Sultan", "region": "Casablanca-Settat", "province": "Casablanca", "urban": true, "seats": 3, "lists": 19, "t16": 25.6, "t21": 19.8, "t26": 22.4, "votes26": 23477, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - PAM - UC", "margin": 962}, {"name": "Ben M'Sick", "region": "Casablanca-Settat", "province": "Casablanca", "urban": true, "seats": 3, "lists": 17, "t16": 32.9, "t21": 26.7, "t26": 28.6, "votes26": 24260, "lead21": "UC", "lead26": "UC", "elected": "UC - PJD - RNI", "margin": 638}, {"name": "Aïn Chock", "region": "Casablanca-Settat", "province": "Casablanca", "urban": true, "seats": 3, "lists": 22, "t16": 39.3, "t21": 26.4, "t26": 27.1, "votes26": 29544, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - PAM - RNI", "margin": 352}, {"name": "Casablanca-Anfa", "region": "Casablanca-Settat", "province": "Casablanca", "urban": true, "seats": 4, "lists": 20, "t16": 33.4, "t21": 23.6, "t26": 26.1, "votes26": 30692, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - PAM - AG - RNI", "margin": 675}, {"name": "Moulay Rachid", "region": "Casablanca-Settat", "province": "Casablanca", "urban": true, "seats": 3, "lists": 20, "t16": 26.1, "t21": 21.7, "t26": 21.3, "votes26": 31670, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - RNI - PAM", "margin": 1876}, {"name": "Hay Hassani", "region": "Casablanca-Settat", "province": "Casablanca", "urban": true, "seats": 3, "lists": 15, "t16": 32.1, "t21": 20.4, "t26": 24.3, "votes26": 32444, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - PAM - PI", "margin": 1404}, {"name": "Médiouna", "region": "Casablanca-Settat", "province": "Médiouna", "urban": false, "seats": 2, "lists": 15, "t16": 54.7, "t21": 61.0, "t26": 45.1, "votes26": 34092, "lead21": "PI", "lead26": "PAM", "elected": "PAM - RNI", "margin": 374}, {"name": "Sidi Bernoussi", "region": "Casablanca-Settat", "province": "Casablanca", "urban": true, "seats": 3, "lists": 24, "t16": 29.6, "t21": 21.3, "t26": 22.9, "votes26": 35676, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - PAM - PI", "margin": 361}, {"name": "Mohammédia", "region": "Casablanca-Settat", "province": "Mohammadia", "urban": true, "seats": 3, "lists": 23, "t16": 40.3, "t21": 40.3, "t26": 30.3, "votes26": 44850, "lead21": "RNI", "lead26": "PI", "elected": "PI - PJD - RNI", "margin": 434}, {"name": "Aïn Sebaâ-Hay Mohammadi", "region": "Casablanca-Settat", "province": "Casablanca", "urban": true, "seats": 4, "lists": 21, "t16": 30.3, "t21": 22.8, "t26": 34.5, "votes26": 46541, "lead21": "RNI", "lead26": "UC", "elected": "UC - PJD - PAM - RNI", "margin": 468}, {"name": "Nouaceur", "region": "Casablanca-Settat", "province": "Nouaceur", "urban": false, "seats": 3, "lists": 19, "t16": 47.5, "t21": 50.8, "t26": 43.0, "votes26": 47123, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - RNI - PAM", "margin": 300}, {"name": "Benslimane", "region": "Casablanca-Settat", "province": "Benslimane", "urban": false, "seats": 3, "lists": 17, "t16": 52.2, "t21": 68.4, "t26": 47.6, "votes26": 48890, "lead21": "PI", "lead26": "RNI", "elected": "RNI - PAM - PI", "margin": 579}, {"name": "Berrechid", "region": "Casablanca-Settat", "province": "Berrechid", "urban": false, "seats": 4, "lists": 21, "t16": 45.9, "t21": 62.0, "t26": 39.3, "votes26": 70463, "lead21": "PI", "lead26": "PAM", "elected": "PAM - PI - PJD - RNI", "margin": 1747}, {"name": "Sidi Bennour", "region": "Casablanca-Settat", "province": "Sidi Bennour", "urban": false, "seats": 4, "lists": 19, "t16": 50.9, "t21": 69.4, "t26": 53.0, "votes26": 100001, "lead21": "USFP", "lead26": "PAM", "elected": "PAM - MP - RNI - PI", "margin": 2563}, {"name": "Settat", "region": "Casablanca-Settat", "province": "Settat", "urban": false, "seats": 6, "lists": 24, "t16": 38.6, "t21": 60.7, "t26": 41.0, "votes26": 100474, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - P.EQUITE - PI - MDS - PJD - RNI", "margin": 1634}, {"name": "El Jadida", "region": "Casablanca-Settat", "province": "El-Jadida", "urban": false, "seats": 6, "lists": 18, "t16": 39.4, "t21": 58.4, "t26": 39.3, "votes26": 126030, "lead21": "RNI", "lead26": "PI", "elected": "PI - PAM - PJD - MP - PPS - RNI", "margin": 782}, {"name": "Médina-Sidi Youssef Ben Ali", "region": "Marrakech-Safi", "province": "Marrakech", "urban": true, "seats": 3, "lists": 10, "t16": 39.8, "t21": 41.2, "t26": 32.4, "votes26": 31886, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - PI - PJD", "margin": 5423}, {"name": "Youssoufia", "region": "Marrakech-Safi", "province": "Youssoufia", "urban": false, "seats": 2, "lists": 13, "t16": 43.1, "t21": 60.5, "t26": 35.8, "votes26": 32772, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - PJD", "margin": 1011}, {"name": "Rehamna", "region": "Marrakech-Safi", "province": "Rehamna", "urban": false, "seats": 3, "lists": 17, "t16": 42.3, "t21": 64.5, "t26": 39.6, "votes26": 45069, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - RNI - USFP", "margin": 15}, {"name": "Guéliz-Ennakhil", "region": "Marrakech-Safi", "province": "Marrakech", "urban": true, "seats": 3, "lists": 13, "t16": 46.3, "t21": 48.9, "t26": 38.7, "votes26": 53873, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - PJD - PI", "margin": 908}, {"name": "Ménara", "region": "Marrakech-Safi", "province": "Marrakech", "urban": true, "seats": 3, "lists": 20, "t16": 41.0, "t21": 40.8, "t26": 33.2, "votes26": 56706, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - PJD - PI", "margin": 3258}, {"name": "El Kelâa des Sraghna", "region": "Marrakech-Safi", "province": "El-Kelâa-des-Sraghna", "urban": false, "seats": 4, "lists": 16, "t16": 44.0, "t21": 63.6, "t26": 38.7, "votes26": 76670, "lead21": "RNI", "lead26": "PI", "elected": "PI - PAM - PJD - RNI", "margin": 919}, {"name": "Safi", "region": "Marrakech-Safi", "province": "Safi", "urban": false, "seats": 6, "lists": 19, "t16": 37.2, "t21": 48.6, "t26": 30.2, "votes26": 82558, "lead21": "PAM", "lead26": "PJD", "elected": "PJD - PAM - USFP - PI - UC - RNI", "margin": 1465}, {"name": "Essaouira", "region": "Marrakech-Safi", "province": "Essaouira", "urban": false, "seats": 4, "lists": 18, "t16": 44.2, "t21": 66.3, "t26": 46.3, "votes26": 84124, "lead21": "USFP", "lead26": "PAM", "elected": "PAM - USFP - RNI - PPS", "margin": 723}, {"name": "Chichaoua", "region": "Marrakech-Safi", "province": "Chichaoua", "urban": false, "seats": 4, "lists": 15, "t16": 52.9, "t21": 72.6, "t26": 54.9, "votes26": 87951, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - RNI - UC - PI", "margin": 1433}, {"name": "Al Haouz", "region": "Marrakech-Safi", "province": "Al-Haouz", "urban": false, "seats": 4, "lists": 14, "t16": 47.4, "t21": 68.9, "t26": 44.6, "votes26": 102611, "lead21": "RNI", "lead26": "RNI", "elected": "RNI - PAM - PI - PJD", "margin": 5896}, {"name": "Midelt", "region": "Drâa-Tafilalet", "province": "Midelt", "urban": false, "seats": 3, "lists": 23, "t16": 39.8, "t21": 63.7, "t26": 45.5, "votes26": 54652, "lead21": "RNI", "lead26": "PUD", "elected": "PUD - MP - PAM", "margin": 2426}, {"name": "Zagora", "region": "Drâa-Tafilalet", "province": "Zagora", "urban": false, "seats": 3, "lists": 14, "t16": 52.7, "t21": 64.7, "t26": 43.7, "votes26": 56683, "lead21": "RNI", "lead26": "USFP", "elected": "USFP - RNI - PAM", "margin": 3854}, {"name": "Ouarzazate", "region": "Drâa-Tafilalet", "province": "Ouarzazate", "urban": false, "seats": 3, "lists": 19, "t16": 48.5, "t21": 61.0, "t26": 51.8, "votes26": 57396, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - PI - PJD", "margin": 742}, {"name": "Tinghir", "region": "Drâa-Tafilalet", "province": "Tinghir", "urban": false, "seats": 3, "lists": 16, "t16": 44.4, "t21": 62.5, "t26": 45.3, "votes26": 65083, "lead21": "RNI", "lead26": "PPS", "elected": "PPS - RNI - PI", "margin": 212}, {"name": "Errachidia", "region": "Drâa-Tafilalet", "province": "Errachidia", "urban": false, "seats": 5, "lists": 21, "t16": 52.5, "t21": 58.7, "t26": 40.3, "votes26": 65807, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - PAM - MP - RNI - USFP", "margin": 927}, {"name": "Tata", "region": "Souss-Massa", "province": "Tata", "urban": false, "seats": 2, "lists": 14, "t16": 55.6, "t21": 67.8, "t26": 57.1, "votes26": 31984, "lead21": "RNI", "lead26": "RNI", "elected": "RNI - PI", "margin": 2415}, {"name": "Tiznit", "region": "Souss-Massa", "province": "Tiznit", "urban": false, "seats": 2, "lists": 17, "t16": 42.6, "t21": 56.5, "t26": 46.5, "votes26": 44494, "lead21": "RNI", "lead26": "RNI", "elected": "RNI - PI", "margin": 7691}, {"name": "Inezgane-Aït Melloul", "region": "Souss-Massa", "province": "Inezgane - Aït-Melloul", "urban": true, "seats": 3, "lists": 20, "t16": 32.1, "t21": 35.5, "t26": 25.3, "votes26": 49206, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - PI - PAM", "margin": 379}, {"name": "Chtouka-Aït Baha", "region": "Souss-Massa", "province": "Chtouka - Aït-Baha", "urban": false, "seats": 3, "lists": 21, "t16": 46.1, "t21": 57.8, "t26": 39.6, "votes26": 57279, "lead21": "RNI", "lead26": "PAM", "elected": "PAM - PI - RNI", "margin": 1325}, {"name": "Agadir-Ida Ou Tanane", "region": "Souss-Massa", "province": "Agadir - Ida-ou-Tanane", "urban": true, "seats": 4, "lists": 20, "t16": 32.1, "t21": 36.2, "t26": 26.9, "votes26": 63313, "lead21": "RNI", "lead26": "PJD", "elected": "PJD - RNI - PAM - USFP", "margin": 1560}, {"name": "Taroudant-Nord", "region": "Souss-Massa", "province": "Taroudannt", "urban": false, "seats": 3, "lists": 9, "t16": 52.2, "t21": 68.4, "t26": 52.1, "votes26": 73324, "lead21": "RNI", "lead26": "RNI", "elected": "RNI - PI - PAM", "margin": 9747}, {"name": "Taroudant-Sud", "region": "Souss-Massa", "province": "Taroudannt", "urban": false, "seats": 4, "lists": 14, "t16": 47.0, "t21": 57.8, "t26": 40.5, "votes26": 90617, "lead21": "RNI", "lead26": "PI", "elected": "PI - PJD - PAM - RNI", "margin": 13668}, {"name": "Assa-Zag", "region": "Guelmim-Oued Noun", "province": "Assa-Zag", "urban": false, "seats": 2, "lists": 11, "t16": 66.1, "t21": 80.5, "t26": 77.6, "votes26": 17377, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - USFP", "margin": 2317}, {"name": "Tan-Tan", "region": "Guelmim-Oued Noun", "province": "Tan-Tan", "urban": false, "seats": 2, "lists": 23, "t16": 49.0, "t21": 54.2, "t26": 49.7, "votes26": 21906, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - RNI", "margin": 562}, {"name": "Guelmim", "region": "Guelmim-Oued Noun", "province": "Guelmim", "urban": false, "seats": 2, "lists": 19, "t16": 43.6, "t21": 58.5, "t26": 45.3, "votes26": 41703, "lead21": "PAM", "lead26": "PAM", "elected": "PAM - RNI", "margin": 1212}, {"name": "Sidi Ifni", "region": "Guelmim-Oued Noun", "province": "Sidi Ifni", "urban": false, "seats": 2, "lists": 12, "t16": 51.2, "t21": 73.2, "t26": 61.3, "votes26": 43582, "lead21": "RNI", "lead26": "RNI", "elected": "RNI - PAM", "margin": 10232}, {"name": "Tarfaya", "region": "Laâyoune-Sakia El Hamra", "province": "Tarfaya", "urban": false, "seats": 2, "lists": 16, "t16": 75.9, "t21": 85.1, "t26": 88.5, "votes26": 10648, "lead21": "RNI", "lead26": "RNI", "elected": "RNI - PI", "margin": 482}, {"name": "Es-Semara", "region": "Laâyoune-Sakia El Hamra", "province": "Es-Semara", "urban": false, "seats": 2, "lists": 13, "t16": 62.0, "t21": 67.3, "t26": 62.2, "votes26": 17553, "lead21": "PI", "lead26": "PI", "elected": "PI - PAM", "margin": 3522}, {"name": "Boujdour", "region": "Laâyoune-Sakia El Hamra", "province": "Boujdour", "urban": false, "seats": 2, "lists": 10, "t16": 64.3, "t21": 64.3, "t26": 75.4, "votes26": 19624, "lead21": "RNI", "lead26": "PI", "elected": "PI - PAM", "margin": 1915}, {"name": "Laâyoune", "region": "Laâyoune-Sakia El Hamra", "province": "Laâyoune", "urban": false, "seats": 3, "lists": 22, "t16": 57.2, "t21": 68.7, "t26": 80.3, "votes26": 106310, "lead21": "PI", "lead26": "PI", "elected": "PI - PPS - PAM", "margin": 13252}, {"name": "Aousserd", "region": "Dakhla-Oued Ed-Dahab", "province": "Aousserd", "urban": false, "seats": 2, "lists": 15, "t16": 76.7, "t21": 81.1, "t26": 80.2, "votes26": 8300, "lead21": "PI", "lead26": "PI", "elected": "PI - PAM", "margin": 428}, {"name": "Oued Ed-Dahab", "region": "Dakhla-Oued Ed-Dahab", "province": "Oued Ed-Dahab", "urban": false, "seats": 2, "lists": 20, "t16": 49.6, "t21": 55.6, "t26": 57.4, "votes26": 28825, "lead21": "PI", "lead26": "PI", "elected": "PI - PAM", "margin": 329}];

export const unemployment = [{"year": 2016, "period": "Annee", "national": 9.9, "urban": 14.2, "rural": 4, "method": "ENE"}, {"year": 2017, "period": "Annee", "national": 10.2, "urban": 14.7, "rural": 4, "method": "ENE"}, {"year": 2018, "period": "Annee", "national": 9.5, "urban": 13.8, "rural": 3.6, "method": "ENE"}, {"year": 2019, "period": "Annee", "national": 9.2, "urban": 12.9, "rural": 3.7, "method": "ENE"}, {"year": 2020, "period": "Annee", "national": 11.9, "urban": 15.8, "rural": 5.9, "method": "ENE"}, {"year": 2021, "period": "Annee", "national": 12.3, "urban": 16.9, "rural": 5, "method": "ENE"}, {"year": 2022, "period": "Annee", "national": 11.8, "urban": 15.8, "rural": 5.2, "method": "ENE"}, {"year": 2023, "period": "Annee", "national": 13, "urban": null, "rural": null, "method": "ENE"}, {"year": 2024, "period": "Annee", "national": 13.3, "urban": 16.9, "rural": 6.8, "method": "ENE"}, {"year": 2025, "period": "Annee", "national": 13, "urban": 16.4, "rural": 6.6, "method": "ENE"}, {"year": 2026, "period": "T1", "national": 10.8, "urban": 13.5, "rural": 6.1, "method": "EMO"}, {"year": 2026, "period": "T2", "national": 9.5, "urban": 11.9, "rural": 5.4, "method": "EMO"}];

export const electorate2026 = [{"category": "Gender", "group": "Men", "pct": 54, "count": 8532627}, {"category": "Gender", "group": "Women", "pct": 46, "count": 7268535}, {"category": "Residence", "group": "Urban", "pct": 55, "count": 8690639}, {"category": "Residence", "group": "Rural", "pct": 45, "count": 7110523}, {"category": "Age group", "group": "18-24", "pct": 4, "count": 632046}, {"category": "Age group", "group": "25-34", "pct": 15, "count": 2370174}, {"category": "Age group", "group": "35-44", "pct": 21, "count": 3318244}, {"category": "Age group", "group": "45-54", "pct": 21, "count": 3318244}, {"category": "Age group", "group": "55-59", "pct": 10, "count": 1580116}, {"category": "Age group", "group": "60+", "pct": 29, "count": 4582337}];

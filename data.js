// ============================================================================
// Cargaran Ratings — bundled data snapshot (the ONLY data source for the app;
// ratings are never web-fetched, so a refresh = replacing this file).
//
// *** WEEKLY UPDATE / SWAP POINT ***
// Ratings: regenerate the `teams` array from the newest ratings CSV
//   (~/workspace/college-football-app/house-ratings-poc/ratings-YYYY-poc.csv,
//   or the full-composite CSV after the Dec 2, 2026 refresh) — fields:
//   rank, team, conf, confShort, w, l, rating. Update meta.ratingsAsOf.
// Predictions: regenerate the `predictions` array from the newest
//   prediction-engine output (predictions-YYYY-<week>.json) — public fields
//   only: conf, date, site, and per team name/record/rank/score/winProb/yds.
//   Market lines are internal and must NEVER be added to this file.
// Track record: after each grading round, update `trackRecord` (season,
//   wins, losses) from the predictions tracker's Grading sheet — live,
//   on-the-record predictions only, never backtest/archive numbers. The
//   page renders the track-record strip automatically once the record is
//   at or above 70% with at least one graded game; below that it shows
//   nothing. Reset wins/losses to 0 at each new season.
// See README.md in this folder for the full update flow.
// ============================================================================
window.CARGARAN_SNAPSHOT = {
 "meta": {
  "ratingsAsOf": "November 28, 2026",
  "predictionsLabel": "Championship week \u2014 games of Dec 4\u20135, 2026",
  "generated": "November 29, 2026"
 },
 "trackRecord": {
  "season": "2026",
  "wins": 0,
  "losses": 0
 },
 "teams": [
  {
   "rank": 1,
   "team": "Georgia Bulldogs",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 11,
   "l": 1,
   "rating": 14.61
  },
  {
   "rank": 2,
   "team": "Notre Dame Fighting Irish",
   "conf": "FBS Independents",
   "confShort": "Independent",
   "w": 11,
   "l": 1,
   "rating": 13.38
  },
  {
   "rank": 3,
   "team": "Miami Hurricanes",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 11,
   "l": 1,
   "rating": 11.85
  },
  {
   "rank": 4,
   "team": "Utah Utes",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 12,
   "l": 0,
   "rating": 11.74
  },
  {
   "rank": 5,
   "team": "Wake Forest Demon Deacons",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 11,
   "l": 1,
   "rating": 11.37
  },
  {
   "rank": 6,
   "team": "Tennessee Volunteers",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 10,
   "l": 2,
   "rating": 10.93
  },
  {
   "rank": 7,
   "team": "Alabama Crimson Tide",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 9,
   "l": 3,
   "rating": 10.73
  },
  {
   "rank": 8,
   "team": "Texas Longhorns",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 10,
   "l": 2,
   "rating": 10.5
  },
  {
   "rank": 9,
   "team": "LSU Tigers",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 7,
   "l": 5,
   "rating": 9.22
  },
  {
   "rank": 10,
   "team": "Texas Tech Red Raiders",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 11,
   "l": 1,
   "rating": 9.21
  },
  {
   "rank": 11,
   "team": "Ohio State Buckeyes",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 8,
   "l": 4,
   "rating": 8.72
  },
  {
   "rank": 12,
   "team": "Iowa Hawkeyes",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 10,
   "l": 2,
   "rating": 8.5
  },
  {
   "rank": 13,
   "team": "BYU Cougars",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 10,
   "l": 2,
   "rating": 8.2
  },
  {
   "rank": 14,
   "team": "Indiana Hoosiers",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 10,
   "l": 2,
   "rating": 8.05
  },
  {
   "rank": 15,
   "team": "Liberty Flames",
   "conf": "Conference USA",
   "confShort": "CUSA",
   "w": 11,
   "l": 1,
   "rating": 7.63
  },
  {
   "rank": 16,
   "team": "Louisville Cardinals",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 8,
   "l": 4,
   "rating": 7.48
  },
  {
   "rank": 17,
   "team": "Arizona Wildcats",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 9,
   "l": 3,
   "rating": 7.19
  },
  {
   "rank": 18,
   "team": "Oregon Ducks",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 8,
   "l": 4,
   "rating": 7.11
  },
  {
   "rank": 19,
   "team": "Boise State Broncos",
   "conf": "Pac-12 Conference",
   "confShort": "Pac-12",
   "w": 10,
   "l": 2,
   "rating": 7.11
  },
  {
   "rank": 20,
   "team": "Ole Miss Rebels",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 8,
   "l": 4,
   "rating": 6.88
  },
  {
   "rank": 21,
   "team": "USC Trojans",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 9,
   "l": 3,
   "rating": 6.55
  },
  {
   "rank": 22,
   "team": "Houston Cougars",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 8,
   "l": 3,
   "rating": 6.46
  },
  {
   "rank": 23,
   "team": "UCLA Bruins",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 10,
   "l": 2,
   "rating": 6.39
  },
  {
   "rank": 24,
   "team": "New Mexico Lobos",
   "conf": "Mountain West Conference",
   "confShort": "Mountain West",
   "w": 10,
   "l": 2,
   "rating": 5.95
  },
  {
   "rank": 25,
   "team": "Wisconsin Badgers",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 8,
   "l": 4,
   "rating": 5.69
  },
  {
   "rank": 26,
   "team": "Oklahoma State Cowboys",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 8,
   "l": 4,
   "rating": 5.41
  },
  {
   "rank": 27,
   "team": "James Madison Dukes",
   "conf": "Sun Belt Conference",
   "confShort": "Sun Belt",
   "w": 9,
   "l": 3,
   "rating": 5.38
  },
  {
   "rank": 28,
   "team": "Nebraska Cornhuskers",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 7,
   "l": 5,
   "rating": 5.18
  },
  {
   "rank": 29,
   "team": "Baylor Bears",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 6,
   "l": 5,
   "rating": 5.13
  },
  {
   "rank": 30,
   "team": "Georgia Southern Eagles",
   "conf": "Sun Belt Conference",
   "confShort": "Sun Belt",
   "w": 8,
   "l": 4,
   "rating": 4.75
  },
  {
   "rank": 31,
   "team": "Missouri Tigers",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 7,
   "l": 5,
   "rating": 4.75
  },
  {
   "rank": 32,
   "team": "Northwestern Wildcats",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 7,
   "l": 5,
   "rating": 4.71
  },
  {
   "rank": 33,
   "team": "Florida Gators",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 8,
   "l": 4,
   "rating": 4.61
  },
  {
   "rank": 34,
   "team": "Auburn Tigers",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 8,
   "l": 4,
   "rating": 4.45
  },
  {
   "rank": 35,
   "team": "Duke Blue Devils",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 7,
   "l": 5,
   "rating": 4.36
  },
  {
   "rank": 36,
   "team": "Oklahoma Sooners",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 8,
   "l": 4,
   "rating": 4.22
  },
  {
   "rank": 37,
   "team": "North Dakota State Bison",
   "conf": "Mountain West Conference",
   "confShort": "Mountain West",
   "w": 10,
   "l": 2,
   "rating": 4.16
  },
  {
   "rank": 38,
   "team": "Texas State Bobcats",
   "conf": "Pac-12 Conference",
   "confShort": "Pac-12",
   "w": 7,
   "l": 4,
   "rating": 3.78
  },
  {
   "rank": 39,
   "team": "North Carolina Tar Heels",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 6,
   "l": 6,
   "rating": 3.53
  },
  {
   "rank": 40,
   "team": "Louisiana Tech Bulldogs",
   "conf": "Sun Belt Conference",
   "confShort": "Sun Belt",
   "w": 9,
   "l": 3,
   "rating": 3.38
  },
  {
   "rank": 41,
   "team": "Kentucky Wildcats",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 8,
   "l": 4,
   "rating": 3.21
  },
  {
   "rank": 42,
   "team": "Washington Huskies",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 8,
   "l": 4,
   "rating": 3.16
  },
  {
   "rank": 43,
   "team": "Tulsa Golden Hurricane",
   "conf": "American Conference",
   "confShort": "American",
   "w": 7,
   "l": 5,
   "rating": 2.94
  },
  {
   "rank": 44,
   "team": "Penn State Nittany Lions",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 7,
   "l": 5,
   "rating": 2.86
  },
  {
   "rank": 45,
   "team": "Memphis Tigers",
   "conf": "American Conference",
   "confShort": "American",
   "w": 8,
   "l": 4,
   "rating": 2.7
  },
  {
   "rank": 46,
   "team": "North Texas Mean Green",
   "conf": "American Conference",
   "confShort": "American",
   "w": 8,
   "l": 4,
   "rating": 2.66
  },
  {
   "rank": 47,
   "team": "UTSA Roadrunners",
   "conf": "American Conference",
   "confShort": "American",
   "w": 10,
   "l": 2,
   "rating": 2.55
  },
  {
   "rank": 48,
   "team": "Virginia Cavaliers",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 7,
   "l": 5,
   "rating": 2.02
  },
  {
   "rank": 49,
   "team": "South Carolina Gamecocks",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 6,
   "l": 6,
   "rating": 2.01
  },
  {
   "rank": 50,
   "team": "SMU Mustangs",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 7,
   "l": 5,
   "rating": 1.95
  },
  {
   "rank": 51,
   "team": "Oregon State Beavers",
   "conf": "Pac-12 Conference",
   "confShort": "Pac-12",
   "w": 6,
   "l": 5,
   "rating": 1.93
  },
  {
   "rank": 52,
   "team": "Louisiana Ragin' Cajuns",
   "conf": "Sun Belt Conference",
   "confShort": "Sun Belt",
   "w": 9,
   "l": 3,
   "rating": 1.73
  },
  {
   "rank": 53,
   "team": "Clemson Tigers",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 8,
   "l": 4,
   "rating": 1.53
  },
  {
   "rank": 54,
   "team": "TCU Horned Frogs",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 5,
   "l": 7,
   "rating": 1.38
  },
  {
   "rank": 55,
   "team": "Toledo Rockets",
   "conf": "Mid-American Conference",
   "confShort": "MAC",
   "w": 10,
   "l": 2,
   "rating": 1.37
  },
  {
   "rank": 56,
   "team": "Fresno State Bulldogs",
   "conf": "Pac-12 Conference",
   "confShort": "Pac-12",
   "w": 6,
   "l": 5,
   "rating": 1.37
  },
  {
   "rank": 57,
   "team": "Air Force Falcons",
   "conf": "Mountain West Conference",
   "confShort": "Mountain West",
   "w": 9,
   "l": 3,
   "rating": 1.26
  },
  {
   "rank": 58,
   "team": "Kansas Jayhawks",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 4,
   "l": 8,
   "rating": 1.16
  },
  {
   "rank": 59,
   "team": "Florida Atlantic Owls",
   "conf": "American Conference",
   "confShort": "American",
   "w": 8,
   "l": 4,
   "rating": 1.09
  },
  {
   "rank": 60,
   "team": "Jacksonville State Gamecocks",
   "conf": "Conference USA",
   "confShort": "CUSA",
   "w": 9,
   "l": 3,
   "rating": 1.06
  },
  {
   "rank": 61,
   "team": "Iowa State Cyclones",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 6,
   "l": 6,
   "rating": 0.97
  },
  {
   "rank": 62,
   "team": "Western Michigan Broncos",
   "conf": "Mid-American Conference",
   "confShort": "MAC",
   "w": 8,
   "l": 4,
   "rating": 0.81
  },
  {
   "rank": 63,
   "team": "UConn Huskies",
   "conf": "FBS Independents",
   "confShort": "Independent",
   "w": 7,
   "l": 5,
   "rating": 0.69
  },
  {
   "rank": 64,
   "team": "Illinois Fighting Illini",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 6,
   "l": 6,
   "rating": 0.65
  },
  {
   "rank": 65,
   "team": "Army Black Knights",
   "conf": "American Conference",
   "confShort": "American",
   "w": 6,
   "l": 5,
   "rating": 0.55
  },
  {
   "rank": 66,
   "team": "Texas A&M Aggies",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 4,
   "l": 8,
   "rating": 0.45
  },
  {
   "rank": 67,
   "team": "UCF Knights",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 6,
   "l": 6,
   "rating": -0.08
  },
  {
   "rank": 68,
   "team": "Arizona State Sun Devils",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 6,
   "l": 6,
   "rating": -0.33
  },
  {
   "rank": 69,
   "team": "UNLV Rebels",
   "conf": "Mountain West Conference",
   "confShort": "Mountain West",
   "w": 8,
   "l": 4,
   "rating": -0.38
  },
  {
   "rank": 70,
   "team": "South Florida Bulls",
   "conf": "American Conference",
   "confShort": "American",
   "w": 7,
   "l": 5,
   "rating": -0.5
  },
  {
   "rank": 71,
   "team": "Cincinnati Bearcats",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 6,
   "l": 6,
   "rating": -0.86
  },
  {
   "rank": 72,
   "team": "Miami (OH) RedHawks",
   "conf": "Mid-American Conference",
   "confShort": "MAC",
   "w": 8,
   "l": 4,
   "rating": -0.86
  },
  {
   "rank": 73,
   "team": "Buffalo Bulls",
   "conf": "Mid-American Conference",
   "confShort": "MAC",
   "w": 9,
   "l": 3,
   "rating": -0.87
  },
  {
   "rank": 74,
   "team": "Arkansas Razorbacks",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 4,
   "l": 8,
   "rating": -0.91
  },
  {
   "rank": 75,
   "team": "Florida State Seminoles",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 5,
   "l": 7,
   "rating": -0.93
  },
  {
   "rank": 76,
   "team": "Pittsburgh Panthers",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 6,
   "l": 6,
   "rating": -1.02
  },
  {
   "rank": 77,
   "team": "Navy Midshipmen",
   "conf": "American Conference",
   "confShort": "American",
   "w": 5,
   "l": 6,
   "rating": -1.35
  },
  {
   "rank": 78,
   "team": "West Virginia Mountaineers",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 5,
   "l": 7,
   "rating": -1.41
  },
  {
   "rank": 79,
   "team": "Colorado Buffaloes",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 5,
   "l": 7,
   "rating": -1.48
  },
  {
   "rank": 80,
   "team": "Michigan Wolverines",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 6,
   "l": 6,
   "rating": -1.69
  },
  {
   "rank": 81,
   "team": "Georgia State Panthers",
   "conf": "Sun Belt Conference",
   "confShort": "Sun Belt",
   "w": 5,
   "l": 7,
   "rating": -1.74
  },
  {
   "rank": 82,
   "team": "Mississippi State Bulldogs",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 5,
   "l": 7,
   "rating": -1.8
  },
  {
   "rank": 83,
   "team": "Virginia Tech Hokies",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 6,
   "l": 6,
   "rating": -1.81
  },
  {
   "rank": 84,
   "team": "Ohio Bobcats",
   "conf": "Mid-American Conference",
   "confShort": "MAC",
   "w": 8,
   "l": 4,
   "rating": -1.92
  },
  {
   "rank": 85,
   "team": "Stanford Cardinal",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 7,
   "l": 5,
   "rating": -1.96
  },
  {
   "rank": 86,
   "team": "Delaware Blue Hens",
   "conf": "Conference USA",
   "confShort": "CUSA",
   "w": 6,
   "l": 6,
   "rating": -1.98
  },
  {
   "rank": 87,
   "team": "South Alabama Jaguars",
   "conf": "Sun Belt Conference",
   "confShort": "Sun Belt",
   "w": 7,
   "l": 5,
   "rating": -2.06
  },
  {
   "rank": 88,
   "team": "Kennesaw State Owls",
   "conf": "Conference USA",
   "confShort": "CUSA",
   "w": 6,
   "l": 6,
   "rating": -2.21
  },
  {
   "rank": 89,
   "team": "Syracuse Orange",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 5,
   "l": 7,
   "rating": -2.31
  },
  {
   "rank": 90,
   "team": "NC State Wolfpack",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 5,
   "l": 7,
   "rating": -2.59
  },
  {
   "rank": 91,
   "team": "Michigan State Spartans",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 4,
   "l": 8,
   "rating": -2.73
  },
  {
   "rank": 92,
   "team": "Minnesota Golden Gophers",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 6,
   "l": 6,
   "rating": -2.74
  },
  {
   "rank": 93,
   "team": "Utah State Aggies",
   "conf": "Pac-12 Conference",
   "confShort": "Pac-12",
   "w": 4,
   "l": 7,
   "rating": -2.93
  },
  {
   "rank": 94,
   "team": "Wyoming Cowboys",
   "conf": "Mountain West Conference",
   "confShort": "Mountain West",
   "w": 7,
   "l": 5,
   "rating": -2.93
  },
  {
   "rank": 95,
   "team": "Maryland Terrapins",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 4,
   "l": 8,
   "rating": -3.1
  },
  {
   "rank": 96,
   "team": "Kansas State Wildcats",
   "conf": "Big 12 Conference",
   "confShort": "Big 12",
   "w": 4,
   "l": 8,
   "rating": -3.11
  },
  {
   "rank": 97,
   "team": "San Diego State Aztecs",
   "conf": "Pac-12 Conference",
   "confShort": "Pac-12",
   "w": 6,
   "l": 6,
   "rating": -3.2
  },
  {
   "rank": 98,
   "team": "UAB Blazers",
   "conf": "American Conference",
   "confShort": "American",
   "w": 6,
   "l": 6,
   "rating": -3.24
  },
  {
   "rank": 99,
   "team": "Central Michigan Chippewas",
   "conf": "Mid-American Conference",
   "confShort": "MAC",
   "w": 6,
   "l": 6,
   "rating": -3.25
  },
  {
   "rank": 100,
   "team": "Vanderbilt Commodores",
   "conf": "Southeastern Conference",
   "confShort": "SEC",
   "w": 4,
   "l": 8,
   "rating": -3.26
  },
  {
   "rank": 101,
   "team": "Purdue Boilermakers",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 3,
   "l": 9,
   "rating": -3.27
  },
  {
   "rank": 102,
   "team": "Florida International Panthers",
   "conf": "Conference USA",
   "confShort": "CUSA",
   "w": 5,
   "l": 7,
   "rating": -3.37
  },
  {
   "rank": 103,
   "team": "Middle Tennessee Blue Raiders",
   "conf": "Conference USA",
   "confShort": "CUSA",
   "w": 7,
   "l": 5,
   "rating": -3.38
  },
  {
   "rank": 104,
   "team": "Nevada Wolf Pack",
   "conf": "Mountain West Conference",
   "confShort": "Mountain West",
   "w": 5,
   "l": 7,
   "rating": -3.56
  },
  {
   "rank": 105,
   "team": "East Carolina Pirates",
   "conf": "American Conference",
   "confShort": "American",
   "w": 7,
   "l": 5,
   "rating": -3.63
  },
  {
   "rank": 106,
   "team": "Boston College Eagles",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 5,
   "l": 7,
   "rating": -4.28
  },
  {
   "rank": 107,
   "team": "Tulane Green Wave",
   "conf": "American Conference",
   "confShort": "American",
   "w": 6,
   "l": 6,
   "rating": -4.62
  },
  {
   "rank": 108,
   "team": "App State Mountaineers",
   "conf": "Sun Belt Conference",
   "confShort": "Sun Belt",
   "w": 7,
   "l": 5,
   "rating": -4.65
  },
  {
   "rank": 109,
   "team": "Massachusetts Minutemen",
   "conf": "Mid-American Conference",
   "confShort": "MAC",
   "w": 6,
   "l": 6,
   "rating": -4.7
  },
  {
   "rank": 110,
   "team": "Coastal Carolina Chanticleers",
   "conf": "Sun Belt Conference",
   "confShort": "Sun Belt",
   "w": 4,
   "l": 8,
   "rating": -4.88
  },
  {
   "rank": 111,
   "team": "Arkansas State Red Wolves",
   "conf": "Sun Belt Conference",
   "confShort": "Sun Belt",
   "w": 5,
   "l": 7,
   "rating": -4.93
  },
  {
   "rank": 112,
   "team": "San Jos\u00e9 State Spartans",
   "conf": "Mountain West Conference",
   "confShort": "Mountain West",
   "w": 5,
   "l": 8,
   "rating": -5.09
  },
  {
   "rank": 113,
   "team": "Marshall Thundering Herd",
   "conf": "Sun Belt Conference",
   "confShort": "Sun Belt",
   "w": 7,
   "l": 5,
   "rating": -5.22
  },
  {
   "rank": 114,
   "team": "Georgia Tech Yellow Jackets",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 3,
   "l": 9,
   "rating": -5.51
  },
  {
   "rank": 115,
   "team": "Washington State Cougars",
   "conf": "Pac-12 Conference",
   "confShort": "Pac-12",
   "w": 3,
   "l": 9,
   "rating": -5.62
  },
  {
   "rank": 116,
   "team": "Western Kentucky Hilltoppers",
   "conf": "Conference USA",
   "confShort": "CUSA",
   "w": 4,
   "l": 8,
   "rating": -6.3
  },
  {
   "rank": 117,
   "team": "Temple Owls",
   "conf": "American Conference",
   "confShort": "American",
   "w": 3,
   "l": 9,
   "rating": -6.62
  },
  {
   "rank": 118,
   "team": "Rutgers Scarlet Knights",
   "conf": "Big Ten Conference",
   "confShort": "Big Ten",
   "w": 3,
   "l": 9,
   "rating": -6.74
  },
  {
   "rank": 119,
   "team": "California Golden Bears",
   "conf": "Atlantic Coast Conference",
   "confShort": "ACC",
   "w": 4,
   "l": 8,
   "rating": -6.84
  },
  {
   "rank": 120,
   "team": "Hawai'i Rainbow Warriors",
   "conf": "Mountain West Conference",
   "confShort": "Mountain West",
   "w": 3,
   "l": 8,
   "rating": -6.85
  },
  {
   "rank": 121,
   "team": "Missouri State Bears",
   "conf": "Conference USA",
   "confShort": "CUSA",
   "w": 4,
   "l": 8,
   "rating": -7.11
  },
  {
   "rank": 122,
   "team": "Rice Owls",
   "conf": "American Conference",
   "confShort": "American",
   "w": 2,
   "l": 10,
   "rating": -7.13
  },
  {
   "rank": 123,
   "team": "Eastern Michigan Eagles",
   "conf": "Mid-American Conference",
   "confShort": "MAC",
   "w": 5,
   "l": 7,
   "rating": -7.16
  },
  {
   "rank": 124,
   "team": "Southern Miss Golden Eagles",
   "conf": "Sun Belt Conference",
   "confShort": "Sun Belt",
   "w": 4,
   "l": 8,
   "rating": -7.44
  },
  {
   "rank": 125,
   "team": "Troy Trojans",
   "conf": "Sun Belt Conference",
   "confShort": "Sun Belt",
   "w": 4,
   "l": 8,
   "rating": -7.7
  },
  {
   "rank": 126,
   "team": "Bowling Green Falcons",
   "conf": "Mid-American Conference",
   "confShort": "MAC",
   "w": 3,
   "l": 9,
   "rating": -7.7
  },
  {
   "rank": 127,
   "team": "Colorado State Rams",
   "conf": "Pac-12 Conference",
   "confShort": "Pac-12",
   "w": 3,
   "l": 9,
   "rating": -8.13
  },
  {
   "rank": 128,
   "team": "Ball State Cardinals",
   "conf": "Mid-American Conference",
   "confShort": "MAC",
   "w": 3,
   "l": 9,
   "rating": -8.25
  },
  {
   "rank": 129,
   "team": "Old Dominion Monarchs",
   "conf": "Sun Belt Conference",
   "confShort": "Sun Belt",
   "w": 3,
   "l": 9,
   "rating": -8.52
  },
  {
   "rank": 130,
   "team": "New Mexico State Aggies",
   "conf": "Conference USA",
   "confShort": "CUSA",
   "w": 3,
   "l": 9,
   "rating": -8.76
  },
  {
   "rank": 131,
   "team": "Kent State Golden Flashes",
   "conf": "Mid-American Conference",
   "confShort": "MAC",
   "w": 3,
   "l": 9,
   "rating": -9.8
  },
  {
   "rank": 132,
   "team": "Charlotte 49ers",
   "conf": "American Conference",
   "confShort": "American",
   "w": 1,
   "l": 11,
   "rating": -10.5
  },
  {
   "rank": 133,
   "team": "Sam Houston Bearkats",
   "conf": "Conference USA",
   "confShort": "CUSA",
   "w": 1,
   "l": 11,
   "rating": -10.92
  },
  {
   "rank": 134,
   "team": "Akron Zips",
   "conf": "Mid-American Conference",
   "confShort": "MAC",
   "w": 2,
   "l": 10,
   "rating": -11.14
  },
  {
   "rank": 135,
   "team": "UL Monroe Warhawks",
   "conf": "Sun Belt Conference",
   "confShort": "Sun Belt",
   "w": 2,
   "l": 10,
   "rating": -11.45
  },
  {
   "rank": 136,
   "team": "Northern Illinois Huskies",
   "conf": "Mountain West Conference",
   "confShort": "Mountain West",
   "w": 1,
   "l": 11,
   "rating": -11.69
  },
  {
   "rank": 137,
   "team": "Sacramento State Hornets",
   "conf": "Mid-American Conference",
   "confShort": "MAC",
   "w": 2,
   "l": 9,
   "rating": -12.77
  },
  {
   "rank": 138,
   "team": "UTEP Miners",
   "conf": "Mountain West Conference",
   "confShort": "Mountain West",
   "w": 1,
   "l": 11,
   "rating": -13.49
  }
 ],
 "predictions": [
  {
   "conf": "Big 12",
   "date": "Fri, Dec 4",
   "site": "Arlington, TX (neutral)",
   "teams": [
    {
     "name": "Utah Utes",
     "record": "12-0",
     "rank": 4,
     "score": 34,
     "winProb": 57,
     "yds": 439
    },
    {
     "name": "Texas Tech Red Raiders",
     "record": "11-1",
     "rank": 10,
     "score": 32,
     "winProb": 43,
     "yds": 396
    }
   ]
  },
  {
   "conf": "SEC",
   "date": "Sat, Dec 5",
   "site": "Atlanta, GA (neutral)",
   "teams": [
    {
     "name": "Georgia Bulldogs",
     "record": "11-1",
     "rank": 1,
     "score": 28,
     "winProb": 61,
     "yds": 382
    },
    {
     "name": "Texas Longhorns",
     "record": "10-2",
     "rank": 8,
     "score": 23,
     "winProb": 39,
     "yds": 305
    }
   ]
  },
  {
   "conf": "Big Ten",
   "date": "Sat, Dec 5",
   "site": "Indianapolis, IN (neutral)",
   "teams": [
    {
     "name": "Indiana Hoosiers",
     "record": "10-2",
     "rank": 14,
     "score": 23,
     "winProb": 54,
     "yds": 350
    },
    {
     "name": "UCLA Bruins",
     "record": "10-2",
     "rank": 23,
     "score": 21,
     "winProb": 46,
     "yds": 345
    }
   ]
  },
  {
   "conf": "ACC",
   "date": "Sat, Dec 5",
   "site": "Charlotte, NC (neutral)",
   "teams": [
    {
     "name": "Miami Hurricanes",
     "record": "11-1",
     "rank": 3,
     "score": 34,
     "winProb": 51,
     "yds": 407
    },
    {
     "name": "Wake Forest Demon Deacons",
     "record": "11-1",
     "rank": 5,
     "score": 33,
     "winProb": 49,
     "yds": 395
    }
   ]
  },
  {
   "conf": "Pac-12",
   "date": "Fri, Dec 4",
   "site": "Boise, ID",
   "teams": [
    {
     "name": "San Diego State Aztecs",
     "record": "6-6",
     "rank": 97,
     "score": 23,
     "winProb": 17,
     "yds": 360
    },
    {
     "name": "Boise State Broncos",
     "record": "10-2",
     "rank": 19,
     "score": 38,
     "winProb": 83,
     "yds": 452
    }
   ]
  },
  {
   "conf": "Mountain West",
   "date": "Fri, Dec 4",
   "site": "Albuquerque, NM",
   "teams": [
    {
     "name": "New Mexico Lobos",
     "record": "10-2",
     "rank": 24,
     "score": 27,
     "winProb": 65,
     "yds": 323
    },
    {
     "name": "North Dakota State Bison",
     "record": "10-2",
     "rank": 37,
     "score": 21,
     "winProb": 35,
     "yds": 300
    }
   ]
  }
 ]
};

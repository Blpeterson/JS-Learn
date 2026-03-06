


const APIKEY = 123

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const SportsLeagues = Object.freeze({
  EPL: {
        name: "English Premier League", 
        id: 4328, 
        sport: "Soccer" },
  MLS: {
        name: "Major League Soccer", 
        id: 4346, 
        sport: "Soccer" },
  MLB: { 
        name: "Major League Baseball", 
        id: 4424, 
        sport: "Baseball" },
  NBA: { 
        name: "NBA", 
        id: 4387, 
        sport: "Basketball" },
  NHL: { 
        name: "NHL", 
        id: 4380, 
        sport: "Hockey" },
  NFL: { 
        name: "NFL", 
        id: 4391, 
        sport: "Football" },
  BOXING: { 
        name: "Boxing", 
        id: 4445, 
        sport: "Boxing" },
  UFC: { 
        name: "UFC", 
        id: 4443, 
        sport: "MMA" }
});
var newEvents



async function fetchAllUpcoming(){
  newEvents = []
  for (const key in SportsLeagues) {
    const league = SportsLeagues[key];
    
    console.log(`Fetching ${league.name}`);

    try {
      const response = await fetch(
        `https://www.thesportsdb.com/api/v1/json/${APIKEY}/eventsnextleague.php?id=${league.id}`
      );

      const data = await response.json();

      // Some leagues may return null
      if (data.events) {
        newEvents.push(...data.events);  // Append Events
      }

    } catch (err) {
      console.error(`Error fetching ${league.name}`, err);
    }

    await delay(500); // rate limit safety
  }
  console.log(newEvents)
  return newEvents;
}
//fetchAllUpcoming()




//        //Date Format 2014-10-10
// async function fetchFiveOnDay(){
//   newEvents = []
//   for (const key in SportsLeagues) {
//     const league = SportsLeagues[key];
    
//     console.log(`Fetching ${league.name}  ${league.id}`);

//     // try {
//     //   const response = await fetch(
//     //     `https://www.thesportsdb.com/api/v1/json/${APIKEY}/eventsday.php?d=2026-02-25&?l=${league.id}`
//     //   );
//     try {
//       const response = await fetch(
//         `https://www.thesportsdb.com/api/v1/json/${APIKEY}/eventsday.php?d=2026-02-28&?l=English_Premier_League`
//       );

//       const data = await response.json();

//       // Some leagues may return null
//       if (data.events) {
//         newEvents.push(...data.events);  // Append Events
//       }

//     } catch (err) {
//       console.error(`Error fetching ${league.name}`, err);
//     }

//     await delay(500); // rate limit safety
//   }
//   console.log(newEvents)
//   return newEvents;
// }
// //console.log(fetchFiveOnDay())


// function getNext14Days(startDate) {
//     const dates = [];

//     for (let i = 1; i <= 14; i++) {
//         const nextDate = new Date(startDate);   // clone the date
//         nextDate.setDate(startDate.getDate() + i);
//         dates.push(nextDate);
//     }

//     return dates;
// }

// // Example:
// const start = new Date("2026-02-26");
// const next14 = getNext14Days(start);

// //console.log(next14);
// fetch14days()

// async function fetch14days()
// {
//   var day
//   var count = 0
//   for (const date in next14)
//   {

//     console.log(date, '=================')
//     fetch(`https://www.thesportsdb.com/api/v1/json/123/eventsday.php?d=${date}&l=4328`)
//     .then(response => response.json())
//     .then(data => {
//       console.log('URL 1:');
//       console.log(data);
//     })
//     .catch(error => {
//       console.error("Error:", error);
//     });
//     // if (count + 8 > 30)
//     // {
//     //   //await delay(60000); // rate limit safety
//     //   //count = 0
//     // } 
//     // else 
//     // {
//     //   console.log("Fetching another day")
//     //   day.push(fetchFiveOnDay(date))
//     //   newEvents.push(day)
//     //   //count += 8
//     // }
//   }
//   //return newEvents

// }

//console.log(fetch14days())


// const url = `https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=4328`;
// const url2 = `https://www.thesportsdb.com/api/v1/json/123/eventsday.php?d=2026-03-02&l=4328`;

// fetch(url2)
//   .then(response => response.json())
//   .then(data => {
//     console.log('URL 1:');
//     console.log(data);
//   })
//   .catch(error => {
//     console.error("Error:", error);
//   });






//   console.log("+++++++++++++++++++++++\n++++++++++++++");
// fetch(url2)
//   .then(response => response.text())
//   .then(text => {
//     console.log('URL 2 1:');

//     console.log("Raw response:", text);
//   });
// fetch(url2)
//   .then(response => response.json())
//   .then(data => {
//     console.log('URL 2 2:');

//     console.log(data);
//   })
//   .catch(error => {
//     console.error("Error:", error);
//   });




        /*Schedule Day:
            Type: date Parameter: d
            Type: string Parameter (Optional): s
            Type: string Parameter (Optional): l
            Free Limit: 5 
            See the events on a specific day in the future, past or present.
            You can also add an optional filter for league ID. {dateEvent} {strSport} {strLeague}
            https://www.thesportsdb.com/api/v1/json/123/eventsday.php?d=2014-10-10
            https://www.thesportsdb.com/api/v1/json/123/eventsday.php?d=2014-10-10&s=Baseball
            https://www.thesportsdb.com/api/v1/json/123/eventsday.php?d=2014-10-10&l=MLB
*/


function getNext14Days(startDate) {
  const dates = [];

  for (let i = 1; i <= 14; i++) {
    const nextDate = new Date(startDate);
    nextDate.setDate(startDate.getDate() + i);
    dates.push(nextDate);
  }

  return dates;
}

function formatDate(date) {
  return date.toISOString().split("T")[0];
}

const start = new Date("2026-03-12");
const next14 = getNext14Days(start);

fetch14days();

async function fetch14days() {
  for (const date of next14) {

    const formatted = formatDate(date);
    console.log("Fetching:", formatted);

    try {
      const response = await fetch(
        `https://www.thesportsdb.com/api/v1/json/123/eventsday.php?d=${formatted}&l=4328`
      );

      const data = await response.json();

      if (!data.events) {
        console.log("No events that day.");
        continue;
      }

      console.log(data.events);

    } catch (error) {
      console.error("Error:", error);
    }
  }
}
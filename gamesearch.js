
const APIKEY = 123
async function searchEvent(who, when, season){
    //Pass "" for each blank

    var data
    
    console.log(`Fetching Data with Given Parameters`);
    var type = 0
    if (who != "") {
        type += 1
    }
    if (when != "") {
        type += 3
    }
    if (season != "") {
        type += 5
    }

    switch (type) {
        case 1:
            try {
                const response = await fetch(
                    `https://www.thesportsdb.com/api/v1/json/${APIKEY}/searchevents.php?e=${who}`
                );

                data = await response.json();
                console.log(data)

            } catch (err) {
            console.error(`Error fetching ${who}`, err);
            }
            break;
        case 3:
            try {
                const response = await fetch(
                    `https://www.thesportsdb.com/api/v1/json/${APIKEY}/searchevents.php?d=${when}`
                );

                data = await response.json();
                console.log(data)

            } catch (err) {
            console.error(`Error fetching ${when}`, err);
            }
            break;

        case 4:
            try {
                const response = await fetch(
                    `https://www.thesportsdb.com/api/v1/json/${APIKEY}/searchevents.php?e=${who}&d=${when}`
                );

                data = await response.json();
                console.log(data)

            } catch (err) {
            console.error(`Error fetching ${who} on ${when}`, err);
            }
            break;
        case 5:
            try {
                const response = await fetch(
                    `https://www.thesportsdb.com/api/v1/json/${APIKEY}/searchevents.php?s=${season}`
                );

                data = await response.json();
                console.log(data)

            } catch (err) {
            console.error(`Error fetching ${season}`, err);
            }
            break;

        case 6:
            try {
                const response = await fetch(
                    `https://www.thesportsdb.com/api/v1/json/${APIKEY}/searchevents.php?s=${season}&e=${who}`
                );

                data = await response.json();
                console.log(data)

            } catch (err) {
            console.error(`Error fetching ${season}`, err);
            }
            break;
        case 8:
            try {
                const response = await fetch(
                    `https://www.thesportsdb.com/api/v1/json/${APIKEY}/searchevents.php?s=${season}&d=${when}`
                );

                data = await response.json();
                console.log(data)

            } catch (err) {
            console.error(`Error fetching ${season}`, err);
            }
            break;

        case 9:
            try {
                const response = await fetch(
                    `https://www.thesportsdb.com/api/v1/json/${APIKEY}/searchevents.php?s=${season}&d=${when}&e=${who}`
                );

                data = await response.json();
                console.log(data)

            } catch (err) {
            console.error(`Error fetching ${season}`, err);
            }
            break;
        default:
            type = "Error"
            console.log("Error in search, try with better parameters")
            return null
    }
    return data
}
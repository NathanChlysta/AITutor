let sort = "Timestamp";
let levels;

/**
 * Filters the search, based on the input date.
 */
async function filterSearch() {

    // Removes what was there before
    $(".remove").remove();

    // Gets the date value input by the user.
    let date = $("#Date").val();

    let history;

    // If a date is input, then it gets everything in that date based on the sort
    // if there is no date, then just gets it form the sort
    if (date === "") {
        history = await getHistory(sort);
        console.log(sort);
    } else {
        history = await getHistoryDate(date, sort);
        console.log(sort);
    }

    history = JSON.parse(history).result;

    let levelMap = new Map();
    if (Array.isArray(levels)) {

        levels.forEach(levelObj => {

            levelMap.set(levelObj.levelid, levelObj.description);

        });
    } else {
        console.error("Levels not defined/invalid");
    }

    let tokensIn = 0;
    let tokensOut = 0;
    let totalTokens = 0;
    let totalCost = 0;

    // For each history item, adds it to the table
    history.forEach(hObj => {

        try {

            let responseObj = JSON.parse(hObj.outputData);

            let response = responseObj.result.message.choices[0].message.content
            let tokens = responseObj.result.message.usage.total_tokens;

            let loopCost = calculateCost(responseObj);

            totalCost += loopCost;
            tokensIn += responseObj.result.message.usage.prompt_tokens;
            totalTokens += tokens;

            $("#history").append(
                `<tr class="remove">
                        <th>${hObj.Timestamp}</th>
                        <th>${String(hObj.inputData)}</th>
                        <th>${convertGptToHTML(response)}</th>
                        <th>${levelMap.get(hObj.level)}</th>
                        <th>${tokens}</th>
                        <th>$${loopCost}</th>
                </tr>`
            );

        } catch (Exception) {
            console.log(Exception);
        }

    });

    tokensOut = totalTokens - tokensIn;

    $(".tokensIn").html(`<b>Tokens In: </b> ${tokensIn}`);
    $(".tokensOut").html(`<b>Tokens Out: </b> ${tokensOut}`);
    $(".totalCost").html(`<b>Total Cost: </b> ${totalCost}`);


}

/**
 * Defines the levels, then displays them later.
 */
async function defineLevels() {
    levels = JSON.parse(await getLevels());

    console.log(levels);

    levels.forEach(levelObj => {

        $("#LevelTable").append(
            `<tr>
            <th>${levelObj.levelid}</th>
            <th>${levelObj.description}</th>
            <th>${levelObj.prompt}</th>
            </tr>`
        );

    });
}


$(document).ready(function () {


    $("#Filter").click(filterSearch);

    // Add click event listeners to update the level variable
    $(".sort").on("click", ".dropdown-item", function (event) {
        event.preventDefault();
        sort = $(this).data("value"); // Update the level variable
        $("#dropdownMenuButtonHistory").text($(this).text()); // Update dropdown button text
        filterSearch();
    });

    defineLevels().then(() => {
        filterSearch();
    });

});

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

    let loopCounter = 0;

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

            

            console.log("APPENDING");
            $(".accordion").append(

                `
                <div class="accordion-item remove">
                    <h2 class="accordion-header accordion-flush" id="panelsStayOpen-heading${loopCounter}">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#panelsStayOpen-collapse${loopCounter}" aria-expanded="true" aria-controls="panelsStayOpen-collapse${loopCounter}">
                        <div class="container d-flex text-container align-items-center my-5 centered">
                            <span class="text-muted small"><b>Date: ${hObj.Timestamp}</b></span>
                            <span class="text-muted small"><b>${hObj.inputData.slice(0, 50) + "..."}</b></span>
                            <span class="text-muted small"><b>Cost: $${loopCost}</b></span>
                        </div>
                    </button>
                    </h2>
                    <div id="panelsStayOpen-collapse${loopCounter}" class="accordion-collapse collapse" aria-labelledby="panelsStayOpen-heading${loopCounter}">
                    <div class="accordion-body">
                            <table id="Table" class="table table-striped table-bordered font12">

                        <thead>
                        <tr>
                            <th>Timestamp</th>
                            <th>Request</th>
                            <th>Response</th> 
                            <th>Level</th>
                            <th>Tokens</th>
                            <th>Cost</th>
                        </tr>
                    </thead>
                    <tbody>
                        <th>${hObj.Timestamp}</th>
                        <th>${String(hObj.inputData)}</th>
                        <th>${formatChatGPTOutputToHTML(response)}</th>
                        <th>${levelMap.get(hObj.level)}</th>
                        <th>${tokens}</th>
                        <th>$${loopCost}</th>
                    </tbody>

                    </table>
                    </div>
                    </div>
                </div>

                `


            );

        } catch (Exception) {
            console.log(Exception);
        } finally {
            loopCounter++;
        }

    });

    tokensOut = totalTokens - tokensIn;

    $(".tokensIn").html(`<b>Tokens In: </b> ${tokensIn}`);
    $(".tokensOut").html(`<b>Tokens Out: </b> ${tokensOut}`);
    $(".totalCost").html(`<b>Total Cost: </b> $${totalCost.toFixed(10)}`);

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

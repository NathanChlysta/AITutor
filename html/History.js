let sort = "Timestamp";
let levels;

/**
 * Filters the search, based on the input date.
 */
async function filterSearch() {

    $(".remove").remove();

    let date = $("#Date").val();

    let history;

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

    history.forEach(hObj => {

        try {

            let responseObj = JSON.parse(hObj.outputData);

            let response = responseObj.result.message.choices[0].message.content
            let tokens = responseObj.result.message.usage.total_tokens;

            let loopCost = calculateCost(responseObj);


            $("#history").append(
                `<tr class="remove">
                        <th>${hObj.Timestamp}</th>
                        <th>${hObj.inputData}</th>
                        <th>${response}</th>
                        <th>${levelMap.get(hObj.level)}</th>
                        <th>${tokens}</th>
                        <th>$${loopCost}</th>
                </tr>`
            );

        } catch (Exception) {
            console.log(Exception);
        }

    });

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

let level = 0;
let totalTokens = 0;
let totalCost = 0.0;


/*
* Given the data that is returned, will parse out the tokens
* and calcualate and return the cost the entire query was made.
* Operates at a rate of:
* $2.50 per every 1 Million input tokens
* $5.00 per every 1 Million output tokens
*/
function calculateCost(data) {

    // Collects the tokens
    let total = data.result.message.usage.total_tokens;
    let input = data.result.message.usage.prompt_tokens;
    let output = total - input;

    // Calculates the rate
    let costInput = 2.50 / 1000000;
    let costOutput = 5.00 / 1000000;

    // Calculates cost
    let totalInputCost = costInput * input;
    let totalOutputCost = costOutput * output;

    let num = totalInputCost + totalOutputCost;
    // Returns total cost
    return Math.trunc(num * 1e9) / 1e9; // Multiply by 10^9, truncate, and divide
}


/*
* Displays the results. Will paste a loading circle onto the screen
* while it is thinking and getting the results from ChatGPT.
*/
async function printResults() {
    // Takes the input, then clears the input bar
    let input = $("#Input").val();
    $("#Input").val("");

    $("#spinner").removeClass("d-none"); // Show the spinner

    let response = await requestResponse(level, input);
    response = JSON.parse(response);

    $("#spinner").addClass("d-none"); // Show the spinner

    let responseContent = response.result.message.choices[0].message.content;

    let tokens = response.result.message.usage.total_tokens;

    totalTokens += tokens;

    totalCost += calculateCost(response);

    $("#TokenLabel").html(function(_, currentValue) {
        return `Total Tokens: ${totalTokens} ($${totalCost})`;
    });

    appendDelay(convertGptToHTML(responseContent), 0);

}

/**
 * Takes the response from Chat GPT and formats it so that it appears as crisp
 * HTML instead of whatever chatGPT is doing.
 * @param {String} ChatResposne 
 */
function convertGptToHTML(ChatResposne) {

    formattingString = ChatResposne;

    formattingString = alternateReplace(formattingString, "***", "<b><i>", "</i></b>");

    formattingString = alternateReplace(formattingString, "**", "<b>", "</b>");

    formattingString = alternateReplace(formattingString, "*", "<i>", "</i>");

    formattingString = alternateReplace(formattingString, "~~", "<del>", "</del>");

    formattingString = alternateReplace(formattingString, "`", "<code>", "</code>");

    return formattingString;

}

/**
 * Loops through a string, and replaces every part of the string with
 * different pieces, so that chatGPT can be formated into HMTL
 * @param {String} stringToSearch the string to search through
 * @param {String} initialReplace the initial replacement
 * @param {String} secondReplace the second replacement
 */
function alternateReplace(stringToSearch, stringToReplace, initialReplace, secondReplace) {

    newString = stringToSearch;

    noneFound = false;

    start = true;

    while(!noneFound) {
        
        index = newString.indexOf(stringToReplace);

        if (index === -1) {
            break;
        }

        if (start) {

            newString = newString.slice(0, index) + initialReplace + newString.slice(index + stringToReplace.length);

        } else {

            newString = newString.slice(0, index) + secondReplace + newString.slice(index + stringToReplace.length);

        }

        start = !start;

    }

    return newString;

}


/**
 * Prints out the string that is being responded to the user.
 * @param {String} toPrint the string to print out
 * @returns Nothing, returns when it is done and over with
 */
function appendDelay(toPrint, index) {

        if (index > toPrint.length) {
            return;
        }

        $(".output").html(toPrint.slice(0, index));
        setTimeout(appendDelay, 20, toPrint, ++index);

}

/*
* Adds the drop down levels so that the user knows what level they are at, and
* allows them to change what they are at.
*/
async function showLevels() {
    let levels = JSON.parse(await getLevels());

    levels.forEach(levelObj => {
        $(".expertise").append(
            `<li><a class="dropdown-item" href="#" data-value="${levelObj.levelid}">${levelObj.description}</a></li>`
        );
    });

    // Add click event listeners to update the level variable
    $(".expertise").on("click", ".dropdown-item", function (event) {
        event.preventDefault();
        level = parseInt($(this).data("value")); // Update the level variable
        $("#dropdownMenuButton").text($(this).text()); // Update dropdown button text
    });

   

}

/*
* When the document is ready, populate the drop down menu, and add
* the ability to show submit a question.
*/
$(document).ready(function() {

    showLevels();

    $("#Submit").click(printResults);

});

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
    let costInput = 0.15 / 1000000;
    let costOutput = 0.60 / 1000000;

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

    let userInput = `<div class="chat-container">
                        <div class="chat-bubble right">
                            ${formatChatGPTOutputToHTML(input)}
                        </div>
                    </div>
                    <div class="chat-container-response">
                        <div class="chat-bubble">`

    $('#Submit').prop('disabled', true);
    console.log("disabled");
    await appendDelay(formatChatGPTOutputToHTML(userInput + " " + responseContent), userInput.length);
    $('#Submit').prop('disabled', false);
    console.log("enabled");

}

/**
 * Function written by ChatGPT on how it formats itself.
 * @param {String} text 
 * @returns the formatted string.
 */
function formatChatGPTOutputToHTML(text) {
    // Replace **bold** with <b>bold</b>
    text = text.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    
    // Replace *italic* with <i>italic</i>
    text = text.replace(/\*(.+?)\*/g, '<i>$1</i>');
    
    // Replace `inline code` with <code>inline code</code>
    text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
    
    // Replace ### Heading with <h3>Heading</h3>
    text = text.replace(/###\s*(.+)/g, '<h6>$1</h6>');
    
    // Replace ## Heading with <h2>Heading</h2>
    text = text.replace(/##\s*(.+)/g, '<h5>$1</h5>');
    
    // Replace # Heading with <h1>Heading</h1>
    text = text.replace(/#\s*(.+)/g, '<h4>$1</h4>');
    
    // Replace unordered lists (- item) with <ul><li>item</li></ul>
    text = text.replace(/(?:^|\n)-\s*(.+)/g, '<ul><li>$1</li></ul>');
    // Merge consecutive <ul> tags into one
    text = text.replace(/<\/ul>\s*<ul>/g, '');

    // Replace ordered lists (1. item) with <ol><li>item</li></ol>
    text = text.replace(/(?:^|\n)\d+\.\s*(.+)/g, '<ol><li>$1</li></ol>');
    // Merge consecutive <ol> tags into one
    text = text.replace(/<\/ol>\s*<ol>/g, '');
    
    // Replace links [text](url) with <a href="url">text</a>
    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

    // Replace mathematical exponents like \( 2^{20} \) with 2<sup>20</sup>
    text = text.replace(/\\\((\d+)\^\{(\d+)\}\\\)/g, '$1<sup>$2</sup>');
    
    return text;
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

        $(".output").html(toPrint.slice(0, index) + "</div></div>");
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

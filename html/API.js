//curl  "https://ceclnx01.cec.miamioh.edu/~johnsok9/cse383/final/index.php/chatgpt?user_prompt=what+is+an+if+statementa&system_prompt=explain+this+as+if+the+question+was+for+a+beginning+computer+science+student+in+an+intro+to+programming+class+in+python?&uniqueid=belakji&auth=uigh8iW8"

var chatURL = "https://ceclnx01.cec.miamioh.edu/~johnsok9/cse383/final/index.php/chatgpt?uniqueid=belakji&auth=uigh8iW8&";
var phpURL = "./final.php"
// user_prompt=

/**
 * Makes the response to the chatGPT itermediate API. Returns the response string,
 * and logs the new information into log database.
 * @param {String} user_prompt 
 * @param {String} system_prompt 
 */
function requestResponse(level, user_prompt, system_prompt) {

    a=$.ajax({

        url: URL + "&system_prompt=" + system_prompt + "&user_prompt=" + user_prompt,
        method: "GET"

    }).done(function(data) {

        console.log(data)

    }).fail(function(error){

    });

}

/**
 * Logs the data into the system.
 * @param {String} input 
 * @param {String} output 
 */
function logData(level, input, output) {

    a=$.ajax({

        url: `final.php/addLog?level=${level}&userprompt=${input}&chatresponse=${output}`,
        method: "GET"

    }).done(function(data) {

        return data;

    }).fail(function(error){

        return error;

    });

}

var chatURL = "https://ceclnx01.cec.miamioh.edu/~johnsok9/cse383/final/index.php/chatgpt?uniqueid=belakji&auth=uigh8iW8&";
var phpURL = "./final.php"


// curl  "https://ceclnx01.cec.miamioh.edu/~johnsok9/cse383/final/index.php/chatgpt?user_prompt=what+is+an+if+statementa&system_prompt=explain+this+as+if+the+question+was+for+a+beginning+computer+science+student+in+an+intro+to+programming+class+in+python?&uniqueid=belakji&auth=uigh8iW8"


/**
 * Makes the response to the chatGPT itermediate API. Returns the response string,
 * and logs the new information into log database.
 * @param {String} user_prompt 
 * @param {String} system_prompt 
 */
function requestResponse(level, user_prompt, system_prompt) {

    a=$.ajax({

        url: `https://ceclnx01.cec.miamioh.edu/~johnsok9/cse383/final/index.php/chatgpt?user_prompt=${user_prompt}&system_prompt=${system_prompt}&uniqueid=belakji&auth=uigh8iW8`,
        method: "GET"

    }).done(function(data) {

        console.log("Success");

        console.log(data);

    }).fail(function(error){

        console.log("failure")

        return JSON.stringify(data);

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

        return JSON.stringify(data);

    }).fail(function(error){

        return JSON.stringify(error);

    });

}
var chatURL = "https://ceclnx01.cec.miamioh.edu/~johnsok9/cse383/final/index.php/chatgpt?uniqueid=belakji&auth=uigh8iW8&";
var phpURL = "./final.php"


// curl  "https://ceclnx01.cec.miamioh.edu/~johnsok9/cse383/final/index.php/chatgpt?user_prompt=what+is+an+if+statementa&system_prompt=explain+this+as+if+the+question+was+for+a+beginning+computer+science+student+in+an+intro+to+programming+class+in+python?&uniqueid=belakji&auth=uigh8iW8"

//auth: "uigh8iW8"

/**
 * Removes any escape characters
 * @param {String} input 
 * @returns 
 */
function escapeHTML(input) {
    return input
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

/**
 * Makes the response to the chatGPT itermediate API. Returns the response string,
 * and logs the new information into log database.
 * @param {int} level
 * @param {String} user 
 */
async function requestResponse(level, user) {

    let system = await getLevelPrompt(level);

    return new Promise(function(resolve, reject) {
        a=$.ajax({

            url: "https://ceclnx01.cec.miamioh.edu/~johnsok9/cse383/final/index.php/chatgpt",
            method: "POST",
            data: {uniqueid: "belakji", auth: "uigh8iW8", system_prompt: system, user_prompt: user}
        
        }).done(function(data) {

            let stringy = JSON.stringify(data);
                
            logData(level, escapeHTML(user), stringy, calculateCost(data));
                        
            resolve(stringy);
        
        }).fail(function(error){
        
            reject(error);
        
        });
    });
    
}


/**
 * Gets the level prompt based on the number
 * @param {int} level 
 */
function getLevelPrompt(level) {

    return new Promise(function(resolve, reject) {
        a=$.ajax({

            url: "final.php/getLevelPrompt",
            method: "POST",
            data: {level: level}
    
        }).done(function(data) {
    
            let system = data.result[0].prompt;
    
            resolve(system);
    
        }).fail(function(error){
    
            reject(error);
    
        });
    });

}


/**
 * Logs the data into the system.
 * @param {String} input 
 * @param {String} output 
 */
function logData(level, input, output, money) {

    a=$.ajax({

        url: "final.php/addLog",
        method: "POST",
        data: {level: level, userprompt: input, chatresponse: output, cost: money}

    }).done(function(data) {

        return JSON.stringify(data);

    }).fail(function(error){

        return JSON.stringify(error);

    });

}


/**
 * Gets the level prompt based on the number
 * @param {int} level 
 */
async function getLevels() {

    return new Promise(function(resolve, reject) {
        a=$.ajax({

            url: "final.php/getLevel",
            method: "POST",
            data: {}
    
        }).done(function(data) {
    
            resolve(JSON.stringify(data.result));
    
        }).fail(function(error){
    
            reject(JSON.stringify(error));
    
        });
    });

}

/**
 * Gets the history of all of the things input by the user.
 */
async function getHistory(Sort) {

    return new Promise(function(resolve, reject) {
        a=$.ajax({

            url: "final.php/getLogSummary",
            method: "POST",
            data: {sort: Sort}
    
        }).done(function(data) {

            console.log(data);
    
            resolve(JSON.stringify(data));
    
        }).fail(function(error){
    
            reject(JSON.stringify(error));
    
        });
    });

}

/**
 * Gets the history of all of the things input by the user.
 */
async function getHistoryDate(Date, Sort) {

    return new Promise(function(resolve, reject) {
        a=$.ajax({

            url: "final.php/getLog",
            method: "POST",
            data: {date: Date, numrecords: 50, sort: Sort}
    
        }).done(function(data) {
    
            resolve(JSON.stringify(data));
    
        }).fail(function(error){
    
            reject(JSON.stringify(error));
    
        });
    });

}
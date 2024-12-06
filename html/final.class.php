<?php 
class final_rest
{



/**
 * @api  /api/v1/setTemp/
 * @apiName setTemp
 * @apiDescription Add remote temperature measurement
 *
 * @apiParam {string} location
 * @apiParam {String} sensor
 * @apiParam {double} value
 *
 * @apiSuccess {Integer} status
 * @apiSuccess {string} message
 *
 * @apiSuccessExample Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *              "status":0,
 *              "message": ""
 *     }
 *
 * @apiError Invalid data types
 *
 * @apiErrorExample Error-Response:
 *     HTTP/1.1 200 OK
 *     {
 *              "status":1,
 *              "message":"Error Message"
 *     }
 * 35
 */ 
	public static function setTemp ($location, $sensor, $value)

	{
		if (!is_numeric($value)) {
			$retData["status"]=1;
			$retData["message"]="'$value' is not numeric";
		}
		else {
			try {
				EXEC_SQL("insert into temperature (location, sensor, value) values (?,?,?)",$location, $sensor, $value);
				$retData["status"]=0;
				$retData["message"]="insert of '$value' for location: '$location' and sensor '$sensor' accepted";
			}
			catch  (Exception $e) {
				$retData["status"]=1;
				$retData["message"]=$e->getMessage();
			}
		}

		return json_encode ($retData);
	}


/**
 * @api  /api/v1/getLevel/
 * @apiName getLevel
 * @apiDescription Return all level data from database
 *
 * @apiSuccess {Integer} status
 * @apiSuccess {string} message
 *
 * @apiSuccessExample Success-Response:
 *     HTTP/1.1 200 OK
 *   70  {
 *              "status":0,
 *              "message": ""
 *              "result": [
 *                { 
 *                  levelID: 1,
 *                  description: "",
 *                  prompt: ""
 *              ]
 *     }
 *
 * @apiError Invalid data types
 *
 * @apiErrorExample Error-Response:
 *     HTTP/1.1 200 OK
 *     {
 *              "status":1,
 *              "message":"Error Message"
 *     }
 *
 */
 // public static function getLevel () {
//		return json_encode ($retData);
//  }
public static function getLevel() { 				
	try {
		//EXEC_SQL("insert into temperature (location, sensor, value>
		$retData["result"]=GET_SQL("select * from level order by sortCode");
		$retData["status"]=0;
		$retData["message"]="select * from level order by sortCode";

	}
	catch  (Exception $e) {
		$retData["status"]=1;
		$retData["message"]=$e->getMessage();
	}

	return json_encode($retData);
}

/**
 * Gets the level description here.
 */
public static function getLevelPrompt($level) {
	try {

		// TODO
		$retData["result"]=GET_SQL("select prompt from level where levelid = '$level'");
		$retData["status"]=0;
		$retData["message"]="select prompt from level where levelid = '$level'";

	} catch (Exception $e) {

		$retData["status"] = 1;
		$retData["message"]=$e->getMessage();

	}

	return json_encode($retData);
}

/**
 * @api  /api/v1/addLog/
 * @apiName addLog
 * @apiDescription Add record to logfile
 *
 * @apiParam {string} level 100
 * @apiParam {String} systemPrompt
 * @apiParam {String} userPrompt
 * @apiParam {string} chatResponse
 * @apiParam {Integer} inputTokens
 * @apiParam {Integer} outputTokens
 *
 * @apiSuccess {Integer} status
 * @apiSuccess {string} message
 *
 * @apiSuccessExample Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *              "status":0,
 *              "message": ""
 *     }
 *
 * @apiError Invalid data types
 *
 * @apiErrorExample Error-Response:
 *     HTTP/1.1 200 OK
 *     {
 *              "status":1,
 *              "message":"Error Message"
 *     }
 *
 */
  public static function addLog ($level,  $userprompt, $chatresponse, $cost) {
	
	try {
	
		$now = new DateTime();
		$now->modify('-5 hours');
		$past = $now->format("Y-m-d H:i:s");

		$retData["result"] = EXEC_SQL("insert into log (inputData, outputData, level, cost, Timestamp) values (?,?,?,?,?)"
			, $userprompt, $chatresponse, $level, $cost, $past);
		$retData["status"] = 0;
		$retData["message"] = "insert into log (inputData, outputData) values (".$userprompt.", ". $chatresponse. ", ". $level .")";

	} catch (Exception $e) {

		$retData["status"] = 1;
		$retData["message"] = $e->getMessage();
	}

	return json_encode($retData);
  }
  

/**
 * @api  /api/v1/getLog/
 * @apiName getLog
 * @apiDescription Retrieve Log Records
 *
 * @apiParam {string} date
 * @apiParam {String} numRecords
 *
 * @apiSuccess {Integer} status 40
 * @apiSuccess {string} message
 *
 * @apiSuccessExample Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *              "status":0,
 *              "message": ""
 *              "result": [
 *                { 
 *                  timeStamp: "YYYY-MM-DD HH:MM:SS",
 *                  level: "",
 *                  systemPrompt: "",
 *                  userPrompt: "",
 *                  chatResponse: "",
 *                  inputTokens: 0,
 *                  outputTokens: 0
 *              ]
 *     }
 *
 * @apiError Invalid data types
 *
 * @apiErrorExample Error-Response:
 *     HTTP/1.1 200 OK
 *     {
 *              "status":1,
 *              "message":"Error Message"
 *     }
 *
 */
  public static function getLog($date, $numrecords, $sort) {
		
	try {
		$retData["result"] = GET_SQL("select * from log where DATE(Timestamp) = ? order by $sort DESC limit ?", $date, $numrecords);
		$retData["status"] = 0;
		$retData["message"] = "select * from log where DATE(TimeStamp) = $date ordery by $sort DESC limit $numrecords";
	
	} catch (Exception $e) {

		$retData["status"] = 1;
		$retData["message"]=$e->getMessage();

	}

	return json_encode ($retData);

		
  }


	public static function getLogSummary($sort) {  


		try {

			$retData["result"] = GET_SQL("select * from log order by $sort DESC");
			$retData["status"] = 0;
			$retData["message"] = "select * from log order by $sort DESC";

		} catch (Exception $e) {

			$retData["status"] = 1;
			$retData["message"] = $e->getMessage();

		}

		return json_encode($retData);

	}

}



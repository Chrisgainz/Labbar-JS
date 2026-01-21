(function (dbwebb) {
    "use strict";

    var ANSWER = null;

    console.log("Ready to begin.");


    /** ======================================================================
     * Lab 1 - statements
     *
     * Statements and expressions in JavaScript.
     *
     * Use MDN as your reference and base to solving the exercises.
     *
     */



    /** ----------------------------------------------------------------------
     * Section 1 . If, else if and else
     *
     */



    /**
     * Exercise 1.1 (1 points)
     */


    let card1 = 4;
    let card2 = 2;
    let card3 = 7;
    let card4 = 1;
    let card5 = 11;

    let result = card1 + card2 + card3 + card4 + card5
    ANSWER = result;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.1", ANSWER, true);

    /**
     * Exercise 1.2 (1 points)
     */

    let status = "";
    if (result <= 21) {
        status = "safe";
    } else {
        status = "busted";
    }


    ANSWER = status;
    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.2", ANSWER, false);

    /**
     * Exercise 1.3 (1 points)
     */


    let firstThreeCards = card1 + card2 + card3;

    if (firstThreeCards === 21) {
        status = "blackjack";
    }
    if (firstThreeCards < 21) {
        status = "safe";
    }
    if (firstThreeCards > 21) {
        status = "busted";
    }

    ANSWER = status;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.3", ANSWER, false);

    /**
     * Exercise 1.4 (2 points)
     */

    let dealer1 = 1;
    let dealer2 = 6;
    let dealer3 = 7;
    let dealerSum = dealer1 + dealer2 + dealer3;

    if (dealerSum < 17) {
        status = "pick";
    }
    else if (dealerSum >= 17 && dealerSum < 21) {
        status = "stop";
    }
    else if (dealerSum === 21) {
        status = "blackjack";
    }
    else {
        status = "busted";
    }

    ANSWER = status;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.4", ANSWER, false);

    /** ----------------------------------------------------------------------
     * Section 2 . Switch, case
     *
     */

    let myFruit = "plum";
    let message = "";

    switch (myFruit) {
        case "banana":
            message = "The banana is yellow.";
            break;
        case "apple":
            message = "The apple is green.";
            break
        case "kiwi":
            message = "The kiwi is green.";
            break;
        case "plum":
            message = "The plum is purple.";
            break;
    }
    /**
     * Exercise 2.1 (1 points)
     */


    ANSWER = message;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("2.1", ANSWER, false);

    /**
     * Exercise 2.2 (1 points).
     */

    myFruit = "pear"

    switch (myFruit) {
        case "banana":
            message = "The banana is yellow.";
            break;
        case "apple":
            message = "The apple is green.";
            break
        case "kiwi":
            message = "The kiwi is green.";
            break;
        case "plum":
            message = "The plum is purple.";
            break;
        default:
            message = "That is an unknown fruit.";
            break;
    }


    ANSWER = message;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("2.2", ANSWER, false);

    /** ----------------------------------------------------------------------
     * Section 3 . For loops
     *
     */



    /**
     * Exercise 3.1 (1 points)
     */
    let i = 481;

    for (let count = 0; count < 10; count++) {
        console.log(i);
        i = i + 6;
    }

    ANSWER = i;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("3.1", ANSWER, false);

    /**
     * Exercise 3.2 (1 points)
     */

    let subtraction = 0;

    for (subtraction = 551; subtraction > 471; subtraction = subtraction - 8) {
        console.log(subtraction);

    }






    ANSWER = subtraction;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("3.2", ANSWER, false);

    /**
     * Exercise 3.3 (3 points)
     */
    let num = 0;
    let daString = "";
    for (num = 22; num <= 45; num = num + 2) {
        if (daString !== "") {
            daString = daString + ",";
        }
        daString = daString + num;

        console.log(num);
    }

    ANSWER = daString;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("3.3", ANSWER, true);

    /** ----------------------------------------------------------------------
     * Section 4 . While loops
     *
     */




    /**
     * Exercise 4.1 (1 points)
     */

    let sum = 10;
    let steps = 0;

    while (sum < 481) {
        sum = sum + 6;
        steps = steps + 1;

        console.log(sum, steps,);
    }




    ANSWER = steps;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("4.1", ANSWER, false);

    /**
     * Exercise 4.2 (1 points)
     */

    let initSum = 551;
    let diffSteps = 0;

    while (initSum > 0) {
        initSum = initSum - 8;
        diffSteps = diffSteps + 1;
    }

    ANSWER = diffSteps;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("4.2", ANSWER, false);

    /**
     * Exercise 4.3 (3 points)
     */

    let itereration = 28;
    let thisResult = "";

    while (itereration <= 63) {
        if (itereration % 5 === 0 || itereration % 7 === 0) {
            if (thisResult !== "") {
                thisResult = thisResult + ",";
            }
            thisResult = thisResult + itereration;
        }
        itereration++;
    }
    console.log(thisResult);


    ANSWER = thisResult;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("4.3", ANSWER, false);


    console.log(dbwebb.exitWithSummary());
}(window.dbwebb));

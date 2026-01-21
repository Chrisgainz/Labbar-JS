(function (dbwebb) {
    "use strict";

    var ANSWER = "Replace this text with the variable holding the answer.";

    console.log("Ready to begin.");


    /** ======================================================================
     * Lab 2 - functions
     *
     * Practice to write functions.
     *
     */



    /** ----------------------------------------------------------------------
     * Section 1 . Basic functions
     *
     * Practice on basic functions.
     *
     */



    /**
     * Exercise 1.1 (1 points)
     */

    function sumRangeNumbers(low, high) {

        let sum = 0;
        for (let i = low; i <= high; i++) {
            sum = sum + i;
        }
        return sum;
    }

    console.log(sumRangeNumbers(22, 91));


    ANSWER = sumRangeNumbers(22, 91);

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.1", ANSWER, false);

    /**
     * Exercise 1.2 (1 points)
     */

    function fruitColor(fruit) {
        let color = "";
        if (fruit === "banana") {
            color = "yellow";
        }
        else if (fruit === "apple" || fruit === "kiwi") {
            color = "green";
        }
        else if (fruit === "plum") {
            color = "red";
        }
        else {
            color = "unknown color";
        }
        return color;
    }


    ANSWER = fruitColor("plum");

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.2", ANSWER, false);

    /**
     * Exercise 1.3 (1 points)
     */

    function printRange(rangeStart, rangeStop) {
        let output = "";
        for (let i = rangeStart; i <= rangeStop; i++) {
            output = output + i;
            if (i < rangeStop) {
                output = output + ",";
            }

        }
        return output;
    }

    ANSWER = printRange(25, 46);

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.3", ANSWER, false);

    /**
     * Exercise 1.4 (1 points)
     */

    function printRangeReversed(rangeStart, rangeStop) {
        let output = "";
        for (let i = rangeStart; i >= rangeStop; i--) {
            output = output + i;
            if (i > rangeStop) {
                output = output + ",";
            }

        }
        return output;
    }



    ANSWER = printRangeReversed(46, 25);

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.4", ANSWER, false);

    /**
     * Exercise 1.5 (1 points)
     */

    function printAnyRange(rangeStart, rangeStop) {
        let output = "";
        if (rangeStart < rangeStop) output = printRange(rangeStart, rangeStop);
        else if (rangeStart > rangeStop) output = printRangeReversed(rangeStart, rangeStop);
        else alert("Range start and stop cannot be the same.");
        return output;
    }





    ANSWER = printAnyRange(25, 46);

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.5", ANSWER, false);

    /**
     * Exercise 1.6 (1 points)
     */

    function stringRepeat(color, times) {
        let result = "";
        for (let i = 0; i < times; i++) {
            result = result + color;
        }
        return result;
    }



    ANSWER = stringRepeat("grey", 12);

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.6", ANSWER, false);

    /**
     * Exercise 1.7 (1 points)
     */

    function inRange(rangeStart, rangeStop, value) {

        if (value > rangeStart && value < rangeStop) {
            return true;
        }
        else {
            return false;
        }
    }



    ANSWER = inRange(131, 547, 434);

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.7", ANSWER, false);

    /**
     * Exercise 1.8 (1 points)
     */

    function inRange(rangeStart, rangeStop, value) {

        if (value > rangeStart && value < rangeStop) {
            return true;
        }
        else {
            return false;
        }
    }




    ANSWER = inRange(131, 547, 636);

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.8", ANSWER, false);

    /**
     * Exercise 1.9 (1 points)
     */

    function degreesToRadians(degrees) {
        let radians = degrees * (Math.PI / 180);
        return Math.round(radians * 10000) / 10000;
    }



    ANSWER = degreesToRadians(32);

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.9", ANSWER, false);

    /**
     * Exercise 1.10 (1 points)
     */

    function fizzBuzz(start, stop) {
        if (start >= stop) {
            return "Stopnumber must be higher than startnumber";
        }
        let output = "";
        for (let i = start; i <= stop; i++) {
            if (i > start) {
                output = output + ",";
            }
            if (i % 3 === 0 && i % 5 === 0) {
                output = output + "Fizz Buzz";
            }
            else if (i % 3 === 0) {
                output = output + "Fizz";
            }
            else if (i % 5 === 0) {
                output = output + "Buzz";
            }
            else {
                output = output + i;
            }

        }

        return output;

    }

    ANSWER = fizzBuzz(1, 30);

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.10", ANSWER, false);

    /** ----------------------------------------------------------------------
     * Section 2 . Extra assignments
     *
     * These questions are worth 3 points each. Solve them for extra points. In
     * this section, you could re-use your code from lab 1 in exercise 2.1 and
     * 2.2.
     *
     */

    function printSum(playerSum, dealerSum) {
        let presentedMessage = "";

        presentedMessage = "Player: " + playerSum + ", Dealer: " + dealerSum + ".";

        return presentedMessage;

    }


    /**
     * Exercise 2.1 (3 points)
     */



    ANSWER = printSum(17, 20);

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("2.1", ANSWER, false);

    /**
     * Exercise 2.2 (3 points)
     */



    ANSWER = "Replace this text with the variable holding the answer.";

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("2.2", ANSWER, false);

    /**
     * Exercise 2.3 (3 points)
     */



    ANSWER = "Replace this text with the variable holding the answer.";

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("2.3", ANSWER, false);


    console.log(dbwebb.exitWithSummary());
}(window.dbwebb));

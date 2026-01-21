(function (dbwebb) {
    "use strict";

    var ANSWER = "Replace this text with the variable holding the answer.";

    console.log("Ready to begin.");


    /** ======================================================================
     * Lab 3 - arrays
     *
     * Practise arrays. You might find useful help here:
     * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
     *
     */



    /** ----------------------------------------------------------------------
     * Section 1 . Arrays
     *
     * To copy an array use array.slice() to make a real copy, not a shallow one.
     *
     */



    /**
     * Exercise 1.1 (1 points)
     *
     * Create a variable `array2` holding an array with the words:
     * `[potato,carrot,onion,leek,cabbage]`. Return the element on position: `1`
     * in array2.
     *
     * Answer with the result.
     *
     * Write your code below and put the answer into the variable ANSWER.
     */

    let array2 = ["potato", "carrot", "onion", "leek", "cabbage"];

    console.log(array2);

    ANSWER = array2[1];

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.1", ANSWER, false);

    /**
     * Exercise 1.2 (1 points)
     *
     * Use the variable `array2`. Concatenate the first item and the last item as
     * a string. Separate the string with `-`.
     *
     * Answer with the result.
     *
     * Write your code below and put the answer into the variable ANSWER.
     */

    let concatItems = array2[0] + "-" + array2[4];

    console.log(concatItems);


    ANSWER = concatItems;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.2", ANSWER, false);

    /**
     * Exercise 1.3 (1 points)
     *
     * Create an array, `array1`, with the items `47,98,-13,0,-412,499,3,1200`.
     *
     * Merge the two arrays, `array1` and `array2`, into a third variable
     * `array3`.
     *
     * Answer with array3.
     *
     * Write your code below and put the answer into the variable ANSWER.
     */

    let array1 = [47, 98, -13, 0, -412, 499, 3, 1200];
    let array3 = array1.concat(array2);
    console.log(array3);


    ANSWER = array3;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.3", ANSWER, false);

    /**
     * Exercise 1.4 (1 points)
     *
     * Create a variable `array21` as a clone of `array2`.
     * Sort `array21`.
     * (Hint: http://stackoverflow.com/questions/3978492/javascript-fastest-way-to-duplicate-an-array-slice-vs-for-loop)
     *
     * Answer with the resulting array.
     *
     * Write your code below and put the answer into the variable ANSWER.
     */

    let array21 = array2.slice();
    array21.sort();


    ANSWER = array21;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.4", ANSWER, false);

    /**
     * Exercise 1.5 (1 points)
     */

    let array11 = array1.slice();
    array11.sort(function (a, b) { return a - b; });


    ANSWER = array11;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.5", ANSWER, false);

    /**
     * Exercise 1.6 (1 points)
     */

    let array22 = array2.map(arrayElement => arrayElement.toUpperCase());

    console.log(array22)

    ANSWER = array22;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.6", ANSWER, false);

    /**
     * Exercise 1.7 (1 points)
     */
    //

    let array12 = array1.filter(numbers => numbers > 0);
    let arrayWithNegativeNumbers = array1.filter(numbers => numbers < 0);

    console.log(array12, arrayWithNegativeNumbers);


    ANSWER = array12;

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.7", ANSWER, false);

    /**
     * Exercise 1.8 (1 points)
     */

    function arrayAverage(array1) {
        let sumOfItems = 0;

        for (let i = 0; i < array1.length; i++)

            sumOfItems = sumOfItems + array1[i];

        let averageSumOfArray = (sumOfItems / array1.length);

        return Math.round(averageSumOfArray);
    };

    console.log(arrayAverage(array1));

    ANSWER = arrayAverage(array1);

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("1.8", ANSWER, false);

    /** ----------------------------------------------------------------------
     * Section 2 . Modify arrays
     *
     * Learn how to modify arrays.
     *
     */



    /**
     * Exercise 2.1 (1 points)
     */

    function arrayItemSwapper(array1) {

        let myArray = array1.slice();

        let firstArrayElement = myArray.shift();
        let lastArrayElement = myArray.pop();

        myArray.unshift(lastArrayElement);
        myArray.push(firstArrayElement);

        return myArray;
    };

    console.log(arrayItemSwapper(array1));

    ANSWER = arrayItemSwapper(array1);

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("2.1", ANSWER, false);

    /**
     * Exercise 2.2 (1 points)
     */



    function arraySplicer() {

        let myArray = [1200, 98, -13, 0, -412, 499, 3, 47];

        myArray.splice(2, 2, false, false);

        return (myArray);

    };

    console.log(arraySplicer);


    ANSWER = arraySplicer();

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("2.2", ANSWER, false);

    /**
     * Exercise 2.3 (1 points)
     */

    function megaInserter() {

        let myArray = [1200, 98, false, false, -412, 499, 3, 47];

        myArray.splice(3, 2, "MEGA");

        return (myArray);
    }

    console.log(megaInserter());

    ANSWER = megaInserter();

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("2.3", ANSWER, false);

    /** ----------------------------------------------------------------------
     * Section 3 .  Arrays with loops
     *
     * Learn how to loop array elements
     *
     */


    /**
     * Exercise 3.1 (1 points)
     */

    function theConcatinator2() {

        let myArray2 = ["JavaScript", "JavaScript", "JavaScript", "JavaScript", "JavaScript",]

        let myString2 = "";

        for (let i = 0; i < myArray2.length; i++) {

            myString2 = myString2 + myArray2[i];

        }

        return (myString2);

    }

    console.log(theConcatinator2, "You have been concatinated! Hasta la vista baby!");

    ANSWER = theConcatinator2();

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("3.1", ANSWER, false);


    /**
     * Exercise 3.2 (3 points)
     */

    function listSearcher() {

        let myList = [1, 3, 5, 7, 9];
        let search = 5;

        for (let i = 0; i < myList.length; i++) {

            if (myList[i] === search) {
                return ("The number is in the array");
            };

        }

        return ("The number is not in the array")

    }

    ANSWER = listSearcher();

    // I will now test your answer - change false to true to get a hint.
    dbwebb.assert("3.2", ANSWER, false);


    console.log(dbwebb.exitWithSummary());
}(window.dbwebb));

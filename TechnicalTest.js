/**
 * Direction:
 * Find maximum number of words from given sentences.
 *
 * Expected:
 * 23
 */
const sentences = [
  'Mauris ultricies sed sapien eget malesuada. Suspendisse et aliquet odio, id ultrices erat. Praesent vehicula erat nulla. Aliquam a lorem urna. Donec.',
  'Duis at tellus et ex bibendum pellentesque sed in nibh. Sed aliquet, diam id mollis facilisis, massa metus accumsan elit, at mattis magna.',
  'Sed non nibh quam. Pellentesque eget ultrices diam. Aliquam diam justo, consectetur ac dui lobortis, vestibulum bibendum lorem. Sed porta pulvinar.',
];

function result(sentences) {
    // The approach is to iterate each char on each sentence
    // If the char is space so the number of words will increment by one
    let sum = 0, temp = 0; // sum is the maximum number of words, temp is the number of words for each sentences that will be resetted for each sentence
    for(let s of sentences){ // iterate element of sentences
        let newS = s.trim(); // in case there is spaces in the start or the end of each sentence
        for(let i = 0; i < newS.length; i++){ // iterate char for each sentence
            if(newS[i] == " ") temp++; // if the character is space, temp++
        }
        if(sum < temp) sum = temp; // if value sum is lower than temp, sum = temp
        temp = 0; // reset temp 
    }
    return sum + 1; // there will be 1 word more in last sentence
}

console.log(result(sentences));
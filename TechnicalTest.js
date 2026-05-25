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
    // we can count for the spaces first
    let sum = 0, temp = 0; // temp is for counting the spaces for each sentence, sum is for the max of spaces from all sentences
    for(let s of sentences){ // loop for all elements in sentences
        let newS = s.trim(); // in this data there is no spaces in the end or the start of the sentences. but for the best practice use trim
        for(let i = 0; i < s.length; i++){ // loop for all char in string
            if(s[i] == " ") temp++; // count spaces
        }
        if(sum < temp) sum = temp; // sum = temp if temp is greater than sum
        temp = 0; // reset temp for counting spaces for next sentence
    }
    return sum+1; // +1 because there will be 1 word more than the spaces
}

console.log(result(sentences));
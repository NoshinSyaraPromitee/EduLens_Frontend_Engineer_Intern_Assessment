// 'coping' and 'nearly' are here so they are not "fixed" into coding and nearby.
const KNOWN_WORDS = [
  'robot', 'robotics', 'exam', 'exams', 'finals', 'midterms', 'rejected', 'rejection',
  'programming', 'coding', 'coping', 'practice', 'marks', 'nearby', 'nearly',
]

// One wrong, missing or extra letter, or two swapped letters.
function isOneMistakeAway(word: string, known: string) {
  let start = 0
  while (start < word.length && word[start] === known[start]) start++
  let a = word.slice(start)
  let b = known.slice(start)
  while (a && b && a.at(-1) === b.at(-1)) {
    a = a.slice(0, -1)
    b = b.slice(0, -1)
  }
  return (a.length <= 1 && b.length <= 1) || (a.length === 2 && a === b[1] + b[0])
}

export const fixSpelling = (text: string) =>
  text.toLowerCase().replace(/[a-z]+/g, (word) => {
    if (KNOWN_WORDS.includes(word)) return word
    return KNOWN_WORDS.find((known) => isOneMistakeAway(word, known)) ?? word
  })

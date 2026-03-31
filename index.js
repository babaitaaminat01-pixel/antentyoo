// The student variable is a global variable to this file scope
const student = {
    name: "David",
    scores: [78, 63, 88, 39, 74]
}

function calculateAverageScore(studentScores) {
    // This scores variable is a local variable to the scope of this function.
    let scores = 0;

    // i++; i = i + 1
    for(let i = 0; i < studentScores.length; i++){
        scores = scores + studentScores[i]
    }

    return scores / studentScores.length

}

const averageScore = calculateAverageScore(student.scores)

function calculateGrade(averageScore) {
    if(averageScore >= 70) {
        return "A"
    } else if(averageScore >= 60) {
        return "B"
    } else if(averageScore >= 50) {
        return "C"
    } else if(averageScore >= 45) {
        return "D"
    } else if(averageScore >= 40) {
        return "E"
    } else if(averageScore < 40) {
        return "F"
    }
}

const grade = calculateGrade(averageScore);



console.log("Name: " + student.name)
console.log("Scores: " + student.scores.join(", "))
console.log("Average Score: " + averageScore)
console.log("Grade: " + grade)



// grade.js - grade for a score from 0 to 100
const studentScore = 100;
let grade;

if (studentScore >= 91 && studentScore <= 100) {
    grade = 'A';
} else if (studentScore >= 81 && studentScore <= 90) {
    grade = 'B';
} else if (studentScore >= 71 && studentScore <= 80) {
    grade = 'C';
} else if (studentScore >= 51 && studentScore <= 70) {
    grade = 'D';
} else if (studentScore >= 0 && studentScore <= 50) {
    grade = 'F';
}

const hasPassed = (studentScore >= 51 ? "passed" : "not passed");
switch (grade) {
    case 'A':
        console.log(`Excellent! you received range of maximum points: ${grade} and ${hasPassed}`);
        break;
    case 'B':
        console.log(`Good! you received: ${grade} and ${hasPassed}`);
        break;
    case 'C':
        console.log(`Low but its ok: ${grade} and ${hasPassed}`);
        break;
        case 'D':
            console.log(`You received low points: ${grade} and ${hasPassed}`);
            break;

            default:
                console.log(`You received low points: ${grade} and ${hasPassed}`);
}


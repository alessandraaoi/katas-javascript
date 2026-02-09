const exams = [
    {name: 'Yuyu Cabeza Crack', score: 5},
    {name: 'Maria Aranda Jimenez', score: 1},
    {name: 'Cristóbal Martínez Lorenzo', score: 6},
    {name: 'Mercedez Regrera Brito', score: 7},
    {name: 'Pamela Anderson', score: 3},
    {name: 'Enrique Perez Lijó', score: 6},
    {name: 'Pedro Benitez Pacheco', score: 8},
    {name: 'Ayumi Hamasaki', score: 4},
    {name: 'Robert Kiyosaki', score: 2},
    {name: 'Keanu Reeves', score: 10}
];

const total = exams.reduce((acc, exam) => {
    console.log(`Acumulaodr: ${acc}, Elemento actual: ${exam.score}`);
    return acc + exam.score;
}, 0 ); //Empezamos en 0
console.log("Total notas:", total);


const totalAprobados = exams.reduce((acc, exam) => {
    if (exam.score > 5) {
        return acc + exam.score;
    }
    return acc;
}, 0);
console.log("Total notas de examenes aprobados:", totalAprobados);


const media = exams.reduce((acc, exam) => {
    return acc + exam.score / exams.length;
}, 0);
console.log("La media de las notas de todos los examenes: ", media);

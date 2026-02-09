const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' }
];

let powerInput = prompt("Ingrese el poder del mutante que desea buscar:");


function findMutantByPower(mutants, power) {

  for (const mutant of mutants) {
    if (mutant.power === power) { 
      return mutant;
    } 
    return "No has ingresado ningun poder";
  }

return `Ningun mutante encontrado con el poder: ${power}`;}

const result = findMutantByPower(mutants, powerInput);
console.log(result);

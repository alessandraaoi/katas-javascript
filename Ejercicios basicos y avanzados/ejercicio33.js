const capitals = {
  Spain: 'Madrid',
  France: 'Paris',
  Italy: 'Rome',
  Germany: 'Berlin',
  Portugal: 'Lisbon',
  Poland: 'Warsaw',
  Greece: 'Athens',
  Austria: 'Vienna',
  Hungary: 'Budapest',
  Ireland: 'Dublin'
};

//Country es un String
function getCapital(country) {

    //Intentamos obtener la capital usando el nombre del país como clave
    const capital = capitals[country];

    //Comprobamos si la capital existe
  if (capital) {
    // Si existe (no es undefined), la devolvemos
    return `La capital de ${country} es ${capital}`;
  } else {
    //Si no existe, devolvemos el mensaje de error
    return `Lo siento, no tenemos información sobre la capital de ${country}`;
  }
}

console.log(getCapital("Spain"));

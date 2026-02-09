const starWarsMovies = [
  { title: 'A New Hope', releaseYear: 1977 },
  { title: 'The Empire Strikes Back', releaseYear: 1980 },
  { title: 'Return of the Jedi', releaseYear: 1983 },
  { title: 'The Phantom Menace', releaseYear: 1999 },
  { title: 'Attack of the Clones', releaseYear: 2002 },
  { title: 'Revenge of the Sith', releaseYear: 2005 },
  { title: 'The Force Awakens', releaseYear: 2015 },
  { title: 'The Last Jedi', releaseYear: 2017 },
  { title: 'The Rise of Skywalker', releaseYear: 2019 },
  { title: 'Rogue One', releaseYear: 2016 },
  { title: 'Solo', releaseYear: 2018 }
];

const moviesByDecade = {};

for (const movie of starWarsMovies) {
    //Calcular década
    // Dividir entre 10, redondear hacia abajo y multiplicar por 10
    const decade = Math.floor(movie.releaseYear / 10) * 10;
    
    //Verificar si la década ya existe en el objeto moviesByDecade
  if (!moviesByDecade[decade]) {
    //Si no existe, crear un array vacío para esa década
    moviesByDecade[decade] = [];
  }

  //Añadir la película al array de su década correspondiente
  moviesByDecade[decade].push(movie);

}

console.log(moviesByDecade);


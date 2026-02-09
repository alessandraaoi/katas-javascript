const users = [
  {
    name: "Alberto",
    favoritesSounds: {
      waves: { format: "mp3", volume: 50 },
      rain: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Antonio",
    favoritesSounds: {
      waves: { format: "mp3", volume: 30 },
      shower: { format: "ogg", volume: 55 },
      train: { format: "mp3", volume: 60 },
    },
  },
  {
    name: "Santiago",
    favoritesSounds: {
      shower: { format: "mp3", volume: 50 },
      train: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Laura",
    favoritesSounds: {
      waves: { format: "mp3", volume: 67 },
      wind: { format: "ogg", volume: 35 },
      firecamp: { format: "mp3", volume: 60 },
    },
  },
];

const arraySonidos = [];

const contador = {};

for (const user of users) {
    for (const sound in user.favoritesSounds) {
        arraySonidos.push(sound)

        for (const array of arraySonidos) {
            if (contador[array]) {
                //Si la fruta ya está en el objeto contador, sumar 1
                contador[array]++; 
            } else {
                //Si no está y es la primera vez que aparece, inicializar contador en 1
                contador[array] = 1;
            }
        }
    }
    
}


console.log(contador);





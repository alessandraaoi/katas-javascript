const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];
const input = document.querySelector('[data-function="toFilterStreamers"]');

//Capturamos lo que introduce el usuario, creamos un evento
input.addEventListener('input', (e) => {
    //pasamos a minuscula eñ input del usuario
    const textInput = e.target.value.toLowerCase();

    //pasamos a minuscula la propiedad name
    const filteredStreamers = streamers.filter(streamer => {
        const streamerLowerCase = streamer.name.toLowerCase();
        return streamerLowerCase.includes(textInput);
    });
})
console.log(filteredStreamers);

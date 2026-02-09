const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const adultos = ages.filter(age => age > 18);
console.log(adultos);



const ages2 = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const pares = ages2.filter(age2 => age2%2 === 0);
console.log(pares);



const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];
const streamers2 = streamers.filter(streamer => {
    return streamer.gameMorePlayed === 'League of Legends'});
console.log(streamers2);


const streamers1 = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];
const streamers3 = streamers1.filter(streamer => {
    return streamer.name.includes('u');
})
console.log(streamers3);


const streamers4 = streamers.filter(streamer => streamer.gameMorePlayed.includes("Legends"))
.map(streamer => {
    if(streamer.age > 35){
        return {...streamer, gameMorePlayed: streamer.gameMorePlayed.toUpperCase()};
    }
    return streamer;
})
console.log(streamers4);

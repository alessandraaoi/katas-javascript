const users = [
	{id: 1, name: 'Abel'},
	{id:2, name: 'Julia'},
	{id:3, name: 'Pedro'},
	{id:4, name: 'Amanda'}
];
const names = users.map(user => user.name);
console.log(names);



const users2 = [
	{id: 1, name: 'Abel'},
	{id:2, name: 'Julia'},
	{id:3, name: 'Pedro'},
	{id:4, name: 'Amanda'}
];
const names2 = users2.map(user2 => {
    return user2.name.startsWith('A') ? 'Anacleto' : user2.name;
});
console.log(names2);



const cities = [
	{isVisited:true, name: 'Tokyo'},
	{isVisited:false, name: 'Madagascar'},
	{isVisited:true, name: 'Amsterdam'},
	{isVisited:false, name: 'Seul'}
];
const citiesMap = cities.map(city => {
    if (city.isVisited) {
        return city.name + ": visitado";
    } else {
        return city.name;
    }
})
console.log(citiesMap);

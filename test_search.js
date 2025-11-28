
const mockServices = [
    {
        id: '1',
        name: 'Hans Zimmer (Pianist)',
        type: 'Pianist',
        location: 'Berlin',
    },
    {
        id: '2',
        name: 'Berlin Arts Studio',
        type: 'Accommodation',
        location: 'Berlin',
    },
    {
        id: '5',
        name: 'Ludwig van B.',
        type: 'Pianist',
        location: 'Vienna',
    }
];

const searchServices = (serviceType, location) => {
    return mockServices.filter(service => {
        const matchesType = !serviceType || service.type.toLowerCase().includes(serviceType.toLowerCase()) || service.name.toLowerCase().includes(serviceType.toLowerCase());
        const matchesLocation = !location || service.location.toLowerCase().includes(location.toLowerCase());
        return matchesType && matchesLocation;
    });
};

console.log("--- Test 1: Search for 'Pianist' ---");
const pianists = searchServices('Pianist', '');
console.log(pianists.map(s => s.name));

console.log("\n--- Test 2: Search for 'Berlin' ---");
const berlin = searchServices('', 'Berlin');
console.log(berlin.map(s => s.name));

console.log("\n--- Test 3: Search for 'Pianist' in 'Berlin' ---");
const pianistBerlin = searchServices('Pianist', 'Berlin');
console.log(pianistBerlin.map(s => s.name));

console.log("\n--- Test 4: Search for 'Accommodation' in 'Vienna' ---");
const accomVienna = searchServices('Accommodation', 'Vienna');
console.log(accomVienna.map(s => s.name));

console.log("\n--- Test 5: Search for 'Zimmer' (Name match) ---");
const zimmer = searchServices('Zimmer', '');
console.log(zimmer.map(s => s.name));

export const searchServices = async (serviceType, location) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const mockServices = [
        {
            id: '1',
            name: 'Hans Zimmer (Pianist)',
            type: 'Pianist',
            location: 'Berlin',
            image: 'https://images.unsplash.com/photo-1552422535-c45813c61732?w=800&q=80',
            rating: 4.9,
            description: 'World-renowned pianist available for exclusive sessions.',
            price: '€500/hour',
            repertoire: ['Interstellar Theme', 'Inception - Time', 'Lion King - Circle of Life', 'Gladiator - Now We Are Free']
        },
        {
            id: '2',
            name: 'Berlin Arts Studio',
            type: 'Accommodation',
            location: 'Berlin',
            image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&q=80',
            rating: 4.8,
            description: 'Luxury apartment with a grand piano, perfect for musicians.',
            price: '€150/night',
            images: [
                'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&q=80',
                'https://images.unsplash.com/photo-1522771753035-4a503562639d?w=800&q=80',
                'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80'
            ]
        },
        {
            id: '3',
            name: 'Clara Schumann',
            type: 'Pianist',
            location: 'Berlin',
            image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&q=80',
            rating: 4.7,
            description: 'Classical pianist specializing in romantic repertoire.',
            price: '€120/hour',
            repertoire: ['Schumann - Piano Concerto', 'Brahms - Intermezzo', 'Chopin - Ballade No. 1']
        },
        {
            id: '4',
            name: 'Kreuzberg Loft',
            type: 'Accommodation',
            location: 'Berlin',
            image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
            rating: 4.5,
            description: 'Spacious loft in the heart of Kreuzberg, inspiring atmosphere.',
            price: '€90/night',
            images: [
                'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
                'https://images.unsplash.com/photo-1505693416388-b034680c5006?w=800&q=80',
                'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80'
            ]
        },
        {
            id: '5',
            name: 'Ludwig van B.',
            type: 'Pianist',
            location: 'Vienna',
            image: 'https://images.unsplash.com/photo-1623945203360-153444933931?w=800&q=80',
            rating: 5.0,
            description: 'Experienced composer and pianist. Deaf but brilliant.',
            price: '€200/hour',
            repertoire: ['Moonlight Sonata', 'Fur Elise', 'Pathetique Sonata', 'Emperor Concerto']
        },
        {
            id: '6',
            name: 'Vienna Opera Suite',
            type: 'Accommodation',
            location: 'Vienna',
            image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
            rating: 4.9,
            description: 'Stay right next to the Opera House. Soundproof rooms.',
            price: '€250/night',
            images: [
                'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
                'https://images.unsplash.com/photo-1484154218962-a1c002085d2f?w=800&q=80',
                'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80'
            ]
        },
        {
            id: '7',
            name: 'Elena Vance',
            type: 'Coaching',
            location: 'London',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
            rating: 4.9,
            description: 'Performance coach helping artists overcome stage fright and reach peak potential.',
            price: '€100/hour'
        },
        {
            id: '8',
            name: 'Dr. Marcus Webb',
            type: 'Psychology',
            location: 'New York',
            image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=800&q=80',
            rating: 5.0,
            description: 'Specialized psychologist for creative minds. Navigate the pressures of the art world.',
            price: '€150/hour'
        }
    ];

    return mockServices.filter(service => {
        const matchesType = !serviceType || service.type.toLowerCase().includes(serviceType.toLowerCase()) || service.name.toLowerCase().includes(serviceType.toLowerCase());
        const matchesLocation = !location || service.location.toLowerCase().includes(location.toLowerCase());
        return matchesType && matchesLocation;
    });
};

export const getServiceById = async (id) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    const services = await searchServices('', ''); // Get all
    return services.find(s => s.id === id);
};

export const getAllServices = async () => {
    const services = await searchServices('', '');
    return services.map(s => ({ id: s.id }));
};

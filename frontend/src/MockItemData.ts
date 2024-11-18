interface Item {
    id: number;
    name: string;
    location: string;
    description: string;
    price?: number;
    image: string[];
    date: Date;
}

const mockDataListing: Item[] = [
    {
        id: 1,
        name: "Vintage Watch",
        location: "New York, USA",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut, error.",
        price: 150,
        image: [
            "https://picsum.photos/300?random=1",
            "https://picsum.photos/300?random=2",
            "https://picsum.photos/300?random=3",
        ],
        date: new Date("2024-11-10"),
    },
    {
        id: 2,
        name: "Antique Vase",
        location: "London, UK",
        description: "Exercitationem, vero. Asperiores fuga eveniet optio itaque reiciendis.",
        price: 100,
        image: [
            "https://picsum.photos/300?random=4",
            "https://picsum.photos/300?random=5",
            "https://picsum.photos/300?random=6",
        ],
        date: new Date("2024-11-12"),
    },
    {
        id: 3,
        name: "Handmade Painting",
        location: "Paris, France",
        description: "Molestiae nisi repellendus ipsum labore amet reprehenderit harum.",
        price: 200,
        image: [
            "https://picsum.photos/300?random=7",
            "https://picsum.photos/300?random=8",
            "https://picsum.photos/300?random=9",
        ],
        date: new Date("2024-11-15"),
    },
    {
        id: 4,
        name: "Gaming Console",
        location: "Tokyo, Japan",
        description: "Voluptates dicta, obcaecati velit nobis nemo cum sapiente.",
        price: 50,
        image: [
            "https://picsum.photos/300?random=10",
            "https://picsum.photos/300?random=11",
            "https://picsum.photos/300?random=12",
        ],
        date: new Date("2024-11-16"),
    },
    {
        id: 5,
        name: "Professional Camera",
        location: "Berlin, Germany",
        description: "Dolorum, quidem deleniti. Repellendus aspernatur aliquid eos labore.",
        price: 300,
        image: [
            "https://picsum.photos/300?random=13",
            "https://picsum.photos/300?random=14",
            "https://picsum.photos/300?random=15",
        ],
        date: new Date("2024-11-18"),
    },
    {
        id: 6,
        name: "Classic Guitar",
        location: "Los Angeles, USA",
        description: "Beautiful acoustic guitar, perfect for beginners and professionals.",
        price: 250,
        image: [
            "https://picsum.photos/300?random=16",
            "https://picsum.photos/300?random=17",
            "https://picsum.photos/300?random=18",
        ],
        date: new Date("2024-11-20"),
    },
    {
        id: 7,
        name: "Leather Jacket",
        location: "Milan, Italy",
        description: "Premium leather jacket, ideal for fashion-forward individuals.",
        price: 180,
        image: [
            "https://picsum.photos/300?random=19",
            "https://picsum.photos/300?random=20",
            "https://picsum.photos/300?random=21",
        ],
        date: new Date("2024-11-21"),
    },
    {
        id: 8,
        name: "Electric Scooter",
        location: "Berlin, Germany",
        description: "Eco-friendly electric scooter for fast urban commuting.",
        price: 400,
        image: [
            "https://picsum.photos/300?random=22",
            "https://picsum.photos/300?random=23",
            "https://picsum.photos/300?random=24",
        ],
        date: new Date("2024-11-22"),
    },
    {
        id: 9,
        name: "Smartphone",
        location: "Seoul, South Korea",
        description: "High-tech smartphone with all the latest features and specs.",
        price: 600,
        image: [
            "https://picsum.photos/300?random=25",
            "https://picsum.photos/300?random=26",
            "https://picsum.photos/300?random=27",
        ],
        date: new Date("2024-11-23"),
    },
    {
        id: 10,
        name: "Vintage Typewriter",
        location: "Paris, France",
        description: "A fully functional, retro typewriter in mint condition.",
        price: 120,
        image: [
            "https://picsum.photos/300?random=28",
            "https://picsum.photos/300?random=29",
            "https://picsum.photos/300?random=30",
        ],
        date: new Date("2024-11-24"),
    },
    {
        id: 11,
        name: "Antique Mirror",
        location: "Rome, Italy",
        description: "Gorgeous antique mirror with intricate designs, a true piece of art.",
        price: 250,
        image: [
            "https://picsum.photos/300?random=31",
            "https://picsum.photos/300?random=32",
            "https://picsum.photos/300?random=33",
        ],
        date: new Date("2024-11-25"),
    },
    {
        id: 12,
        name: "Smartwatch",
        location: "San Francisco, USA",
        description: "Latest model smartwatch with fitness tracking and notifications.",
        price: 180,
        image: [
            "https://picsum.photos/300?random=34",
            "https://picsum.photos/300?random=35",
            "https://picsum.photos/300?random=36",
        ],
        date: new Date("2024-11-26"),
    },
    {
        id: 13,
        name: "Luxury Handbag",
        location: "Paris, France",
        description: "Exclusive luxury handbag with timeless design.",
        price: 500,
        image: [
            "https://picsum.photos/300?random=37",
            "https://picsum.photos/300?random=38",
            "https://picsum.photos/300?random=39",
        ],
        date: new Date("2024-11-27"),
    },
    {
        id: 14,
        name: "Mountain Bike",
        location: "Denver, USA",
        description: "Durable mountain bike with top-of-the-line components.",
        price: 350,
        image: [
            "https://picsum.photos/300?random=40",
            "https://picsum.photos/300?random=41",
            "https://picsum.photos/300?random=42",
        ],
        date: new Date("2024-11-28"),
    },
    {
        id: 15,
        name: "Camping Tent",
        location: "Vancouver, Canada",
        description: "Spacious camping tent for outdoor adventures.",
        price: 150,
        image: [
            "https://picsum.photos/300?random=43",
            "https://picsum.photos/300?random=44",
            "https://picsum.photos/300?random=45",
        ],
        date: new Date("2024-11-29"),
    },
    {
        id: 16,
        name: "Electric Guitar",
        location: "Nashville, USA",
        description: "High-quality electric guitar, perfect for all types of music.",
        price: 500,
        image: [
            "https://picsum.photos/300?random=46",
            "https://picsum.photos/300?random=47",
            "https://picsum.photos/300?random=48",
        ],
        date: new Date("2024-11-30"),
    },
    {
        id: 17,
        name: "Designer Sneakers",
        location: "Tokyo, Japan",
        description: "Limited edition designer sneakers, both stylish and comfortable.",
        price: 220,
        image: [
            "https://picsum.photos/300?random=49",
            "https://picsum.photos/300?random=50",
            "https://picsum.photos/300?random=51",
        ],
        date: new Date("2024-12-01"),
    },
    {
        id: 18,
        name: "Smart Home Speaker",
        location: "Austin, USA",
        description: "Advanced smart speaker with voice assistant and great sound quality.",
        price: 130,
        image: [
            "https://picsum.photos/300?random=52",
            "https://picsum.photos/300?random=53",
            "https://picsum.photos/300?random=54",
        ],
        date: new Date("2024-12-02"),
    },
    {
        id: 19,
        name: "Kitchen Mixer",
        location: "Chicago, USA",
        description: "High-performance kitchen mixer for all your cooking needs.",
        price: 180,
        image: [
            "https://picsum.photos/300?random=55",
            "https://picsum.photos/300?random=55",
            "https://picsum.photos/300?random=55",
        ],
        date: new Date("2024-12-02")
    }
]


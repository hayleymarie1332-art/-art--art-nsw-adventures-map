// Everything Anywhere to Nowhere - Complete Places Database
const places = [
    {
        id: 1,
        name: "Giant storm drain tunnel",
        location: "Wollongong Scarborough beach",
        category: "explore",
        status: "saved",
        notes: "Urban exploration"
    },
    {
        id: 2,
        name: "Little Marley beach",
        location: "Royal National Park",
        category: "beach",
        status: "saved",
        notes: "Secluded beach"
    },
    {
        id: 3,
        name: "Viral la fruit cakes",
        location: "Sydney (berry bowl 360 forest road Huntsville)",
        category: "food",
        status: "visited",
        notes: "Didn't have them :( "
    },
    {
        id: 4,
        name: "Wattamola beach",
        location: "Royal National Park",
        category: "beach",
        status: "visited",
        notes: "Beautiful lagoon"
    },
    {
        id: 5,
        name: "Steam train zig zag railway",
        location: "Blue Mountains",
        category: "experience",
        status: "saved",
        notes: "Historic railway"
    },
    {
        id: 6,
        name: "Scenic World",
        location: "Katoomba",
        category: "experience",
        status: "saved",
        notes: "Steepest railway in the world?"
    },
    {
        id: 7,
        name: "Paddington Reservoir Gardens",
        location: "Paddington",
        category: "explore",
        status: "saved",
        notes: "Underground gardens"
    },
    {
        id: 8,
        name: "Lumen/White Rabbit Gallery",
        location: "Sydney",
        category: "culture",
        status: "saved",
        notes: "Art gallery"
    },
    {
        id: 9,
        name: "Sinki Design",
        location: "481 King Street Newtown, Sydney",
        category: "shop",
        status: "saved",
        notes: "Design store"
    },
    {
        id: 10,
        name: "Toboggan Hill Park",
        location: "16 Aquatic Cl, Nelson Bay NSW 2315",
        category: "fun",
        status: "saved",
        notes: "Tobogganing!"
    },
    {
        id: 11,
        name: "Hyper Karting",
        location: "Level 5 Car Park, 207 Park Rd S, Moore Park NSW 2021",
        category: "fun",
        status: "visited",
        notes: "Go karting"
    },
    {
        id: 12,
        name: "China Town Markets",
        location: "Sydney",
        category: "market",
        status: "saved",
        notes: "Night markets"
    },
    {
        id: 13,
        name: "Koko",
        location: "Hurstville",
        category: "food",
        status: "visited",
        notes: "Dessert/cafe"
    },
    {
        id: 14,
        name: "Coachwood Glen Reserve",
        location: "Blue Mountains",
        category: "walk",
        status: "saved",
        notes: "Short rainforest walk"
    },
    {
        id: 15,
        name: "Pigeon House Mountain (Didthul)",
        location: "Morton National Park, near Ulladulla",
        category: "hike",
        status: "saved",
        notes: "7km return, steep climb"
    },
    {
        id: 16,
        name: "Lyrebird Dell Walking Track",
        location: "Blue Mountains",
        category: "walk",
        status: "saved",
        notes: "Scenic walking track"
    },
    {
        id: 17,
        name: "Furber Steps",
        location: "Katoomba",
        category: "walk",
        status: "saved",
        notes: "Steep stair walk"
    },
    {
        id: 18,
        name: "Wattamola to Eagle Rock",
        location: "Royal National Park",
        category: "hike",
        status: "saved",
        notes: "Coastal hike"
    },
    {
        id: 19,
        name: "Wentworth Falls Track",
        location: "Blue Mountains",
        category: "hike",
        status: "visited",
        notes: "Multiple trail options"
    },
    {
        id: 20,
        name: "Grand High Tops",
        location: "Warrumbungles",
        category: "hike",
        status: "saved",
        notes: "14.5km, 7hrs"
    },
    {
        id: 21,
        name: "West Head Army Track",
        location: "Ku-ring-gai Chase NP",
        category: "walk",
        status: "saved",
        notes: "Bushwalk with history"
    },
    {
        id: 22,
        name: "Barrenjoey Lighthouse",
        location: "Palm Beach",
        category: "walk",
        status: "saved",
        notes: "Short but steep uphill"
    },
    {
        id: 23,
        name: "Grand Canyon Track",
        location: "Blackheath",
        category: "hike",
        status: "saved",
        notes: "3hr loop"
    },
    {
        id: 24,
        name: "Glowworm Tunnel",
        location: "Lithgow",
        category: "walk",
        status: "saved",
        notes: "Short hike from carpark - STILL NOT DONE"
    },
    {
        id: 25,
        name: "Mount Hay Road",
        location: "Blue Mountains",
        category: "drive",
        status: "saved",
        notes: "36km return, rough access"
    },
    {
        id: 26,
        name: "Belmore Falls",
        location: "Southern Highlands",
        category: "walk",
        status: "saved",
        notes: "Short walks to lookouts"
    },
    {
        id: 27,
        name: "Fairy Falls",
        location: "Lawson",
        category: "walk",
        status: "saved",
        notes: "Short bushwalk"
    },
    {
        id: 28,
        name: "Tomaree Head Summit Walk",
        location: "Shoal Bay",
        category: "hike",
        status: "saved",
        notes: "Hike to summit"
    },
    {
        id: 29,
        name: "Florabella Pass",
        location: "Blue Mountains",
        category: "hike",
        status: "saved",
        notes: "7hr bushwalk"
    },
    {
        id: 30,
        name: "River Cave Canyon",
        location: "Wollemi NP",
        category: "hike",
        status: "saved",
        notes: "3.9km return, adventure hike/canyon"
    },
    {
        id: 31,
        name: "Minyon Falls",
        location: "Nightcap NP",
        category: "hike",
        status: "saved",
        notes: "Hike options to base"
    },
    {
        id: 32,
        name: "Butterbox Trails",
        location: "Blue Mountains",
        category: "hike",
        status: "saved",
        notes: "Various hikes"
    },
    {
        id: 33,
        name: "Bridal Veil Falls",
        location: "Leura",
        category: "walk",
        status: "saved",
        notes: "Bushwalk"
    },
    {
        id: 34,
        name: "Leura Infinity Pool",
        location: "Blue Mountains",
        category: "hike",
        status: "saved",
        notes: "Via National Pass/Valley tracks"
    },
    {
        id: 35,
        name: "Bowtell Bridge",
        location: "New England",
        category: "drive",
        status: "saved",
        notes: "Historic bridge"
    },
    {
        id: 36,
        name: "Dr Mary Booth Lookout",
        location: "7 Waruda St, Kirribilli",
        category: "lookout",
        status: "saved",
        notes: "Harbour views"
    },
    {
        id: 37,
        name: "Sea Cliff Bridge",
        location: "Wollongong",
        category: "drive",
        status: "saved",
        notes: "Iconic coastal drive"
    },
    {
        id: 38,
        name: "Lincoln's Rock",
        location: "Blue Mountains",
        category: "lookout",
        status: "saved",
        notes: "Instagram famous"
    },
    {
        id: 39,
        name: "Old Glenbrook Tunnel",
        location: "Glenbrook",
        category: "explore",
        status: "visited",
        notes: "Abandoned tunnel"
    },
    {
        id: 40,
        name: "Balls Head Reserve",
        location: "Berry Bay",
        category: "lookout",
        status: "saved",
        notes: "Harbour views"
    },
    {
        id: 41,
        name: "Portal Lookout",
        location: "Blue Mountains",
        category: "lookout",
        status: "visited",
        notes: "Scenic views"
    },
    {
        id: 42,
        name: "The Rock Lookout",
        location: "Blue Mountains",
        category: "lookout",
        status: "visited",
        notes: "Great views"
    },
    {
        id: 43,
        name: "The Forgotten Bridge",
        location: "NSW",
        category: "explore",
        status: "saved",
        notes: "Hidden gem"
    },
    {
        id: 44,
        name: "Wolli Creek Tunnels/Pipes",
        location: "Sydney",
        category: "explore",
        status: "visited",
        notes: "Urban exploration"
    },
    {
        id: 45,
        name: "Old Grafton Road",
        location: "NSW",
        category: "drive",
        status: "saved",
        notes: "Historic road"
    },
    {
        id: 46,
        name: "Diamond Bay Cliff Walk",
        location: "Vaucluse",
        category: "walk",
        status: "saved",
        notes: "~500m, Entry via Ray St"
    },
    {
        id: 47,
        name: "Bellbird Hill Lookout",
        location: "Blue Mountains",
        category: "lookout",
        status: "saved",
        notes: "Valley views"
    },
    {
        id: 48,
        name: "Mount Banks Lookout",
        location: "Blue Mountains",
        category: "lookout",
        status: "saved",
        notes: "Mountain views"
    },
    {
        id: 49,
        name: "Milk Beach Lookout",
        location: "Sydney",
        category: "lookout",
        status: "saved",
        notes: "Harbour beach view"
    },
    {
        id: 50,
        name: "Mount Tomah Botanic Gardens",
        location: "Blue Mountains",
        category: "lookout",
        status: "saved",
        notes: "Garden views"
    },
    {
        id: 51,
        name: "Fingal Head Lookout",
        location: "NSW Coast",
        category: "lookout",
        status: "saved",
        notes: "Coastal views"
    },
    {
        id: 52,
        name: "Bradleys Head Lookout",
        location: "Mosman",
        category: "lookout",
        status: "saved",
        notes: "Bridge views"
    },
    {
        id: 53,
        name: "Govetts Leap Lookout",
        location: "Blackheath",
        category: "lookout",
        status: "saved",
        notes: "Waterfall views"
    },
    {
        id: 54,
        name: "Echo Point Lookout",
        location: "Katoomba",
        category: "lookout",
        status: "saved",
        notes: "Three Sisters view"
    },
    {
        id: 55,
        name: "Hawkesbury Lookout",
        location: "Blue Mountains",
        category: "lookout",
        status: "visited",
        notes: "River views"
    },
    {
        id: 56,
        name: "Wynnes Rocks Lookout",
        location: "Blue Mountains",
        category: "lookout",
        status: "saved",
        notes: "Scenic views"
    },
    {
        id: 57,
        name: "Ellenborough Falls",
        location: "NSW",
        category: "lookout",
        status: "saved",
        notes: "Waterfall"
    },
    {
        id: 58,
        name: "Hanging Rock",
        location: "Blackheath",
        category: "hike",
        status: "saved",
        notes: "2.5hrs, 10km"
    },
    {
        id: 59,
        name: "Katoomba Airfields",
        location: "Meadlow Bath",
        category: "abandoned",
        status: "visited",
        notes: "Abandoned airstrip"
    },
    {
        id: 60,
        name: "Retro Servo",
        location: "Newcastle",
        category: "abandoned",
        status: "saved",
        notes: "Old service station"
    },
    {
        id: 61,
        name: "1920's Theatre",
        location: "Homebush",
        category: "abandoned",
        status: "saved",
        notes: "Historic theatre"
    },
    {
        id: 62,
        name: "Anzol Paint Factory",
        location: "Mortlake",
        category: "abandoned",
        status: "saved",
        notes: "Industrial ruins"
    },
    {
        id: 63,
        name: "Malabar Battery",
        location: "Malabar National Park",
        category: "abandoned",
        status: "saved",
        notes: "WWII ruins"
    },
    {
        id: 64,
        name: "Rachel Forster Hospital",
        location: "Redfern",
        category: "abandoned",
        status: "saved",
        notes: "Abandoned hospital"
    },
    {
        id: 65,
        name: "Tooth and Co Brewing",
        location: "Mittagong",
        category: "abandoned",
        status: "saved",
        notes: "Old brewery"
    },
    {
        id: 66,
        name: "Dunlop/Slazenger Factory",
        location: "Alexandria",
        category: "abandoned",
        status: "saved",
        notes: "Industrial site"
    },
    {
        id: 67,
        name: "Loftus Tram Shed",
        location: "Loftus",
        category: "abandoned",
        status: "saved",
        notes: "Tram depot ruins"
    },
    {
        id: 68,
        name: "Campbelltown Abandoned Mall",
        location: "32 Queen St, Campbelltown",
        category: "abandoned",
        status: "saved",
        notes: "Dead mall"
    },
    {
        id: 69,
        name: "Newtown Tram Depot",
        location: "2-4 Angel St, Newtown",
        category: "abandoned",
        status: "saved",
        notes: "Historic depot"
    },
    {
        id: 70,
        name: "Annandale Tram Depot",
        location: "1-13 Parramatta Rd, Annandale",
        category: "abandoned",
        status: "saved",
        notes: "Historic depot"
    },
    {
        id: 71,
        name: "Prospect Quarry",
        location: "Prospect",
        category: "abandoned",
        status: "saved",
        notes: "Old quarry"
    },
    {
        id: 72,
        name: "Bankstown WWII Bunker",
        location: "Bankstown",
        category: "abandoned",
        status: "saved",
        notes: "Military bunker"
    },
    {
        id: 73,
        name: "St James Station Tunnels",
        location: "Sydney CBD",
        category: "abandoned",
        status: "saved",
        notes: "Hidden tunnels"
    },
    {
        id: 74,
        name: "Former Great Western Road Buildings",
        location: "NSW",
        category: "abandoned",
        status: "saved",
        notes: "Historic ruins"
    },
    {
        id: 75,
        name: "Abandoned Zoo Estate",
        location: "Mulgoa",
        category: "abandoned",
        status: "saved",
        notes: "Old zoo site"
    },
    {
        id: 76,
        name: "Old Bringelly Road Homestead",
        location: "Bringelly",
        category: "abandoned",
        status: "saved",
        notes: "Homestead ruins"
    },
    {
        id: 77,
        name: "Wallacia Railway Bridge",
        location: "Wallacia",
        category: "abandoned",
        status: "saved",
        notes: "Abandoned bridge"
    },
    {
        id: 78,
        name: "Hawkesbury River Wharf",
        location: "Hawkesbury",
        category: "abandoned",
        status: "saved",
        notes: "Old wharf"
    },
    {
        id: 79,
        name: "Emu Plains Coal Mine",
        location: "Emu Plains",
        category: "abandoned",
        status: "saved",
        notes: "Mine ruins"
    },
    {
        id: 80,
        name: "Silverwater Power Station",
        location: "Silverwater",
        category: "abandoned",
        status: "saved",
        notes: "Industrial ruins"
    },
    {
        id: 81,
        name: "Darling Harbour Railway Tunnel",
        location: "Sydney",
        category: "abandoned",
        status: "saved",
        notes: "Hidden tunnel"
    },
    {
        id: 82,
        name: "Katoomba Orphanage",
        location: "106 Katoomba St",
        category: "abandoned",
        status: "visited",
        notes: "Be careful of homeless"
    },
    {
        id: 83,
        name: "Z.I.A Kitchen",
        location: "62 Canarys Rd, Roselands",
        category: "food",
        status: "saved",
        notes: "Cafe"
    },
    {
        id: 84,
        name: "Calvin's Crepes",
        location: "408 Burwood Rd, Belmore",
        category: "food",
        status: "saved",
        notes: "Crepes"
    },
    {
        id: 85,
        name: "San Sebastian Cheesecake Truck",
        location: "Sydney",
        category: "food",
        status: "saved",
        notes: "Food truck"
    },
    {
        id: 86,
        name: "Downtown Brooklyn",
        location: "1/269 High St, Penrith",
        category: "food",
        status: "visited",
        notes: "American food"
    },
    {
        id: 87,
        name: "Mochi Ice Cream",
        location: "Canley Heights",
        category: "food",
        status: "saved",
        notes: "Dessert"
    },
    {
        id: 88,
        name: "Harry's House",
        location: "248 Canley Vale Rd, Canley Heights",
        category: "food",
        status: "saved",
        notes: "Cafe"
    },
    {
        id: 89,
        name: "ESC Gaming/The Gallery",
        location: "Shop 5/445 Victoria Ave, Chatswood",
        category: "experience",
        status: "saved",
        notes: "Gaming cafe"
    },
    {
        id: 90,
        name: "Butter Boy Bake",
        location: "Shop 9/74-78 The Corso, Manly",
        category: "food",
        status: "saved",
        notes: "Bakery"
    },
    {
        id: 91,
        name: "MYKIKI",
        location: "1/411 Bourke St, Surry Hills",
        category: "food",
        status: "saved",
        notes: "Dessert"
    },
    {
        id: 92,
        name: "Mr Potato",
        location: "159 King St, Newtown",
        category: "food",
        status: "saved",
        notes: "Loaded potatoes"
    },
    {
        id: 93,
        name: "Uncle Tetsu",
        location: "501 George St, Sydney",
        category: "food",
        status: "saved",
        notes: "Japanese cheesecake"
    },
    {
        id: 94,
        name: "Poof Doof",
        location: "Sydney",
        category: "nightlife",
        status: "saved",
        notes: "Club"
    },
    {
        id: 95,
        name: "The Flower Shop Speakeasy",
        location: "Penrith",
        category: "nightlife",
        status: "visited",
        notes: "Hidden bar"
    },
    {
        id: 96,
        name: "United Sydney",
        location: "Level 4, 400 Barangaroo Avenue",
        category: "nightlife",
        status: "saved",
        notes: "Rooftop"
    },
    {
        id: 97,
        name: "Saga Bar",
        location: "Sydney",
        category: "nightlife",
        status: "saved",
        notes: "Cocktail bar"
    },
    {
        id: 98,
        name: "Rooftop Bar",
        location: "Penrith",
        category: "nightlife",
        status: "visited",
        notes: "Drinks with views"
    },
    {
        id: 99,
        name: "Cult Camera",
        location: "Newtown",
        category: "shop",
        status: "saved",
        notes: "Camera shop"
    },
    {
        id: 100,
        name: "Jacob's Ladder",
        location: "Ben Lomond, Tasmania",
        category: "hike",
        status: "saved",
        notes: "Steep climb"
    },
    {
        id: 101,
        name: "Yesign Chocolate Gallery",
        location: "Docklands, Victoria",
        category: "food",
        status: "saved",
        notes: "Chocolate"
    },
    {
        id: 102,
        name: "Aqua Karting",
        location: "TBD",
        category: "experience",
        status: "saved",
        notes: "On water go-karts!"
    },
    {
        id: 103,
        name: "Adults Night Playground",
        location: "TBD",
        category: "experience",
        status: "saved",
        notes: "Fun night out"
    },
    {
        id: 104,
        name: "Santorini",
        location: "Greece",
        category: "travel",
        status: "saved",
        notes: "Dream destination"
    },
    {
        id: 105,
        name: "Gili Trawangan",
        location: "Lombok, Indonesia",
        category: "travel",
        status: "saved",
        notes: "Island paradise"
    },
    {
        id: 106,
        name: "Elie Chain Walk",
        location: "Fife, Scotland",
        category: "hike",
        status: "saved",
        notes: "Coastal chain walk"
    },
    {
        id: 107,
        name: "Scotland",
        location: "UK",
        category: "travel",
        status: "saved",
        notes: "Highlands & more"
    }
];

// Category labels and icons
const categoryConfig = {
    hike: { label: 'Hike', icon: '🥾', color: '#8338ec' },
    walk: { label: 'Walk', icon: '🚶', color: '#4ade80' },
    lookout: { label: 'Lookout', icon: '👀', color: '#ffbe0b' },
    abandoned: { label: 'Abandoned', icon: '🏚️', color: '#6b7280' },
    food: { label: 'Food', icon: '🍽️', color: '#f472b6' },
    drive: { label: 'Drive', icon: '🚗', color: '#60a5fa' },
    experience: { label: 'Experience', icon: '✨', color: '#a78bfa' },
    nightlife: { label: 'Nightlife', icon: '🍸', color: '#ff006e' },
    travel: { label: 'Travel', icon: '✈️', color: '#2dd4bf' },
    beach: { label: 'Beach', icon: '🏖️', color: '#22d3ee' },
    explore: { label: 'Explore', icon: '🔍', color: '#fb923c' },
    fun: { label: 'Fun', icon: '🎉', color: '#e879f9' },
    shop: { label: 'Shop', icon: '🛍️', color: '#a3e635' },
    culture: { label: 'Culture', icon: '🎨', color: '#c084fc' },
    market: { label: 'Market', icon: '🛒', color: '#facc15' }
};

// Helper functions
function getPlacesByCategory(category) {
    if (category === 'all') return places;
    return places.filter(place => place.category === category);
}

function searchPlaces(query) {
    const lowerQuery = query.toLowerCase();
    return places.filter(place => 
        place.name.toLowerCase().includes(lowerQuery) ||
        place.location.toLowerCase().includes(lowerQuery) ||
        place.notes.toLowerCase().includes(lowerQuery) ||
        place.category.toLowerCase().includes(lowerQuery)
    );
}

function getVisitedCount() {
    return places.filter(p => p.status === 'visited').length;
}

function getSavedCount() {
    return places.filter(p => p.status === 'saved').length;
}

function getCategoryCount(category) {
    return places.filter(p => p.category === category).length;
}

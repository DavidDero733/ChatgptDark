
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BadgeCheck,
  BookOpen,
  Check,
  Compass,
  Eye,
  Heart,
  Map,
  Moon,
  Search,
  Sparkles,
  Star,
  Sun,
  Trophy,
  Users,
  X
} from "lucide-react";

const town = {
  day: {
    label: "Day Side",
    greeting: "Follow the sunlight.",
    subtitle: "Warm streets, friendly shops, peaceful corners, festivals, gardens, and places that feel safe.",
    featured: "Sunwell Plaza",
    categories: ["All", "Landmark", "Food", "Nature", "Shop", "Culture", "Cozy"],
    locations: [
      {
        id: "sunwell-plaza",
        name: "Sunwell Plaza",
        category: "Landmark",
        vibe: "Cozy",
        rating: 4.9,
        hours: "6:00 AM - 8:00 PM",
        icon: "☀️",
        x: 50,
        y: 43,
        description: "The golden heart of town, filled with flowers, fountain music, sun-warmed benches, and friendly street carts.",
        details: "Sunwell Plaza is where the town feels most alive. Painters sell tiny watercolor postcards, musicians play soft brass songs, and the central fountain glows when the sun hits it just right.",
        tip: "Visit at noon for the fountain glow, or around 5 PM for the flower cart parade.",
        lore: "The plaza was built around the first stone of Twinlight Town. People say it remembers every promise ever made there."
      },
      {
        id: "honeybrick-cafe",
        name: "Honeybrick Café",
        category: "Food",
        vibe: "Warm",
        rating: 4.8,
        hours: "7:00 AM - 6:00 PM",
        icon: "☕",
        x: 34,
        y: 56,
        description: "A soft little café known for cinnamon drinks, window seats, old brick walls, and lazy afternoon quiet.",
        details: "Every table has a tiny lamp and a handwritten menu. Their famous Brown Sugar Moon Latte is served in a cup with a painted sun on the bottom.",
        tip: "Order the cinnamon cloud toast and sit in the back window during rain.",
        lore: "The owner keeps a wall of lost notes. Some are love letters. Some are warnings from the Night Side."
      },
      {
        id: "cloudberry-park",
        name: "Cloudberry Park",
        category: "Nature",
        vibe: "Peaceful",
        rating: 4.7,
        hours: "5:00 AM - Sunset",
        icon: "🌿",
        x: 65,
        y: 30,
        description: "A quiet park with rolling picnic hills, duck ponds, ivy bridges, and trees that hum in the wind.",
        details: "Cloudberry Park is perfect for slow walking. There are hidden benches, a pond shaped like a crescent moon, and soft grass that always feels dry.",
        tip: "Bring a picnic blanket and find the ivy bridge near golden hour.",
        lore: "Some trees are older than the town records. They lean slightly toward the clocktower."
      },
      {
        id: "little-lantern-bookshop",
        name: "Little Lantern Bookshop",
        category: "Shop",
        vibe: "Quiet",
        rating: 4.9,
        hours: "9:00 AM - 7:00 PM",
        icon: "📚",
        x: 42,
        y: 68,
        description: "A tiny bookshop that smells like coffee, paper, rain, and old wood.",
        details: "The aisles are narrow, the shelves are tall, and a cat named Chapter guards the sunny reading loft upstairs.",
        tip: "Ask for the hidden staff-picks shelf behind the blue curtain.",
        lore: "The oldest books are chained shut until sunset, even though nobody admits why."
      },
      {
        id: "marigold-museum",
        name: "Marigold Museum",
        category: "Culture",
        vibe: "Curious",
        rating: 4.6,
        hours: "10:00 AM - 5:00 PM",
        icon: "🏛️",
        x: 58,
        y: 59,
        description: "A cheerful museum about the town’s strange but mostly harmless history.",
        details: "Inside are antique clocks, festival masks, old city maps, and a room showing how the town looks different depending on the time of day.",
        tip: "Take the guided tour before exploring alone.",
        lore: "One exhibit is always closed: the black glass room."
      },
      {
        id: "bakers-row",
        name: "Baker’s Row",
        category: "Food",
        vibe: "Sweet",
        rating: 4.8,
        hours: "6:00 AM - 4:00 PM",
        icon: "🥐",
        x: 28,
        y: 38,
        description: "A narrow street where every building is a bakery, candy shop, or dessert stand.",
        details: "The whole road smells like fresh bread. Bakers wave from open windows, and warm pastries are passed across little counters.",
        tip: "Try lemon-glaze cloud buns before they sell out.",
        lore: "At night, every oven goes cold except one."
      },
      {
        id: "amberline-trolley",
        name: "Amberline Trolley",
        category: "Cozy",
        vibe: "Scenic",
        rating: 4.5,
        hours: "8:00 AM - 7:30 PM",
        icon: "🚋",
        x: 72,
        y: 49,
        description: "A vintage trolley route that loops through the prettiest streets in town.",
        details: "The trolley has velvet seats, brass handles, and windows that make every street look like a postcard.",
        tip: "Ride the full loop once before picking your next stop.",
        lore: "The trolley bell has the same tone as the Hollow Clocktower."
      },
      {
        id: "sunpetal-greenhouse",
        name: "Sunpetal Greenhouse",
        category: "Nature",
        vibe: "Bright",
        rating: 4.7,
        hours: "8:00 AM - 5:00 PM",
        icon: "🌻",
        x: 76,
        y: 72,
        description: "A glass greenhouse full of warm air, rare flowers, and glowing yellow petals.",
        details: "Visitors can walk through rows of flowers labeled with names like Laughing Marigold and Whisper Fern.",
        tip: "The brightest flowers bloom after someone laughs.",
        lore: "One locked door leads to the Night Garden."
      }
    ]
  },
  night: {
    label: "Night Side",
    greeting: "Follow the fog.",
    subtitle: "Dark alleys, glowing signs, secret doors, old rumors, hidden markets, and mysteries that wait after sunset.",
    featured: "The Hollow Clocktower",
    categories: ["All", "Landmark", "Hidden", "Market", "Nature", "Culture", "Transit"],
    locations: [
      {
        id: "hollow-clocktower",
        name: "The Hollow Clocktower",
        category: "Landmark",
        vibe: "Mysterious",
        danger: 5,
        hours: "After Sunset",
        icon: "🕰️",
        x: 50,
        y: 19,
        description: "A silent tower that rings at impossible times, even when the hands do not move.",
        details: "Fog gathers around the base every night. The door is usually locked, but candlelight sometimes moves behind the upper windows.",
        rumor: "The clocktower does not tell time. It counts down to something.",
        lore: "Every map shows the tower in a slightly different place."
      },
      {
        id: "vesper-alley",
        name: "Vesper Alley",
        category: "Hidden",
        vibe: "Uneasy",
        danger: 4,
        hours: "9:00 PM - 3:00 AM",
        icon: "🌫️",
        x: 25,
        y: 66,
        description: "A narrow neon alley where whispers seem to follow your footsteps.",
        details: "Old posters peel from black brick walls. Some doors have no handles, and the alley seems longer at night than during the day.",
        rumor: "Walk through without speaking and you may hear your own voice whispering ahead.",
        lore: "Vesper Alley appears behind whatever building you are trying to avoid."
      },
      {
        id: "blackglass-theater",
        name: "Blackglass Theater",
        category: "Culture",
        vibe: "Haunted",
        danger: 5,
        hours: "Midnight Only",
        icon: "🎭",
        x: 63,
        y: 61,
        description: "An abandoned theater where stage lights sometimes turn on by themselves.",
        details: "Rows of dusty velvet seats face a cracked stage. The curtains move even when the air is still.",
        rumor: "The final play never ended. It is still waiting for an audience.",
        lore: "The theater tickets are dated tomorrow."
      },
      {
        id: "moonveil-market",
        name: "Moonveil Market",
        category: "Market",
        vibe: "Secret",
        danger: 3,
        hours: "12:00 AM - 2:00 AM",
        icon: "🌙",
        x: 38,
        y: 51,
        description: "A hidden market that appears only beneath blue moon lamps.",
        details: "Vendors sell strange maps, silver fruit, black candles, antique keys, and bottles labeled with emotions instead of flavors.",
        rumor: "Never buy anything sold in a locked box.",
        lore: "The market closes when the first person asks where it came from."
      },
      {
        id: "locked-garden",
        name: "The Locked Garden",
        category: "Nature",
        vibe: "Eerie",
        danger: 4,
        hours: "After 10:00 PM",
        icon: "🗝️",
        x: 73,
        y: 36,
        description: "A garden surrounded by iron gates that sometimes open on their own.",
        details: "The flowers bloom only at night. Their petals glow pale blue, and the statues face different directions when nobody is watching.",
        rumor: "The garden lets people in easily, but it chooses when they leave.",
        lore: "The garden is the shadow of Sunpetal Greenhouse."
      },
      {
        id: "nocturne-station",
        name: "Nocturne Station",
        category: "Transit",
        vibe: "Lonely",
        danger: 4,
        hours: "Unknown",
        icon: "🚉",
        x: 73,
        y: 73,
        description: "An old train station where no train is scheduled, but one still arrives.",
        details: "The platform lights flicker. The timetable board changes by itself. Some destinations listed are not real places.",
        rumor: "The last train takes people where they are needed, not where they want to go.",
        lore: "The station clock is always seven minutes behind the tower."
      },
      {
        id: "mothlight-inn",
        name: "Mothlight Inn",
        category: "Hidden",
        vibe: "Strange",
        danger: 3,
        hours: "All Night",
        icon: "🕯️",
        x: 31,
        y: 29,
        description: "A quiet inn with glowing curtains and a guestbook full of names nobody remembers writing.",
        details: "The lobby smells like old rain. A golden moth circles the front desk lamp all night.",
        rumor: "Room 7 has no door during the day.",
        lore: "The inn only has rooms for people who are not ready to go home."
      },
      {
        id: "underbridge-archive",
        name: "Underbridge Archive",
        category: "Hidden",
        vibe: "Forbidden",
        danger: 5,
        hours: "1:00 AM - 4:00 AM",
        icon: "📜",
        x: 55,
        y: 79,
        description: "A hidden archive beneath the old stone bridge, full of records that should not exist.",
        details: "Shelves vanish into darkness. Every drawer is labeled with a name, and some labels are blank until you touch them.",
        rumor: "There is a file for every visitor, even first-timers.",
        lore: "The archive stores the town’s forgotten versions."
      }
    ]
  }
};

const characters = [
  {
    name: "Mira Sunvale",
    role: "Day Guide",
    mode: "day",
    icon: "🌼",
    description: "A cheerful florist who knows every cozy shortcut, every festival date, and every bench with the best sunlight."
  },
  {
    name: "Tobin Honeybrick",
    role: "Café Owner",
    mode: "day",
    icon: "☕",
    description: "Owner of Honeybrick Café. He remembers everyone’s favorite drink but refuses to talk about the alley behind his shop."
  },
  {
    name: "Professor Marigold",
    role: "Museum Keeper",
    mode: "day",
    icon: "🏛️",
    description: "A warm historian who explains the town’s myths like bedtime stories, even when the stories are obviously warnings."
  },
  {
    name: "Elias Crow",
    role: "Night Watcher",
    mode: "night",
    icon: "🐦‍⬛",
    description: "A quiet figure with a lantern who claims the town rearranges itself whenever people stop looking."
  },
  {
    name: "Nell of Moonveil",
    role: "Market Vendor",
    mode: "night",
    icon: "🌙",
    description: "She sells maps to places that are not always there and smiles like she already knows what you will buy."
  },
  {
    name: "The Bellkeeper",
    role: "Clocktower Legend",
    mode: "night",
    icon: "🕰️",
    description: "Nobody has seen their face. People only hear their footsteps climbing the clocktower stairs before the bell rings."
  }
];

const quests = [
  {
    id: "warmest-seat",
    title: "Find the Warmest Window Seat",
    mode: "day",
    placeId: "honeybrick-cafe",
    reward: "Cozy Explorer Badge",
    description: "Visit Honeybrick Café and discover the best window seat in town."
  },
  {
    id: "fountain-glow",
    title: "See the Fountain Glow",
    mode: "day",
    placeId: "sunwell-plaza",
    reward: "Sunwell Badge",
    description: "Visit Sunwell Plaza and catch the fountain shining at the perfect time."
  },
  {
    id: "bookshop-loft",
    title: "Climb to the Reading Loft",
    mode: "day",
    placeId: "little-lantern-bookshop",
    reward: "Lantern Reader Badge",
    description: "Visit the bookshop and find Chapter the cat upstairs."
  },
  {
    id: "hear-bell",
    title: "Hear the Clocktower Bell",
    mode: "night",
    placeId: "hollow-clocktower",
    reward: "Midnight Witness Badge",
    description: "Visit the Hollow Clocktower and reveal its rumor."
  },
  {
    id: "market-key",
    title: "Find the Silver Key Stall",
    mode: "night",
    placeId: "moonveil-market",
    reward: "Moonveil Badge",
    description: "Visit Moonveil Market and read the warning about locked boxes."
  },
  {
    id: "last-platform",
    title: "Stand on the Last Platform",
    mode: "night",
    placeId: "nocturne-station",
    reward: "Nocturne Badge",
    description: "Visit Nocturne Station and face the destination board."
  }
];

const timeline = [
  {
    title: "6:00 AM — The town opens its shutters",
    mode: "day",
    text: "Sunwell Plaza fills with flower carts, warm bread, and the sound of the Amberline Trolley."
  },
  {
    title: "12:00 PM — The fountain glows",
    mode: "day",
    text: "The plaza becomes the safest-feeling place in town. Locals say lies are harder to tell here."
  },
  {
    title: "6:30 PM — Shadows stretch",
    mode: "day",
    text: "Shopkeepers light lanterns. Some doors that were not there in the morning begin to appear."
  },
  {
    title: "9:00 PM — Vesper Alley lengthens",
    mode: "night",
    text: "The alley grows colder and longer, and blue neon signs flicker on without electricity."
  },
  {
    title: "12:00 AM — Moonveil Market appears",
    mode: "night",
    text: "The market opens for two hours. Every purchase has a cost, but not always money."
  },
  {
    title: "3:07 AM — The clocktower rings",
    mode: "night",
    text: "The bell rings once. Everyone awake pretends they did not hear it."
  }
];

function getAllLocations() {
  return [...town.day.locations, ...town.night.locations];
}

function App() {
  const [mode, setMode] = useState("day");
  const [page, setPage] = useState("guide");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedId, setSelectedId] = useState(town.day.locations[0].id);
  const [favorites, setFavorites] = useState([]);
  const [visited, setVisited] = useState([]);
  const [revealedRumors, setRevealedRumors] = useState([]);

  const isNight = mode === "night";
  const data = town[mode];
  const allLocations = getAllLocations();

  const selected =
    allLocations.find((location) => location.id === selectedId) ||
    data.locations[0];

  const filteredLocations = useMemo(() => {
    return data.locations.filter((place) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        place.name.toLowerCase().includes(q) ||
        place.description.toLowerCase().includes(q) ||
        place.vibe.toLowerCase().includes(q) ||
        place.category.toLowerCase().includes(q);

      const matchesCategory = category === "All" || place.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [query, category, data.locations]);

  const completedQuests = quests.filter((quest) => visited.includes(quest.placeId));
  const modeQuests = quests.filter((quest) => quest.mode === mode);
  const unlockedBadges = makeBadges(favorites, visited, revealedRumors, completedQuests);

  function switchMode() {
    const next = isNight ? "day" : "night";
    setMode(next);
    setCategory("All");
    setQuery("");
    setSelectedId(town[next].locations[0].id);
  }

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function toggleVisited(id) {
    setVisited((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function revealRumor(id) {
    if (!revealedRumors.includes(id)) {
      setRevealedRumors((current) => [...current, id]);
    }
  }

  function openLocation(id, targetPage = page) {
    setSelectedId(id);
    setPage(targetPage);
    const location = allLocations.find((place) => place.id === id);
    if (location) {
      setMode(town.day.locations.some((place) => place.id === id) ? "day" : "night");
      setCategory("All");
      setQuery("");
    }
  }

  return (
    <div className={`app ${mode}`}>
      <div className="bg-effects">
        <div className="stars" />
        <div className="orb one" />
        <div className="orb two" />
      </div>

      <div className="container">
        <Navbar
          page={page}
          setPage={setPage}
          isNight={isNight}
          switchMode={switchMode}
        />

        <AnimatePresence mode="wait">
          {page === "guide" && (
            <motion.div
              key={`guide-${mode}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28 }}
            >
              <GuidePage
                data={data}
                mode={mode}
                isNight={isNight}
                query={query}
                setQuery={setQuery}
                category={category}
                setCategory={setCategory}
                filteredLocations={filteredLocations}
                selected={selected}
                favorites={favorites}
                visited={visited}
                revealedRumors={revealedRumors}
                openLocation={openLocation}
                toggleFavorite={toggleFavorite}
                toggleVisited={toggleVisited}
                revealRumor={revealRumor}
                stats={{
                  locations: data.locations.length,
                  favorites: favorites.length,
                  visited: visited.length,
                  badges: unlockedBadges.filter((b) => b.unlocked).length
                }}
                setPage={setPage}
              />
            </motion.div>
          )}

          {page === "map" && (
            <motion.div
              key={`map-${mode}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28 }}
            >
              <MapPage
                data={data}
                mode={mode}
                selected={selected}
                openLocation={openLocation}
                favorites={favorites}
                visited={visited}
              />
            </motion.div>
          )}

          {page === "quests" && (
            <motion.div
              key={`quests-${mode}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28 }}
            >
              <QuestsPage
                mode={mode}
                quests={modeQuests}
                allQuests={quests}
                visited={visited}
                openLocation={openLocation}
                badges={unlockedBadges}
                completedQuests={completedQuests}
              />
            </motion.div>
          )}

          {page === "people" && (
            <motion.div
              key={`people-${mode}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28 }}
            >
              <PeoplePage mode={mode} />
            </motion.div>
          )}

          {page === "lore" && (
            <motion.div
              key={`lore-${mode}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28 }}
            >
              <LorePage mode={mode} revealedRumors={revealedRumors} />
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="footer">
          Twinlight Town — explore the charm by day, uncover the secrets by night.
        </footer>
      </div>
    </div>
  );
}

function Navbar({ page, setPage, isNight, switchMode }) {
  const tabs = [
    ["guide", "Guide"],
    ["map", "Map"],
    ["quests", "Quests"],
    ["people", "People"],
    ["lore", "Lore"]
  ];

  return (
    <nav className="navbar">
      <div className="brand">
        <div className="logo">
          {isNight ? <Moon size={24} /> : <Sun size={25} />}
        </div>
        <div>
          <h1>Twinlight Town</h1>
          <p>One town. Two faces.</p>
        </div>
      </div>

      <div className="nav-actions">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            className={`nav-tab ${page === id ? "active" : ""}`}
            onClick={() => setPage(id)}
          >
            {label}
          </button>
        ))}
        <button className="mode-toggle" onClick={switchMode}>
          {isNight ? "Switch to Day" : "Switch to Night"}
        </button>
      </div>
    </nav>
  );
}

function GuidePage({
  data,
  mode,
  isNight,
  query,
  setQuery,
  category,
  setCategory,
  filteredLocations,
  selected,
  favorites,
  visited,
  revealedRumors,
  openLocation,
  toggleFavorite,
  toggleVisited,
  revealRumor,
  stats,
  setPage
}) {
  return (
    <>
      <section className="hero-grid">
        <div className="hero-card">
          <p className="eyebrow">{data.label} city guide</p>
          <h2>{data.greeting}</h2>
          <p>{data.subtitle}</p>

          <div className="hero-buttons">
            <button className="primary-button" onClick={() => setPage("map")}>
              Open town map
            </button>
            <button className="secondary-button" onClick={() => setPage("quests")}>
              View quests
            </button>
          </div>

          <div className="stats">
            <Stat label="Locations" value={stats.locations} />
            <Stat label="Favorites" value={stats.favorites} />
            <Stat label="Visited" value={stats.visited} />
            <Stat label="Badges" value={stats.badges} />
          </div>
        </div>

        <div className="hero-card featured-card">
          <div className="featured-image">
            <div className="skyline" />
          </div>
          <p className="eyebrow">Featured location</p>
          <h3>{data.featured}</h3>
          <p>
            {data.locations.find((place) => place.name === data.featured)?.description}
          </p>
          <div className="info-grid">
            <InfoRow label="Current side" value={data.label} />
            <InfoRow label="Mood" value={isNight ? "Dark mystery" : "Cozy calm"} />
            <InfoRow label="Best for" value={isNight ? "Rumors" : "Exploring"} />
          </div>
          <button
            className="primary-button"
            onClick={() => openLocation(data.locations.find((place) => place.name === data.featured).id)}
          >
            Explore featured
          </button>
        </div>
      </section>

      <section className="search-panel">
        <div className="search-row">
          <div className="search-box">
            <Search size={20} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={isNight ? "Search rumors, fog, markets..." : "Search cafés, parks, books..."}
            />
          </div>

          <div className="filters">
            {data.categories.map((item) => (
              <button
                key={item}
                className={`chip ${category === item ? "active" : ""}`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="content-grid">
        <div>
          <div className="section-title">
            <div>
              <h3>Explore {data.label}</h3>
              <p>{filteredLocations.length} place{filteredLocations.length === 1 ? "" : "s"} found</p>
            </div>
          </div>

          {filteredLocations.length === 0 ? (
            <div className="empty panel">No places found. Try a different search or category.</div>
          ) : (
            <div className="cards-grid">
              {filteredLocations.map((place) => (
                <LocationCard
                  key={place.id}
                  place={place}
                  mode={mode}
                  favorite={favorites.includes(place.id)}
                  visited={visited.includes(place.id)}
                  selected={selected.id === place.id}
                  onOpen={() => openLocation(place.id)}
                  onFavorite={() => toggleFavorite(place.id)}
                  onVisited={() => toggleVisited(place.id)}
                />
              ))}
            </div>
          )}
        </div>

        <DetailSidebar
          selected={selected}
          isNight={isNight}
          favorite={favorites.includes(selected.id)}
          visited={visited.includes(selected.id)}
          rumorRevealed={revealedRumors.includes(selected.id)}
          onFavorite={() => toggleFavorite(selected.id)}
          onVisited={() => toggleVisited(selected.id)}
          onReveal={() => revealRumor(selected.id)}
        />
      </section>
    </>
  );
}

function LocationCard({ place, mode, favorite, visited, selected, onOpen, onFavorite, onVisited }) {
  const isNightPlace = mode === "night";
  return (
    <article className="card">
      <div className="card-top">
        <span className="badge">{place.icon} {place.category}</span>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="icon-button" onClick={onFavorite} title="Favorite">
            <Heart size={18} fill={favorite ? "currentColor" : "none"} />
          </button>
          <button className="icon-button" onClick={onVisited} title="Visited">
            {visited ? <Check size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      <h4>{place.name}</h4>
      <p>{place.description}</p>

      <div className="info-grid">
        <InfoRow label="Mood" value={place.vibe} />
        <InfoRow label="Hours" value={place.hours} />
        <InfoRow label={isNightPlace ? "Danger" : "Rating"} value={isNightPlace ? `${place.danger}/5` : `${place.rating}/5`} />
      </div>

      <div className="card-actions">
        <button className="primary-button" onClick={onOpen}>
          {selected ? "Selected" : "Explore"}
        </button>
      </div>
    </article>
  );
}

function DetailSidebar({ selected, isNight, favorite, visited, rumorRevealed, onFavorite, onVisited, onReveal }) {
  return (
    <aside className="sidebar">
      <p className="eyebrow">Selected guide</p>
      <h3>{selected.icon} {selected.name}</h3>
      <p>{selected.description}</p>

      <div className="info-grid">
        <InfoRow label="Category" value={selected.category} />
        <InfoRow label="Mood" value={selected.vibe} />
        <InfoRow label="Hours" value={selected.hours} />
        <InfoRow label={isNight ? "Danger" : "Rating"} value={isNight ? `${selected.danger || "?"}/5` : `${selected.rating || "Featured"}/5`} />
      </div>

      <div className="detail-box">
        <h4>Guide Notes</h4>
        <p>{selected.details}</p>
      </div>

      {!isNight && (
        <div className="detail-box">
          <h4>Visitor Tip</h4>
          <p>{selected.tip}</p>
        </div>
      )}

      {isNight && (
        <div className="detail-box">
          <h4>Town Rumor</h4>
          <p>{rumorRevealed ? selected.rumor : "This rumor is hidden. Reveal it to add it to your lore log."}</p>
          {!rumorRevealed && (
            <button className="primary-button" style={{ marginTop: 12 }} onClick={onReveal}>
              Reveal rumor
            </button>
          )}
        </div>
      )}

      <div className="detail-box">
        <h4>Lore</h4>
        <p>{selected.lore}</p>
      </div>

      <div className="drawer-actions">
        <button className="secondary-button" onClick={onFavorite}>
          {favorite ? "Favorited" : "Favorite"}
        </button>
        <button className="secondary-button" onClick={onVisited}>
          {visited ? "Visited" : "Mark Visit"}
        </button>
      </div>
    </aside>
  );
}

function MapPage({ data, mode, selected, openLocation, favorites, visited }) {
  const locations = data.locations;

  return (
    <section className="map-layout">
      <div className="map-board">
        <PathLine x1={25} y1={66} x2={38} y2={51} />
        <PathLine x1={38} y1={51} x2={50} y2={43} />
        <PathLine x1={50} y1={43} x2={63} y2={61} />
        <PathLine x1={63} y1={61} x2={73} y2={73} />
        <PathLine x1={50} y1={43} x2={73} y2={36} />
        <PathLine x1={34} y1={56} x2={42} y2={68} />

        {locations.map((place) => (
          <button
            key={place.id}
            className="map-pin"
            style={{ left: `${place.x}%`, top: `${place.y}%` }}
            onClick={() => openLocation(place.id, "guide")}
          >
            <span className="pin-dot">{place.icon}</span>
            <span className="pin-label">
              {place.name}
              {favorites.includes(place.id) ? " ★" : ""}
              {visited.includes(place.id) ? " ✓" : ""}
            </span>
          </button>
        ))}
      </div>

      <aside className="sidebar map-side">
        <p className="eyebrow">{data.label} map</p>
        <h3><Map size={26} /> Town Map</h3>
        <p>
          Tap any pin to open its guide card. The same town has different paths,
          landmarks, and secrets depending on whether you are exploring by day or night.
        </p>

        <div className="detail-box">
          <h4>Selected</h4>
          <p>{selected.icon} {selected.name}</p>
        </div>

        <div className="detail-box">
          <h4>Map Legend</h4>
          <p>★ means favorited. ✓ means visited. Pins change when you switch sides.</p>
        </div>

        <div className="detail-box">
          <h4>{mode === "day" ? "Day Map Feel" : "Night Map Feel"}</h4>
          <p>
            {mode === "day"
              ? "Soft roads, warm places, easy routes, and safe stops."
              : "Foggy routes, hidden places, dangerous stops, and impossible paths."}
          </p>
        </div>
      </aside>
    </section>
  );
}

function PathLine({ x1, y1, x2, y2 }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.sqrt(dx * dx + dy * dy);
  const angle = Math.atan2(dy, dx) * 180 / Math.PI;

  return (
    <div
      className="path-line"
      style={{
        left: `${x1}%`,
        top: `${y1}%`,
        width: `${length}%`,
        transform: `rotate(${angle}deg)`
      }}
    />
  );
}

function QuestsPage({ mode, quests, allQuests, visited, openLocation, badges, completedQuests }) {
  const progress = Math.round((completedQuests.length / allQuests.length) * 100);

  return (
    <>
      <section className="hero-card" style={{ marginTop: 12 }}>
        <p className="eyebrow">{mode === "day" ? "Cozy quests" : "Midnight quests"}</p>
        <h2>{mode === "day" ? "Collect warm memories." : "Collect hidden truths."}</h2>
        <p>
          Complete quests by marking their locations as visited. Badges unlock automatically as you explore the town.
        </p>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p>{completedQuests.length} of {allQuests.length} total quests completed.</p>
      </section>

      <div className="section-title">
        <div>
          <h3>Active Quests</h3>
          <p>Current side quests for this version of the town.</p>
        </div>
      </div>

      <div className="quest-grid">
        {quests.map((quest) => {
          const done = visited.includes(quest.placeId);
          return (
            <article className="quest-card" key={quest.id}>
              <span className="badge">{done ? <BadgeCheck size={16} /> : <Compass size={16} />} {done ? "Complete" : "Open"}</span>
              <h4>{quest.title}</h4>
              <p>{quest.description}</p>
              <div className="detail-box">
                <h4>Reward</h4>
                <p>{quest.reward}</p>
              </div>
              <button className="primary-button" onClick={() => openLocation(quest.placeId, "guide")}>
                Go to location
              </button>
            </article>
          );
        })}
      </div>

      <div className="section-title">
        <div>
          <h3>Badges</h3>
          <p>Unlock progress rewards while exploring.</p>
        </div>
      </div>

      <div className="badge-grid">
        {badges.map((badge) => (
          <div className={`badge-card ${badge.unlocked ? "" : "locked"}`} key={badge.name}>
            <div className="badge-icon">{badge.icon}</div>
            <h4>{badge.name}</h4>
            <p>{badge.unlocked ? badge.unlockedText : badge.lockedText}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function PeoplePage({ mode }) {
  const visible = characters.filter((character) => character.mode === mode);

  return (
    <>
      <section className="hero-card" style={{ marginTop: 12 }}>
        <p className="eyebrow">Town residents</p>
        <h2>{mode === "day" ? "Meet the friendly faces." : "Meet the ones awake after dark."}</h2>
        <p>
          Twinlight Town feels alive because its people each know a different version of the truth.
        </p>
      </section>

      <div className="section-title">
        <div>
          <h3>Character Guide</h3>
          <p>People who shape the town’s personality.</p>
        </div>
      </div>

      <div className="character-grid">
        {visible.map((character) => (
          <article className="character-card" key={character.name}>
            <span className="badge">{character.icon} {character.role}</span>
            <h4>{character.name}</h4>
            <p>{character.description}</p>
          </article>
        ))}
      </div>
    </>
  );
}

function LorePage({ mode, revealedRumors }) {
  const filteredTimeline = timeline.filter((item) => item.mode === mode);
  const nightLocations = town.night.locations;

  return (
    <>
      <section className="hero-card" style={{ marginTop: 12 }}>
        <p className="eyebrow">Town lore</p>
        <h2>{mode === "day" ? "The town remembers." : "The town whispers."}</h2>
        <p>
          Lore changes depending on the town’s side. Day lore feels like history. Night lore feels like evidence.
        </p>
      </section>

      <div className="section-title">
        <div>
          <h3>Daily Timeline</h3>
          <p>Important moments in Twinlight Town.</p>
        </div>
      </div>

      <div className="timeline-grid">
        {filteredTimeline.map((item) => (
          <article className="timeline-item" key={item.title}>
            <h4>{item.title}</h4>
            <p>{item.text}</p>
          </article>
        ))}
      </div>

      {mode === "night" && (
        <>
          <div className="section-title">
            <div>
              <h3>Revealed Rumors</h3>
              <p>Rumors appear here after you reveal them in the guide.</p>
            </div>
          </div>

          <div className="timeline-grid">
            {nightLocations.filter((place) => revealedRumors.includes(place.id)).length === 0 ? (
              <div className="empty panel">No rumors revealed yet. Go to the Guide and reveal one.</div>
            ) : (
              nightLocations
                .filter((place) => revealedRumors.includes(place.id))
                .map((place) => (
                  <article className="timeline-item" key={place.id}>
                    <h4>{place.icon} {place.name}</h4>
                    <p>{place.rumor}</p>
                  </article>
                ))
            )}
          </div>
        </>
      )}
    </>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat panel">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="info-row">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function makeBadges(favorites, visited, revealedRumors, completedQuests) {
  return [
    {
      icon: "🧭",
      name: "First Step",
      unlocked: visited.length >= 1,
      unlockedText: "You visited your first location.",
      lockedText: "Visit any location."
    },
    {
      icon: "⭐",
      name: "Collector",
      unlocked: favorites.length >= 3,
      unlockedText: "You favorited three places.",
      lockedText: "Favorite three places."
    },
    {
      icon: "☀️",
      name: "Day Wanderer",
      unlocked: town.day.locations.every((place) => visited.includes(place.id)),
      unlockedText: "You visited every Day Side location.",
      lockedText: "Visit all Day Side locations."
    },
    {
      icon: "🌙",
      name: "Night Witness",
      unlocked: town.night.locations.every((place) => visited.includes(place.id)),
      unlockedText: "You visited every Night Side location.",
      lockedText: "Visit all Night Side locations."
    },
    {
      icon: "🕯️",
      name: "Rumor Keeper",
      unlocked: revealedRumors.length >= 3,
      unlockedText: "You revealed three rumors.",
      lockedText: "Reveal three Night Side rumors."
    },
    {
      icon: "🏆",
      name: "Quest Master",
      unlocked: completedQuests.length >= quests.length,
      unlockedText: "You completed every quest.",
      lockedText: "Complete every quest."
    },
    {
      icon: "📚",
      name: "Lore Hunter",
      unlocked: visited.includes("little-lantern-bookshop") && revealedRumors.includes("underbridge-archive"),
      unlockedText: "You connected the bookshop and archive.",
      lockedText: "Find both written secrets."
    },
    {
      icon: "🚋",
      name: "Full Route",
      unlocked: visited.includes("amberline-trolley") && visited.includes("nocturne-station"),
      unlockedText: "You rode both versions of town transit.",
      lockedText: "Visit both transit locations."
    }
  ];
}

export default App;

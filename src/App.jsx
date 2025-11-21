import { useEffect, useState, useRef } from "react";

const sampleCards = [
  {
    id: 1,
    title: "Ocean Retreat",
    description:
      "Calming blue tones and gentle waves. Perfect for focus or relaxation.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
    tag: "Nature",
    price: 20,
  },
  {
    id: 2,
    title: "City Nights",
    description:
      "Skylines, neon, and late-night vibes for your urban inspiration.",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop",
    tag: "Urban",
    price: 25,
  },
  {
    id: 3,
    title: "Forest Walk",
    description: "A path through pines and light — take a breath and reset.",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop",
    tag: "Outdoors",
    price: 30,
  },
  {
    id: 4,
    title: "Minimal Desk",
    description: "Clutter-free workspace for deep work and clean aesthetics.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
    tag: "Workspace",
    price: 35,
  },
  {
    id: 5,
    title: "Golden Desert",
    description: "Warm sands and endless dunes to spark wanderlust.",
    image:
      "https://images.unsplash.com/photo-1551516594-56cb78394645?q=80&w=1200&auto=format&fit=crop",
    tag: "Travel",
    price: 40,
  },
  {
    id: 6,
    title: "Cozy Reading",
    description: "Soft light, hot tea, and your favorite book.",
    image:
      "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1200&auto=format&fit=crop",
    tag: "Lifestyle",
    price: 45,
  },
];

function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <h1 className="logo">Grid Cards</h1>
      </div>
    </header>
  );
}


function Card({ card, onLikeToggle }) {
  const [liked, setLiked] = useState(false);

  const handleClick = () => {
    const newLiked = !liked;
    setLiked(newLiked);
    onLikeToggle(card.price, newLiked);
  };

  return (
    <div className="card">
      <div className="card-media">
        <img src={card.image} alt={card.title} loading="lazy" />
        <span className="badge">{card.tag}</span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{`${card.title} - ${card.price}$`}</h3>
        <p className="card-desc">{card.description}</p>
        <div className="card-actions">
          <button className="btn ghost" onClick={handleClick}>
            {liked ? "★ Liked" : "☆ Like"}
          </button>
          <button className="btn primary">Open</button>
        </div>
      </div>
    </div>
  );
}


export default function App() {
  const [searchTextByTitle, setSearchByTitle] = useState("");
  const [searchTextByDescription, setSearchByDescription] = useState("");
  const [filteredCards, setFilteredCards] = useState(sampleCards);

  const totalPriceRef = useRef(0);
  const [, forceRender] = useState(0);

  const onLikeToggle = (price, liked) => {
    if (liked) totalPriceRef.current += price;
    else totalPriceRef.current -= price;

    forceRender(n => n + 1);
  };

  useEffect(() => {
    const t = searchTextByTitle.toLowerCase();
    const d = searchTextByDescription.toLowerCase();

    const newFiltered = sampleCards.filter(
      (card) =>
        card.title.toLowerCase().includes(t) &&
        card.description.toLowerCase().includes(d)
    );

    setFilteredCards(newFiltered);
  }, [searchTextByTitle, searchTextByDescription]);

  return (
    <>
      <Header />
      <div className="site-main">
        <div className="container">
          <div className="toolbar">
            <h2 id="explore" className="section-title">Explore</h2>

            <input
              className="input"
              type="search"
              placeholder="Search cards by title..."
              value={searchTextByTitle}
              onChange={(e) => setSearchByTitle(e.target.value)}
            />

            <input
              className="input"
              type="search"
              placeholder="Search cards by description..."
              value={searchTextByDescription}
              onChange={(e) => setSearchByDescription(e.target.value)}
            />
          </div>

          {}
          <p style={{ fontSize: "20px", marginBottom: "15px" }}>
            Total price is: <strong>{totalPriceRef.current}$</strong>
          </p>

          <div className="grid">
            {filteredCards.map((c) => (
              <Card key={c.id} card={c} onLikeToggle={onLikeToggle} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

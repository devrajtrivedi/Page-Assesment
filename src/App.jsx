import "./App.css";
import Navbar from "./Components/Navbar";
import HeroSection from "./Components/HeroSection";
import Card from "./Components/Card";

const newsData = [
  {
    id: 1,
    tag: "New",
    title: "Govt Announces 15-Day Free Training Camp for Masons",
    desc: "Registration starts June 15th. Free certification included.",
    time: "2 days ago",
    image: "https://picsum.photos/400/250?random=1",
  },
  {
    id: 2,
    tag: "Update",
    title: "New Safety Regulations for Construction Sites",
    desc: "Updated safety protocols effective immediately.",
    time: "5 days ago",
    image: "https://picsum.photos/400/250?random=1",
  },
  {
    id: 3,
    tag: "Alert",
    title: "Minimum Wage Increase Announced",
    desc: "20% increase in minimum wage effective next month.",
    time: "1 week ago",image: "https://picsum.photos/400/250?random=1",
  },
];

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <section className="news-section">
        <div className="news-header">
          <h2>Latesssst News</h2>
          <span className="see-all">See All News</span>
        </div>

        <div className="news-container">
          {newsData.map((news) => (
            <Card key={news.id} news={news} />
          ))}
        </div>
      </section>
      <Card />
    </>
  );
}

export default App;

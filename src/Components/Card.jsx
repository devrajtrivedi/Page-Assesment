const Card = ({ news }) => {
  return (
    <div className="card">
      <img src={news?.image} className="card-image" />
      <span className="tag">{news?.tag}</span>
      <span className="time">{news?.time}</span>
      <h3>{news?.title}</h3>
      <p>{news?.desc}</p>
      <a href="/">Read More</a>
    </div>
  );
};

export default Card;

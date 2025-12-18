import Card from "./Card";
import "./Cards.css";

export default function Cards({cardsData, cardData}) {
    return (
       <div className="cards-grid">
      {cardsData.map((card, index) => (
        <Card
          key={index}
          bgGradient={card.bg}
          textColor={card.text}
          cardData={cardData}
        />
      ))}
    </div>
    );
}
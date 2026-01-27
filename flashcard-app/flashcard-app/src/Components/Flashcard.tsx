import CategoryPill from './CategoryPill';
import star from '../assets/images/pattern-star-blue.svg';
import star2 from '../assets/images/pattern-star-yellow.svg';

interface props {
    card: [] | any;
    showAnswer: boolean;
    setShowAnswer: (show: boolean) => void;
}

export default function Flashcard(props: props) {
  return (
   <div className='flashcard-card'>
          {props.card ? (
            <div key={props.card.id} className="flashcard" onClick={() => props.setShowAnswer(true)}>
              
              <CategoryPill category={props.card.category || 'No category'} />
              <img className="start-icon-right" src={star} alt="" />
              
              <div>
                <h2 className='question'>{props.card.question}</h2>
                {props.showAnswer ? (
                  <p className='answer-text'>Answer: {props.card.answer}</p>
                ) : (
                  <p className='answer-text'>Click to reveal answer</p>
                )}
              </div>
              
                <img className="start-icon-left" src={star2} alt="" />

              <div>
                <p>{props.card.knownCount}/5</p>
              </div>

            </div>
            ) : (
              <p>Loading flashcards...</p>
            )}

          </div>
  )
}
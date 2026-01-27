import { useState } from 'react'
import axios from 'axios';
import { useEffect } from 'react';
import './App.css'
import Button from './Components/Button';
import ButtonIcon from './assets/images/icon-circle-check.svg';
import ButtonIcon2 from './assets/images/icon-reset.svg';
import ChevronLeft from './assets/images/icon-chevron-left.svg';
import ChevronRight from './assets/images/icon-chevron-right.svg';
import ShuffleIcon from './assets/images/icon-shuffle.svg';
import Select from './Components/Select';
import Flashcard from './Components/Flashcard';
import StatsCard from './Components/StatsCard';
import TotalCardsIcon from './assets/images/icon-stats-total.svg';
import MasteredCardIcon from './assets/images/icon-stats-mastered.svg';
import InProgressIcon from './assets/images/icon-stats-in-progress.svg';
import NotStartedIcon from './assets/images/icon-stats-not-started.svg';
import NavBar from './Components/NavBar';


interface Flashcard {
  id: number;
  question: string;
  answer: string;
  category?: string;
}

function StudyModePage() {
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [flashcardSelect, setFlashcardSelect] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<string>("");
  const [totalCount, setTotalCount] = useState<number>(0);
  const [masterdCount, setMasterdCount] = useState<number>(0);
  const [inProgressCount, setInProgressCount] = useState<number>(0);
  const [notStartedCount, setNotStartedCount] = useState<number>(0);
 

 useEffect(() => {
    axios.get("http://localhost:5088/api/FlashCard")
      .then(response => {
        setFlashcards(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the flashcards!", error);
      });

      axios.get("http://localhost:5088/api/FlashCard/selectedCategories")
      .then(response => {
        setFlashcardSelect(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the flashcard count!", error);
      });

      axios.get("http://localhost:5088/api/FlashCard/totalCount")
      .then(response => {
        setTotalCount(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the total flashcard count!", error);
      });

      axios.get("http://localhost:5088/api/FlashCard/masterdCount")
      .then(response => {
        setMasterdCount(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the masterd flashcard count!", error);
      });

      axios.get("http://localhost:5088/api/FlashCard/inProgressCount")
      .then(response => {
        setInProgressCount(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the in progress flashcard count!", error);
      });


      axios.get("http://localhost:5088/api/FlashCard/notStartedCount")
      .then(response => {
        setNotStartedCount(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the not started flashcard count!", error);
      });

  }, []);

  const handleCategoryChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedCategory = event.target.value;
    axios.get(`http://localhost:5088/api/FlashCard/category/${selectedCategory}`)
      .then(response => {
        console.log(response.data);
        setFlashcards(response.data);
        setCurrentIndex(0); // Reset to first card
        setShowAnswer(false); // Hide answer
        setCurrentCategory(selectedCategory);
      })
      .catch(error => {
        console.error("There was an error fetching the flashcards!", error);
      });
  };

  const handleNext = () => {
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowAnswer(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const card = flashcards[currentIndex];

  const handleHideMasterdChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const hideMasterd = event.target.checked;
    console.log("Hide Masterd:", hideMasterd);
    let url = `http://localhost:5088/api/FlashCard/hideMasterd/${currentCategory}`;
   
    if(hideMasterd == false) {
      axios.get("http://localhost:5088/api/FlashCard")
      .then(response => {
        console.log(response.data);
        setFlashcards(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the flashcards!", error);
      });
    } else if(hideMasterd == true) {
      axios.get(url)
      .then(response => {
        console.log(response.data);
        setFlashcards(response.data);
        setCurrentIndex(0); // Reset to first card
        setShowAnswer(false); // Hide answer
      })
      .catch(error => {
        console.error("There was an error fetching the flashcards!", error);
      });
    }

  }

  const handleShuffle = () => {
    axios.get('http://localhost:5088/api/FlashCard/shuffle')
      .then(response => {
        console.log(response.data);
        setFlashcards(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the flashcards!", error);
      });
  };

  const handleIKnow = () => {
    const cardId = card.id;
    axios.put(`http://localhost:5088/api/FlashCard/incrementKnownCount/${cardId}`)
      .then(response => {
        console.log(`Card ${cardId} marked as mastered.`);
        handleNext();
      })
      .catch(error => {
        console.error("There was an error marking the card as mastered!", error);
      });
  };

  const handleReset = () => {
    const cardId = card.id;
    axios.put(`http://localhost:5088/api/FlashCard/resetKnownCount/${cardId}`)
      .then(response => {
        console.log(`Card ${cardId} progress reset.`);
        update();
      })
      .catch(error => {
        console.error("There was an error resetting the card progress!", error);
      });
  }


  const update = () => {
    axios.get("http://localhost:5088/api/FlashCard")
      .then(response => {
        setFlashcards(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the flashcards!", error);
      });
    
      axios.get("http://localhost:5088/api/FlashCard/selectedCategories")
      .then(response => {
        setFlashcardSelect(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the flashcard count!", error);
      });

      axios.get("http://localhost:5088/api/FlashCard/totalCount")
      .then(response => {
        setTotalCount(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the total flashcard count!", error);
      });

      axios.get("http://localhost:5088/api/FlashCard/masterdCount")
      .then(response => {
        setMasterdCount(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the masterd flashcard count!", error);
      });

      axios.get("http://localhost:5088/api/FlashCard/inProgressCount")
      .then(response => {
        setInProgressCount(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the in progress flashcard count!", error);
      });

      axios.get("http://localhost:5088/api/FlashCard/notStartedCount")
      .then(response => {
        setNotStartedCount(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the not started flashcard count!", error);
      });
  }
 

  return (
    <>
    
      <NavBar />
  
      <div className='main-container'>
        <div className='flashcard-container'>

        <div className='top-container'>

          <div className='filter-container'>

            <Select onChange={handleCategoryChange} flashcardSelect={flashcardSelect}/>
            
            <div>
              <input type="checkbox" name='hideMasterd' id='hideMasterd' onChange={handleHideMasterdChange}/>
              <label htmlFor="hideMasterd">Hide Masterd</label>
            </div>

          </div>

          <div>
            <Button variant='secondary-button' text='Shuffle' iconStart={<img src={ShuffleIcon} alt="Shuffle"/>} onClick={handleShuffle}/>
          </div>
        </div>
        
          <div className='flashcard-study-container'>
            <Flashcard card={card} showAnswer={showAnswer} setShowAnswer={setShowAnswer} />
            
            <div className='flashcard-button-container'>
              <Button variant="primary-button" text='I Know This' iconStart={<img src={ButtonIcon} alt="check icon" />} onClick={handleIKnow}/>
              <Button variant="secondary-button" text='Reset Progress' iconStart={<img src={ButtonIcon2} alt="icon"/> } onClick={handleReset}/>
            </div>
          </div>
        
          <div className='navigation-button-container'>
            <div>
              <Button variant="secondary-button" text='Previous' onClick={handlePrevious} iconStart={<img src={ChevronLeft} alt="chevron left"/>}/>
            </div>
            <div>
              <p>Card {currentIndex + 1} of {flashcards.length}</p>
            </div>
            <div>
              <Button variant="secondary-button" text='Next' onClick={handleNext} iconEnd={<img src={ChevronRight} alt="chevron right"/>}/>
            </div>
          </div>

        </div>
        <div className='statistics-container'>
          <h2>Study Statistics</h2>
          <StatsCard title='Total Cards' styling='total' icon={TotalCardsIcon} number={totalCount.toString()}/>
          <StatsCard title='Mastered' styling='mastered' icon={MasteredCardIcon} number={masterdCount.toString()}/>
          <StatsCard title='In Progress' styling='in-progress' icon={InProgressIcon} number={inProgressCount.toString()}/>
          <StatsCard title='Not Started' styling='not-started' icon={NotStartedIcon} number={notStartedCount.toString()}/>
        </div>
    
    </div>
      
    </>
  )
}

export default StudyModePage




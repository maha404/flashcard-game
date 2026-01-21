import { useState } from 'react';

export default function Tabs() { 

    const [currentPage, setCurrentPage] = useState<string>("study-mode");

    return (
         <div className='tabs'>
            <div className={currentPage === 'study-mode' ? 'active' : ''} onClick={() => setCurrentPage('study-mode')}>
              <a href="/">
                  Study Mode
              </a>
            </div>
            <div className='all-cards-option' onClick={() => setCurrentPage('all-cards')}>
              <a href="/all-cards">
                All Cards
              </a>
            </div>
          </div>
    );
}
  
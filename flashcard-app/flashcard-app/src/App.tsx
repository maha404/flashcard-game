import { use, useState } from 'react'
import axios from 'axios';
import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css'
import StudyModePage from './StudyModePage';
import AllCardsPage from './AllCardsPage';

interface Flashcard {
  id: number;
  question: string;
  answer: string;
  category?: string;
}

function App() {
  return (

  <Routes>
        <Route path="/" element={<StudyModePage />} />
        <Route path="/all-cards" element={<AllCardsPage />} />
  </Routes>

   
  )
}

export default App

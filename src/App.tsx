import React, { useEffect } from 'react';
import './App.css';
import { NavBar } from './components/nav-bar/nav-bar';
import { Greeting } from './components/greetings/greetings';
import { CareerCloudAiStack } from './components/career-history/career-history';

function App() {
  useEffect(() => {
    document.title = 'Ahmed Magdy | Senior Cloud & AI Apps Solution Engineer';
  }, []);

  return (
    <div className="App">
      <NavBar />
      <main>
        <Greeting />
        <CareerCloudAiStack />
      </main>
    </div>
  );
}

export default App;

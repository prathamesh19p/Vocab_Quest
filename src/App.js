import { useState, useEffect } from "react";
import { wordList } from "./wordlist";

function App() {
  const [word, setWord] = useState("");
  const [meaning, setMeaning] = useState("");

  useEffect(() => {
    showRandomWord();
  }, []);

  const showRandomWord = () => {
    const randomIndex = Math.floor(Math.random() * wordList.length);
    const { WORD, MEANING } = wordList[randomIndex];
    setWord(WORD);
    setMeaning(MEANING);
  };

  const lookupLinks = [
    {
      name: "Mnemonic",
      url: `https://mnemonicdictionary.com/?word=${word}`,
    },
    {
      name: "Merriam-Webster",
      url: `https://www.merriam-webster.com/dictionary/${word}`,
    },
    {
      name: "Google",
      url: `https://www.google.com/search?q=${word}+meaning`,
    },
  ];

  return (
    <div className="App">
      <div className="app-container">
        {/* Header */}
        <header className="title">
          <h1 id="title-text">GRE-Quest</h1>
        </header>

        {/* Main Word Section */}
        <main className="main-container">
          <h2 id="word">{word}</h2>
          <p id="meaning">{meaning}</p>
        </main>

        {/* Lookup Links */}
        <nav className="lookup-container">
          <ul className="lookup-list">
            {lookupLinks.map(({ name, url }) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Lookup ${word} on ${name}`}
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Action Button */}
        <div className="button-container">
          <button
            id="button"
            onClick={showRandomWord}
            aria-label="Show another word"
          >
            <i className="bi bi-arrow-right-short" id="arrow"></i>
          </button>
        </div>

        {/* Footer */}
        <footer className="footer-div">
          <p>
            &copy;{" "}
            <a
              href="https://github.com/prathamesh19p"
              target="_blank"
              rel="noopener noreferrer"
            >
              2025
            </a>
            , Prathamesh Phalke
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;

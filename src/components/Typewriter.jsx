import { useState, useEffect } from 'react';
import './Typewriter.css';

const Typewriter = ({ 
  words = ['Software Engineer'],
  typingSpeed = 100,
  deletingSpeed = 50,
  delayBetweenWords = 2000
}) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const currentWord = words[currentWordIndex];

    const handleTyping = () => {
      if (isPaused) {
        const pauseTimer = setTimeout(() => {
          setIsPaused(false);
          setIsDeleting(true);
        }, delayBetweenWords);
        return () => clearTimeout(pauseTimer);
      }

      if (!isDeleting) {
        // Typing
        if (currentText.length < currentWord.length) {
          const typingTimer = setTimeout(() => {
            setCurrentText(currentWord.substring(0, currentText.length + 1));
          }, typingSpeed);
          return () => clearTimeout(typingTimer);
        } else {
          // Finished typing, pause before deleting
          setIsPaused(true);
        }
      } else {
        // Deleting
        if (currentText.length > 0) {
          const deletingTimer = setTimeout(() => {
            setCurrentText(currentWord.substring(0, currentText.length - 1));
          }, deletingSpeed);
          return () => clearTimeout(deletingTimer);
        } else {
          // Finished deleting, move to next word
          setIsDeleting(false);
          setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
        }
      }
    };

    const cleanup = handleTyping();
    return cleanup;
  }, [currentText, isDeleting, isPaused, currentWordIndex, words, typingSpeed, deletingSpeed, delayBetweenWords]);

  return (
    <span className="typewriter">
      {currentText}
      <span className="cursor">|</span>
    </span>
  );
};

export default Typewriter;

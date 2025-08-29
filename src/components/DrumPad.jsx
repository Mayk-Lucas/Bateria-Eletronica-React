import React, { useEffect, useRef } from 'react';

function DrumPad({ padInfo, updateDisplay }) {
  const audioRef = useRef(null);

  const playSound = () => {
    audioRef.current.currentTime = 0;
    audioRef.current.play();
    updateDisplay(padInfo.id);
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.keyCode === padInfo.keyCode) {
        playSound();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [padInfo, updateDisplay]);

  return (
    <div
      className="drum-pad"
      id={padInfo.id}
      onClick={playSound}
    >
      {padInfo.keyTrigger}
      <audio
        ref={audioRef}
        className="clip"
        id={padInfo.keyTrigger}
        src={padInfo.url}
      ></audio>
    </div>
  );
}

export default DrumPad;
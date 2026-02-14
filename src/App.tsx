import { useState } from "react";
import "./App.css";

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  // Default GIF in case any URL is blank or invalid
  const defaultGif = "https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif";

  // Array of GIFs to cycle through on each "No" click (reduced to 7 to match the 7 phrases, using remaining original GIFs after removing 2,3,5,6, and adding the new ones)
  const noGifs = [
    "https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif", // 1 (original, kept)
    "https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif", // 4 (original, kept)
    "https://i.pinimg.com/originals/0d/8c/66/0d8c66adf9434bad72a680e7e53f9967.gif", // 7 (original, kept)
    "https://i.pinimg.com/originals/ee/2d/ab/ee2dab6adcb538ec70932649c018622f.gif", // 8 (original, kept)
    "https://i.pinimg.com/originals/7f/71/93/7f7193131963d7913e4eff9ad2700c7f.gif", // New 1 (added)
    "https://i.pinimg.com/originals/2e/80/3d/2e803df190f9add889d6410d5b53374c.gif", // New 2 (added)
    "https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif", // 7th (duplicate of 1 to make 7 total)
  ];

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Really sure?",
      "Think again!",
      "Last chance!",
      "Surely not?",
      "You might regret this!",
      "Give it another thought!",
      "Are you absolutely certain?",
      "This could be a mistake!",
      "Have a heart!",
      "Don't be so cold!",
      "Change of heart?",
      "Wouldn't you reconsider?",
      "Is that your final answer?",
      "You're breaking my heart ;(",
    ];

    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  // Function to get the current GIF, using default if blank
  const getCurrentGif = () => {
    const selectedGif = noGifs[noCount % noGifs.length];
    return selectedGif && selectedGif.trim() !== "" ? selectedGif : defaultGif;
  };

  return (
    <div className="centered-container">      
      <div className="valentine-container">
        {yesPressed ? (
          <>
            <img src="https://i.pinimg.com/originals/32/64/bc/3264bcc47ee47ebbdd441f9f1d203542.gif" />
            <div className="text-container">Ok yay!!!</div>
          </>
        ) : (
          <>
            <img
              className="h-[200px]"
              style={{ width: "400px", height: "240px" }}
              src={`${getCurrentGif()}?t=${noCount}`} // Uses getCurrentGif to check for blank URLs
              key={noCount} // Key to force re-render
            />
            <h1 className="text-container">Will you be my Valentine?</h1>
            <div>
              <button
                className={"yes-button"}
                style={{ fontSize: yesButtonSize }}
                onClick={() => setYesPressed(true)}
              >
                Yes
              </button>

              <button onClick={handleNoClick} className="no-button">
                {noCount === 0 ? "No" : getNoButtonText()}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
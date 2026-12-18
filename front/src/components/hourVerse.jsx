import { useEffect, useState } from "react";
import { BookOpen, Clock, Sparkles } from "lucide-react";

const verses = [
  {
    text: "I can do all things through Christ which strengtheneth me.",
    reference: "Philippians 4:13",
    reflection: "With Christ, we find strength to face every challenge."
  },
  {
    text: "Be still, and know that I am God.",
    reference: "Psalm 46:10",
    reflection: "Take a moment to be still and trust in God's presence."
  },
  {
    text: "The Lord is my shepherd; I shall not want.",
    reference: "Psalm 23:1",
    reflection: "God lovingly guides, provides and cares for His children."
  },
  {
    text: "Trust in the LORD with all thine heart; and lean not unto thine own understanding.",
    reference: "Proverbs 3:5",
    reflection: "Let faith guide your decisions and trust God's wisdom."
  },
  {
    text: "But they that wait upon the LORD shall renew their strength.",
    reference: "Isaiah 40:31",
    reflection: "Waiting on God brings renewed strength and hope."
  },
  {
    text: "The LORD is my light and my salvation; whom shall I fear?",
    reference: "Psalm 27:1",
    reflection: "God's presence gives us courage even in difficult moments."
  }
];

export default function HourVerse() {
  const getCurrentVerse = () => {
    const hour = Math.floor(Date.now() / 3600000);
    return verses[hour % verses.length];
  };

  const [verse, setVerse] = useState(getCurrentVerse());
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const updateVerse = () => {
      setVerse(getCurrentVerse());

      const now = new Date();
      const nextHour = new Date(now);
      nextHour.setHours(now.getHours() + 1, 0, 0, 0);

      const difference = nextHour - now;

      const minutes = Math.floor(difference / 60000);
      const seconds = Math.floor((difference % 60000) / 1000);

      setTimeLeft(
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
      );
    };

    updateVerse();

    const timer = setInterval(updateVerse, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hour-verse-section">

      <div className="hour-verse-container">

        <div className="hour-verse-label">
          <Sparkles size={17} />
          VERSE OF THE HOUR
        </div>

        <div className="hour-verse-content">

          <BookOpen className="hour-book-icon" size={38} />

          <h2>"{verse.text}"</h2>

          <h3>{verse.reference}</h3>

          <p>{verse.reflection}</p>

          <div className="hour-verse-footer">

            <div className="verse-timer">
              <Clock size={17} />
              Next verse in {timeLeft}
            </div>

            <a
              href={`https://www.biblegateway.com/passage/?search=${encodeURIComponent(verse.reference)}&version=KJV`}
              target="_blank"
              rel="noreferrer"
              className="verse-button"
            >
              Read Full Chapter
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}
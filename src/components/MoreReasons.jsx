import React from "react";
import "../styles/morereasons.css"; // CORRECT PATH

const MoreReasons = () => {
  const cards = [
    {
      title: "Enjoy on your TV",
      desc: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
      icon: "/reasons/reason1.png",
    },
    {
      title: "Download your shows to watch offline",
      desc: "Save your favourites easily and always have something to watch.",
      icon: "/reasons/reason2.png",
    },
    {
      title: "Watch everywhere",
      desc: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
      icon: "/reasons/reason3.png",
    },
    {
      title: "Create profiles for kids",
      desc: "Send kids on adventures with their favourite characters in a space made just for them — free with your membership.",
      icon: "/reasons/reason4.png",
    },
  ];

  return (
    <div className="more-reasons">
      <h2>More reasons to join</h2>

      <div className="reasons-grid">
        {cards.map((c, i) => (
          <div className="reason-card" key={i}>
            <div className="reason-text">
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </div>
            <img src={c.icon} alt="" className="reason-icon" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoreReasons;

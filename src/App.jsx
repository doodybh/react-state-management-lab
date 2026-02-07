// src/App.jsx

import { useState } from "react";
import "./App.css";

const App = () => {
  const [team, setTeam] = useState([]);
  const [money, setMoney] = useState(100);
  const [zombieFighters, setZombieFighters] = useState([
    {
      id: 1,
      name: "Survivor",
      price: 12,
      strength: 6,
      agility: 4,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png",
    },
    {
      id: 2,
      name: "Scavenger",
      price: 10,
      strength: 5,
      agility: 5,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png",
    },
    {
      id: 3,
      name: "Shadow",
      price: 18,
      strength: 7,
      agility: 8,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png",
    },
    {
      id: 4,
      name: "Tracker",
      price: 14,
      strength: 7,
      agility: 6,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png",
    },
    {
      id: 5,
      name: "Sharpshooter",
      price: 20,
      strength: 6,
      agility: 8,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png",
    },
    {
      id: 6,
      name: "Medic",
      price: 15,
      strength: 5,
      agility: 7,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png",
    },
    {
      id: 7,
      name: "Engineer",
      price: 16,
      strength: 6,
      agility: 5,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png",
    },
    {
      id: 8,
      name: "Brawler",
      price: 11,
      strength: 8,
      agility: 3,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png",
    },
    {
      id: 9,
      name: "Infiltrator",
      price: 17,
      strength: 5,
      agility: 9,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png",
    },
    {
      id: 10,
      name: "Leader",
      price: 22,
      strength: 7,
      agility: 6,
      img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png",
    },
  ]);

  function handleAddToTeam(fighter) {
    if (money >= fighter.price) {
      setZombieFighters(
        zombieFighters.filter(
          (boughtFighter) => boughtFighter.id != fighter.id,
        ),
      );
      setTeam([...team, fighter]);
      setMoney(money - fighter.price);
    } else {
      console.log("Not enough money");
      alert("Not enough money");
    }
  }

  let totalStrength = 0;
  let totalAgility = 0;

  for (let fighter of team) {
    totalStrength += fighter.strength;
    totalAgility += fighter.agility;
  }

  function handleRemoveFighter(fighter) {
    const updatedTeam = team.filter(
      (fighterInTeam) => fighterInTeam.id !== fighter.id,
    );
    setTeam(updatedTeam);
    setZombieFighters([...zombieFighters, fighter]);
    setMoney(money + fighter.price);
  }

  return (
    <>
      <div id="stats-ui">
        <h2>Total Strength: {totalStrength}</h2>
        <h2>Total Agility: {totalAgility}</h2>
        <h3>Money: ${money}</h3>
      </div>
      <h1>All Zombie Fighters</h1>
      {zombieFighters.map((oneFighter) => (
        <div key={oneFighter.id}>
          <h2>{oneFighter.name}</h2>
          <img className="logo" src={oneFighter.img} alt={oneFighter.name} />
          <p>Strength: {oneFighter.strength}</p>
          <p>Agility: {oneFighter.agility}</p>
          <p>Price: ${oneFighter.price}</p>
          <button onClick={() => handleAddToTeam(oneFighter)}>
            Add To Your Team
          </button>
        </div>
      ))}

      <h1>Your Zombie Fighters</h1>

      {team.length === 0 ? (
        <p>Pick some team members!</p>
      ) : (
        team.map((oneTeam) => (
          <div key={oneTeam.id}>
            <h2>{oneTeam.name}</h2>
            <img className="logo" src={oneTeam.img} alt={oneTeam.name} />
            <p>Strength: {oneTeam.strength}</p>
            <p>Agility: {oneTeam.agility}</p>
            <p>Price: ${oneTeam.price}</p>
            <button onClick={() => handleRemoveFighter(oneTeam)}>
              Remove From Team
            </button>
          </div>
        ))
      )}
    </>
  );
};

export default App;

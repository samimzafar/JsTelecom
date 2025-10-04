import React from 'react';
import './aboutTeam.css';

const AboutTeam = () => {
  const ceoData = [
    {
      id: 1,
      name: "Falak Sher",
      image: "/falak.jpg",
      title: "CEO"
    },
    {
      id: 2,
      name: "Sarmad Tariq",
      image: "/sarmad2.jpg",
      title: "CTO"
    },
    {
      id: 3,
      name: "Khan Sher",
      image: "/khansher.jpg",
      title: "COO"
    },
  ];

  const systemEngineer = {
    id: 1,
    name: "Sarmad Tariq",
    image: "/sarmad.jpg",
    title: "System Engineer"
  };

  const technicalStaff = [
    {
      id: 1,
      name: "Mr Shakoor",
      image: "/shakoor.jpg",
    },
    {
      id: 2,
      name: "Mr Rashid",
      image: "/rashid.jpg",
    },
    {
      id: 3,
      name: "Mr Ijlal",
      image: "/ajlal.jpg",
    },

    {
      id: 4,
      name: "Mr Irfan",
      image: "/irfan.jpg",
    },
    {
      id: 5,
      name: "Mr Luqman",
      image: "luqman.jpg",
    },
  ];

  const TeamCard = ({ person }:any) => (
    <div className="team-card">
      <div className="team-image">
        <img src={person.image} alt={person.name} />
      </div>
      <h3>{person.name}</h3>
      <p>{person.title}</p>
    </div>
  );

  return (
    <div className="about-team">
      <div className="team-content">
        <span className="team-subtitle">OUR TEAM</span>
        <h1 className="team-title">Meet Our Professionals</h1>
        
        {/* CEO Section */}
        <div className="team-section">
          <h2>Leadership</h2>
          <div className="ceo-grid">
            {ceoData.map((ceo) => (
              <TeamCard key={ceo.id} person={ceo} />
            ))}
          </div>
        </div>

        {/* System Engineer Section */}
        <div className="team-section">
          <h2>System Engineering</h2>
          <div className="engineer-grid">
            <TeamCard person={systemEngineer} />
          </div>
        </div>

        {/* Technical Staff Section */}
        <div className="team-section">
          <h2>Technical Staff</h2>
          <div className="staff-grid">
            {technicalStaff.map((staff) => (
              <TeamCard key={staff.id} person={staff} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutTeam;
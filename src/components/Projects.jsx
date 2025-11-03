import React, { useEffect, useRef } from "react";
import "../css/style.css";

const Projects = () => {
  const cardsRef = useRef([]);

  const projectList = [
    {
      title: "Local Barbershop Website",
      description:
        "A local Barbershop website template built with HTML, CSS, and JavaScript.",
      image: "https://www.booknetic.com/storage/photos/Blog%20Edits/Barbershop_Templates/7.png",
      link: "https://dhif216.github.io/AXA-/",
    },
    {
      title: "Personal Portfolio with Dark Mode",
      description:
        "A personal Portfolio website with dark mode feature using React.",
      image: "https://as1.ftcdn.net/v2/jpg/02/90/11/50/1000_F_290115015_tkC2z80OrkGlJZV4WfNuxM2g2qvhdfVM.jpg",
      link: "https://dhif216.github.io/Portfolio-darkmode/",
    },
    {
      title: "E commerce Website for horse tours",
      description:
        "A full-redesign of a local horse tour company's website using HTML, CSS, and JavaScript.",
      image: "https://www.uidux.com/uploads/webpcomp/1712603003_large.webp",
      link: "https://dhif216.github.io/Local-Horse-Tour-Website-Redesign/",
    },
    {
      title: "A farm local business website",
      description:
        "A full farm local business website template built with HTML, CSS, and JavaScript.",
      image: "https://images-wixmp-530a50041672c69d335ba4cf.wixmp.com/templates/image/4a78361da86728fd909b248e27040f1aef2c0a9999949c2e5e54dcc9f0068958.jpg",
      link: "https://dhif216.github.io/hippi/",
    },
  ];

useEffect(() => {
  const cards = cardsRef.current;

  const handleScroll = () => {
    const scrollY = window.scrollY + window.innerHeight;

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const offset = rect.top + window.scrollY;
      const distance = scrollY - offset;

      if (distance > 0) {
        // 🧮 Adjust these numbers for smoother, slower blur/scale transitions
        const scale = Math.max(1 - distance / 3000, 0.85); // was 2000 → slower shrink
        const translateY = Math.min(distance / 10, 100);   // was /8 → smoother float
        const blur = Math.min(distance / 800, 8);          // was /100 → blurs later

        card.style.transform = `translateY(${translateY}px) scale(${scale})`;
        card.style.filter = `blur(${blur}px)`;
        card.style.zIndex = 1000 - index;
      }
    });
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
    <section className="projects scroll-stack-scroller" id="projects">
      <div className="scroll-stack-inner container">
        <h2 className="section-title">My Latest Projects</h2>

        <div className="scroll-stack-card-wrapper">
          {projectList.map((project, index) => (
            <div
              className="scroll-stack-card"
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
            >
              <img
                src={project.image}
                alt={project.title}
                className="project-image"
              />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                View Project
              </a>
            </div>
          ))}
        </div>

        <div className="scroll-stack-end"></div>
      </div>
    </section>
  );
};

export default Projects;

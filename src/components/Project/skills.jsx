import React, { useEffect, useRef } from "react";
import './skills.css';
import Portfolio from '../../assets/portfolio.png'
import Skillswap from '../../assets/skillswap.png'
import EV from '../../assets/evWebsite.png'
import StudySync from '../../assets/StudySync.png'

const projectData = [
  {
    title: "Portfolio",
    desc: "A portfolio is a personal website or collection that shows your skills, projects, education, and achievements. It helps people understand your work and experience professionally.",
    img: Portfolio,
    tags: ["React", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/SachinKrnic/portfolio",
    demo: "https://portfolio-one-jet-66.vercel.app/"
  },
  {
    title: "SkillSwap",
    desc: "SkillSwap is a React-based platform for exchanging skills without money. It helps users connect, learn, and share skills through a simple interface.",
    img: Skillswap,
    tags: ["React", "Express.js", "Node.js", "JavaScript"],
    github: "https://skillswap.living/",
    demo: "https://skillswap.living/"
  },
  {
    title: "EV-Website",
    desc: "An EV website is a simple mini project that displays electric vehicle information, features, and designs using web technologies.",
    img: EV,
    tags: ["React", "HTML", "CSS"],
    github: "https://github.com/SachinKrnic/ev-website.git",
    demo: ""
  },
  {
    title: "StudySync",
    desc: "StudySync is a simple mini project website designed using HTML an CSS, that helps students manage and explore study materials, notes.",
    img: StudySync,
    tags: ["HTML", "CSS", "JavaScript"],
    github: "",
    demo: ""
  }
];

const Skills = ()=>{
    const scrollRef = useRef(null);

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        let animationFrameId;
        
        const scroll = () => {
            if (el.scrollWidth > 0) {
                // If scrolled past the first set of items (half the width), seamlessly reset
                if (el.scrollLeft >= (el.scrollWidth / 2)) {
                    el.scrollLeft -= (el.scrollWidth / 2);
                } else {
                    el.scrollLeft += 1; // Auto scroll speed
                }
            }
            animationFrameId = requestAnimationFrame(scroll);
        };

        animationFrameId = requestAnimationFrame(scroll);

        const handleMouseEnter = () => cancelAnimationFrame(animationFrameId);
        const handleMouseLeave = () => {
            animationFrameId = requestAnimationFrame(scroll);
        };

        // Pause auto-scroll on hover or touch
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
        el.addEventListener('touchstart', handleMouseEnter, { passive: true });
        el.addEventListener('touchend', handleMouseLeave);

        return () => {
            cancelAnimationFrame(animationFrameId);
            el.removeEventListener('mouseenter', handleMouseEnter);
            el.removeEventListener('mouseleave', handleMouseLeave);
            el.removeEventListener('touchstart', handleMouseEnter);
            el.removeEventListener('touchend', handleMouseLeave);
        };
    }, []);

    // Duplicate projects to create the infinite scroll effect
    const projectsList = [...projectData, ...projectData];

    return(
     <section id="skills">
       <span className="project">Project</span>
        <div className="projectsbox" ref={scrollRef}>
            {projectsList.map((project, index) => (
                <div className="projectDetails" key={index}>
                    <img src={project.img} alt={project.title} className="projectImg" />
                    <div className="ProjectText">
                        <h2 className="projectHead">{project.title}</h2>
                        <p className="projectDesc">{project.desc}</p>
                    </div>
                    <div className="tag-container">
                        {project.tags.map((tag, i) => <div className="tag" key={i}>{tag}</div>)}
                    </div>
                    <div className="button-group">
                        <a href={project.github} target="_blank" rel="noreferrer" className="btn-dark">GitHub</a>
                        <a href={project.demo} target="_blank" rel="noreferrer" className="btn-blue">Demo</a>
                    </div>
                </div>
            ))}
        </div>
     </section>
    )
}

export default Skills;
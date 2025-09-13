import { ReactLenis } from "lenis/react";
import { useTransform, motion, useScroll } from "framer-motion";
import { useRef, useEffect } from "react";
import PropTypes from "prop-types";
import { Github, ExternalLink } from "lucide-react"; // ✅ icons import

// =============================================================
// 🔧 HOW TO USE
// 1) Har project ka image, githubLink, aur liveLink apne hisaab se replace karo.
// 2) Small screen: animated fade/scale cards
// 3) Large screen: sticky scaling cards
// =============================================================

const authorName = "Asfandyar Khan";
const showAuthor = true;

const projects = [
  {
    title: "Companion Commerce Agency — Business Website",
    description:
      "A modern multi-page business website built with React, Tailwind CSS, and Framer Motion. Video hero, detailed service pages, testimonials, and smooth scroll animations.",
    image: "https://i.postimg.cc/nzmHvRv9/Screenshot-2025-08-28-013518.png",
    color: "#ff9900",
    githubLink: "https://github.com/asfandyar97/Companian-commerce-agency",
    liveLink: "https://companian-commerce-agency.netlify.app/",
    tech: ["React", "Tailwind CSS", "Framer Motion", "React Router"],
  },
  {
    title: "Food Store Website",
    description:
      "A responsive food e-commerce website built with React.js, JavaScript, and Tailwind CSS. Includes product listing, modern UI, and shopping cart flow.",
    image: "https://i.postimg.cc/9X7HXXHW/Screenshot-2025-08-28-014916.png",
    color: "#00cc99",
    githubLink: "https://github.com/asfandyar97/food-web",
    liveLink: "https://food-store2.netlify.app/",
    tech: ["React.js", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Flower Web",
    description:
      "A beautiful static flower shop website built with HTML, CSS, and JavaScript. Features smooth transitions, responsive design, and elegant styling.",
    image: "https://i.postimg.cc/SNRTQDMc/Screenshot-2025-08-28-015013.png",
    color: "#e91e63",
    githubLink: "https://github.com/asfandyar97/flower-web-55",
    liveLink: "https://flowe-web55.netlify.app/",
    tech: ["HTML", "CSS", "JavaScript"],
  },
];

export default function Projects() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <ReactLenis root>
      <main className="bg-black" ref={container}>
        <section className="w-full text-white bg-slate-950">
          {/* ✅ Mobile view: animated scroll cards */}
          <div className="flex flex-col gap-8 p-4 md:hidden">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                className="w-full overflow-hidden shadow-xl bg-zinc-900 rounded-2xl"
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-contain w-full h-56"
                />
                <div className="p-5">
                  <h2
                    className="mb-2 text-xl font-bold"
                    style={{ color: project.color }}
                  >
                    {project.title}
                  </h2>
                  <p className="text-sm text-gray-400">{project.description}</p>

                  {showAuthor && (
                    <p className="mt-2 text-xs text-gray-500">
                      Developed by{" "}
                      <span className="font-medium text-gray-300">
                        {authorName}
                      </span>
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 text-xs text-gray-300 border rounded-full border-gray-700/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* ✅ Code + Live buttons with icons */}
                  <div className="flex gap-6 mt-5">
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm font-medium hover:underline"
                      style={{ color: project.color }}
                    >
                      <Github size={16} /> Code
                    </a>
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm font-medium hover:underline"
                      style={{ color: project.color }}
                    >
                      <ExternalLink size={16} /> Live
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ✅ Desktop view: Sticky scroll animation */}
          <div className="hidden md:block">
            {projects.map((project, i) => {
              const targetScale = 1 - (projects.length - i) * 0.05;
              return (
                <Card
                  key={`p_${i}`}
                  i={i}
                  title={project.title}
                  color={project.color}
                  description={project.description}
                  image={project.image}
                  progress={scrollYProgress}
                  range={[i * 0.25, 1]}
                  targetScale={targetScale}
                  githubLink={project.githubLink}
                  liveLink={project.liveLink}
                  tech={project.tech}
                />
              );
            })}
          </div>
        </section>
      </main>
    </ReactLenis>
  );
}

function Card({
  i,
  title,
  description,
  image,
  color,
  progress,
  range,
  targetScale,
  githubLink,
  liveLink,
  tech = [],
}) {
  const container = useRef(null);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="sticky top-0 flex items-center justify-center h-screen project-container"
    >
      <motion.div
        style={{ scale }}
        className="relative h-auto w-[80%] origin-top project-card"
        whileHover={{ y: -8, transition: { duration: 0.3 } }}
      >
        <div className="flex flex-col w-full overflow-hidden shadow-xl md:flex-row bg-zinc-900 rounded-2xl">
          {/* Image */}
          <div className="w-full md:w-[55%] h-[300px] md:h-[400px] relative">
            <motion.img
              src={image}
              alt={title}
              loading="lazy"
              className="object-contain w-full h-full"
            />
            <div className="absolute px-3 py-1 text-xs font-medium text-white rounded-full top-4 left-4 bg-black/50">
              Project {i + 1}
            </div>
          </div>

          {/* Content */}
          <div className="w-full md:w-[45%] p-6 flex flex-col justify-between">
            <div>
              <h2
                className="mb-3 text-2xl font-bold"
                style={{ color: color }}
              >
                {title}
              </h2>
              <p className="text-sm text-gray-400">{description}</p>

              {showAuthor && (
                <p className="mt-2 text-xs text-gray-500">
                  Developed by{" "}
                  <span className="font-medium text-gray-300">{authorName}</span>
                </p>
              )}

              {tech?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs border rounded-full text-gray-300 border-gray-700/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* ✅ Code + Live buttons with icons */}
            <div className="flex gap-6 mt-6">
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm font-medium hover:underline"
                style={{ color }}
              >
                <Github size={16} /> Code
              </a>
              <a
                href={liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm font-medium hover:underline"
                style={{ color }}
              >
                <ExternalLink size={16} /> Live
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

Card.propTypes = {
  i: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  progress: PropTypes.object.isRequired,
  range: PropTypes.array.isRequired,
  targetScale: PropTypes.number.isRequired,
  githubLink: PropTypes.string.isRequired,
  liveLink: PropTypes.string.isRequired,
  tech: PropTypes.array,
};

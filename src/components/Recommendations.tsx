import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Recommendation {
  name: string;
  description: string;
  comment: string;
}

const recommendations: Recommendation[] = [
  {
    name: "Pablo Aquino (Frontend Developer Jr. | Javascript | React Js)",
    description: "Colleague at No Country",
    comment:
      "Gustavo and I were part of a job-simulation project at No Country, building a website together and handling the Frontend area. From the start he was committed to his work and always willing to help. He has solid knowledge and experience. He proved to be a resourceful person, always contributing ideas to reach the project's goals. It was a pleasure being part of the same team.",
  },
  {
    name: "Natalia Potaves (Full Stack Developer | Java | Spring Boot | SQL | Laravel | Angular)",
    description: "Colleague at No Country",
    comment:
      "I worked with Gustavo on a project at No Country. He is a very responsible, committed professional with extensive knowledge of Front-End development. He also shows great willingness to help teammates, being collaborative, empathetic, and always contributing to the team to meet the project's goals and objectives.",
  },
  {
    name: "Sofía Allegretti (UX UI Designer)",
    description: "Colleague at No Country",
    comment:
      "I worked with Gustavo on a web design and development team. He is a committed and responsible professional, always willing to listen to the team's needs and solve problems as they came up. He is an empathetic, polite, and resourceful person, with solid knowledge in his field.",
  },
];

const Recommendations = () => {
  const ref = useRef(null);
  const isInView = useInView(ref);

  return (
    <div
      ref={ref}
      className="w-full flex flex-col items-center justify-center gap-10 px-4 md:px-12 lg:px-24"
      style={{ maxWidth: "1200px", margin: "0 auto" }}
    >
      <motion.h1
        className="text-white text-4xl mb-10 self-start mt-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Recommendations
      </motion.h1>
      <div className="flex flex-col md:flex-row md:flex-wrap gap-8 w-full justify-center">
        {recommendations.map((rec, index) => (
          <motion.div
            key={index}
            className="bg-button rounded-3xl flex flex-col justify-center p-5 text-left
                       w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
            transition={{ duration: 0.4, delay: 0.6 + 0.2 * index }}
          >
            <p className="text-white text-xl font-bold">{rec.name}</p>
            <p className="text-gray-300 text-lg">{rec.description}</p>
            <p className="text-gray-200 text-base mt-2">{rec.comment}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Recommendations;

import { motion } from "framer-motion";

const techStack = {
  Frontend: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Redux", "Tailwind CSS", "Shadcn UI", "MUI", "Ant Design"],
  Backend: ["Node.js", "Express.js", "MongoDB", "Mongoose", "PostgreSQL", "Prisma"],
  Languages: ["Python", "C", "C++", "Java"],
  Tools: ["Git", "GitHub", "Figma", "Netlify", "Vercel", "Stripe", "Firebase", "NextAuth", "AppWrite"],
};

const TechStack = () => {
  return (
    <section id="tech-stack" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">
            <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Modern technologies for building scalable applications
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(techStack).map(([category, skills], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-6 rounded-2xl hover:border-primary/50 smooth-transition"
            >
              <h3 className="text-xl font-bold mb-4 text-primary">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1, rotate: 2 }}
                    className="px-3 py-1.5 text-sm rounded-lg bg-muted/50 text-foreground border border-border/50 backdrop-blur-sm hover:border-primary/50 hover:text-primary smooth-transition cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Constellation Visualization */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 relative h-64 max-w-4xl mx-auto"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full h-full">
              {/* Center Circle */}
              <motion.div
                className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="glass-card w-32 h-32 rounded-full flex items-center justify-center border-2 border-primary/30">
                  <span className="text-2xl font-bold gradient-text">Full Stack</span>
                </div>
              </motion.div>

              {/* Orbiting Skills */}
              {["React", "Node.js", "PostgreSQL", "TypeScript", "Next.js", "Prisma"].map((skill, index) => {
                const angle = (index / 6) * 2 * Math.PI;
                const radius = 140;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <motion.div
                    key={skill}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    }}
                    animate={{
                      y: [0, -15, 0],
                    }}
                    transition={{
                      duration: 2 + index * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <div className="glass-card px-4 py-2 rounded-full text-sm font-medium text-foreground border border-primary/20 hover:border-primary/50 smooth-transition">
                      {skill}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;

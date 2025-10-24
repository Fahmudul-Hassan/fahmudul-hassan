import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "NordCom",
    description: "Full-stack e-commerce platform for electronics with advanced filtering, persistent cart, and smooth checkout experience.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "TypeScript", "Redux"],
    gradient: "from-primary to-accent",
    live: "#",
    github: "#",
  },
  {
    title: "Opinia",
    description: "Comprehensive review portal system with admin approval, voting, comments, and premium content via integrated payments.",
    tags: ["Next.js", "Express.js", "PostgreSQL", "Shadcn", "TypeScript"],
    gradient: "from-secondary to-primary",
    live: "#",
    github: "#",
  },
  {
    title: "Elevara Career Flow",
    description: "Web3 education demo showcasing career pathway simulation with verifiable credentials and decentralized identity.",
    tags: ["Web3", "Decentralized Identity", "Verifiable Credentials"],
    gradient: "from-accent to-secondary",
    live: "#",
    github: "#",
  },
  {
    title: "SkillProof Academy",
    description: "Educational platform with skill verification system, enabling learners to prove their capabilities through blockchain.",
    tags: ["Web3", "Education", "Blockchain", "Verification"],
    gradient: "from-primary to-secondary",
    live: "#",
    github: "#",
  },
  {
    title: "Identity Harvest",
    description: "Decentralized digital identity ownership system empowering users with control over their personal data.",
    tags: ["Web3", "DID", "Privacy", "Decentralization"],
    gradient: "from-secondary to-accent",
    live: "#",
    github: "#",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Innovative solutions across Web2 and Web3 ecosystems
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="glass-card p-6 rounded-2xl h-full flex flex-col hover:border-primary/50 smooth-transition relative overflow-hidden">
                {/* Animated Gradient Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 smooth-transition blur-xl`}
                />

                <div className="relative z-10 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary smooth-transition">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground mb-4 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs rounded-full bg-muted/50 text-primary border border-primary/20 backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => window.open(project.live, "_blank")}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => window.open(project.github, "_blank")}
                    >
                      <Github className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

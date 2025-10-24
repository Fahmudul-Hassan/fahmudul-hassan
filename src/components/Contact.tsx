import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactInfo = [
  { icon: Mail, label: "Email", value: "fahmudul234@gmail.com", link: "mailto:fahmudul234@gmail.com" },
  { icon: Phone, label: "Phone", value: "+880 1333098378", link: "tel:+8801333098378" },
  { icon: MapPin, label: "Location", value: "Dhaka, Bangladesh", link: null },
];

const socialLinks = [
  { icon: Github, label: "GitHub", link: "https://github.com/yourusername" },
  { icon: Linkedin, label: "LinkedIn", link: "https://linkedin.com/in/yourusername" },
];

const Contact = () => {
  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">
            <span className="gradient-text">Get In Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Let's build something extraordinary together
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-12 rounded-2xl relative overflow-hidden"
          >
            {/* Animated Background Glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-glow-pulse" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/20 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: "1s" }} />

            <div className="relative z-10">
              {/* Contact Info Grid */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">
                      {item.label}
                    </h3>
                    {item.link ? (
                      <a
                        href={item.link}
                        className="text-foreground hover:text-primary smooth-transition font-medium"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-foreground font-medium">{item.value}</p>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="flex justify-center gap-4 pt-6 border-t border-border/50"
              >
                {socialLinks.map((social) => (
                  <Button
                    key={social.label}
                    variant="outline"
                    size="lg"
                    onClick={() => window.open(social.link, "_blank")}
                    className="group"
                  >
                    <social.icon className="h-5 w-5 mr-2 group-hover:text-primary smooth-transition" />
                    {social.label}
                  </Button>
                ))}
              </motion.div>

              {/* CTA Text */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                className="text-center mt-8 text-lg text-muted-foreground"
              >
                Open to opportunities and collaborations
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

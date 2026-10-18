import { motion } from "motion/react";
import { socials } from "./constants";
import { container, fadeUp, slideInRight } from "./animations";

const getBrandColors = (label) => {
  const colors = {
    "Email": { default: "text-zinc-500", hover: "#f87171" },
    "WhatsApp": { default: "text-zinc-500", hover: "#128C7E" },
    "LinkedIn": { default: "text-zinc-500", hover: "#0077B5" },
    "GitHub": { default: "text-zinc-500", hover: "#333333" },
  };
  return colors[label] || { default: "text-zinc-500", hover: "hover:text-primary" };
};

export function SocialsSection({ isSmall }) {
  return (
    <motion.div
      key={`socials-${isSmall}`}
      initial="hidden"
      animate="show"
      variants={container}
      className="order-3 flex justify-center gap-10 lg:flex-col lg:items-end md:mb-0 mb-9"
    >
      {socials.map(({ icon: Icon, href, label }) => {
        const colors = getBrandColors(label);
        
        return (
          <motion.a
            key={label}
            href={href}
            target="_blank"
            aria-label={label}
            variants={isSmall ? fadeUp : slideInRight}
            whileTap={{ 
              scale: 0.9,
              transition: {
                type: "spring",
                stiffness: 400,
                damping: 15,
              }
            }}
            whileHover={{
              color: getBrandColors(label).hover,
              transition: {
                type: "spring",
                stiffness: 400,
                damping: 15,
              }
            }}
            className={`flex h-8 w-8 items-center justify-center rounded-full ${colors.default}`}
          >
            <Icon className="h-8 w-8 " />
          </motion.a>
        );
      })}
    </motion.div>
  );
}
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const RocketCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(45);
  const [isVisible, setIsVisible] = useState(false);
  const [lastPosition, setLastPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const newX = e.clientX;
      const newY = e.clientY;
      
      // Calculate angle based on movement direction
      const deltaX = newX - lastPosition.x;
      const deltaY = newY - lastPosition.y;
      
      if (Math.abs(deltaX) > 1 || Math.abs(deltaY) > 1) {
        const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
        setRotation(angle);
      }
      
      setPosition({ x: newX, y: newY });
      setLastPosition({ x: newX, y: newY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [lastPosition]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed pointer-events-none z-[9999] hidden md:block"
      animate={{
        x: position.x - 12,
        y: position.y - 12,
        rotate: rotation,
      }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 28,
        mass: 0.5,
      }}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_0_8px_hsl(187_96%_42%/0.8)]"
      >
        {/* Rocket body */}
        <path
          d="M12 2L8 10L12 8L16 10L12 2Z"
          fill="hsl(187 96% 42%)"
          stroke="hsl(187 96% 52%)"
          strokeWidth="0.5"
        />
        {/* Rocket fins */}
        <path
          d="M8 10L6 14L10 12L8 10Z"
          fill="hsl(263 70% 50%)"
        />
        <path
          d="M16 10L18 14L14 12L16 10Z"
          fill="hsl(263 70% 50%)"
        />
        {/* Rocket flame */}
        <path
          d="M10 12L12 18L14 12L12 14L10 12Z"
          fill="hsl(330 100% 71%)"
          className="animate-pulse"
        />
        <path
          d="M11 14L12 20L13 14L12 16L11 14Z"
          fill="hsl(45 100% 60%)"
          className="animate-pulse"
        />
      </svg>
    </motion.div>
  );
};

export default RocketCursor;

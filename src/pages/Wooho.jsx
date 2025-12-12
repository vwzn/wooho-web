import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Send, ArrowRight, Star, Users, GamepadIcon, Eye, ChevronDown, Sparkles, Mail, Phone, MapPin, Clock, Volume2, VolumeX, Menu, X, Instagram, Twitter, Youtube, Facebook, Headphones, Award, Shield, Zap } from 'lucide-react';
import * as THREE from 'three';

// Import font dari Google Fonts
const fontStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700;900&family=Exo+2:wght@300;400;500;600;700&family=Rajdhani:wght@300;400;500;600;700&family=Share+Tech+Mono&display=swap');
  
  .font-orbitron {
    font-family: 'Orbitron', sans-serif;
  }
  
  .font-exo {
    font-family: 'Exo 2', sans-serif;
  }
  
  .font-rajdhani {
    font-family: 'Rajdhani', sans-serif;
  }
  
  .font-tech {
    font-family: 'Share Tech Mono', monospace;
  }
  
  .cyber-text {
    font-family: 'Orbitron', sans-serif;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
  
  .cyber-glitch {
    position: relative;
    display: inline-block;
  }
  
  .cyber-glitch::before,
  .cyber-glitch::after {
    content: attr(data-text);
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
  
  .cyber-glitch::before {
    left: 2px;
    text-shadow: -2px 0 #ff0080;
    clip: rect(44px, 450px, 56px, 0);
    animation: glitch-anim 5s infinite linear alternate-reverse;
  }
  
  .cyber-glitch::after {
    left: -2px;
    text-shadow: -2px 0 #00ffff;
    clip: rect(44px, 450px, 56px, 0);
    animation: glitch-anim2 5s infinite linear alternate-reverse;
  }
  
  @keyframes glitch-anim {
    0% { clip: rect(42px, 9999px, 44px, 0); }
    5% { clip: rect(12px, 9999px, 59px, 0); }
    10% { clip: rect(48px, 9999px, 29px, 0); }
    15% { clip: rect(42px, 9999px, 73px, 0); }
    20% { clip: rect(63px, 9999px, 27px, 0); }
    25% { clip: rect(34px, 9999px, 55px, 0); }
    30% { clip: rect(86px, 9999px, 73px, 0); }
    35% { clip: rect(20px, 9999px, 20px, 0); }
    40% { clip: rect(26px, 9999px, 60px, 0); }
    45% { clip: rect(25px, 9999px, 66px, 0); }
    50% { clip: rect(57px, 9999px, 98px, 0); }
    55% { clip: rect(5px, 9999px, 46px, 0); }
    60% { clip: rect(82px, 9999px, 31px, 0); }
    65% { clip: rect(54px, 9999px, 27px, 0); }
    70% { clip: rect(28px, 9999px, 99px, 0); }
    75% { clip: rect(45px, 9999px, 69px, 0); }
    80% { clip: rect(23px, 9999px, 85px, 0); }
    85% { clip: rect(54px, 9999px, 84px, 0); }
    90% { clip: rect(45px, 9999px, 47px, 0); }
    95% { clip: rect(37px, 9999px, 20px, 0); }
    100% { clip: rect(4px, 9999px, 91px, 0); }
  }
  
  @keyframes glitch-anim2 {
    0% { clip: rect(65px, 9999px, 100px, 0); }
    5% { clip: rect(52px, 9999px, 74px, 0); }
    10% { clip: rect(79px, 9999px, 85px, 0); }
    15% { clip: rect(75px, 9999px, 5px, 0); }
    20% { clip: rect(67px, 9999px, 61px, 0); }
    25% { clip: rect(14px, 9999px, 79px, 0); }
    30% { clip: rect(1px, 9999px, 66px, 0); }
    35% { clip: rect(86px, 9999px, 30px, 0); }
    40% { clip: rect(23px, 9999px, 98px, 0); }
    45% { clip: rect(85px, 9999px, 72px, 0); }
    50% { clip: rect(71px, 9999px, 75px, 0); }
    55% { clip: rect(2px, 9999px, 48px, 0); }
    60% { clip: rect(30px, 9999px, 16px, 0); }
    65% { clip: rect(59px, 9999px, 50px, 0); }
    70% { clip: rect(41px, 9999px, 62px, 0); }
    75% { clip: rect(2px, 9999px, 82px, 0); }
    80% { clip: rect(47px, 9999px, 73px, 0); }
    85% { clip: rect(3px, 9999px, 27px, 0); }
    90% { clip: rect(26px, 9999px, 55px, 0); }
    95% { clip: rect(42px, 9999px, 97px, 0); }
    100% { clip: rect(38px, 9999px, 49px, 0); }
  }
`;

const Logo = ({ darkMode, className = "h-16 w-auto" }) => (
  <div className="relative">
    <img 
      src={darkMode ? "/src/assets/img/2.png" : "/src/assets/img/3.png"} 
      alt="Wooho Live Logo" 
      className={className}
      onError={(e) => {
        e.target.style.display = 'none';
        e.target.nextSibling.style.display = 'block';
      }}
    />
    <div className={`hidden text-3xl font-bold cyber-text ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      WOO<span className={darkMode ? 'text-neon-blue' : 'text-blue-600'}>HO</span>
    </div>
  </div>
);

// Responsive Three.js Background Component
const ThreeBackground = ({ darkMode, isPlaying }) => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const frameRef = useRef(null);
  const particlesRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current || !darkMode) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });
    
    // Optimize for mobile
    const pixelRatio = Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1 : 1.5);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create simplified particles for mobile
    const createParticles = (count, size, colors) => {
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(count * 3);
      const particleColors = new Float32Array(count * 3);

      // Reduce particle count on mobile
      const particleCount = window.innerWidth < 768 ? Math.floor(count * 0.5) : count;

      for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * (window.innerWidth < 768 ? 100 : 200);
        positions[i + 1] = (Math.random() - 0.5) * (window.innerWidth < 768 ? 100 : 200);
        positions[i + 2] = (Math.random() - 0.5) * (window.innerWidth < 768 ? 50 : 100);

        const color = colors[Math.floor(Math.random() * colors.length)];
        particleColors[i] = color.r;
        particleColors[i + 1] = color.g;
        particleColors[i + 2] = color.b;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

      const material = new THREE.PointsMaterial({
        size: window.innerWidth < 768 ? size * 0.8 : size,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
      });

      return new THREE.Points(geometry, material);
    };

    // Particle colors
    const neonColors = [
      new THREE.Color(0x00ffff),
      new THREE.Color(0xff0080),
      new THREE.Color(0x00ff80),
      new THREE.Color(0x0080ff)
    ];

    // Create particles (fewer on mobile)
    const particles = createParticles(window.innerWidth < 768 ? 800 : 2000, 0.8, neonColors);
    scene.add(particles);
    particlesRef.current = particles;

    // Create simple shapes only on desktop
    if (window.innerWidth >= 768) {
      const torusGeometry = new THREE.TorusGeometry(12, 3, 16, 100);
      const torusMaterial = new THREE.MeshBasicMaterial({
        color: 0x00ffff,
        wireframe: true,
        transparent: true,
        opacity: 0.3
      });
      const torus = new THREE.Mesh(torusGeometry, torusMaterial);
      torus.position.z = -10;
      scene.add(torus);
    }

    // Animation
    const clock = new THREE.Clock();
    
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Rotate particles
      if (particlesRef.current) {
        particlesRef.current.rotation.x = time * 0.05;
        particlesRef.current.rotation.y = time * 0.1;
        
        // Pulse particles with music
        if (isPlaying) {
          const pulse = 1 + Math.sin(time * 4) * 0.1;
          particlesRef.current.scale.setScalar(pulse);
        }
      }

      // Optimize camera movement for mobile
      if (isPlaying && window.innerWidth >= 768) {
        camera.position.x = Math.sin(time * 0.1) * 3;
        camera.position.y = Math.cos(time * 0.15) * 2;
      } else {
        camera.position.x = 0;
        camera.position.y = 0;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      
      // Adjust particle density on resize
      if (particlesRef.current) {
        const particles = particlesRef.current.geometry.attributes.position.array;
        const scale = width < 768 ? 0.5 : 1;
        for (let i = 0; i < particles.length; i += 3) {
          particles[i] = particles[i] * scale;
          particles[i + 1] = particles[i + 1] * scale;
        }
        particlesRef.current.geometry.attributes.position.needsUpdate = true;
      }
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && rendererRef.current) {
        mountRef.current.removeChild(rendererRef.current.domElement);
      }
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
      if (sceneRef.current) {
        sceneRef.current.traverse((object) => {
          if (object.geometry) object.geometry.dispose();
          if (object.material) object.material.dispose();
        });
      }
    };
  }, [darkMode, isPlaying]);

  return <div ref={mountRef} className="fixed inset-0 pointer-events-none z-0" />;
};

const CyberApp = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [showMusicAlert, setShowMusicAlert] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const { scrollYProgress } = useScroll();

  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -100]);

  // Check mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = fontStyles;
    document.head.appendChild(style);

    const handleFirstInteraction = () => {
      setShowMusicAlert(false);
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('scroll', handleFirstInteraction);
    };

    document.addEventListener('click', handleFirstInteraction);
    document.addEventListener('scroll', handleFirstInteraction);

    const handleScroll = () => {
      const sections = ['home', 'about', 'features', 'games', 'team', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
      
      // Close mobile menu on scroll
      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      document.head.removeChild(style);
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('scroll', handleFirstInteraction);
    };
  }, [mobileMenuOpen]);

  const toggleMusic = () => {
    setIsPlaying(!isPlaying);
    setShowMusicAlert(false);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const features = [
    {
      icon: <GamepadIcon className="w-8 h-8" />,
      title: 'Gaming Focus',
      description: 'Khusus untuk game-game populer seperti Mobile Legends, PUBG, Valorant, dan banyak lagi.'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Professional Host',
      description: 'Host-host berkualitas dengan skill gaming tinggi dan kemampuan entertain yang baik.'
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: 'Interactive Chat',
      description: 'Fitur chat interaktif dengan sistem gift dan reward untuk viewer.'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Multi-Platform',
      description: 'Tersedia di website dan aplikasi mobile untuk pengalaman menonton terbaik.'
    }
  ];

  const games = [
    { name: 'Mobile Legends', icon: '📱', popularity: '95%' },
    { name: 'PUBG Mobile', icon: '🎯', popularity: '88%' },
    { name: 'Valorant', icon: '🔫', popularity: '82%' },
    { name: 'Free Fire', icon: '🔥', popularity: '78%' },
    { name: 'Genshin Impact', icon: '⚔️', popularity: '75%' },
    { name: 'Apex Legends', icon: '🎖️', popularity: '70%' }
  ];

  const teamMembers = [
    {
      id: 1,
      name: 'Alex Chen',
      role: 'CEO & Founder',
      image: '👨‍💼',
      bio: 'Visionary leader with 10+ years in tech innovation and digital transformation.',
      skills: ['Strategy', 'Leadership', 'Innovation']
    },
    {
      id: 2,
      name: 'Sarah Rodriguez',
      role: 'CTO',
      image: '👩‍💻',
      bio: 'Tech evangelist passionate about scalable architecture and cutting-edge solutions.',
      skills: ['Architecture', 'AI/ML', 'Blockchain']
    },
    {
      id: 3,
      name: 'Mike Thompson',
      role: 'Lead Developer',
      image: '🧑‍💻',
      bio: 'Full-stack wizard with expertise in React, Node.js, and cloud technologies.',
      skills: ['React', 'Node.js', 'AWS']
    }
  ];

  const socialLinks = [
    { icon: <Twitter className="w-5 h-5" />, label: 'Twitter' },
    { icon: <Instagram className="w-5 h-5" />, label: 'Instagram' },
    { icon: <Facebook className="w-5 h-5" />, label: 'Facebook' },
    { icon: <Youtube className="w-5 h-5" />, label: 'YouTube' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setFormData({ name: '', email: '', message: '' });
    alert('Pesan terkirim! Kami akan menghubungi Anda segera.');
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        duration: 0.6
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 40,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 40
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.03,
      y: -5,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const staggerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const floatingVariants = {
    float: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.2
      }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const mobileMenuItemVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 }
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 font-exo overflow-x-hidden ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white' 
        : 'bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 text-gray-900'
    }`}>
      
      {/* Enhanced 3D Background for Dark Mode */}
      {darkMode && <ThreeBackground darkMode={darkMode} isPlaying={isPlaying} />}

      {/* Music Control */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className={`fixed ${isMobile ? 'top-20 right-3' : 'top-24 right-4'} z-50 flex flex-col items-end gap-3`}
      >
        {/* Music Alert */}
        <AnimatePresence>
          {showMusicAlert && !isMobile && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.8 }}
              className={`px-3 py-2 rounded-lg border backdrop-blur-sm font-rajdhani font-semibold text-sm ${
                darkMode 
                  ? 'bg-black/60 border-neon-pink text-neon-pink' 
                  : 'bg-white/90 border-purple-500 text-purple-600'
              }`}
            >
              🎵 Click to play
            </motion.div>
          )}
        </AnimatePresence>

        {/* Music Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleMusic}
          className={`p-3 rounded-lg border backdrop-blur-sm transition-all duration-200 ${
            darkMode
              ? 'bg-black/60 border-neon-cyan hover:bg-neon-cyan/20'
              : 'bg-white/90 border-blue-500 hover:bg-blue-100'
          } ${isPlaying ? 'text-neon-green' : 'text-gray-400'}`}
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? (
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Volume2 size={isMobile ? 20 : 24} />
            </motion.div>
          ) : (
            <VolumeX size={isMobile ? 20 : 24} />
          )}
        </motion.button>
      </motion.div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 w-full z-40 transition-all duration-300 font-rajdhani ${
          darkMode 
            ? 'bg-gray-900/95 backdrop-blur-md border-b border-neon-blue/20' 
            : 'bg-white/95 backdrop-blur-md border-b border-blue-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-2 sm:gap-3"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Logo darkMode={darkMode} className="h-10 sm:h-12 w-auto" />
              </motion.div>
              <motion.div 
                className={`text-xl sm:text-2xl font-bold cyber-text hidden sm:block ${
                  darkMode ? 'text-neon-green' : 'text-green-600'
                }`}
              >
                WOO<span className={darkMode ? 'text-neon-blue' : 'text-blue-600'}>HO</span> LIVE
              </motion.div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-4 lg:gap-6 font-rajdhani font-semibold">
              {['home', 'about', 'features', 'games', 'team', 'contact'].map((item) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`relative capitalize transition-all duration-200 px-3 py-1.5 lg:px-4 lg:py-2 rounded-full text-sm lg:text-base ${
                    activeSection === item
                      ? darkMode 
                        ? 'text-neon-pink bg-neon-pink/10' 
                        : 'text-purple-600 bg-purple-100'
                      : darkMode 
                        ? 'text-gray-300 hover:text-neon-cyan hover:bg-neon-cyan/10' 
                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-100'
                  }`}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item}
                  {activeSection === item && (
                    <motion.div
                      layoutId="navIndicator"
                      className={`absolute inset-0 rounded-full border ${
                        darkMode ? 'border-neon-pink' : 'border-purple-500'
                      }`}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 sm:p-3 rounded-lg transition-all duration-200 ${
                  darkMode 
                    ? 'bg-neon-blue/20 text-neon-blue hover:bg-neon-blue/30' 
                    : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                }`}
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun size={isMobile ? 18 : 20} /> : <Moon size={isMobile ? 18 : 20} />}
              </motion.button>

              {/* Mobile Menu Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={toggleMobileMenu}
                className={`md:hidden p-2 rounded-lg transition-all duration-200 ${
                  darkMode 
                    ? 'hover:bg-gray-800' 
                    : 'hover:bg-gray-100'
                }`}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className={`hidden sm:flex px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-bold transition-all relative overflow-hidden font-rajdhani text-sm sm:text-base ${
                  darkMode
                    ? 'bg-gradient-to-r from-neon-blue to-neon-pink text-black hover:shadow-lg hover:shadow-neon-pink/30'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-purple-500/30'
                }`}
              >
                <span className="relative z-10">Contact</span>
              </motion.button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                variants={mobileMenuVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className={`md:hidden mt-4 pb-4 rounded-xl border backdrop-blur-lg ${
                  darkMode 
                    ? 'bg-gray-900/95 border-neon-blue/30' 
                    : 'bg-white/95 border-blue-200'
                }`}
              >
                <div className="flex flex-col space-y-1 px-2">
                  {['home', 'about', 'features', 'games', 'team', 'contact'].map((item) => (
                    <motion.button
                      key={item}
                      variants={mobileMenuItemVariants}
                      onClick={() => scrollToSection(item)}
                      className={`capitalize px-4 py-3 rounded-lg text-left transition-all duration-200 font-rajdhani font-semibold ${
                        activeSection === item
                          ? darkMode 
                            ? 'text-neon-pink bg-neon-pink/10' 
                            : 'text-purple-600 bg-purple-100'
                          : darkMode 
                            ? 'text-gray-300 hover:text-neon-cyan hover:bg-neon-cyan/10' 
                            : 'text-gray-600 hover:text-blue-600 hover:bg-blue-100'
                      }`}
                    >
                      {item}
                    </motion.button>
                  ))}
                  <motion.button
                    variants={mobileMenuItemVariants}
                    onClick={() => scrollToSection('contact')}
                    className={`mt-2 px-4 py-3 rounded-lg font-bold text-center transition-all font-rajdhani ${
                      darkMode
                        ? 'bg-gradient-to-r from-neon-blue to-neon-pink text-black'
                        : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    }`}
                  >
                    Contact Us
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 sm:pt-20">
        <motion.div
          style={{ 
            opacity: heroOpacity,
            scale: heroScale,
            y: heroY
          }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20 w-full"
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={itemVariants}
              className="flex justify-center mb-6 sm:mb-8"
            >
              <motion.div
                className="relative"
                whileHover={{ scale: isMobile ? 1 : 1.1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Logo darkMode={darkMode} className="h-32 sm:h-48 w-auto mx-auto drop-shadow-lg" />
                <motion.div
                  className={`absolute inset-0 rounded-full blur-xl ${
                    darkMode ? 'bg-neon-blue/30' : 'bg-blue-400/30'
                  }`}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className={`inline-flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-full font-tech mb-6 sm:mb-8 border backdrop-blur-sm text-xs sm:text-sm ${
                darkMode 
                  ? 'bg-neon-green/10 border-neon-green text-neon-green' 
                  : 'bg-green-100 border-green-400 text-green-600'
              }`}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🔴
              </motion.div>
              LIVE NOW • 2.4K VIEWERS
              {isPlaying && (
                <motion.div
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="ml-1 sm:ml-2"
                >
                  🎵
                </motion.div>
              )}
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className={`cyber-text text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 sm:mb-8 leading-tight px-2 ${
                darkMode ? '' : 'text-gray-900'
              }`}
            >
              <motion.span
                className="cyber-glitch"
                data-text="WOO"
                whileHover={{ scale: isMobile ? 1 : 1.05 }}
              >
                WOO
              </motion.span>
              <span className={darkMode ? 'text-neon-blue' : 'text-blue-600'}>HO</span>
              <motion.span 
                className={`block cyber-glitch mt-2 ${darkMode ? 'text-neon-green' : 'text-green-600'}`}
                data-text="LIVE ID"
                whileHover={{ scale: isMobile ? 1 : 1.05 }}
              >
                LIVE ID
              </motion.span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className={`text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-12 max-w-3xl lg:max-w-4xl mx-auto leading-relaxed font-exo px-4 ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              Platform <span className={`${darkMode ? 'text-neon-pink' : 'text-purple-600'} font-bold font-rajdhani`}>Live Streaming Gaming</span> #1 di Indonesia. 
              Nikmati pengalaman streaming terbaik dengan host profesional 24/7.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mb-12 sm:mb-16 font-rajdhani px-4"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg flex items-center justify-center gap-2 sm:gap-4 transition-all relative overflow-hidden group ${
                  darkMode
                    ? 'bg-gradient-to-r from-neon-blue to-neon-pink text-black'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                }`}
              >
                <motion.span
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <GamepadIcon size={isMobile ? 20 : 24} />
                </motion.span>
                Mulai Streaming
                <ArrowRight size={isMobile ? 18 : 22} />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg border-2 flex items-center justify-center gap-2 sm:gap-4 transition-all backdrop-blur-sm ${
                  darkMode
                    ? 'border-neon-green text-neon-green hover:bg-neon-green hover:text-black'
                    : 'border-green-500 text-green-600 hover:bg-green-500 hover:text-white'
                }`}
              >
                <Eye size={isMobile ? 20 : 24} />
                Tonton Stream
              </motion.button>
            </motion.div>

            <motion.div
              variants={staggerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto font-rajdhani px-2"
            >
              {[
                { number: '500K+', label: 'Daily Users', icon: <Users className={`w-5 h-5 sm:w-6 sm:h-6 ${darkMode ? 'text-neon-green' : 'text-green-500'}`} /> },
                { number: '50+', label: 'Pro Hosts', icon: <Star className={`w-5 h-5 sm:w-6 sm:h-6 ${darkMode ? 'text-neon-pink' : 'text-pink-500'}`} /> },
                { number: '10M+', label: 'Monthly Views', icon: <Eye className={`w-5 h-5 sm:w-6 sm:h-6 ${darkMode ? 'text-neon-blue' : 'text-blue-500'}`} /> },
                { number: '24/7', label: 'Live Streaming', icon: <Sparkles className={`w-5 h-5 sm:w-6 sm:h-6 ${darkMode ? 'text-neon-cyan' : 'text-cyan-500'}`} /> }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={cardVariants}
                  whileHover={isMobile ? {} : "hover"}
                  className={`text-center p-4 sm:p-6 rounded-xl sm:rounded-2xl border-2 backdrop-blur-sm transition-all duration-300 ${
                    darkMode 
                      ? 'bg-black/30 border-neon-blue/30 hover:border-neon-pink' 
                      : 'bg-white/50 border-blue-200 hover:border-purple-300'
                  }`}
                >
                  <motion.div 
                    className="flex justify-center mb-2 sm:mb-4"
                    whileHover={isMobile ? {} : { scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {stat.icon}
                  </motion.div>
                  <motion.div 
                    className={`text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2 font-orbitron ${
                      darkMode ? 'text-neon-cyan' : 'text-blue-600'
                    }`}
                  >
                    {stat.number}
                  </motion.div>
                  <div className={`text-xs sm:text-sm font-medium font-tech ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-12 sm:mt-16 font-tech"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`inline-flex flex-col items-center gap-1 sm:gap-2 ${
                  darkMode ? 'text-neon-cyan' : 'text-blue-600'
                }`}
              >
                <span className="text-xs sm:text-sm">Scroll untuk explore</span>
                <ChevronDown size={isMobile ? 16 : 20} />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 sm:py-24 md:py-32 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className={`cyber-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 ${
              darkMode ? '' : 'text-gray-900'
            }`}>
              TENTANG <span className={darkMode ? 'text-neon-pink' : 'text-purple-600'}>WOOHO</span>
            </h2>
            <motion.div 
              className={`w-24 h-1.5 sm:h-2 mx-auto mb-6 sm:mb-8 ${
                darkMode ? 'bg-gradient-to-r from-neon-cyan to-neon-pink' : 'bg-gradient-to-r from-blue-500 to-purple-500'
              }`}
              initial={{ width: 0 }}
              whileInView={{ width: "6rem" }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
            <motion.p 
              className={`text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl lg:max-w-4xl mx-auto leading-relaxed font-exo px-4 ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <span className={`${darkMode ? 'text-neon-green' : 'text-green-600'} font-bold font-rajdhani`}>Wooho Live ID</span> adalah platform live streaming gaming terdepan di Indonesia 
              yang menghubungkan talenta-talenta gaming terbaik dengan jutaan penggemar game.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 font-exo"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                whileHover={isMobile ? {} : "hover"}
                className={`p-6 sm:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl border-2 backdrop-blur-sm transition-all duration-300 group ${
                  darkMode 
                    ? 'bg-black/30 border-neon-blue/30 hover:border-neon-pink' 
                    : 'bg-white/50 border-blue-200 hover:border-purple-300'
                }`}
              >
                <motion.div 
                  className={`text-3xl sm:text-4xl mb-4 sm:mb-6 transition-colors duration-300 ${
                    darkMode ? 'group-hover:text-neon-pink' : 'group-hover:text-purple-600'
                  }`}
                  whileHover={isMobile ? {} : { scale: 1.1 }}
                >
                  {feature.icon}
                </motion.div>
                <motion.h3 
                  className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 font-rajdhani ${
                    darkMode ? 'text-neon-cyan' : 'text-blue-600'
                  }`}
                >
                  {feature.title}
                </motion.h3>
                <motion.p 
                  className={`text-sm sm:text-base leading-relaxed ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  {feature.description}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Games Section */}
      <section id="games" className={`py-16 sm:py-24 md:py-32 relative z-20 ${
        darkMode ? 'bg-black/20' : 'bg-gray-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className={`cyber-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 ${
              darkMode ? '' : 'text-gray-900'
            }`}>
              GAME <span className={darkMode ? 'text-neon-green' : 'text-green-600'}>POPULER</span>
            </h2>
            <motion.div 
              className={`w-24 h-1.5 sm:h-2 mx-auto mb-6 sm:mb-8 ${
                darkMode ? 'bg-gradient-to-r from-neon-green to-neon-blue' : 'bg-gradient-to-r from-green-500 to-blue-500'
              }`}
              initial={{ width: 0 }}
              whileInView={{ width: "6rem" }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
            <p className={`text-base sm:text-lg md:text-xl font-exo px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Game-game yang paling banyak di-stream di platform kami
            </p>
          </motion.div>

          <motion.div
            variants={staggerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto font-rajdhani"
          >
            {games.map((game, index) => (
              <motion.div
                key={game.name}
                variants={cardVariants}
                whileHover={isMobile ? {} : "hover"}
                className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl border-2 backdrop-blur-sm transition-all duration-300 ${
                  darkMode 
                    ? 'bg-black/30 border-neon-green/30 hover:border-neon-blue' 
                    : 'bg-white/50 border-green-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <motion.div 
                      className="text-2xl sm:text-3xl"
                      whileHover={isMobile ? {} : { scale: 1.2 }}
                      transition={{ duration: 0.2 }}
                    >
                      {game.icon}
                    </motion.div>
                    <div>
                      <h3 className={`text-lg sm:text-xl font-bold font-rajdhani ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {game.name}
                      </h3>
                      <div className={`w-32 sm:w-40 rounded-full h-2 sm:h-3 overflow-hidden mt-2 ${
                        darkMode ? 'bg-gray-700' : 'bg-gray-300'
                      }`}>
                        <motion.div 
                          className={`h-2 sm:h-3 rounded-full ${
                            darkMode 
                              ? 'bg-gradient-to-r from-neon-green to-neon-blue' 
                              : 'bg-gradient-to-r from-green-500 to-blue-500'
                          }`}
                          initial={{ width: 0 }}
                          whileInView={{ width: game.popularity }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + index * 0.05, duration: 0.8, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  </div>
                  <motion.div 
                    className={`font-bold text-base sm:text-lg font-tech ${
                      darkMode ? 'text-neon-pink' : 'text-pink-600'
                    }`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.05, type: "spring", stiffness: 300 }}
                  >
                    {game.popularity}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-16 sm:py-24 md:py-32 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className={`cyber-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 ${
              darkMode ? '' : 'text-gray-900'
            }`}>
              TIM <span className={darkMode ? 'text-neon-blue' : 'text-blue-600'}>KAMI</span>
            </h2>
            <motion.div 
              className={`w-24 h-1.5 sm:h-2 mx-auto mb-6 sm:mb-8 ${
                darkMode ? 'bg-gradient-to-r from-neon-blue to-neon-cyan' : 'bg-gradient-to-r from-blue-500 to-cyan-500'
              }`}
              initial={{ width: 0 }}
              whileInView={{ width: "6rem" }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
            <p className={`text-base sm:text-lg md:text-xl font-exo px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Orang-orang hebat di balik kesuksesan Wooho Live
            </p>
          </motion.div>

          <motion.div
            variants={staggerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto font-exo"
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                variants={cardVariants}
                whileHover={isMobile ? {} : "hover"}
                className={`p-6 sm:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl border-2 backdrop-blur-sm transition-all duration-300 text-center ${
                  darkMode 
                    ? 'bg-black/30 border-neon-blue/30 hover:border-neon-pink' 
                    : 'bg-white/50 border-blue-200 hover:border-purple-300'
                }`}
              >
                <motion.div 
                  className="text-6xl sm:text-7xl mb-4 sm:mb-6"
                  whileHover={isMobile ? {} : { scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  {member.image}
                </motion.div>
                <h3 className={`text-xl sm:text-2xl font-bold mb-2 font-rajdhani ${
                  darkMode ? 'text-neon-cyan' : 'text-blue-600'
                }`}>
                  {member.name}
                </h3>
                <p className={`text-base sm:text-lg mb-3 sm:mb-4 font-tech ${
                  darkMode ? 'text-neon-green' : 'text-green-600'
                }`}>
                  {member.role}
                </p>
                <p className={`text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {member.bio}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {member.skills.map(skill => (
                    <motion.span 
                      key={skill}
                      whileHover={isMobile ? {} : { scale: 1.05 }}
                      className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-tech ${
                        darkMode 
                          ? 'bg-neon-blue/10 text-neon-blue border border-neon-blue/30' 
                          : 'bg-blue-100 text-blue-600 border border-blue-200'
                      }`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-16 sm:py-24 md:py-32 relative z-20 ${
        darkMode ? 'bg-black/20' : 'bg-gray-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-12 sm:mb-16 md:mb-20"
          >
            <h2 className={`cyber-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 ${
              darkMode ? '' : 'text-gray-900'
            }`}>
              HUBUNGI <span className={darkMode ? 'text-neon-pink' : 'text-purple-600'}>KAMI</span>
            </h2>
            <motion.div 
              className={`w-24 h-1.5 sm:h-2 mx-auto mb-6 sm:mb-8 ${
                darkMode ? 'bg-gradient-to-r from-neon-pink to-neon-cyan' : 'bg-gradient-to-r from-pink-500 to-cyan-500'
              }`}
              initial={{ width: 0 }}
              whileInView={{ width: "6rem" }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
            <p className={`text-base sm:text-lg md:text-xl font-exo px-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Siap untuk memulai perjalanan gaming Anda?
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4 sm:space-y-6 font-exo"
            >
              <h3 className={`text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 font-rajdhani ${
                darkMode ? 'text-neon-cyan' : 'text-blue-600'
              }`}>
                Mari Berkolaborasi
              </h3>
              
              {[
                { icon: <Mail className={darkMode ? 'text-neon-pink' : 'text-purple-600'} />, label: 'Email', value: 'hello@wooholive.id' },
                { icon: <Phone className={darkMode ? 'text-neon-green' : 'text-green-600'} />, label: 'WhatsApp', value: '+62 812-3456-7890' },
                { icon: <MapPin className={darkMode ? 'text-neon-blue' : 'text-blue-600'} />, label: 'Kantor', value: 'Jakarta, Indonesia' },
                { icon: <Clock className={darkMode ? 'text-neon-cyan' : 'text-cyan-600'} />, label: 'Jam Operasional', value: '24/7 Support' }
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={isMobile ? {} : { scale: 1.02, x: 5 }}
                  className="flex items-center gap-4 p-4 sm:p-6 rounded-xl border transition-all duration-200 cursor-pointer group"
                  style={{
                    background: darkMode 
                      ? 'linear-gradient(135deg, rgba(0, 245, 255, 0.05), rgba(255, 0, 128, 0.05))' 
                      : 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(147, 51, 234, 0.05))',
                    border: darkMode 
                      ? '1px solid rgba(0, 245, 255, 0.2)' 
                      : '1px solid rgba(59, 130, 246, 0.2)'
                  }}
                >
                  <div className="text-xl sm:text-2xl">
                    {item.icon}
                  </div>
                  <div>
                    <div className={`font-semibold text-base sm:text-lg font-rajdhani ${
                      darkMode ? 'text-neon-cyan' : 'text-blue-600'
                    }`}>
                      {item.label}
                    </div>
                    <div className={`text-sm sm:text-base ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {item.value}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className={`p-6 sm:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl border-2 backdrop-blur-sm space-y-4 sm:space-y-6 font-exo ${
                darkMode 
                  ? 'bg-black/30 border-neon-blue/30' 
                  : 'bg-white/50 border-blue-200'
              }`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className={`block text-base sm:text-lg font-medium mb-2 sm:mb-3 font-rajdhani ${
                    darkMode ? 'text-neon-cyan' : 'text-blue-600'
                  }`}>
                    Nama Lengkap
                  </label>
                  <motion.input
                    whileFocus={isMobile ? {} : { scale: 1.01 }}
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-3 sm:px-4 py-3 sm:py-4 rounded-lg sm:rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-2 font-exo ${
                      darkMode
                        ? 'bg-gray-800 border-neon-blue/50 text-white focus:ring-neon-pink focus:border-neon-pink'
                        : 'bg-white border-blue-300 text-gray-900 focus:ring-purple-500 focus:border-purple-500'
                    }`}
                    required
                  />
                </div>
                <div>
                  <label className={`block text-base sm:text-lg font-medium mb-2 sm:mb-3 font-rajdhani ${
                    darkMode ? 'text-neon-cyan' : 'text-blue-600'
                  }`}>
                    Email
                  </label>
                  <motion.input
                    whileFocus={isMobile ? {} : { scale: 1.01 }}
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-3 sm:px-4 py-3 sm:py-4 rounded-lg sm:rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-2 font-exo ${
                      darkMode
                        ? 'bg-gray-800 border-neon-blue/50 text-white focus:ring-neon-pink focus:border-neon-pink'
                        : 'bg-white border-blue-300 text-gray-900 focus:ring-purple-500 focus:border-purple-500'
                    }`}
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className={`block text-base sm:text-lg font-medium mb-2 sm:mb-3 font-rajdhani ${
                  darkMode ? 'text-neon-cyan' : 'text-blue-600'
                }`}>
                  Pesan
                </label>
                <motion.textarea
                  whileFocus={isMobile ? {} : { scale: 1.01 }}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className={`w-full px-3 sm:px-4 py-3 sm:py-4 rounded-lg sm:rounded-xl border-2 transition-all duration-200 focus:outline-none focus:ring-2 resize-none font-exo ${
                    darkMode
                      ? 'bg-gray-800 border-neon-blue/50 text-white focus:ring-neon-pink focus:border-neon-pink'
                      : 'bg-white border-blue-300 text-gray-900 focus:ring-purple-500 focus:border-purple-500'
                  }`}
                  required
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={isMobile ? {} : { scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 sm:py-4 rounded-lg sm:rounded-xl font-bold text-base sm:text-lg flex items-center justify-center gap-2 sm:gap-3 transition-all relative overflow-hidden font-rajdhani ${
                  isSubmitting
                    ? 'opacity-50 cursor-not-allowed'
                    : darkMode
                      ? 'bg-gradient-to-r from-neon-blue to-neon-pink text-black hover:shadow-lg hover:shadow-neon-pink/30'
                      : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-purple-500/30'
                }`}
              >
                {isSubmitting ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : (
                  <>
                    <Send size={isMobile ? 18 : 24} />
                    Kirim Pesan
                  </>
                )}
              </motion.button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 sm:py-12 md:py-16 border-t font-exo relative z-20 ${
        darkMode ? 'border-neon-blue/30 bg-gray-900' : 'border-blue-200 bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="md:col-span-2">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6"
              >
                <Logo darkMode={darkMode} className="h-12 sm:h-16 w-auto" />
                <div className={`text-xl sm:text-2xl md:text-3xl font-bold cyber-text ${
                  darkMode ? 'text-neon-green' : 'text-green-600'
                }`}>
                  WOO<span className={darkMode ? 'text-neon-blue' : 'text-blue-600'}>HO</span> LIVE
                </div>
              </motion.div>
              <p className={`text-sm sm:text-base mb-4 sm:mb-6 max-w-md leading-relaxed ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Platform live streaming gaming terdepan di Indonesia. 
                Menghubungkan talenta gaming terbaik dengan komunitas penggemar game.
              </p>
              <div className="flex gap-2 sm:gap-4">
                {socialLinks.map((social, index) => (
                  <motion.button
                    key={social.label}
                    whileHover={{ y: -3, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-2 sm:p-3 rounded-lg border-2 transition-all duration-200 ${
                      darkMode
                        ? 'border-neon-blue/30 text-neon-blue hover:bg-neon-blue/20'
                        : 'border-blue-300 text-blue-600 hover:bg-blue-100'
                    }`}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <h4 className={`text-lg sm:text-xl font-bold mb-4 sm:mb-6 font-rajdhani ${
                darkMode ? 'text-neon-cyan' : 'text-blue-600'
              }`}>
                Quick Links
              </h4>
              <div className="space-y-2 sm:space-y-3">
                {['Tentang Kami', 'Karir', 'Tim', 'Blog', 'Kontak'].map((link) => (
                  <motion.button
                    key={link}
                    whileHover={{ x: 3 }}
                    className={`block text-left text-sm sm:text-base transition-colors duration-200 font-rajdhani ${
                      darkMode 
                        ? 'text-gray-400 hover:text-neon-pink' 
                        : 'text-gray-600 hover:text-purple-600'
                    }`}
                  >
                    {link}
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <h4 className={`text-lg sm:text-xl font-bold mb-4 sm:mb-6 font-rajdhani ${
                darkMode ? 'text-neon-cyan' : 'text-blue-600'
              }`}>
                Support
              </h4>
              <div className="space-y-2 sm:space-y-3">
                {['Bantuan', 'FAQ', 'Privacy Policy', 'Terms of Service', 'Community'].map((link) => (
                  <motion.button
                    key={link}
                    whileHover={{ x: 3 }}
                    className={`block text-left text-sm sm:text-base transition-colors duration-200 font-rajdhani ${
                      darkMode 
                        ? 'text-gray-400 hover:text-neon-green' 
                        : 'text-gray-600 hover:text-green-600'
                    }`}
                  >
                    {link}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          <div className={`border-t mt-6 sm:mt-8 md:mt-12 pt-6 sm:pt-8 text-center font-tech ${
            darkMode ? 'border-neon-blue/30' : 'border-blue-200'
          }`}>
            <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              © 2024 Wooho Live ID. All rights reserved. Made with ❤️ for the gaming community.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CyberApp;
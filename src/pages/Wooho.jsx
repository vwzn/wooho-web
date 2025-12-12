import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Send, ArrowRight, Star, Users, GamepadIcon, Eye, ChevronDown, Sparkles, Mail, Phone, MapPin, Clock, Volume2, VolumeX } from 'lucide-react';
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
  <img 
    src={darkMode ? "/src/assets/img/2.png" : "/src/assets/img/3.png"} 
    alt="Wooho Live Logo" 
    className={className}
    onError={(e) => {
      e.target.style.display = 'none';
    }}
  />
);

// Enhanced Three.js Background Component
const ThreeBackground = ({ darkMode, isPlaying }) => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const frameRef = useRef(null);
  const particlesRef = useRef(null);
  const wireframesRef = useRef(null);
  const torusRef = useRef(null);
  const sphereRef = useRef(null);
  const pyramidRef = useRef(null);
  const ringsRef = useRef(null);
  const particles2Ref = useRef(null);

  useEffect(() => {
    if (!mountRef.current || !darkMode) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create floating particles system 1
    const createParticles = (count, size, colors) => {
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(count * 3);
      const particleColors = new Float32Array(count * 3);

      for (let i = 0; i < count * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 200;
        positions[i + 1] = (Math.random() - 0.5) * 200;
        positions[i + 2] = (Math.random() - 0.5) * 200;

        const color = colors[Math.floor(Math.random() * colors.length)];
        particleColors[i] = color.r;
        particleColors[i + 1] = color.g;
        particleColors[i + 2] = color.b;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

      const material = new THREE.PointsMaterial({
        size: size,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
      });

      return new THREE.Points(geometry, material);
    };

    // Particle system 1 - Main particles
    const neonColors = [
      new THREE.Color(0x00ffff), // cyan
      new THREE.Color(0xff0080), // pink
      new THREE.Color(0x00ff80), // green
      new THREE.Color(0x0080ff)  // blue
    ];

    const particles = createParticles(2000, 0.8, neonColors);
    scene.add(particles);
    particlesRef.current = particles;

    // Particle system 2 - Small background particles
    const smallParticles = createParticles(3000, 0.2, [
      new THREE.Color(0xffffff),
      new THREE.Color(0xcccccc)
    ]);
    scene.add(smallParticles);
    particles2Ref.current = smallParticles;

    // Create cyber wireframes
    const wireframeGroup = new THREE.Group();
    
    // Create multiple wireframe shapes
    for (let i = 0; i < 12; i++) {
      let geometry;
      const shapeType = Math.floor(Math.random() * 3);
      
      switch(shapeType) {
        case 0:
          geometry = new THREE.BoxGeometry(
            Math.random() * 8 + 4,
            Math.random() * 8 + 4,
            Math.random() * 8 + 4
          );
          break;
        case 1:
          geometry = new THREE.OctahedronGeometry(Math.random() * 6 + 3);
          break;
        case 2:
          geometry = new THREE.TetrahedronGeometry(Math.random() * 7 + 3);
          break;
      }
      
      const material = new THREE.MeshBasicMaterial({
        color: neonColors[Math.floor(Math.random() * neonColors.length)],
        wireframe: true,
        transparent: true,
        opacity: 0.15
      });
      
      const wireframe = new THREE.Mesh(geometry, material);
      wireframe.position.set(
        (Math.random() - 0.5) * 120,
        (Math.random() - 0.5) * 120,
        (Math.random() - 0.5) * 80
      );
      wireframe.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      
      wireframe.userData = {
        speed: Math.random() * 0.02 + 0.01,
        rotationSpeed: new THREE.Vector3(
          Math.random() * 0.02 - 0.01,
          Math.random() * 0.02 - 0.01,
          Math.random() * 0.02 - 0.01
        ),
        floatSpeed: Math.random() * 0.02 + 0.01
      };
      
      wireframeGroup.add(wireframe);
    }
    
    scene.add(wireframeGroup);
    wireframesRef.current = wireframeGroup;

    // Create rotating torus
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
    torusRef.current = torus;

    // Create floating sphere
    const sphereGeometry = new THREE.SphereGeometry(8, 32, 32);
    const sphereMaterial = new THREE.MeshBasicMaterial({
      color: 0xff0080,
      wireframe: true,
      transparent: true,
      opacity: 0.2
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.position.set(25, 15, -5);
    scene.add(sphere);
    sphereRef.current = sphere;

    // Create pyramid
    const pyramidGeometry = new THREE.ConeGeometry(6, 10, 4);
    const pyramidMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ff80,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    const pyramid = new THREE.Mesh(pyramidGeometry, pyramidMaterial);
    pyramid.position.set(-30, -20, 5);
    pyramid.rotation.x = Math.PI;
    scene.add(pyramid);
    pyramidRef.current = pyramid;

    // Create rotating rings
    const ringsGroup = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const ringGeometry = new THREE.TorusGeometry(15 + i * 3, 0.5, 8, 100);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: neonColors[i % neonColors.length],
        wireframe: true,
        transparent: true,
        opacity: 0.15
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = Math.PI / 2;
      ring.rotation.z = (i * Math.PI) / 5;
      ringsGroup.add(ring);
    }
    ringsGroup.position.z = -15;
    scene.add(ringsGroup);
    ringsRef.current = ringsGroup;

    // Create grid floor
    const gridHelper = new THREE.GridHelper(150, 30, 0x00ffff, 0x0088ff);
    gridHelper.rotation.x = Math.PI / 2;
    gridHelper.position.z = -25;
    gridHelper.material.opacity = 0.1;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // Create ambient light for better visibility
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    scene.add(ambientLight);

    // Animation
    const clock = new THREE.Clock();
    
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Rotate particles
      if (particlesRef.current) {
        particlesRef.current.rotation.x = time * 0.1;
        particlesRef.current.rotation.y = time * 0.15;
        
        // Pulse particles with music
        if (isPlaying) {
          const pulse = 1 + Math.sin(time * 8) * 0.2;
          particlesRef.current.scale.setScalar(pulse);
        }
      }

      // Animate small particles
      if (particles2Ref.current) {
        particles2Ref.current.rotation.y = time * 0.05;
        if (isPlaying) {
          particles2Ref.current.rotation.x = time * 0.1;
        }
      }

      // Animate wireframes
      if (wireframesRef.current) {
        wireframesRef.current.children.forEach((wireframe, index) => {
          wireframe.rotation.x += wireframe.userData.rotationSpeed.x;
          wireframe.rotation.y += wireframe.userData.rotationSpeed.y;
          wireframe.rotation.z += wireframe.userData.rotationSpeed.z;
          
          // Float up and down
          wireframe.position.y += Math.sin(time * wireframe.userData.floatSpeed + index) * 0.03;
          wireframe.position.x += Math.cos(time * wireframe.userData.floatSpeed * 0.7 + index) * 0.02;
          
          // Pulse with music
          if (isPlaying) {
            const scale = 1 + Math.sin(time * 8 + index) * 0.2;
            wireframe.scale.setScalar(scale);
          }
        });
      }

      // Animate torus
      if (torusRef.current) {
        torusRef.current.rotation.x = time * 0.5;
        torusRef.current.rotation.y = time * 0.3;
        if (isPlaying) {
          torusRef.current.scale.setScalar(1 + Math.sin(time * 10) * 0.1);
        }
      }

      // Animate sphere
      if (sphereRef.current) {
        sphereRef.current.rotation.x = time * 0.2;
        sphereRef.current.rotation.y = time * 0.4;
        sphereRef.current.position.y = 15 + Math.sin(time * 0.5) * 5;
        if (isPlaying) {
          sphereRef.current.scale.setScalar(1 + Math.sin(time * 6) * 0.15);
        }
      }

      // Animate pyramid
      if (pyramidRef.current) {
        pyramidRef.current.rotation.y = time * 0.3;
        pyramidRef.current.position.x = -30 + Math.cos(time * 0.4) * 10;
        if (isPlaying) {
          pyramidRef.current.rotation.z = time * 0.5;
        }
      }

      // Animate rings
      if (ringsRef.current) {
        ringsRef.current.rotation.y = time * 0.2;
        ringsRef.current.rotation.x = Math.sin(time * 0.3) * 0.2;
        if (isPlaying) {
          ringsRef.current.scale.setScalar(1 + Math.sin(time * 4) * 0.1);
        }
      }

      // Camera movement
      if (isPlaying) {
        camera.position.x = Math.sin(time * 0.2) * 5;
        camera.position.y = Math.cos(time * 0.3) * 3;
      } else {
        camera.position.x = 0;
        camera.position.y = 0;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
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
    };
  }, [darkMode, isPlaying]);

  return <div ref={mountRef} className="fixed inset-0 pointer-events-none z-0" />;
};

// Floating 3D Icons Component
const FloatingIcons3D = ({ darkMode, isPlaying }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current || !darkMode) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 300 / 200, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(300, 200);
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    // Create floating icons
    const icons = [];
    const iconTypes = ['gamepad', 'star', 'eye', 'users'];
    
    iconTypes.forEach((type, index) => {
      let geometry;
      
      switch(type) {
        case 'gamepad':
          geometry = new THREE.BoxGeometry(2, 1, 0.5);
          break;
        case 'star':
          geometry = new THREE.SphereGeometry(1, 8, 6);
          break;
        case 'eye':
          geometry = new THREE.ConeGeometry(1, 2, 8);
          break;
        case 'users':
          geometry = new THREE.CylinderGeometry(1, 1, 2, 8);
          break;
      }
      
      const material = new THREE.MeshBasicMaterial({
        color: [0x00ffff, 0xff0080, 0x00ff80, 0x0080ff][index],
        wireframe: true,
        transparent: true,
        opacity: 0.6
      });
      
      const icon = new THREE.Mesh(geometry, material);
      icon.position.set(
        (index - 1.5) * 4,
        Math.sin(index) * 2,
        0
      );
      
      icon.userData = {
        speed: 0.5 + index * 0.2,
        floatSpeed: 0.3 + index * 0.1
      };
      
      scene.add(icon);
      icons.push(icon);
    });

    camera.position.z = 15;

    const clock = new THREE.Clock();
    
    const animate = () => {
      requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      icons.forEach((icon, index) => {
        icon.rotation.x = time * icon.userData.speed;
        icon.rotation.y = time * icon.userData.speed * 0.7;
        
        if (isPlaying) {
          icon.position.y = Math.sin(time * icon.userData.floatSpeed + index) * 3;
          icon.scale.setScalar(1 + Math.sin(time * 5 + index) * 0.2);
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [darkMode, isPlaying]);

  return (
    <div 
      ref={mountRef} 
      className="absolute inset-0 pointer-events-none opacity-40"
      style={{ zIndex: 1 }}
    />
  );
};

const CyberApp = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [showMusicAlert, setShowMusicAlert] = useState(true);

  const { scrollYProgress } = useScroll();

  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -100]);

  // Music URL - Ganti dengan URL audio yang valid
  const musicUrl = "src/assets/musik.mp3";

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
  }, []);

  const toggleMusic = () => {
    setIsPlaying(!isPlaying);
    setShowMusicAlert(false);
  };

  const features = [
    {
      icon: '🎮',
      title: 'Gaming Focus',
      description: 'Khusus untuk game-game populer seperti Mobile Legends, PUBG, Valorant, dan banyak lagi.'
    },
    {
      icon: '⭐',
      title: 'Professional Host',
      description: 'Host-host berkualitas dengan skill gaming tinggi dan kemampuan entertain yang baik.'
    },
    {
      icon: '💬',
      title: 'Interactive Chat',
      description: 'Fitur chat interaktif dengan sistem gift dan reward untuk viewer.'
    },
    {
      icon: '📱',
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setFormData({ name: '', email: '', message: '' });
    alert('Pesan terkirim! Kami akan menghubungi Anda segera.');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        duration: 0.8
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 60,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.9,
      rotateX: 15 
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      y: -10,
      rotateY: 5,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const staggerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const floatingVariants = {
    float: {
      y: [-20, 20, -20],
      x: [-10, 10, -10],
      rotate: [0, 5, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-1000 font-exo ${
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
        transition={{ delay: 1, duration: 0.8 }}
        className="fixed top-24 right-4 z-50 flex flex-col items-end gap-4"
      >
        {/* Music Alert */}
        <AnimatePresence>
          {showMusicAlert && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.8 }}
              className={`px-4 py-3 rounded-xl border-2 backdrop-blur-sm font-rajdhani font-semibold ${
                darkMode 
                  ? 'bg-black/50 border-neon-pink text-neon-pink' 
                  : 'bg-white/80 border-purple-500 text-purple-600'
              }`}
            >
              🎵 Music Ready! Click to play
            </motion.div>
          )}
        </AnimatePresence>

        {/* Music Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleMusic}
          className={`p-4 rounded-xl border-2 backdrop-blur-sm transition-all duration-300 ${
            darkMode
              ? 'bg-black/50 border-neon-cyan hover:bg-neon-cyan/20'
              : 'bg-white/80 border-blue-500 hover:bg-blue-100'
          } ${isPlaying ? 'text-neon-green' : 'text-gray-400'}`}
        >
          {isPlaying ? (
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Volume2 size={24} />
            </motion.div>
          ) : (
            <VolumeX size={24} />
          )}
        </motion.button>

        {/* Now Playing Indicator */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`px-4 py-2 rounded-full border backdrop-blur-sm font-tech text-sm ${
                darkMode 
                  ? 'bg-black/30 border-neon-green text-neon-green' 
                  : 'bg-white/50 border-green-400 text-green-600'
              }`}
            >
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex items-center gap-2"
              >
                <div className="w-2 h-2 bg-current rounded-full" />
                Now Playing: I'll Do It - Speed Up
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-10">
        <motion.div
          className={`absolute w-80 h-80 rounded-full blur-3xl ${
            darkMode ? 'bg-neon-pink/10' : 'bg-pink-300/20'
          }`}
          animate={{
            x: mousePosition.x - 160,
            y: mousePosition.y - 160,
          }}
          transition={{
            type: "spring",
            damping: 30,
            stiffness: 200,
            mass: 0.5
          }}
        />
        
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            variants={floatingVariants}
            animate="float"
            className={`absolute rounded-full ${
              darkMode ? 'bg-neon-blue/20' : 'bg-blue-300/30'
            }`}
            style={{
              width: Math.random() * 80 + 20,
              height: Math.random() * 80 + 20,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}

        <motion.div 
          className={`fixed top-0 left-0 h-1 z-50 ${
            darkMode 
              ? 'bg-gradient-to-r from-neon-blue via-neon-pink to-neon-green' 
              : 'bg-gradient-to-r from-blue-500 via-purple-500 to-green-500'
          }`}
          style={{ scaleX: scrollYProgress }}
        />

        {/* Music Visualizer Effect */}
        <AnimatePresence>
          {isPlaying && (
            <>
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.8, 0.3]
                  }}
                  transition={{
                    duration: 2 + Math.random(),
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: "easeInOut"
                  }}
                  className={`absolute rounded-full ${
                    darkMode ? 'bg-neon-cyan/20' : 'bg-cyan-300/30'
                  }`}
                  style={{
                    width: Math.random() * 100 + 50,
                    height: Math.random() * 100 + 50,
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 font-rajdhani ${
          darkMode 
            ? 'bg-gray-900/90 backdrop-blur-xl border-b border-neon-blue/20' 
            : 'bg-white/90 backdrop-blur-xl border-b border-blue-200'
        }`}
      >
        <div className="cyber-container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Logo darkMode={darkMode} className="h-12 w-auto" />
              </motion.div>
              <motion.div 
                className={`text-2xl font-bold cyber-text hidden lg:block ${
                  darkMode ? 'text-neon-green' : 'text-green-600'
                }`}
              >
                WOO<span className={darkMode ? 'text-neon-blue' : 'text-blue-600'}>HO</span> LIVE
              </motion.div>
            </motion.div>

            <div className="hidden md:flex items-center gap-6 font-rajdhani font-semibold">
              {['home', 'about', 'features', 'games', 'team', 'contact'].map((item) => (
                <motion.button
                  key={item}
                  onClick={() => document.getElementById(item)?.scrollIntoView({ behavior: 'smooth' })}
                  className={`relative capitalize transition-all duration-300 px-4 py-2 rounded-full ${
                    activeSection === item
                      ? darkMode 
                        ? 'text-neon-pink bg-neon-pink/10' 
                        : 'text-purple-600 bg-purple-100'
                      : darkMode 
                        ? 'text-gray-300 hover:text-neon-cyan hover:bg-neon-cyan/10' 
                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-100'
                  }`}
                  whileHover={{ y: -2, scale: 1.05 }}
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

            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.1, rotate: 180 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setDarkMode(!darkMode)}
                className={`p-3 rounded-xl transition-all duration-500 ${
                  darkMode 
                    ? 'bg-neon-blue/20 text-neon-blue hover:bg-neon-blue/30 hover:shadow-lg hover:shadow-neon-blue/30' 
                    : 'bg-blue-100 text-blue-600 hover:bg-blue-200 hover:shadow-lg hover:shadow-blue-500/30'
                }`}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className={`px-6 py-3 rounded-xl font-bold transition-all relative overflow-hidden font-rajdhani ${
                  darkMode
                    ? 'bg-gradient-to-r from-neon-blue to-neon-pink text-black hover:shadow-2xl hover:shadow-neon-pink/40'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-2xl hover:shadow-purple-500/40'
                }`}
              >
                <span className="relative z-10">Contact</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-neon-green to-neon-cyan opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <motion.div
          style={{ 
            opacity: heroOpacity,
            scale: heroScale,
            y: heroY
          }}
          className="cyber-container mx-auto px-4 text-center relative z-20"
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={itemVariants}
              className="flex justify-center mb-8"
            >
              <motion.div
                className="relative"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Logo darkMode={darkMode} className="h-48 w-auto mx-auto drop-shadow-2xl" />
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
              className={`inline-flex items-center gap-3 px-8 py-4 rounded-full font-tech mb-8 border backdrop-blur-sm ${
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
                  className="ml-2"
                >
                  🎵
                </motion.div>
              )}
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className={`cyber-text text-7xl lg:text-9xl font-bold mb-8 leading-tight ${
                darkMode ? '' : 'text-gray-900'
              }`}
            >
              <motion.span
                className="cyber-glitch"
                data-text="WOO"
                whileHover={{ scale: 1.05 }}
              >
                WOO
              </motion.span>
              <span className={darkMode ? 'text-neon-blue' : 'text-blue-600'}>HO</span>
              <motion.span 
                className={`block cyber-glitch ${darkMode ? 'text-neon-green' : 'text-green-600'}`}
                data-text="LIVE ID"
                whileHover={{ scale: 1.05 }}
              >
                LIVE ID
              </motion.span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className={`text-2xl lg:text-3xl mb-12 max-w-4xl mx-auto leading-relaxed font-exo ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              Platform <span className={`${darkMode ? 'text-neon-pink' : 'text-purple-600'} font-bold font-rajdhani`}>Live Streaming Gaming</span> #1 di Indonesia. 
              Nikmati pengalaman streaming terbaik dengan host profesional 24/7.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap justify-center gap-6 mb-16 font-rajdhani"
            >
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: darkMode ? "0 0 30px rgba(0, 245, 255, 0.5)" : "0 0 30px rgba(59, 130, 246, 0.5)"
                }}
                whileTap={{ scale: 0.95 }}
                className={`px-10 py-5 rounded-xl font-bold text-xl flex items-center gap-4 transition-all relative overflow-hidden group ${
                  darkMode
                    ? 'bg-gradient-to-r from-neon-blue to-neon-pink text-black'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                }`}
              >
                <motion.span
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <GamepadIcon size={28} />
                </motion.span>
                Mulai Streaming
                <ArrowRight size={24} />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-neon-green to-neon-cyan opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
              
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: darkMode ? "0 0 30px rgba(0, 255, 128, 0.3)" : "0 0 30px rgba(34, 197, 94, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                className={`px-10 py-5 rounded-xl font-bold text-xl border-2 flex items-center gap-4 transition-all backdrop-blur-sm ${
                  darkMode
                    ? 'border-neon-green text-neon-green hover:bg-neon-green hover:text-black'
                    : 'border-green-500 text-green-600 hover:bg-green-500 hover:text-white'
                }`}
              >
                <Eye size={28} />
                Tonton Stream
              </motion.button>
            </motion.div>

            {/* 3D Icons for Stats Section */}
            <div className="relative mb-16">
              <FloatingIcons3D darkMode={darkMode} isPlaying={isPlaying} />
            </div>

            <motion.div
              variants={staggerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto font-rajdhani"
            >
              {[
                { number: '500K+', label: 'Daily Users', icon: <Users className={darkMode ? 'text-neon-green' : 'text-green-500'} /> },
                { number: '50+', label: 'Pro Hosts', icon: <Star className={darkMode ? 'text-neon-pink' : 'text-pink-500'} /> },
                { number: '10M+', label: 'Monthly Views', icon: <Eye className={darkMode ? 'text-neon-blue' : 'text-blue-500'} /> },
                { number: '24/7', label: 'Live Streaming', icon: <Sparkles className={darkMode ? 'text-neon-cyan' : 'text-cyan-500'} /> }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={cardVariants}
                  whileHover="hover"
                  className={`text-center p-8 rounded-2xl border-2 backdrop-blur-sm transition-all duration-500 ${
                    darkMode 
                      ? 'bg-black/30 border-neon-blue/30 hover:border-neon-pink hover:bg-black/50' 
                      : 'bg-white/50 border-blue-200 hover:border-purple-300 hover:bg-white/70'
                  }`}
                >
                  <motion.div 
                    className="flex justify-center mb-4"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {stat.icon}
                  </motion.div>
                  <motion.div 
                    className={`text-3xl font-bold mb-2 font-orbitron ${
                      darkMode ? 'text-neon-cyan' : 'text-blue-600'
                    }`}
                    whileHover={{ scale: 1.1 }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className={`text-sm font-medium font-tech ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-16 font-tech"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`inline-flex flex-col items-center gap-2 ${
                  darkMode ? 'text-neon-cyan' : 'text-blue-600'
                }`}
              >
                <span className="text-sm">Scroll untuk explore</span>
                <ChevronDown size={20} />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative z-20">
        <div className="cyber-container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center mb-20"
          >
            <motion.div
              whileInView={{ scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className={`cyber-text text-6xl lg:text-7xl font-bold mb-8 ${
                darkMode ? '' : 'text-gray-900'
              }`}>
                TENTANG <span className={darkMode ? 'text-neon-pink' : 'text-purple-600'}>WOOHO</span>
              </h2>
            </motion.div>
            <motion.div 
              className={`w-32 h-2 mx-auto mb-8 ${
                darkMode ? 'bg-gradient-to-r from-neon-cyan to-neon-pink' : 'bg-gradient-to-r from-blue-500 to-purple-500'
              }`}
              initial={{ width: 0 }}
              whileInView={{ width: 128 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
            />
            <motion.p 
              className={`text-2xl max-w-4xl mx-auto leading-relaxed font-exo ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              <span className={`${darkMode ? 'text-neon-green' : 'text-green-600'} font-bold font-rajdhani`}>Wooho Live ID</span> adalah platform live streaming gaming terdepan di Indonesia 
              yang menghubungkan talenta-talenta gaming terbaik dengan jutaan penggemar game.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 font-exo"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                whileHover="hover"
                className={`p-8 rounded-3xl border-2 backdrop-blur-sm transition-all duration-500 group ${
                  darkMode 
                    ? 'bg-black/30 border-neon-blue/30 hover:border-neon-pink hover:bg-black/50' 
                    : 'bg-white/50 border-blue-200 hover:border-purple-300 hover:bg-white/70'
                }`}
              >
                <motion.div 
                  className={`text-5xl mb-6 transition-transform duration-500 ${
                    darkMode ? 'group-hover:text-neon-pink' : 'group-hover:text-purple-600'
                  }`}
                  whileHover={{ 
                    scale: 1.3, 
                    rotate: [0, -10, 10, -10, 10, 0],
                    transition: { duration: 0.6 }
                  }}
                >
                  {feature.icon}
                </motion.div>
                <motion.h3 
                  className={`text-2xl font-bold mb-4 font-rajdhani ${
                    darkMode ? 'text-neon-cyan' : 'text-blue-600'
                  }`}
                  whileHover={{ scale: 1.05 }}
                >
                  {feature.title}
                </motion.h3>
                <motion.p 
                  className={`text-lg leading-relaxed ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}
                  initial={{ opacity: 0.8 }}
                  whileHover={{ opacity: 1 }}
                >
                  {feature.description}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Games Section */}
      <section id="games" className={`py-32 relative z-20 ${
        darkMode ? 'bg-black/30' : 'bg-gray-100'
      }`}>
        <div className="cyber-container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center mb-20"
          >
            <h2 className={`cyber-text text-6xl lg:text-7xl font-bold mb-8 ${
              darkMode ? '' : 'text-gray-900'
            }`}>
              GAME <span className={darkMode ? 'text-neon-green' : 'text-green-600'}>POPULER</span>
            </h2>
            <motion.div 
              className={`w-32 h-2 mx-auto mb-8 ${
                darkMode ? 'bg-gradient-to-r from-neon-green to-neon-blue' : 'bg-gradient-to-r from-green-500 to-blue-500'
              }`}
              initial={{ width: 0 }}
              whileInView={{ width: 128 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
            />
            <p className={`text-2xl font-exo ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Game-game yang paling banyak di-stream di platform kami
            </p>
          </motion.div>

          <motion.div
            variants={staggerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto font-rajdhani"
          >
            {games.map((game, index) => (
              <motion.div
                key={game.name}
                variants={cardVariants}
                whileHover="hover"
                className={`p-6 rounded-2xl border-2 backdrop-blur-sm transition-all duration-500 ${
                  darkMode 
                    ? 'bg-black/30 border-neon-green/30 hover:border-neon-blue hover:bg-black/50' 
                    : 'bg-white/50 border-green-200 hover:border-blue-300 hover:bg-white/70'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className="text-3xl"
                      whileHover={{ scale: 1.3, rotate: 15 }}
                      transition={{ duration: 0.2 }}
                    >
                      {game.icon}
                    </motion.div>
                    <div>
                      <h3 className={`text-xl font-bold font-rajdhani ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {game.name}
                      </h3>
                      <div className={`w-40 rounded-full h-3 overflow-hidden mt-2 ${
                        darkMode ? 'bg-gray-700' : 'bg-gray-300'
                      }`}>
                        <motion.div 
                          className={`h-3 rounded-full ${
                            darkMode 
                              ? 'bg-gradient-to-r from-neon-green to-neon-blue' 
                              : 'bg-gradient-to-r from-green-500 to-blue-500'
                          }`}
                          initial={{ width: 0 }}
                          whileInView={{ width: game.popularity }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 + index * 0.1, duration: 1, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  </div>
                  <motion.div 
                    className={`font-bold text-lg font-tech ${
                      darkMode ? 'text-neon-pink' : 'text-pink-600'
                    }`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 + index * 0.1, type: "spring", stiffness: 300 }}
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
      <section id="team" className="py-32 relative z-20">
        <div className="cyber-container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center mb-20"
          >
            <h2 className={`cyber-text text-6xl lg:text-7xl font-bold mb-8 ${
              darkMode ? '' : 'text-gray-900'
            }`}>
              TIM <span className={darkMode ? 'text-neon-blue' : 'text-blue-600'}>KAMI</span>
            </h2>
            <motion.div 
              className={`w-32 h-2 mx-auto mb-8 ${
                darkMode ? 'bg-gradient-to-r from-neon-blue to-neon-cyan' : 'bg-gradient-to-r from-blue-500 to-cyan-500'
              }`}
              initial={{ width: 0 }}
              whileInView={{ width: 128 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
            />
            <p className={`text-2xl font-exo ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Orang-orang hebat di balik kesuksesan Wooho Live
            </p>
          </motion.div>

          <motion.div
            variants={staggerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto font-exo"
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                variants={cardVariants}
                whileHover="hover"
                className={`p-8 rounded-3xl border-2 backdrop-blur-sm transition-all duration-500 text-center ${
                  darkMode 
                    ? 'bg-black/30 border-neon-blue/30 hover:border-neon-pink hover:bg-black/50' 
                    : 'bg-white/50 border-blue-200 hover:border-purple-300 hover:bg-white/70'
                }`}
              >
                <motion.div 
                  className="text-8xl mb-6"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  {member.image}
                </motion.div>
                <h3 className={`text-2xl font-bold mb-2 font-rajdhani ${
                  darkMode ? 'text-neon-cyan' : 'text-blue-600'
                }`}>
                  {member.name}
                </h3>
                <p className={`text-lg mb-4 font-tech ${
                  darkMode ? 'text-neon-green' : 'text-green-600'
                }`}>
                  {member.role}
                </p>
                <p className={`text-base mb-6 leading-relaxed ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {member.bio}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {member.skills.map(skill => (
                    <motion.span 
                      key={skill}
                      whileHover={{ scale: 1.1 }}
                      className={`px-4 py-2 rounded-full text-sm font-tech ${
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
      <section id="contact" className={`py-32 relative z-20 ${
        darkMode ? 'bg-black/30' : 'bg-gray-100'
      }`}>
        <div className="cyber-container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center mb-20"
          >
            <h2 className={`cyber-text text-6xl lg:text-7xl font-bold mb-8 ${
              darkMode ? '' : 'text-gray-900'
            }`}>
              HUBUNGI <span className={darkMode ? 'text-neon-pink' : 'text-purple-600'}>KAMI</span>
            </h2>
            <motion.div 
              className={`w-32 h-2 mx-auto mb-8 ${
                darkMode ? 'bg-gradient-to-r from-neon-pink to-neon-cyan' : 'bg-gradient-to-r from-pink-500 to-cyan-500'
              }`}
              initial={{ width: 0 }}
              whileInView={{ width: 128 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
            />
            <p className={`text-2xl font-exo ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Siap untuk memulai perjalanan gaming Anda?
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6 font-exo"
            >
              <h3 className={`text-3xl font-bold mb-8 font-rajdhani ${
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
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="flex items-center gap-6 p-6 rounded-2xl border transition-all duration-300 cursor-pointer group"
                  style={{
                    background: darkMode 
                      ? 'linear-gradient(135deg, rgba(0, 245, 255, 0.05), rgba(255, 0, 128, 0.05))' 
                      : 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(147, 51, 234, 0.05))',
                    border: darkMode 
                      ? '1px solid rgba(0, 245, 255, 0.2)' 
                      : '1px solid rgba(59, 130, 246, 0.2)'
                  }}
                >
                  <div className="text-2xl">
                    {item.icon}
                  </div>
                  <div>
                    <div className={`font-semibold text-lg font-rajdhani ${
                      darkMode ? 'text-neon-cyan' : 'text-blue-600'
                    }`}>
                      {item.label}
                    </div>
                    <div className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {item.value}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className={`p-8 rounded-3xl border-2 backdrop-blur-sm space-y-6 font-exo ${
                darkMode 
                  ? 'bg-black/30 border-neon-blue/30' 
                  : 'bg-white/50 border-blue-200'
              }`}
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className={`block text-lg font-medium mb-3 font-rajdhani ${
                    darkMode ? 'text-neon-cyan' : 'text-blue-600'
                  }`}>
                    Nama Lengkap
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-4 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 font-exo ${
                      darkMode
                        ? 'bg-gray-800 border-neon-blue/50 text-white focus:ring-neon-pink focus:border-neon-pink'
                        : 'bg-white border-blue-300 text-gray-900 focus:ring-purple-500 focus:border-purple-500'
                    }`}
                    required
                  />
                </div>
                <div>
                  <label className={`block text-lg font-medium mb-3 font-rajdhani ${
                    darkMode ? 'text-neon-cyan' : 'text-blue-600'
                  }`}>
                    Email
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-4 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 font-exo ${
                      darkMode
                        ? 'bg-gray-800 border-neon-blue/50 text-white focus:ring-neon-pink focus:border-neon-pink'
                        : 'bg-white border-blue-300 text-gray-900 focus:ring-purple-500 focus:border-purple-500'
                    }`}
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className={`block text-lg font-medium mb-3 font-rajdhani ${
                  darkMode ? 'text-neon-cyan' : 'text-blue-600'
                }`}>
                  Pesan
                </label>
                <motion.textarea
                  whileFocus={{ scale: 1.02 }}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className={`w-full px-4 py-4 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 resize-none font-exo ${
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
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-5 rounded-xl font-bold text-xl flex items-center justify-center gap-3 transition-all relative overflow-hidden font-rajdhani ${
                  isSubmitting
                    ? 'opacity-50 cursor-not-allowed'
                    : darkMode
                      ? 'bg-gradient-to-r from-neon-blue to-neon-pink text-black hover:shadow-2xl hover:shadow-neon-pink/40'
                      : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-2xl hover:shadow-purple-500/40'
                }`}
              >
                {isSubmitting ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : (
                  <>
                    <Send size={24} />
                    Kirim Pesan
                  </>
                )}
              </motion.button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-16 border-t font-exo relative z-20 ${
        darkMode ? 'border-neon-blue/30 bg-gray-900' : 'border-blue-200 bg-white'
      }`}>
        <div className="cyber-container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-4 mb-6"
              >
                <Logo darkMode={darkMode} className="h-16 w-auto" />
                <div className={`text-3xl font-bold cyber-text ${
                  darkMode ? 'text-neon-green' : 'text-green-600'
                }`}>
                  WOO<span className={darkMode ? 'text-neon-blue' : 'text-blue-600'}>HO</span> LIVE
                </div>
              </motion.div>
              <p className={`text-lg mb-8 max-w-md leading-relaxed ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Platform live streaming gaming terdepan di Indonesia. 
                Menghubungkan talenta gaming terbaik dengan komunitas penggemar game.
              </p>
              <div className="flex gap-4">
                {['🐦', '📘', '📷', '🎵'].map((icon, index) => (
                  <motion.button
                    key={icon}
                    whileHover={{ y: -5, scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                      darkMode
                        ? 'border-neon-blue/30 text-neon-blue hover:bg-neon-blue/20 hover:border-neon-pink'
                        : 'border-blue-300 text-blue-600 hover:bg-blue-100 hover:border-purple-300'
                    }`}
                  >
                    <span className="text-xl">{icon}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <h4 className={`text-xl font-bold mb-6 font-rajdhani ${
                darkMode ? 'text-neon-cyan' : 'text-blue-600'
              }`}>
                Quick Links
              </h4>
              <div className="space-y-4">
                {['Tentang Kami', 'Karir', 'Tim', 'Blog', 'Kontak'].map((link) => (
                  <motion.button
                    key={link}
                    whileHover={{ x: 5 }}
                    className={`block text-left text-lg transition-colors duration-300 font-rajdhani ${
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
              <h4 className={`text-xl font-bold mb-6 font-rajdhani ${
                darkMode ? 'text-neon-cyan' : 'text-blue-600'
              }`}>
                Support
              </h4>
              <div className="space-y-4">
                {['Bantuan', 'FAQ', 'Privacy Policy', 'Terms of Service', 'Community'].map((link) => (
                  <motion.button
                    key={link}
                    whileHover={{ x: 5 }}
                    className={`block text-left text-lg transition-colors duration-300 font-rajdhani ${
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

          <div className={`border-t mt-12 pt-8 text-center font-tech ${
            darkMode ? 'border-neon-blue/30' : 'border-blue-200'
          }`}>
            <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              © 2024 Wooho Live ID. All rights reserved. Made with ❤️ for the gaming community.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CyberApp;
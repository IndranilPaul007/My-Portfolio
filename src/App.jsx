import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Float, Environment, Sparkles } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration, Noise } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import './App.css';

// 3D Component: The Realistic Cinematic Robotic Arm
function RoboticArm() {
  const baseRef = useRef();
  const shoulderRef = useRef();
  const elbowRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    baseRef.current.rotation.y = Math.sin(t * 0.2) * 1.5;
    shoulderRef.current.rotation.z = Math.sin(t * 0.4) * 0.5 + 0.2;
    elbowRef.current.rotation.z = Math.cos(t * 0.4) * 0.5 + 0.8;
  });

  const darkMetal = {
    color: "#080b12",
    metalness: 0.9,
    roughness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
  };

  return (
    <group position={[4, -2, -2]}> 
      <Float speed={1} rotationIntensity={0.05} floatIntensity={0.2}>
        <group ref={baseRef}>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[2, 2.5, 0.5, 64]} />
            <meshPhysicalMaterial {...darkMetal} />
          </mesh>
          <mesh position={[0, 0.8, 0]}>
            <sphereGeometry args={[1, 64, 64]} />
            <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={4} wireframe toneMapped={false} />
          </mesh>
          <group ref={shoulderRef} position={[0, 0.8, 0]}>
            <mesh position={[0, 2, 0]}>
              <cylinderGeometry args={[0.5, 0.5, 4, 64]} />
              <meshPhysicalMaterial {...darkMetal} roughness={0.3} />
            </mesh>
            <group ref={elbowRef} position={[0, 4, 0]}>
              <mesh>
                <sphereGeometry args={[0.8, 64, 64]} />
                <meshStandardMaterial color="#6366f1" emissive="#6366f1" emissiveIntensity={5} wireframe toneMapped={false} />
              </mesh>
              <mesh position={[0, 1.5, 0]}>
                <cylinderGeometry args={[0.3, 0.3, 3, 64]} />
                <meshPhysicalMaterial {...darkMetal} roughness={0.3} />
              </mesh>
              <mesh position={[0, 3, 0]}>
                <boxGeometry args={[0.8, 0.8, 0.8]} />
                <meshPhysicalMaterial 
                  color="#38bdf8" emissive="#38bdf8" emissiveIntensity={3} 
                  transmission={0.9} opacity={1} metalness={0.1} roughness={0} toneMapped={false} 
                />
              </mesh>
            </group>
          </group>
        </group>
      </Float>
    </group>
  );
}

function App() {
  // Mobile detection for performance optimization
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="app-container">
      
      {/* BACKGROUND CANVAS */}
      <div className="canvas-container">
        <Canvas 
          camera={{ position: [0, 0, 10], fov: 45 }}
          dpr={isMobile ? 1 : [1, 1.5]} 
          gl={{ powerPreference: "high-performance", antialias: !isMobile }}
        >
          <color attach="background" args={['#010308']} />
          <Environment preset="city" />
          <spotLight position={[10, 10, 10]} color="#38bdf8" intensity={5} penumbra={1} castShadow />
          <spotLight position={[-10, 10, -10]} color="#818cf8" intensity={5} penumbra={1} castShadow />
          <Stars radius={50} depth={50} count={5000} factor={4} saturation={1} fade speed={0.5} />
          <Sparkles count={150} scale={15} size={2} speed={0.2} opacity={0.2} color="#38bdf8" />
          <RoboticArm />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.2} />
          
          {/* Post-Processing strictly conditionally rendered to prevent mobile lag */}
          {!isMobile && (
            <EffectComposer disableNormalPass>
              <Bloom luminanceThreshold={0.2} mipmapBlur intensity={1.5} />
              <ChromaticAberration offset={[0.0015, 0.0015]} blendFunction={BlendFunction.NORMAL} />
              <Noise opacity={0.04} blendFunction={BlendFunction.OVERLAY} />
              <Vignette eskil={false} offset={0.1} darkness={1.2} />
            </EffectComposer>
          )}
        </Canvas>
      </div>

      {/* FIXED NAVIGATION BAR */}
      <nav className="nav-bar">
        <a href="#home" className="nav-logo">INDRANIL<span>_</span>PAUL</a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
        </div>
      </nav>

      {/* FOREGROUND SCROLLABLE UI */}
      <div className="ui-layer">
        
        <header className="ui-header">
          <div>
            <div>PORTFOLIO.SYS</div>
          </div>
          <div className="header-right">
            <div>SYSTEM_INIT: V5.0</div>
            <div className="highlight">MODE:: NEURAL_OPS</div>
          </div>
        </header>

        {/* 1. HERO SECTION */}
        <section id="home" className="hero-section">
          <div className="status-text">ACTUATE · ONLINE</div>
          
          <h1>Hi, I am <br/>Indranil Paul.</h1>
          
          <p className="subtitle">
            Robotics, AI & Automation. Bridging the gap between embedded hardware, semantic AI algorithms, and modern full-stack web platforms.
          </p>

          <div className="social-links-container">
            <a href="https://github.com/IndranilPaul007" target="_blank" rel="noopener noreferrer" className="social-link">
              &gt; GITHUB_PROFILE
            </a>
            <a href="https://www.linkedin.com/in/indranil-paul-7009a8242/" target="_blank" rel="noopener noreferrer" className="social-link">
              &gt; LINKEDIN_NODE
            </a>
          </div>

          <div className="tag-container">
            <div className="tag">Agentic_AI</div>
            <div className="tag">Python / C++</div>
            <div className="tag">ESP8266 Hardware</div>
            <div className="tag">React / WebGL</div>
          </div>
        </section>

        {/* 2. ABOUT SECTION */}
        <section id="about" className="content-section">
          <h2 className="section-title">SYSTEM_OVERVIEW [ABOUT]</h2>
          <div className="data-card" style={{ maxWidth: '100%' }}>
            <div className="card-header">
              <span>USER_PROFILE</span>
              <span className="card-status online">[AUTHENTICATED]</span>
            </div>
            <h3 style={{ color: '#38bdf8', marginBottom: '1.5rem' }}>Aspirant Engineer & Tech Enthusiast</h3>
            <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: '#e5e7eb' }}>
              I am passionate about leveraging AI and Robotics to build meaningful technology. I thrive on translating abstract ideas into functional prototypes, as demonstrated through my participation in virtual hackathons and intensive technical certifications. I am a traveler at heart—both in the physical world and in the world of code—constantly seeking new challenges to solve.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <p><strong className="highlight">Core Competencies:</strong> Robotics, AI/Automation, Python, C, Full-Stack Web Development, Frontend Tools.</p>
              <p><strong className="highlight">Continuous Learning:</strong> Actively pursuing certifications in Generative AI, technical systems, and advanced Web Development.</p>
              <p><strong className="highlight">Collaboration:</strong> Experienced in leading teams to deliver projects at national-level events like SIH.</p>
            </div>
          </div>
        </section>

        {/* 3. PROJECTS SECTION */}
        <section id="projects" className="content-section">
          <h2 className="section-title">DEPLOYED MODULES [PROJECTS]</h2>
          <div className="grid">
            <div className="data-card">
              <div className="card-header">
                <span>NODE_01</span>
                <span className="card-status online">[EDGE_ACTIVE]</span>
              </div>
              <h3>Jarvis-v2.0 AI Agent</h3>
              <p>An autonomous, agentic AI assistant engineered for high-performance edge computing. Powered by Qwen 2.5 and built in Python, featuring asynchronous execution, dynamic tool-calling, and localized voice synthesis with zero cloud dependencies.</p>
            </div>
            <div className="data-card">
              <div className="card-header">
                <span>NODE_02</span>
                <span className="card-status online">[INFERENCE_READY]</span>
              </div>
              <h3>Redrob Candidate Retrieval Pipeline</h3>
              <p>A dual-stage AI discovery engine built for Team Aerovista. Ingests and ranks 100,000+ profiles in under 5 minutes using deterministic firewalls, a custom BM25-style keyword density engine, and all-MiniLM-L6-v2 semantic vector ranking.</p>
            </div>
            <div className="data-card">
              <div className="card-header">
                <span>NODE_03</span>
                <span className="card-status standby">[EMBEDDED_SYS]</span>
              </div>
              <h3>ESP8266 Network Multi-tool</h3>
              <p>Turned a single microcontroller into an offline tactical networking tool. Features include a DNS spoofing Captive Portal, LittleFS offline wireless vault, 2.4GHz Wi-Fi spectrum analyzer, and a localized off-grid chat server.</p>
            </div>
            <div className="data-card">
              <div className="card-header">
                <span>NODE_04</span>
                <span className="card-status online">[LIVE_DEPLOYMENT]</span>
              </div>
              <h3>Armory AI Platform Frontend</h3>
              <p>A high-performance, glassmorphism-themed frontend platform for neural operations. Built with React and Vite, featuring complex UI layouts, scalability, and modern WebGL aesthetics.</p>
              <a href="https://armory-ai-frontend.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ color: '#38bdf8', textDecoration: 'none', borderBottom: '1px solid #38bdf8', display: 'inline-block', marginTop: '1rem', fontWeight: 'bold' }}>
                &gt; VIEW_LIVE_SITE
              </a>
            </div>
          </div>
        </section>

        {/* 4. EXPERIENCE SECTION */}
        <section id="experience" className="content-section">
          <h2 className="section-title">FIELD EXPERIENCE [LINKEDIN_LOGS]</h2>
          <div className="grid">
            <div className="data-card">
              <div className="card-header"><span>LEADERSHIP</span><span>ACTIVE</span></div>
              <h3>SIH25 Team Lead</h3>
              <p>Leading Team 16 at the Smart India Hackathon 2025 (SIH25) at the national level. Driving technical architecture, team coordination, and project deployment.</p>
            </div>
            <div className="data-card">
              <div className="card-header"><span>TACTICAL_OPS</span><span>COMPLETED</span></div>
              <h3>Urban Warfare & NSS Army Camp</h3>
              <p>Successfully completed intensive NSS camp on Army Day at Army Base Jaipur. Engaged with seniors and military personnel in tactical environments, team building, and Urban Warfare familiarization.</p>
            </div>
            <div className="data-card">
              <div className="card-header"><span>HACKATHONS</span><span>COMPLETED</span></div>
              <h3>Competitive Development</h3>
              <p>Built scalable AI pipelines for the India Runs Redrob Data AI Challenge and deployed high-performance, glassmorphism-themed neural operation platforms for the IIT Bhubaneswar Frontend Battle.</p>
            </div>
          </div>
        </section>

        {/* 5. EDUCATION SECTION */}
        <section id="education" className="content-section">
          <h2 className="section-title">SYSTEM INFRASTRUCTURE [EDUCATION]</h2>
          <div className="grid">
            <div className="data-card">
              <div className="card-header"><span>ACTIVE_PROCESS</span><span>CURRENT</span></div>
              <h3>NIET Marik (NIMS University)</h3>
              <p>Sophomore focused on Robotics, AI, and Automation. Building a strong foundation in complex data structures, hardware integration, and software development methodologies.</p>
            </div>
            <div className="data-card">
              <div className="card-header"><span>SYS_MODULE</span><span>ACTIVE</span></div>
              <h3>Harvard CS50x</h3>
              <p>Concurrently pursuing rigorous computer science fundamentals via Harvard's CS50x program to solidify low-level memory management (C) and algorithmic logic.</p>
            </div>
            <div className="data-card">
              <div className="card-header"><span>CERT_VALIDATION</span><span>COMPLETED</span></div>
              <h3>NPTEL Applied Optics</h3>
              <p>Successfully completed rigorous noc24-ph39 certification, demonstrating a strong foundation in complex physical sciences and optics.</p>
            </div>
            <div className="data-card">
              <div className="card-header"><span>FOUNDATION</span><span>COMPLETED</span></div>
              <h3>ICSE & ISC Board Examinations</h3>
              <p>Consistently demonstrated academic excellence during formative schooling. Scored <strong>94.20%</strong> in 10th Board (ICSE) and <strong>94.25%</strong> in 12th Board (ISC) examinations.</p>
            </div>
          </div>
        </section>

        {/* 6. SKILLS SECTION */}
        <section id="skills" className="content-section" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)', paddingBottom: '6rem' }}>
          <h2 className="section-title">CORE CAPABILITIES</h2>
          <div className="stats-grid">
            <div className="stat-box">
              <div className="stat-value" style={{ fontSize: '2rem' }}>C/C++/Java</div>
              <div className="stat-label">Hardware & Memory</div>
            </div>
            <div className="stat-box">
              <div className="stat-value" style={{ fontSize: '2rem' }}>PYTHON</div>
              <div className="stat-label">LLMs & Vector DBs</div>
            </div>
            <div className="stat-box">
              <div className="stat-value" style={{ fontSize: '2rem' }}>WEB_DEV</div>
              <div className="stat-label">React, TS, Node, UI/UX</div>
            </div>
            <div className="stat-box">
              <div className="stat-value" style={{ fontSize: '2rem' }}>SYSTEMS</div>
              <div className="stat-label">Networking & Arch</div>
            </div>
          </div>
        </section>

        {/* GLOWING FOOTER */}
        <footer className="footer">
          <div className="footer-glow">
            &gt; Built by Indranil Paul &copy; 2026 | SYSTEM.HALT
          </div>
        </footer>
        
      </div>
    </div>
  );
}

export default App;
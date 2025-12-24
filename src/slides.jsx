import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Play, 
  Check, 
  Menu, 
  X, 
  Zap, 
  Layout, 
  Type, 
  Download, 
  Users, 
  Star, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp,
  Monitor,
  Presentation,
  Share2,
  Globe,
  Loader,
  BarChart,
  PieChart,
  List,
  Image as ImageIcon,
  Edit, // Used for Edit Theme
  MessageSquare, // Used for SlidesAI GPT
  Repeat, // Used for Refine, Rephrase
  Share, // Used for Seamless Compatibility
  Feather, // Used for Add Stunning Images (as per image icon)
  PenTool, // Used for Text to Presentation
} from 'lucide-react';

/* --- CUSTOM COLOR DEFINITION --- */
// Primary Teal: #23b5b5
// Darker Teal (for hover): #1e9e9e
const primaryTeal = '#23b5b5';

/* --- Shared Mockup Components --- */

// Redesigned Sleek Mockup for the Hero section
const AppScreenshotMockup = () => {
    // Defines the primary color palette based on user request
    const darkTeal = '#1e9e9e';

    const SlidePreview = ({ index }) => (
        <div className="w-full aspect-[4/3] bg-white rounded-lg p-2 shadow-lg border border-gray-100 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300">
            {/* Title Placeholder */}
            <div className={`h-3 w-3/4 ${index === 0 ? 'bg-black' : 'bg-gray-700'} rounded mb-2`}></div>
            {/* Content Preview */}
            <div className="flex-1 grid grid-cols-2 gap-1 pt-1">
                <div className="space-y-1">
                    <div className="h-1 w-full bg-gray-300 rounded"></div>
                    <div className="h-1 w-2/3 bg-gray-300 rounded"></div>
                    <div className="h-1 w-full bg-gray-300 rounded"></div>
                    <div className="h-1 w-1/2 bg-gray-300 rounded"></div>
                </div>
                {/* Image Placeholder */}
                <div className="bg-gray-100 rounded border border-dashed border-gray-200"></div>
            </div>
            {/* Footer */}
            <div className="h-1 w-1/5 bg-gray-200 rounded self-end mt-1"></div>
        </div>
    );

    return (
        <motion.div 
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16 relative w-full max-w-7xl mx-auto rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(35,181,181,0.2)] bg-white/5 border border-white/20"
        >
            {/* Mockup Frame Bar */}
            <div className="h-10 bg-neutral-900 border-b border-white/10 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <div className="flex-1 text-center text-sm font-medium text-gray-400">
                    SlidesAI Dashboard
                </div>
            </div>
            
            <div className="flex h-[550px]">
                {/* Left Panel: Input & Controls (Teal Focus) */}
                <div className="w-2/5 p-8 bg-neutral-950 border-r border-white/10 flex flex-col justify-between">
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <Zap className={`w-6 h-6 text-[${primaryTeal}]`} style={{ color: primaryTeal }} />
                            <h3 className="font-bold text-xl text-white">AI Content Input</h3>
                        </div>
                        
                        <div className="space-y-2">
                            <label className="text-sm font-semibold block text-gray-300">Paste your content or topic:</label>
                            <textarea
                                className="w-full h-40 p-3 text-sm border-2 border-transparent focus:border-[${primaryTeal}] rounded-xl bg-black text-white placeholder-gray-500 transition-all resize-none"
                                style={{ borderColor: primaryTeal, boxShadow: `0 0 10px rgba(35,181,181,0.5)` }}
                                defaultValue={"The three main drivers of successful AI implementation are data quality, model governance, and organizational change management. We need slides on all three topics."}
                            />
                        </div>
                        
                        <div className="space-y-2">
                           <label className="text-sm font-semibold block text-gray-300">Presentation Type:</label>
                           <select 
                             className="w-full p-3 text-sm border border-neutral-700 rounded-xl bg-black text-white appearance-none pr-8 cursor-pointer focus:border-teal-400"
                           >
                              <option>Sales Pitch (5-7 Slides)</option>
                              <option>Educational Lecture (10 Slides)</option>
                              <option>Quick Summary (3 Slides)</option>
                           </select>
                        </div>
                    </div>
                    
                    <button 
                        className="w-full py-3 rounded-xl font-bold text-lg text-black transition-all transform hover:scale-[1.01] flex items-center justify-center gap-2"
                        style={{ backgroundColor: primaryTeal, boxShadow: `0 8px 15px rgba(35,181,181,0.4)` }}
                    >
                        <Zap className="w-5 h-5" />
                        Generate Presentation
                    </button>
                </div>

                {/* Right Panel: Slide Preview Output (Clean & Minimal) */}
                <div className="flex-1 p-8 bg-white overflow-y-auto">
                    <div className="flex justify-between items-center mb-6">
                        <h4 className="text-xl font-bold text-gray-900">Generated Slides Preview (7)</h4>
                        <button className="text-sm font-medium text-gray-500 hover:text-black flex items-center gap-1">
                            <Download className="w-4 h-4" />
                            Export to PPTX
                        </button>
                    </div>
                    
                    {/* Slide Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <SlidePreview index={0} />
                        <SlidePreview index={1} />
                        <SlidePreview index={2} />
                        <SlidePreview index={3} />
                        <SlidePreview index={4} />
                        <SlidePreview index={5} />
                    </div>
                    
                    <div className="mt-6 text-center text-sm text-gray-400">
                        Scroll down to see more or click 'Generate' to refresh.
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const StepMockup = ({ number }) => {
  
  switch (number) {
    case "1": // Enter Text or Topic (Input focus)
      return (
        <div className="p-4 bg-neutral-950 rounded-lg border border-neutral-800 space-y-3">
          <div className="text-xs text-neutral-500">Step 1: Input</div>
          <textarea
            className="w-full h-16 p-2 text-sm border-2 rounded-lg bg-black text-white focus:outline-none resize-none"
            style={{ borderColor: primaryTeal }}
            defaultValue="High-quality data is the cornerstone of any successful..."
          />
          <button className="w-full h-8 rounded-md flex items-center justify-center text-sm font-bold text-black" style={{ backgroundColor: primaryTeal }}>
            Start Generation
          </button>
        </div>
      );
    case "2": // Customize Look (Theme Selection focus)
      return (
        <div className="p-4 bg-neutral-950 rounded-lg border border-neutral-800 space-y-3">
          <div className="text-xs text-neutral-500">Step 2: Customization</div>
          <div className="flex justify-between gap-2">
            {/* Theme 1: Selected */}
            <div className="w-1/3 aspect-[4/3] bg-white rounded border-2 relative" style={{ borderColor: primaryTeal }}>
                <Check className={`absolute top-1 right-1 w-4 h-4 bg-white rounded-full`} style={{ color: primaryTeal }}/>
            </div>
            {/* Theme 2 */}
            <div className="w-1/3 aspect-[4/3] bg-black/80 rounded border-2 border-neutral-700"></div>
            {/* Theme 3 */}
            <div className="w-1/4 aspect-[4/3] bg-red-800 rounded border-2 border-neutral-700"></div>
          </div>
          <div className="w-full h-6 bg-white/10 rounded flex items-center px-2 text-xs text-gray-400">
            Apply Custom Color Palette
          </div>
        </div>
      );
    case "3": // Watch Magic Happen (Generated Slide Preview)
      return (
        <div className="p-4 bg-neutral-950 rounded-lg border border-neutral-800 flex items-center justify-center h-full">
          {/* Mock Generated Slide */}
          <div className="w-full aspect-[16/9] bg-white rounded-md p-2 shadow-xl flex flex-col justify-between border border-gray-200">
            <div className={`h-4 w-3/4 rounded`} style={{ backgroundColor: primaryTeal }}></div>
            <div className="flex-1 grid grid-cols-2 gap-2 pt-2">
              <div className="space-y-1">
                <div className="h-2 w-full bg-gray-500 rounded"></div>
                <div className="h-2 w-1/2 bg-gray-500 rounded"></div>
                <div className="h-2 w-3/4 bg-gray-500 rounded"></div>
              </div>
              <div className="bg-gray-100 rounded border border-dashed border-gray-300 flex items-center justify-center text-xs text-gray-400">
                AI Generated Image
              </div>
            </div>
            <div className="h-1 w-1/4 bg-gray-300 rounded self-end"></div>
          </div>
        </div>
      );
    default:
      return null;
  }
};


/* --- Components --- */

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded flex items-center justify-center" style={{ backgroundColor: primaryTeal }}>
            <Presentation className="text-black w-5 h-5" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">SlidesAI</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Guide</a>
          <a href="#" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Pricing</a>
          <a href="#" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Blog</a>
          <a href="#" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Enterprise</a>
          <button 
            className="text-black px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 cursor-not-allowed"
            style={{ backgroundColor: primaryTeal, color: 'black', boxShadow: '0 4px 10px rgba(35,181,181,0.3)' }}
          >
            Coming Soon
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-gray-800 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              <a href="#" className="text-gray-300 text-lg">Guide</a>
              <a href="#" className="text-gray-300 text-lg">Pricing</a>
              <a href="#" className="text-gray-300 text-lg">Blog</a>
              <button 
                className="w-full py-3 rounded-lg font-bold text-black cursor-not-allowed"
                style={{ backgroundColor: primaryTeal }}
              >
                Coming Soon
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};


const FloatingSlide = ({ delay, x, y, rotate }) => (
  <motion.div
    initial={{ opacity: 0, y: y + 50 }}
    animate={{ 
      opacity: [0.3, 0.6, 0.3], 
      y: [y, y - 20, y],
      rotate: [rotate - 2, rotate + 2, rotate - 2]
    }}
    transition={{ 
      duration: 8, 
      repeat: Infinity, 
      delay: delay,
      ease: "easeInOut"
    }}
    className="absolute w-48 h-32 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm pointer-events-none z-0"
    style={{ left: x, top: y, rotate: `${rotate}deg` }}
  >
    <div className="p-4 space-y-2">
      <div className="w-1/2 h-2 bg-white/20 rounded"></div>
      <div className="w-full h-1 bg-white/10 rounded"></div>
      <div className="w-full h-1 bg-white/10 rounded"></div>
      <div className="w-3/4 h-1 bg-white/10 rounded"></div>
      <div className="flex gap-2 mt-4">
        <div className="w-8 h-8 bg-white/10 rounded-full"></div>
        <div className="flex-1 space-y-1">
           <div className="w-full h-1 bg-white/10 rounded"></div>
           <div className="w-1/2 h-1 bg-white/10 rounded"></div>
        </div>
      </div>
    </div>
  </motion.div>
);

const Hero = () => {
    const darkTeal = '#1e9e9e';
    
    return (
        <section className="relative min-h-screen bg-black flex flex-col items-center justify-center pt-24 overflow-hidden">
            {/* Abstract Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-20"></div>
            
            {/* Floating Elements (Teal Focused) */}
            <FloatingSlide delay={0} x="10%" y={150} rotate={-6} />
            <FloatingSlide delay={2} x="80%" y={100} rotate={6} />
            <FloatingSlide delay={4} x="15%" y={500} rotate={3} />
            <FloatingSlide delay={1} x="75%" y={450} rotate={-4} />

            {/* Central Teal Glow */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] blur-[150px] opacity-50 pointer-events-none" style={{ backgroundColor: primaryTeal }}></div>


            <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black border border-white/20 backdrop-blur-md mb-8"
                >
                    <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
                    <span className="text-sm font-medium text-gray-300">#1 AI Presentation Tool for Google Slides</span>
                </motion.div>

                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight tracking-tight"
                >
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                        Turn Text to Slides
                    </span>
                    <br />
                    Instantly with AI
                </motion.h1>

                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
                >
                    Say goodbye to tedious, manual slide creation. Let the AI write the outline, presentation content, and design your slides for you—right in your browser.
                </motion.p>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <button 
                        className="px-8 py-4 text-black text-lg font-bold rounded-xl transition-all flex items-center gap-2 group transform hover:scale-[1.03]"
                        style={{ backgroundColor: primaryTeal, boxShadow: `0 8px 25px rgba(35,181,181,0.5)` }}
                    >
                        <Zap className="w-5 h-5 group-hover:text-yellow-600 transition-colors" />
                        Install SlidesAI Free
                    </button>
                    <button className="px-8 py-4 bg-transparent border border-white/30 text-white text-lg font-medium rounded-xl hover:bg-white/10 transition-all flex items-center gap-2">
                        <Play className="w-5 h-5" />
                        See How It Works (1 min)
                    </button>
                </motion.div>
            </div>

            {/* Sleek App Screenshot Mockup */}
            <AppScreenshotMockup />
        </section>
    );
};



const FeatureCard = ({ title, desc, icon: Icon, align = 'left' }) => {
    const darkTeal = '#1e9e9e';

    return (
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`flex flex-col ${align === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 py-16`}
        >
            <div className="flex-1 space-y-6">
                <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center" style={{ boxShadow: `0 4px 10px rgba(35,181,181,0.2)` }}>
                    <Icon className="w-6 h-6" style={{ color: primaryTeal }} />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-black">{title}</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{desc}</p>
                <button 
                    className="text-black font-semibold border-b-2 hover:text-gray-600 transition-colors"
                    style={{ borderColor: primaryTeal }}
                >
                    Learn more
                </button>
            </div>
            <div className="flex-1 w-full">
                <div className="relative aspect-[4/3] bg-gray-50 rounded-2xl overflow-hidden border border-gray-200 shadow-xl group">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-white"></div>
                    {/* Mock UI Element - Updated to show AI sidebar feature */}
                    <div className="absolute inset-4 bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
                        {/* Sidebar UI Mockup */}
                        <div className="flex items-center gap-2 mb-6">
                            <Zap className="w-5 h-5" style={{ color: primaryTeal }} />
                            <span className="text-lg font-bold text-black">SlidesAI Generator</span>
                        </div>
                        {/* Content Area - Simulating Text Input */}
                        <div className="space-y-2">
                            <label className="text-xs font-semibold block text-gray-600">Content:</label>
                            <div className="h-16 w-full p-2 text-sm border border-gray-300 rounded-lg bg-gray-50 ctext-gray-800 overflow-hidden">
                                <p className="text-xs text-gray-600 pt-1">The key to high-performance teams is clear communication...</p>
                                <div className="h-1 w-full bg-gray-200 rounded mt-2"></div>
                                <div className="h-1 w-2/3 bg-gray-200 rounded mt-1"></div>
                            </div>
                        </div>
                        {/* CTA Button */}
                        <button 
                            className="mt-4 w-full py-2 text-white rounded-lg font-bold text-sm hover:opacity-90"
                            style={{ backgroundColor: primaryTeal }}
                        >
                            Generate Slides
                        </button>
                        {/* Result Preview Area */}
                        <div className="mt-6 flex-1 bg-gray-100 rounded-lg border border-dashed border-gray-200 flex items-center justify-center">
                            <div className='flex flex-col items-center'>
                                <Loader className='w-6 h-6 animate-spin text-gray-400 mb-2'/>
                                <span className="text-gray-400 text-sm font-medium">Analyzing Content...</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    )
};

const Features = () => {
  return (
    <section className="py-24 bg-white text-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Free AI Presentation Maker Built for <br/> <span className="text-[#23b5b5]">Google Slides</span></h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Focus on your message, not the design. Create professional, engaging slides 10x faster.
          </p>
        </div>

        <div className="space-y-12">
          <FeatureCard 
            title="Turn Text to Slides Instantly"
            desc="Paste your text, choose a presentation type (Educational, Sales, General), and watch as AI breaks it down into perfectly formatted slides."
            icon={Type}
            align="left"
          />
           <FeatureCard 
            title="Topic to Presentation"
            desc="Don't have text? Just enter a topic. Our AI will research and create a comprehensive presentation with relevant content and images."
            icon={Globe}
            align="right"
          />
           <FeatureCard 
            title="Customize with Ease"
            desc="Change themes, fonts, and colors with one click. The sidebar integration allows you to generate new slides without leaving Google Slides."
            icon={Layout}
            align="left"
          />
        </div>
      </div>
    </section>
  );
};

/* --- HowItWorks (Kept for continuity) --- */
const StepCard = ({ number, title, desc }) => {
    return (
        <div className="text-center p-8 rounded-2xl bg-neutral-900 border border-neutral-800 shadow-xl">
            <div className="w-12 h-12 mx-auto mb-6 rounded-full flex items-center justify-center text-xl font-extrabold text-black" style={{ backgroundColor: primaryTeal }}>
                {number}
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">{title}</h3>
            <p className="text-gray-400">{desc}</p>
        </div>
    );
};

const HowItWorks = () => {
  return (
    <section className="py-24 bg-black text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-teal-400 font-medium tracking-wide text-sm uppercase" style={{ color: primaryTeal }}>Workflow</span>
          <h2 className="text-4xl font-bold mt-2">How to Create AI Presentations</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <StepCard 
            number="1"
            title="Enter Text or Topic"
            desc="Simply paste your content or type a topic into the SlidesAI text box within Google Slides."
          />
          <StepCard 
            number="2"
            title="Customize Look"
            desc="Choose from our library of professional themes or create your own custom color palette."
          />
          <StepCard 
            number="3"
            title="Watch Magic Happen"
            desc="SlidesAI will generate your presentation complete with images, icons, and layout in seconds."
          />
        </div>
      </div>
    </section>
  );
};

/* --- UPDATED UseCases (New Feature Grid Replica) --- */

const MockThemeSelector = () => (
    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-[90%] h-40 bg-white shadow-xl rounded-xl p-3 border border-gray-100 text-xs">
        <div className="flex justify-between items-center mb-2">
            <span className="font-semibold text-gray-800">Choose Theme</span>
            <span className="text-gray-400">English</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
            <div className="text-center">
                <div className="w-full h-10 bg-black rounded-lg mb-0.5"></div>
                <p className="text-gray-500">Midnight Whisper</p>
            </div>
             <div className="text-center">
                <div className="w-full h-10 bg-purple-600 rounded-lg mb-0.5"></div>
                <p className="text-gray-500">Purple Journey</p>
            </div>
            <div className="text-center">
                <div className="w-full h-10 bg-yellow-400 rounded-lg mb-0.5"></div>
                <p className="text-gray-500">Sunny Scribbles</p>
            </div>
            <div className="text-center">
                <div className="w-full h-10 bg-green-400 rounded-lg mb-0.5"></div>
                <p className="text-gray-500">Simple Light</p>
            </div>
        </div>
    </div>
);

const MockRefineSelector = () => (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-40 bg-white shadow-xl rounded-xl p-3 border border-gray-100 text-xs right-4">
        <div className="flex flex-col gap-1.5">
            <span className="font-semibold text-gray-800">Choose Theme</span>
            <select className="p-1 border rounded bg-gray-50 text-gray-700">
                <option>Neon Horizon</option>
            </select>
            
            <span className="font-semibold text-gray-800 mt-2">Choose Logo</span>
            <div className="h-5 w-full bg-gray-200 rounded"></div>

            <span className="font-semibold text-gray-800 mt-2">Choose Layout</span>
            <select className="p-1 border rounded bg-gray-50 text-gray-700">
                <option>All Layouts</option>
            </select>
            
            <div className="mt-2 w-full h-8 flex items-center justify-center rounded text-white font-bold" style={{backgroundColor: primaryTeal}}>
                Slide With Image P...
            </div>
            <div className="w-full h-8 bg-gray-200 rounded"></div>
        </div>
    </div>
);

const MockImageGrid = () => (
    <div className="grid grid-cols-3 gap-1 absolute bottom-4 left-1/2 transform -translate-x-1/2 w-[90%] p-1 bg-white rounded-lg shadow-xl border border-gray-100">
        <div className="aspect-square bg-blue-500 rounded-md"></div>
        <div className="aspect-square bg-yellow-500 rounded-md"></div>
        <div className="aspect-square bg-pink-500 rounded-md"></div>
        <div className="aspect-square bg-red-500 rounded-md"></div>
        <div className="aspect-square bg-green-500 rounded-md"></div>
        <div className="aspect-square bg-indigo-500 rounded-md"></div>
    </div>
);


const NewFeatureItem = ({ icon: Icon, title, description, color, mockup: Mockup }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className={`relative p-6 md:p-8 rounded-3xl overflow-hidden shadow-xl flex flex-col md:flex-row items-start gap-6`}
            style={{ backgroundColor: color + '10', borderColor: color + '30', border: '1px solid' }}
        >
            {/* Background Gradient Effect */}
            <div className="absolute inset-0 opacity-10" style={{ background: `radial-gradient(circle at 100% 0%, ${color} 0%, transparent 50%)` }}></div>

            <div className="relative z-10 w-full flex flex-col md:w-1/2">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: color + 'AA' }}>
                    <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-black mb-3">{title}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{description}</p>
            </div>
            
            {/* Mockup Area (Right Side) */}
            {Mockup && (
                <div className="relative w-full md:w-1/2 h-40 md:h-60 rounded-xl overflow-hidden flex items-center justify-center bg-gray-50/50">
                    {Mockup}
                </div>
            )}
        </motion.div>
    );
};

const UseCases = () => {
    const cardData = [
        {
            icon: Edit,
            title: "Edit Theme and Layouts",
            description: "Refresh your slides with built-in themes and layouts, and choose from 150+ professional templates that are easy to customize.",
            color: '#34d399', // Green
            mockup: <MockThemeSelector />,
            rowSpan: 1,
        },
        {
            icon: Repeat,
            title: "Refine, Rephrase, Shorten",
            description: "Adjust tone, depth, and clarity on every slide, trim unnecessary text for sharper impact, and fine-tune content and layout to take full control of your final story.",
            color: '#e879f9', // Pink/Purple
            mockup: <MockRefineSelector />,
            rowSpan: 1,
        },
        {
            icon: Feather, // Icon for Image
            title: "Add Stunning Images Instantly",
            description: "Generate visuals with AI or insert quality stock images without leaving the editor; then place, crop, and swap as needed.",
            color: '#f87171', // Red
            mockup: <MockImageGrid />,
            rowSpan: 1,
        },
        {
            icon: MessageSquare,
            title: "SlidesAI GPT",
            description: "Use SlidesAI’s custom ChatGPT, and turn your ideas into polished decks saved to Google Slides. Your story, our design, layout, and fine tuning.",
            color: '#f59e0b', // Orange
            mockup: null, // No visual mockup
            rowSpan: 1,
        },
        {
            icon: Share,
            title: "Seamless Compatibility",
            description: "Export your presentations in PPTX format that opens perfectly in PowerPoint and Google Slides for smooth sharing and presenting.",
            color: '#60a5fa', // Blue
            mockup: null, // No visual mockup
            rowSpan: 1,
        },
        {
            icon: PenTool,
            title: "Text to Presentation with AI",
            description: "Launch a complete presentation from a single prompt. Enter your topic, and our AI presentation maker organizes sections, writes content, and builds professional slides instantly.",
            color: '#38bdf8', // Light Blue
            mockup: null, // No visual mockup
            rowSpan: 1,
        },
    ];

    // Card placement logic based on the image provided:
    // Row 1: Edit Theme (w-1/2), Refine (w-1/2)
    // Row 2: Add Images (w-1/3), SlidesAI GPT (w-1/3), Seamless Compatibility (w-1/3)
    // Row 3: Text to Presentation (w-2/3 or full width depending on interpretation)

    const CardContainer = ({ children, className = '' }) => (
        <motion.div 
            className={`p-6 md:p-8 rounded-3xl overflow-hidden shadow-xl flex flex-col`}
            style={{ borderColor: primaryTeal + '30', border: '1px solid', backgroundColor: 'white' }}
        >
            {children}
        </motion.div>
    );
    
    // Custom feature card component for the grid structure
    const GridFeatureCard = ({ icon: Icon, title, description, color, mockup: Mockup, className = '' }) => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className={`relative p-6 rounded-3xl overflow-hidden shadow-xl flex flex-col h-full ${className}`}
            style={{ backgroundColor: color + '10', borderColor:  + '30', border: '1px solid #D3D3D3' }}
        >
            {/* Background Gradient Effect */}
            <div className="absolute inset-0 opacity-10" style={{ background: `radial-gradient(circle at 100% 0%, ${color} 0%, transparent 50%)` }}></div>

            <div className="relative z-10 flex items-start gap-4 mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: color }}>
                    <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-black pt-1">{title}</h3>
            </div>
            
            <p className="text-gray-700 text-sm leading-relaxed mb-4 relative z-10 flex-1">{description}</p>
            
            {/* Mockup Area (Bottom) */}
            {Mockup && (
                <div className="relative w-full h-32 rounded-xl overflow-hidden flex items-center justify-center bg-gray-50/50 mt-4 self-center">
                    {Mockup}
                </div>
            )}
        </motion.div>
    );

    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-black mb-4">Create Presentations <span style={{ color: primaryTeal }}>10X Faster</span> With AI</h2>
                    <p className="text-gray-600 max-w-4xl mx-auto text-lg">
                        From Text to Presentation with AI. Launch a complete presentation from a single prompt. Enter your topic, and our AI presentation maker organizes sections, writes content, and builds professional slides instantly.
                    </p>
                </div>
                
                {/* Feature Grid Replica - Using Flexbox/Grid for exact layout */}
                <div className="max-w-7xl mx-auto space-y-4">
                    
                    {/* Row 1: Two wide cards */}
                    <div className="grid md:grid-cols-2 gap-4">
                        <GridFeatureCard
                            icon={Edit}
                            title="Edit Theme and Layouts"
                            description="Refresh your slides with built-in themes and layouts, and choose from 150+ professional templates that are easy to customize."
                            color="#34d399" // Green
                            mockup={<MockThemeSelector />}
                        />
                        <GridFeatureCard
                            icon={Repeat}
                            title="Refine, Rephrase, Shorten"
                            description="Adjust tone, depth, and clarity on every slide, trim unnecessary text for sharper impact, and fine-tune content and layout to take full control of your final story."
                            color="#e879f9" // Pink/Purple
                            mockup={<MockRefineSelector />}
                        />
                    </div>

                    {/* Row 2: Three equal cards */}
                    <div className="grid md:grid-cols-3 gap-4">
                        <GridFeatureCard
                            icon={Feather} // Using Feather to match the 'image' icon style
                            title="Add Stunning Images Instantly"
                            description="Generate visuals with AI or insert quality stock images without leaving the editor; then place, crop, and swap as needed."
                            color="#f87171" // Red
                            mockup={<MockImageGrid />}
                        />
                         <GridFeatureCard
                            icon={MessageSquare}
                            title="SlidesAI GPT"
                            description="Use SlidesAI’s custom ChatGPT, and turn your ideas into polished decks saved to Google Slides. Your story, our design, layout, and fine tuning."
                            color="#f59e0b" // Orange
                            mockup={null}
                        />
                         <GridFeatureCard
                            icon={Share}
                            title="Seamless Compatibility"
                            description="Export your presentations in PPTX format that opens perfectly in PowerPoint and Google Slides for smooth sharing and presenting."
                            color="#60a5fa" // Blue
                            mockup={null}
                        />
                    </div>

                    {/* Row 3: One larger card (simulating the width of the final card in the image) */}
                    <div className="grid md:grid-cols-3 gap-4">
                        <motion.div
                             initial={{ opacity: 0, y: 20 }}
                             whileInView={{ opacity: 1, y: 0 }}
                             viewport={{ once: true, amount: 0.2 }}
                             transition={{ duration: 0.5, delay: 0.2 }}
                             className="relative p-8 rounded-3xl overflow-hidden shadow-xl flex flex-col md:col-span-2" // Span 2 columns to make it wider
                             style={{ backgroundColor: '#38bdf8' + '10', borderColor: '#38bdf8' + '30', border: '1px solid #D3D3D3' }}
                        >
                             <div className="absolute inset-0 opacity-10" style={{ background: `radial-gradient(circle at 100% 0%, #38bdf8 0%, transparent 50%)` }}></div>
                             
                             <div className="relative z-10 flex items-start gap-4 mb-3">
                                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: '#38bdf8' }}>
                                    <PenTool className="w-5 h-5 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-black pt-1">Text to Presentation with AI</h3>
                            </div>
                            
                            <p className="text-gray-700 text-base relative z-10">
                                Launch a complete presentation from a single prompt. Enter your topic, and our AI presentation maker organizes sections, writes content, and builds professional slides instantly.
                            </p>
                        </motion.div>
                         {/* Empty space/offset for the 3-column grid structure */}
                         <div className="hidden md:block"></div> 
                    </div>
                </div>
            </div>
        </section>
    );
};

const TestimonialCard = ({ name, role, text, image }) => (
  <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl">
    <div className="flex items-center gap-4 mb-4">
      <div className="w-10 h-10 rounded-full bg-gray-700 overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      <div>
        <h4 className="text-white font-medium text-sm">{name}</h4>
        <p className="text-gray-500 text-xs">{role}</p>
      </div>
    </div>
    <p className="text-gray-300 text-sm leading-relaxed">"{text}"</p>
    <div className="flex gap-1 mt-4 text-yellow-500">
      <Star className="w-3 h-3 fill-current" />
      <Star className="w-3 h-3 fill-current" />
      <Star className="w-3 h-3 fill-current" />
      <Star className="w-3 h-3 fill-current" />
      <Star className="w-3 h-3 fill-current" />
    </div>
  </div>
);


const PricingCard = ({ plan, price, features, recommended = false }) => {
    const darkTeal = '#1e9e9e';

    return (
        <div className={`relative p-8 rounded-2xl border ${recommended ? 'bg-white border-white text-black' : 'bg-transparent border-neutral-800 text-white'} flex flex-col h-full transition-transform hover:-translate-y-2 duration-300`}>
            {recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide" style={{ backgroundColor: primaryTeal }}>
                    Most Popular
                </div>
            )}
            <h3 className="text-xl font-bold mb-2">{plan}</h3>
            <div className="mb-6">
                <span className="text-4xl font-bold">${price}</span>
                <span className={`text-sm ${recommended ? 'text-gray-500' : 'text-gray-400'}`}>/month</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
                {features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                        <Check 
                            className={`w-5 h-5 shrink-0`} 
                            style={{ color: recommended ? darkTeal : primaryTeal }} 
                        />
                        <span className={recommended ? 'text-gray-700' : 'text-gray-300'}>{feature}</span>
                    </li>
                ))}
            </ul>
            <button 
                className={`w-full py-3 rounded-lg font-bold text-sm transition-colors`}
                style={{ 
                    backgroundColor: recommended ? primaryTeal : 'white', 
                    color: 'black', 
                    boxShadow: recommended ? `0 4px 10px rgba(35,181,181,0.3)` : 'none'
                }}
            >
                Get Started
            </button>
        </div>
    );
};

const Pricing = () => {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
       {/* Decoration */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] blur-[120px] rounded-full pointer-events-none" style={{ backgroundColor: primaryTeal, opacity: 0.15 }}></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
          <p className="text-gray-400">Start for free, upgrade when you need more power.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <PricingCard 
            plan="Basic" 
            price="0" 
            features={['3 Presentations per month', '2500 Character Limit', 'Standard Templates', 'Limited Exports']}
          />
          <PricingCard 
            plan="Pro" 
            price="12" 
            recommended={true}
            features={['10 Presentations per month', '6000 Character Limit', 'Premium Templates', 'Custom Fonts', 'Priority Support']}
          />
          <PricingCard 
            plan="Premium" 
            price="24" 
            features={['Unlimited Presentations', '12000 Character Limit', 'Custom Brand Kit', 'Team Sharing', 'API Access']}
          />
        </div>
      </div>
    </section>
  );
};

const FaqItem = ({ question, answer, isOpen, toggle }) => (
  <div className="border-b border-gray-200">
    <button 
      className="w-full py-6 flex justify-between items-center text-left focus:outline-none group"
      onClick={toggle}
    >
      <span className="text-lg font-medium text-gray-900 group-hover:text-black transition-colors">{question}</span>
      {isOpen ? <ChevronUp className="text-gray-500" /> : <ChevronDown className="text-gray-500" />}
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="overflow-hidden"
        >
          <p className="pb-6 text-gray-600 leading-relaxed">
            {answer}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    { q: "Is SlidesAI free to use?", a: "Yes, we offer a free plan that allows you to create up to 3 presentations per month at no cost. You can upgrade anytime for more features." },
    { q: "Does it work with PowerPoint?", a: "Currently, SlidesAI is optimized for Google Slides. However, you can easily export your Google Slides presentation as a PowerPoint (.pptx) file." },
    { q: "Can I use my own templates?", a: "Yes, Pro and Premium users can upload their own brand templates and color schemes to ensure consistency across all presentations." },
    { q: "How many languages are supported?", a: "We support over 100 languages including English, Spanish, French, German, Japanese, and Chinese." },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-black">Frequently Asked Questions</h2>
        <div className="space-y-2">
          {faqs.map((f, i) => (
            <FaqItem 
              key={i} 
              question={f.q} 
              answer={f.a} 
              isOpen={openIndex === i} 
              toggle={() => setOpenIndex(openIndex === i ? -1 : i)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
    return (
        <footer className="bg-black text-white pt-20 pb-10 border-t border-neutral-900">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded flex items-center justify-center" style={{ backgroundColor: primaryTeal }}>
                                <Presentation className="text-black w-5 h-5" />
                            </div>
                            <span className="text-xl font-bold">SlidesAI</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            AI-powered presentation generator for Google Slides. Create professional decks in seconds.
                        </p>
                    </div>
                    
                    <div>
                        <h4 className="font-bold mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Install</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">For Education</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">For Business</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Tutorials</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>
                </div>
                
                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-neutral-900 text-sm text-gray-500">
                    <p>&copy; 2025 SlidesAI.io. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const Slides = () => {
    return (
        <div className="font-sans antialiased bg-black min-h-screen selection:bg-white selection:text-black">
            <Navbar />
            <Hero />
            {/* <SocialProof /> */}
            {/* The old Feature section is kept, but the primary gallery is the new UseCases */}
            <Features /> 
            <HowItWorks />
            <UseCases /> 
        
            <Pricing />
            <FAQ />
            <Footer />
            
            {/* Sticky CTA for Mobile */}
            <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
                <button 
                    className="w-full text-black py-4 rounded-full font-bold shadow-2xl flex items-center justify-center gap-2"
                    style={{ backgroundColor: primaryTeal }}
                >
                    <Zap className="w-4 h-4" />
                    Install Free
                </button>
            </div>
        </div>
    );
};

export default Slides;
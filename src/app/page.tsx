'use client';

import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MobileNav } from "@/components/ui/mobile-nav";
import { Lightbox } from "@/components/ui/lightbox";
import { DemoSection } from "@/components/ui/demo-section";
import { ArrowRight, Check, X } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const sampleImages = [
  "https://images.unsplash.com/photo-1686904423955-b5b60c5cca8b?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1707343843344-011332037abb?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1706885093476-b1e54f26d4b6?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1707343843437-caacff5cfa74?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1706885093422-37e8892d3054?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1707343846610-0c0d57f2df58?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1686904423955-b5b60c5cca8b?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1707343843344-011332037abb?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1706885093476-b1e54f26d4b6?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1707343843437-caacff5cfa74?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1706885093422-37e8892d3054?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1707343846610-0c0d57f2df58?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1686904423955-b5b60c5cca8b?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1707343843344-011332037abb?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1706885093476-b1e54f26d4b6?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1707343843437-caacff5cfa74?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1706885093422-37e8892d3054?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1707343846610-0c0d57f2df58?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1686904423955-b5b60c5cca8b?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1707343843344-011332037abb?w=300&h=300&fit=crop",
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Lightbox */}
      <Lightbox
        images={sampleImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        onNavigate={setLightboxIndex}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div
            className="text-xl font-bold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            getimg.ai
          </motion.div>
          <div className="hidden md:flex items-center gap-8">
            <button className="text-sm hover:text-indigo-400 transition-colors">Tools</button>
            <button className="text-sm hover:text-indigo-400 transition-colors">Resources</button>
            <button className="text-sm hover:text-indigo-400 transition-colors">API</button>
            <button className="text-sm hover:text-indigo-400 transition-colors">Pricing</button>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button className="text-sm hover:text-indigo-400 transition-colors">Log in</button>
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white transition-all hover:scale-105">
              Get started now <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <MobileNav />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 relative overflow-hidden">
        <motion.div
          className="container mx-auto max-w-5xl"
          style={{
            transform: `translateY(${scrollY * 0.1}px)`,
            opacity: 1 - scrollY / 800
          }}
        >
          <motion.div
            className="text-center mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 text-sm text-gray-400 mb-8 hover:text-indigo-400 transition-colors cursor-pointer">
              Try new getimg.ai now <ArrowRight className="h-4 w-4" />
            </div>
          </motion.div>
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-center mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            The <span className="text-indigo-500 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">ultimate</span> AI platform<br />
            for images, videos & more.
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-gray-400 text-center max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Create and edit images or videos with simple descriptions. Work solo or with your team.
            No models to pick, no prompt engineering required. Just great results, fast.
          </motion.p>
          <motion.div
            className="text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
          >
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white transition-all hover:scale-105 shadow-lg shadow-indigo-500/50">
              Start creating for free <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>

          {/* Powered by logos */}
          <motion.div
            className="mt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <p className="text-sm text-gray-500 text-center mb-6">Powered by</p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60">
              <div className="text-xl font-semibold hover:opacity-100 transition-opacity">FLUX</div>
              <div className="text-xl font-semibold hover:opacity-100 transition-opacity">ByteDance</div>
              <div className="text-xl font-semibold hover:opacity-100 transition-opacity">Google Deep</div>
            </div>
          </motion.div>

          {/* Sample Images Grid */}
          <motion.div
            className="mt-16 grid grid-cols-5 md:grid-cols-10 gap-2"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {sampleImages.map((img, i) => (
              <motion.div
                key={i}
                className="aspect-square rounded-lg border border-white/10 overflow-hidden group cursor-pointer relative"
                variants={fadeInUp}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
                onClick={() => openLightbox(i)}
              >
                <img
                  src={img}
                  alt={`AI generated ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity text-xs bg-white/10 backdrop-blur-sm px-2 py-1 rounded">
                    View
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Create Exact Image Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Create the exact image you actually want.
          </motion.h2>
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Not the 'close enough' from a stock site.
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-400 text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We made it ridiculously easy to turn a few words into an amazing, one-of-a-kind picture.
            No PhD in prompting required.
          </motion.p>

          <motion.div
            className="grid md:grid-cols-2 gap-6 mb-16"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-900 border-zinc-800 p-8 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20 cursor-pointer group h-full">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-indigo-400 transition-colors">The right model, every time</h3>
                <p className="text-gray-400 mb-6">
                  We handle model selection for you, using the best from Google, OpenAI, and more.
                </p>
                <div className="mt-auto aspect-video bg-gradient-to-br from-indigo-900/20 to-purple-900/20 rounded-lg overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop" alt="AI Model" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-900 border-zinc-800 p-8 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20 cursor-pointer group h-full">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-indigo-400 transition-colors">Smarter prompts by default</h3>
                <p className="text-gray-400 mb-6">
                  We quietly improve every prompt you write, turning a few words into something that gets the best result possible.
                </p>
                <div className="mt-auto aspect-video bg-gradient-to-br from-blue-900/20 to-cyan-900/20 rounded-lg overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1707327956851-30a531b70cda?w=600&h=400&fit=crop" alt="Smart Prompts" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-900 border-zinc-800 p-8 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20 cursor-pointer group h-full">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-indigo-400 transition-colors">More options, no extra work</h3>
                <p className="text-gray-400 mb-6">
                  Drop in a single image and get back a set of similar variations. Extremely quick, simple, and consistent.
                </p>
                <div className="mt-auto aspect-video bg-gradient-to-br from-pink-900/20 to-orange-900/20 rounded-lg overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1706885093476-b1e54f26d4b6?w=600&h=400&fit=crop" alt="Variations" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-900 border-zinc-800 p-8 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20 cursor-pointer group h-full">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-indigo-400 transition-colors">Shape your image with references</h3>
                <p className="text-gray-400 mb-6">
                  Upload a reference image (or a few) to guide the scene and enjoy tailor-made results.
                </p>
                <div className="mt-auto aspect-video bg-gradient-to-br from-green-900/20 to-emerald-900/20 rounded-lg overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1707343843437-caacff5cfa74?w=600&h=400&fit=crop" alt="References" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <DemoSection />

      {/* Already Have Picture Section */}
      <section className="py-24 px-4 bg-zinc-950">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Already have a picture? We got you covered, too
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-400 text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A great image is a great start... but perfect is even better. Here's the fix for everything
            from tiny flaws to a complete do-over.
          </motion.p>

          <motion.div
            className="grid md:grid-cols-4 gap-4"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { title: "Add or change anything", desc: "Describe what you want to edit and watch the AI make it happen.", img: "https://images.unsplash.com/photo-1706885093476-b1e54f26d4b6?w=400&h=300&fit=crop" },
              { title: "Swap the location", desc: "Teleport your subject anywhere, from a clean studio to a fantasy landscape.", img: "https://images.unsplash.com/photo-1707343843437-caacff5cfa74?w=400&h=300&fit=crop" },
              { title: "Give it a new style", desc: "See what your photo looks like as a sketch, a painting, or a 3D render.", img: "https://images.unsplash.com/photo-1707343843344-011332037abb?w=400&h=300&fit=crop" },
              { title: "Restore and colorize", desc: "Repair scratches and fading, and see your B&W memories in full color.", img: "https://images.unsplash.com/photo-1686904423955-b5b60c5cca8b?w=400&h=300&fit=crop" },
              { title: "Remove the background", desc: "Get a clean, transparent background for any image in a flash.", img: "https://images.unsplash.com/photo-1706885093422-37e8892d3054?w=400&h=300&fit=crop" },
              { title: "Turn sketches into photos", desc: "Start with a simple outline and see it finished in full detail.", img: "https://images.unsplash.com/photo-1707343846610-0c0d57f2df58?w=400&h=300&fit=crop" },
              { title: "Resize for any platform", desc: "Instantly crop your image to the perfect size for whatever you need.", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop" },
              { title: "Upscale to stunning quality", desc: "Increase your image's resolution while adding stunning, realistic detail.", img: "https://images.unsplash.com/photo-1707327956851-30a531b70cda?w=400&h=300&fit=crop" },
            ].map((feature, i) => (
              <motion.div key={i} variants={fadeInUp}>
                <Card className="bg-zinc-900 border-zinc-800 p-6 hover:border-indigo-500/50 hover:bg-zinc-800/50 transition-all duration-300 cursor-pointer group hover:shadow-lg hover:shadow-indigo-500/10">
                  <div className="aspect-video bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-lg mb-4 overflow-hidden">
                    <img src={feature.img} alt={feature.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <h3 className="font-semibold mb-2 group-hover:text-indigo-400 transition-colors">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            "Shoot" a movie on your lunch break
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-400 text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We took a six-figure production process and put it in a text box. Try it and go from an idea
            to a finished clip before your sandwich is gone.
          </motion.p>

          <motion.div
            className="grid md:grid-cols-2 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-900 border-zinc-800 overflow-hidden hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20 cursor-pointer group">
                <div className="aspect-video bg-gradient-to-br from-red-900/20 to-orange-900/20 flex items-center justify-center relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=500&fit=crop" alt="Film Production" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" />
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center relative z-10 group-hover:bg-indigo-600/50 transition-colors">
                    <div className="w-0 h-0 border-l-8 border-l-white border-t-4 border-t-transparent border-b-4 border-b-transparent ml-1" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-indigo-400 transition-colors">Skip the film crew AND the cost</h3>
                  <p className="text-gray-400">
                    Create professional-quality video for any format, from social media to cinematic trailers,
                    for less than the cost of a movie ticket.
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-900 border-zinc-800 overflow-hidden hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20 cursor-pointer group">
                <div className="aspect-video bg-gradient-to-br from-blue-900/20 to-purple-900/20 flex items-center justify-center relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=500&fit=crop" alt="Creative Settings" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500" />
                  <div className="text-center relative z-10">
                    <p className="text-lg mb-2 font-medium px-6">Focus on the idea, not the settings</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-indigo-400 transition-colors">Focus on the idea, not the settings</h3>
                  <p className="text-gray-400">
                    Set the format and the length. We handle everything else behind the scenes.
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-900 border-zinc-800 overflow-hidden hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20 cursor-pointer group">
                <div className="aspect-video bg-gradient-to-br from-cyan-900/20 to-blue-900/20 overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=800&h=500&fit=crop" alt="Image to Video" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-indigo-400 transition-colors">Press play on your pictures</h3>
                  <p className="text-gray-400">
                    Upload any photo or piece of art and watch it transform into a living, breathing video clip.
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="bg-zinc-900 border-zinc-800 overflow-hidden hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20 cursor-pointer group">
                <div className="aspect-video bg-gradient-to-br from-violet-900/20 to-purple-900/20 flex items-center justify-center relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=500&fit=crop" alt="Sound Design" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-500" />
                  <p className="text-lg px-6 text-center italic relative z-10 font-medium">"Battle is not glory, it is burden."</p>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-indigo-400 transition-colors">Generate video with sound built-in</h3>
                  <p className="text-gray-400">
                    Create clips with dialogue, music, and sound effects included, straight from your prompt.
                    It's a complete scene, ready to go.
                  </p>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Toolkit Section */}
      <section className="py-24 px-4 bg-zinc-950">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            The toolkit for getting it done,<br />whatever the task.
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-400 text-center max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            From freelancers to global brands, it's the secret weapon for:
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {["Artists", "Marketers", "Content Creators", "Filmmakers", "Designers", "Photographers"].map((role, i) => (
              <motion.button
                key={role}
                className="px-4 md:px-6 py-2 rounded-full border border-zinc-700 hover:border-indigo-500 hover:bg-zinc-800 transition-all text-sm hover:shadow-lg hover:shadow-indigo-500/20"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                {role}
              </motion.button>
            ))}
          </motion.div>

          <motion.div
            className="aspect-video bg-gradient-to-br from-pink-900/10 to-yellow-900/10 rounded-xl flex items-center justify-center overflow-hidden relative group cursor-pointer border border-zinc-800 hover:border-indigo-500/50 transition-all duration-300"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            whileHover={{ scale: 1.02 }}
          >
            <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&h=700&fit=crop" alt="Creative Workspace" className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity" />
            <p className="text-2xl md:text-3xl font-serif italic text-gray-300 relative z-10 group-hover:text-white transition-colors">NEW EPISODE</p>
          </motion.div>
        </div>
      </section>

      {/* Collaboration Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Create together, without the chaos.
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-400 text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            One workspace where everyone can work, share, and stay in sync.
          </motion.p>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-zinc-900 border-zinc-800 p-8 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20 h-full">
                <div className="aspect-video bg-gradient-to-br from-indigo-900/20 to-purple-900/20 rounded-lg mb-6 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop" alt="Team Collaboration" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="text-2xl font-semibold mb-6">getimg.ai Teams</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-start gap-3 mb-2">
                    <Check className="h-5 w-5 text-indigo-500 mt-0.5" />
                    <div>
                      <p className="font-semibold">Shared workspace</p>
                      <p className="text-sm text-gray-400">Everyone has access to the same assets in real time.</p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-start gap-3 mb-2">
                    <Check className="h-5 w-5 text-indigo-500 mt-0.5" />
                    <div>
                      <p className="font-semibold">Instant feedback</p>
                      <p className="text-sm text-gray-400">Teammates can view and iterate right away.</p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-start gap-3 mb-2">
                    <Check className="h-5 w-5 text-indigo-500 mt-0.5" />
                    <div>
                      <p className="font-semibold">Organized folders</p>
                      <p className="text-sm text-gray-400">Keep images and videos neatly grouped by project.</p>
                    </div>
                  </div>
                </div>
              </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-zinc-900 border-zinc-800 p-8 hover:border-red-500/50 transition-all duration-300 h-full">
                <div className="aspect-video bg-gradient-to-br from-orange-900/20 to-red-900/20 rounded-lg mb-6 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=500&fit=crop" alt="Traditional Chaos" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 opacity-60" />
                </div>
                <h3 className="text-2xl font-semibold mb-6">Traditional Collaboration</h3>
              <div className="space-y-3">
                {[
                  "Everyone works separately.",
                  "Files are downloaded and renamed endlessly.",
                  "Revisions get lost in email threads.",
                  "Someone forgets to upload the latest version.",
                  "Assets live across different drives.",
                  "Approvals require extra links and logins.",
                  "Deadlines slip because of missing files."
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-400">{item}</p>
                  </div>
                ))}
              </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-zinc-950">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Your first images are on us!
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-400 mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Its free to get started, no credit card required. See how what once took hours now happens in seconds.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white transition-all hover:scale-105 shadow-lg shadow-indigo-500/50">
              Start creating now <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-3xl">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {[
                { q: "What is getimg.ai?", a: "getimg.ai is an AI-powered platform for creating and editing images and videos using simple text descriptions." },
                { q: "What makes getimg.ai different from other AI tools?", a: "We handle model selection, prompt optimization, and provide an intuitive interface that requires no technical expertise." },
                { q: "How does getimg.ai work?", a: "Simply describe what you want to create or edit in plain text, and our AI will generate professional results in seconds." },
                { q: "Can I use getimg.ai for commercial projects?", a: "Yes, you can use the generated content for commercial purposes according to our terms of service." },
                { q: "Is there a getimg.ai free trial?", a: "Yes, you can get started for free with no credit card required to test our platform." },
                { q: "Does getimg.ai offer an API?", a: "Yes, we offer a comprehensive API for developers to integrate our AI capabilities into their applications." },
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border border-zinc-800 rounded-lg px-6 hover:border-indigo-500/50 transition-colors">
                  <AccordionTrigger className="text-left hover:no-underline hover:text-indigo-400 transition-colors">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-400">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
            <div>
              <h4 className="font-semibold mb-4 text-white">Tools</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Image Generator</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Video Generator</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Upscaler</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Image Editor</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Model Trainer</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Image Extender</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">AI Resizer</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Background Remover</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Features</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Image to Video</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Text to Image</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Image to Image</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Consistent AI Characters</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Custom Styles</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Background Changer</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Inpainting</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Explore</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Pixel Art</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Anime</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Realistic AI Images</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">AI Art</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">AI Characters</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Headshots</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Stickers</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Banners</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Thumbnails</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">API</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Privacy Policy</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Terms of Service</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Restrictions</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Affiliate Program</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Suggest a feature</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Help</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Pricing</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Guides</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">FAQ</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">Support</li>
                <li className="hover:text-indigo-400 transition-colors cursor-pointer">System Status</li>
              </ul>
            </div>
          </div>

          <Separator className="mb-8 bg-zinc-800" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.div
              className="text-xl font-bold"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              getimg.ai
            </motion.div>
            <div className="flex gap-4 md:gap-6 text-gray-400 text-sm">
              <button className="hover:text-indigo-400 transition-colors">Instagram</button>
              <button className="hover:text-indigo-400 transition-colors">Twitter</button>
              <button className="hover:text-indigo-400 transition-colors">YouTube</button>
              <button className="hover:text-indigo-400 transition-colors">TikTok</button>
              <button className="hover:text-indigo-400 transition-colors">Discord</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

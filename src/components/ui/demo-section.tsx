'use client';

import * as React from "react";
import { motion } from "framer-motion";
import { Sparkles, Wand2 } from "lucide-react";
import { Button } from "./button";

const demoImages = [
  "https://images.unsplash.com/photo-1707343843437-caacff5cfa74?w=800&h=800&fit=crop",
  "https://images.unsplash.com/photo-1686904423955-b5b60c5cca8b?w=800&h=800&fit=crop",
  "https://images.unsplash.com/photo-1707343843344-011332037abb?w=800&h=800&fit=crop",
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=800&fit=crop",
  "https://images.unsplash.com/photo-1707327956851-30a531b70cda?w=800&h=800&fit=crop",
];

const examplePrompts = [
  "A futuristic city at sunset with flying cars",
  "Majestic dragon soaring through clouds",
  "Cozy coffee shop on a rainy day",
  "Astronaut exploring an alien planet",
  "Enchanted forest with glowing mushrooms",
];

export function DemoSection() {
  const [prompt, setPrompt] = React.useState("");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [generatedImage, setGeneratedImage] = React.useState<string | null>(null);
  const [progress, setProgress] = React.useState(0);

  const handleGenerate = () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setProgress(0);
    setGeneratedImage(null);

    // Simulate progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate generation after 2 seconds
    setTimeout(() => {
      const randomImage = demoImages[Math.floor(Math.random() * demoImages.length)];
      setGeneratedImage(randomImage);
      setIsGenerating(false);
      clearInterval(interval);
      setProgress(100);
    }, 2000);
  };

  const handleTryExample = (example: string) => {
    setPrompt(example);
  };

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-zinc-950 via-black to-zinc-950">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span className="text-sm text-indigo-300">Try it now</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            See the magic in action
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            Type any description and watch AI bring it to life. No signup required.
          </p>
        </motion.div>

        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Prompt input */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-6">
            <label className="block text-sm font-medium mb-3 text-gray-300">
              Describe what you want to create
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                placeholder="e.g., A serene mountain landscape at golden hour..."
                className="flex-1 px-4 py-3 bg-black border border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-white placeholder-gray-500"
                disabled={isGenerating}
              />
              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
              >
                {isGenerating ? (
                  <>
                    <Wand2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate
                  </>
                )}
              </Button>
            </div>

            {/* Example prompts */}
            <div className="mt-4">
              <p className="text-xs text-gray-500 mb-2">Try these examples:</p>
              <div className="flex flex-wrap gap-2">
                {examplePrompts.map((example, i) => (
                  <button
                    key={i}
                    onClick={() => handleTryExample(example)}
                    className="text-xs px-3 py-1.5 rounded-full bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-indigo-500/50 transition-all text-gray-300 hover:text-indigo-300"
                    disabled={isGenerating}
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Result area */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
            {isGenerating ? (
              <div className="aspect-square flex flex-col items-center justify-center p-12">
                <div className="w-24 h-24 mb-6 relative">
                  <motion.div
                    className="absolute inset-0 border-4 border-indigo-500/20 rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div
                    className="absolute inset-0 border-4 border-transparent border-t-indigo-500 rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                <p className="text-gray-400 mb-4">Creating your masterpiece...</p>
                <div className="w-full max-w-xs">
                  <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                      initial={{ width: "0%" }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 text-center mt-2">{progress}%</p>
                </div>
              </div>
            ) : generatedImage ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src={generatedImage}
                  alt="Generated artwork"
                  className="w-full aspect-square object-cover"
                />
                <div className="p-6 bg-gradient-to-t from-black/50 to-transparent">
                  <p className="text-sm text-gray-400 mb-4">"{prompt}"</p>
                  <div className="flex gap-3">
                    <Button
                      onClick={handleGenerate}
                      variant="outline"
                      className="flex-1 border-zinc-700 hover:border-indigo-500 hover:bg-indigo-500/10"
                    >
                      <Wand2 className="mr-2 h-4 w-4" />
                      Regenerate
                    </Button>
                    <Button className="flex-1 bg-indigo-600 hover:bg-indigo-700">
                      Download
                    </Button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="aspect-square flex items-center justify-center p-12 text-center">
                <div>
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
                    <Sparkles className="h-10 w-10 text-indigo-400" />
                  </div>
                  <p className="text-gray-400 mb-2">Your creation will appear here</p>
                  <p className="text-sm text-gray-600">Enter a prompt above to get started</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

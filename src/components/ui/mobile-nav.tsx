'use client';

import * as React from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./button";

export function MobileNav() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-white/10 rounded-md transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {isOpen && (
        <div className="fixed inset-0 top-[60px] z-40 bg-black/95 backdrop-blur-lg">
          <nav className="container mx-auto px-4 py-8">
            <div className="flex flex-col gap-6">
              <button className="text-lg hover:text-indigo-400 text-left">Tools</button>
              <button className="text-lg hover:text-indigo-400 text-left">Resources</button>
              <button className="text-lg hover:text-indigo-400 text-left">API</button>
              <button className="text-lg hover:text-indigo-400 text-left">Pricing</button>
              <div className="pt-4 border-t border-white/10">
                <button className="text-lg hover:text-indigo-400 mb-4 text-left">Log in</button>
                <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
                  Get started now
                </Button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}

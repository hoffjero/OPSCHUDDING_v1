'use client';

import { useRef, useState, useEffect } from 'react';
import { Button } from './Button';
import { COPY } from '../lib/copy';

interface InputStepProps {
  onSubmit: (input: string) => void;
}

export function InputStep({ onSubmit }: InputStepProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [hasValue, setHasValue] = useState(false);
  
  // Handle input changes from both React and native DOM events
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    
    const handleInput = () => {
      setHasValue(!!textarea.value.trim());
    };
    
    textarea.addEventListener('input', handleInput);
    return () => textarea.removeEventListener('input', handleInput);
  }, []);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = textareaRef.current?.value.trim();
    if (value) {
      onSubmit(value);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setHasValue(!!e.target.value.trim());
  };
  
  return (
    <div className="animate-fade-in opacity-0">
      <header className="mb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
          {COPY.title}
        </h1>
        <p className="text-lg md:text-xl text-gray-500">
          {COPY.subtitle}
        </p>
      </header>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label htmlFor="problem" className="block text-xl md:text-2xl font-medium mb-4">
            {COPY.prompt}
          </label>
          <textarea
            ref={textareaRef}
            id="problem"
            onChange={handleChange}
            placeholder={COPY.placeholder}
            rows={4}
            className="w-full border-2 border-black p-4 md:p-6 text-lg md:text-xl resize-none focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 placeholder:text-gray-400"
            autoFocus
          />
        </div>
        
        <Button 
          type="submit" 
          fullWidth 
          disabled={!hasValue}
        >
          {COPY.submitButton}
        </Button>
      </form>
    </div>
  );
}

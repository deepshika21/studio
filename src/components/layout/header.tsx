"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";

export function Header({ onFileOpen }: { onFileOpen: (file: File) => void }) {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileOpen(file);
    }
    // Reset the input value to allow opening the same file again
    if(fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card px-4 md:px-6 z-10 shadow-sm">
      <h1 className="text-xl font-bold font-headline text-primary">DocReader+</h1>
      <div>
        <Button onClick={handleButtonClick} variant="outline" size="sm">
          <Upload className="mr-2 h-4 w-4" />
          Open File
        </Button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept=".pdf,.docx,.pptx,.xlsx,.txt,.png,.jpg,.jpeg"
        />
      </div>
    </header>
  );
}

"use client";

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { DocumentViewer } from '@/components/document-viewer';
import type { Document } from '@/types';
import { useToast } from '@/hooks/use-toast';

const initialDocuments: Document[] = [
  { name: 'Project-Proposal.docx', type: 'docx', size: '2.3MB' },
  { name: 'Financials.xlsx', type: 'xlsx', size: '850KB' },
  { name: 'Presentation.pptx', type: 'pptx', size: '5.1MB' },
  { name: 'User-Manual.pdf', type: 'pdf', size: '1.2MB' },
  { name: 'release-notes.txt', type: 'txt', size: '15KB' },
  { name: 'logo-design.png', type: 'png', size: '450KB' },
  { name: 'Company-Photo.jpg', type: 'jpg', size: '4.2MB' },
];

export default function Home() {
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [selectedFile, setSelectedFile] = useState<Document | null>(null);
  const { toast } = useToast();

  const handleFileOpen = (file: File) => {
    const reader = new FileReader();
    const isText = file.type.startsWith('text/');
    const isImage = file.type.startsWith('image/');
    const extension = file.name.split('.').pop()?.toLowerCase() || 'unknown';

    reader.onload = (e) => {
      const content = e.target?.result;
      const newDoc: Document = {
        name: file.name,
        type: extension,
        size: `${(file.size / 1024).toFixed(2)} KB`,
        content: content,
        isLocal: true,
      };
      setDocuments((prev) => [newDoc, ...prev]);
      setSelectedFile(newDoc);
      toast({
        title: 'File Opened',
        description: `${file.name} has been opened.`,
      });
    };
    
    reader.onerror = () => {
       toast({
        title: 'Error opening file',
        description: `Could not read ${file.name}.`,
        variant: 'destructive',
      });
    }

    if (isText) {
      reader.readAsText(file);
    } else if (isImage) {
      reader.readAsDataURL(file);
    } else {
      // For other file types, we don't read content for this demo
      const newDoc: Document = {
        name: file.name,
        type: extension,
        size: `${(file.size / 1024).toFixed(2)} KB`,
        isLocal: true,
      };
      setDocuments((prev) => [newDoc, ...prev]);
      setSelectedFile(newDoc);
      toast({
        title: 'File Ready for Preview',
        description: `${file.name} is ready for preview. Full viewing is not supported for this file type in the demo.`,
      });
    }
  };

  const handleSelectFile = (doc: Document) => {
    setSelectedFile(doc);
  };

  return (
    <div className="flex h-screen w-full bg-background text-foreground">
      <Sidebar documents={documents} selectedFile={selectedFile} onSelectFile={handleSelectFile} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header onFileOpen={handleFileOpen} />
        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
          <DocumentViewer file={selectedFile} />
        </main>
      </div>
    </div>
  );
}

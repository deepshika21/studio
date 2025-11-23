"use client";

import { useState, useEffect } from 'react';
import type { Document } from '@/types';
import { Button } from '@/components/ui/button';
import { Save } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export function TextViewer({ file }: { file: Document }) {
  const [text, setText] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    if (file.isLocal && typeof file.content === 'string') {
      setText(file.content);
    } else {
      setText(`This is a placeholder for ${file.name}. Open a local .txt file to see its content and edit it.`);
    }
  }, [file]);

  const handleSave = () => {
    if (!file.isLocal) return;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({
      title: "File Saved",
      description: `${file.name} has been downloaded with your changes.`,
    });
  };

  return (
    <Card className="h-full flex flex-col shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>{file.name}</CardTitle>
          <CardDescription>{file.isLocal ? 'Editing local file' : 'Previewing mock file'}</CardDescription>
        </div>
        {file.isLocal && (
          <Button onClick={handleSave} size="sm">
            <Save className="mr-2 h-4 w-4" />
            Save & Download
          </Button>
        )}
      </CardHeader>
      <CardContent className="flex-1 p-0">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="h-full w-full resize-none border-0 rounded-none focus-visible:ring-0 p-4 text-base font-mono"
          readOnly={!file.isLocal}
          aria-label="Text file content"
        />
      </CardContent>
    </Card>
  );
}

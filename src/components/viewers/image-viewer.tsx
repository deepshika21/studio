"use client";

import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { Document } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function ImageViewer({ file }: { file: Document }) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    if (file.isLocal && typeof file.content === 'string') {
      setImageUrl(file.content);
    } else {
      // Use a placeholder service for mock images
      const mockImageUrl = `https://picsum.photos/seed/${file.name}/1200/800`;
      setImageUrl(mockImageUrl);
    }
  }, [file]);

  return (
    <Card className="h-full flex flex-col shadow-lg overflow-hidden">
      <CardHeader>
        <CardTitle>{file.name}</CardTitle>
        <CardDescription>{file.isLocal ? 'Viewing local image' : 'Previewing mock image'}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 relative flex items-center justify-center p-4 bg-muted/30">
        {isLoading && <Skeleton className="absolute inset-0" />}
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={file.name}
            fill
            className="object-contain"
            onLoad={() => setIsLoading(false)}
            onError={() => setIsLoading(false)} // Handle image load error
            unoptimized={!file.isLocal} // Unoptimized for external images
          />
        )}
      </CardContent>
    </Card>
  );
}

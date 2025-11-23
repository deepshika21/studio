import { Button } from '@/components/ui/button';
import { Highlighter, MessageSquarePlus } from 'lucide-react';
import type { Document } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const Toolbar = () => (
    <div className="flex items-center p-2 border-b bg-card gap-1">
      <Button variant="ghost" size="sm" aria-label="Highlight text">
        <Highlighter className="mr-2 h-4 w-4" /> Highlight
      </Button>
      <Button variant="ghost" size="sm" aria-label="Add a note">
        <MessageSquarePlus className="mr-2 h-4 w-4" /> Add Note
      </Button>
    </div>
);

export function GenericViewer({ file }: { file: Document }) {
  return (
    <Card className="h-full flex flex-col shadow-lg">
      <CardHeader>
        <CardTitle>{file.name}</CardTitle>
        <CardDescription>Annotations and comments are supported. This is a read-only preview.</CardDescription>
      </CardHeader>
      <Toolbar />
      <CardContent className="flex-1 p-4 md:p-8 overflow-auto bg-muted/30">
        <div className="bg-white p-8 rounded-md shadow-inner max-w-4xl mx-auto h-full">
          <div className="text-center text-muted-foreground space-y-4">
            <h3 className="text-xl font-bold font-headline">Simulated Document View</h3>
            <p>
              This is a preview for <span className="font-semibold">{file.name}</span>.
            </p>
            <p className="text-sm">
              Full rendering of <span className="font-semibold uppercase">{file.type}</span> files is not implemented in this demo application.
              The toolbar above demonstrates where annotation features would be.
            </p>
            <div className="mt-8 p-8 border-dashed border-2 rounded-lg bg-background text-center text-muted-foreground">
              Document content would be rendered here.
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

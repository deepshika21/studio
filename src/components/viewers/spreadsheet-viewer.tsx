import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from '@/components/ui/button';
import { PenSquare, MessageSquarePlus, Highlighter } from 'lucide-react';
import type { Document } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScrollArea } from "@/components/ui/scroll-area";

const Toolbar = () => (
  <div className="flex items-center p-2 border-b bg-card gap-1">
    <Button variant="ghost" size="sm"><PenSquare className="mr-2 h-4 w-4" /> Edit Cell</Button>
    <Button variant="ghost" size="sm"><Highlighter className="mr-2 h-4 w-4" /> Highlight</Button>
    <Button variant="ghost" size="sm"><MessageSquarePlus className="mr-2 h-4 w-4" /> Add Note</Button>
  </div>
);

export function SpreadsheetViewer({ file }: { file: Document }) {
  return (
    <Card className="h-full flex flex-col shadow-lg">
      <CardHeader>
        <CardTitle>{file.name}</CardTitle>
        <CardDescription>Simple cell updates are supported. This is a read-only preview.</CardDescription>
      </CardHeader>
      <Toolbar />
      <CardContent className="flex-1 p-0 relative">
        <ScrollArea className="h-full">
            <div className="p-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-16 text-center bg-card sticky top-0"></TableHead>
                    {'ABCD'.split('').map(col => <TableHead key={col} className="text-center bg-card sticky top-0">{col}</TableHead>)}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Array.from({ length: 20 }).map((_, rowIndex) => (
                    <TableRow key={rowIndex}>
                      <TableHead className="text-center sticky left-0 bg-card">{rowIndex + 1}</TableHead>
                      {'ABCD'.split('').map((col, colIndex) => (
                        <TableCell key={colIndex}>
                          <Input
                            defaultValue={`Value ${col}${rowIndex + 1}`}
                            className="h-8 border-transparent focus:border-ring focus:bg-accent/10"
                            readOnly
                          />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

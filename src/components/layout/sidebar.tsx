"use client";

import { FileIcon } from "@/components/file-icon";
import { cn } from "@/lib/utils";
import type { Document } from "@/types";
import { ScrollArea } from '@/components/ui/scroll-area';

interface SidebarProps {
  documents: Document[];
  selectedFile: Document | null;
  onSelectFile: (doc: Document) => void;
}

export function Sidebar({ documents, selectedFile, onSelectFile }: SidebarProps) {
  return (
    <aside className="w-72 border-r bg-card flex flex-col shrink-0 hidden md:flex">
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold font-headline">My Files</h2>
        <p className="text-sm text-muted-foreground">All files are stored locally.</p>
      </div>
      <ScrollArea className="flex-1">
        <nav className="p-2">
          <ul className="space-y-1">
            {documents.map((doc, index) => (
              <li key={`${doc.name}-${index}`}>
                <button
                  onClick={() => onSelectFile(doc)}
                  data-fp-ignore="true"
                  className={cn(
                    "w-full text-left flex items-center gap-3 p-2 rounded-md transition-colors text-sm",
                    selectedFile?.name === doc.name && selectedFile?.isLocal === doc.isLocal
                      ? "bg-accent/20 text-accent-foreground font-semibold"
                      : "hover:bg-accent/10"
                  )}
                >
                  <FileIcon type={doc.type} />
                  <div className="flex-1 truncate">
                    <p className="font-medium truncate">{doc.name}</p>
                    <div className="flex justify-between items-center">
                        <p className="text-xs text-muted-foreground">{doc.size}</p>
                        {doc.isLocal && (
                            <span className="text-xs text-primary font-medium">LOCAL</span>
                        )}
                    </div>
                  </div>
                </button>
              </li>
            ))}
             {documents.length === 0 && (
                <div className="text-center text-muted-foreground p-8 text-sm">
                    No files opened yet. Click "Open File" to start.
                </div>
             )}
          </ul>
        </nav>
      </ScrollArea>
      <div className="p-4 border-t text-xs text-muted-foreground">
        <p>DocReader+ v1.0.0</p>
        <p>A lightweight, private document viewer.</p>
      </div>
    </aside>
  );
}

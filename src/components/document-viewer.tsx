import type { Document } from '@/types';
import { TextViewer } from './viewers/text-viewer';
import { ImageViewer } from './viewers/image-viewer';
import { SpreadsheetViewer } from './viewers/spreadsheet-viewer';
import { GenericViewer } from './viewers/generic-viewer';
import { FileSearch } from 'lucide-react';

export function DocumentViewer({ file }: { file: Document | null }) {
  if (!file) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground bg-card border-2 border-dashed rounded-lg">
        <FileSearch className="h-12 w-12 mb-4" />
        <h3 className="text-lg font-semibold">No file selected</h3>
        <p className="max-w-xs">Select a file from the sidebar or open a local file to begin viewing and editing.</p>
      </div>
    );
  }

  const extension = file.type;

  switch (extension) {
    case 'txt':
      return <TextViewer file={file} />;
    case 'png':
    case 'jpg':
    case 'jpeg':
      return <ImageViewer file={file} />;
    case 'xlsx':
      return <SpreadsheetViewer file={file} />;
    case 'pdf':
    case 'docx':
    case 'pptx':
      return <GenericViewer file={file} />;
    default:
      return (
         <div className="flex flex-col items-center justify-center h-full text-center text-destructive bg-card border-2 border-dashed border-destructive/50 rounded-lg">
            <h3 className="text-lg font-semibold">Unsupported File Type</h3>
            <p>Cannot preview ".{extension}" files.</p>
        </div>
      );
  }
}

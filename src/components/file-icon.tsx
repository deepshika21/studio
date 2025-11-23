import { File, FileImage, FileText, FileSpreadsheet, Presentation } from 'lucide-react';
import type { ComponentProps } from 'react';

export function FileIcon({ type, ...props }: { type: string } & ComponentProps<'svg'>) {
  const className = "h-5 w-5 shrink-0";
  
  switch (type) {
    case 'txt':
    case 'docx':
      return <FileText className={className} {...props} />;
    case 'pdf':
      return <File className={className} {...props} />;
    case 'pptx':
      return <Presentation className={className} {...props} />;
    case 'xlsx':
      return <FileSpreadsheet className={className} {...props} />;
    case 'png':
    case 'jpg':
    case 'jpeg':
      return <FileImage className={className} {...props} />;
    default:
      return <File className={className} {...props} />;
  }
}

export interface Document {
  name: string;
  type: string;
  size: string;
  content?: string | ArrayBuffer | null;
  isLocal?: boolean;
}

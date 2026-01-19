export type LeftRailTab = 'files' | 'imports';
export type BottomTab = 'functions' | 'problems' | 'output';

export type FileNode = {
  id: string;
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
};

export interface OntologyImport {
  id: string;
  name: string;
  type: 'ontology' | 'object-type' | 'function';
  description?: string;
}

export interface FunctionEditorProps {
  mode: 'new' | 'existing';
  functionId?: string;
}

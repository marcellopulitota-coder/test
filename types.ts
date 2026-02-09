
export interface DacEntry {
  quesito: number;
  risposta: string;
}

export enum ViewMode {
  HOME = 'HOME',
  INSERT = 'INSERT',
  EDIT = 'EDIT',
  SEARCH = 'SEARCH',
  RESULT = 'RESULT',
  EXIT = 'EXIT'
}

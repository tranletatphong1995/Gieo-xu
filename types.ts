
export type LineValue = 6 | 7 | 8 | 9;

export interface Line {
  value: LineValue;
  id: number;
}

export interface LineProperties {
  type: 'yin' | 'yang';
  isChanging: boolean;
  name: string;
  symbol: 'X' | 'O' | ' ';
}

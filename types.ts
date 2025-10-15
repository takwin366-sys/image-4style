
export enum Style {
  Cartoon = 'Cartoon',
  Caricature = 'Caricature',
  Ghibli = 'Ghibli',
  Pixar = 'Pixar',
}

export interface StyleOption {
  id: Style;
  name: string;
  prompt: string;
}

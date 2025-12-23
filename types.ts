export interface GradientStop {
  id: string;
  color: string;
  position: number;
}

export interface GradientData {
  type: 'linear' | 'radial';
  angle: number;
  stops: GradientStop[];
  name?: string;
}

export interface Preset {
  name: string;
  data: GradientData;
}

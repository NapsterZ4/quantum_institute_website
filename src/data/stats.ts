export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label_es: string;
  label_en: string;
}

export const stats: Stat[] = [
  {
    id: "researchers",
    value: 35,
    suffix: "+",
    label_es: "Investigadores de clase mundial",
    label_en: "World-class researchers",
  },
  {
    id: "countries",
    value: 20,
    suffix: "+",
    label_es: "Paises representados",
    label_en: "Countries represented",
  },
  {
    id: "projects",
    value: 50,
    suffix: "+",
    label_es: "Proyectos de investigacion activos",
    label_en: "Active research projects",
  },
  {
    id: "graduates",
    value: 500,
    suffix: "+",
    label_es: "Graduados en la industria global",
    label_en: "Graduates in the global industry",
  },
];

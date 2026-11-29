export type InterestIconName =
  | "heart-pulse"
  | "bar-chart-3"
  | "megaphone"
  | "laptop";

export interface InterestArea {
  id: string;
  title: string;
  description: string;
  iconName: InterestIconName;
  order: number;
}

export type TechCategoryKey =
  | "frontend"
  | "backend"
  | "database"
  | "devops"
  | "qa"
  | "data";

export type TechCategory = {
  key: TechCategoryKey;
  title: string;
  items: string[];
};

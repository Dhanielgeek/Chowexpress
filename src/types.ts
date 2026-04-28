export interface MenuItem {
  id: number;
  name: string;
  price: string;
  desc: string;
  tag: string;
  img: string;
  cat: "Soups" | "Stews" | "Bowls";
}

export interface Review {
  name: string;
  rating: number;
  text: string;
  date: string;
}

export type NavLink = "Home" | "Menu" | "About" | "Reviews" | "Contact";
export type MenuCategory = "All" | "Soups" | "Stews" | "Bowls";

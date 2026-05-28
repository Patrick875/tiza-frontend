export type NavLink = { title: string; href: string; isAuthRoute: boolean };
export type SortOption = { label: string; value: string };
export const navLinks: NavLink[] = [
  {
    title: "Explore",
    href: "listings",
    isAuthRoute: false,
  },
  {
    title: "Messages",
    href: "messages",
    isAuthRoute: true,
  },
  {
    title: "My Rentals",
    href: "my-rentals",
    isAuthRoute: true,
  },
  {
    title: "My Listings",
    href: "my-listings",
    isAuthRoute: true,
  },
];

export const sortOptions: SortOption[] = [
  {
    label: "Price (asc)",
    value: "price,asc",
  },
  {
    label: "Price (desc)",
    value: "price,desc",
  },
  {
    label: "Rating (asc)",
    value: "rating,asc",
  },
  {
    label: "Rating (desc)",
    value: "rating,desc",
  },
  {
    label: "Distance (asc)",
    value: "distanceTo,asc",
  },
  {
    label: "Distance (desc)",
    value: "distanceTo,desc",
  },
  {
    label: "Name (asc)",
    value: "name,asc",
  },
  {
    label: "Name (desc)",
    value: "name,desc",
  },
];

export type LinkState = "live" | "recorded" | "historical" | "down";

export type Link = {
  label: string;
  href: string;
  state?: LinkState;
};

export type Metric = {
  label: string;
  value: string;
};
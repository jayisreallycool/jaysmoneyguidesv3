/**
 * Central outbound links from the JaysMoneyGuides hub to Jay's other
 * live projects. Keep every hub surface (homepage, footer, about,
 * numbers) pointing at these constants so a domain change is a
 * one-line swap here instead of a hunt through components.
 *
 * RivalArcade note: the project lives on a different Vercel account
 * and a rename to rivalarcade-free-games is pending, so link the
 * current live domain below and swap this one constant when the
 * rename lands.
 */

export const RIVALARCADE_URL = 'https://rivalarcadewebsite1.vercel.app';
export const PROJECTS_SHOWCASE_URL =
  'https://jaysmoneyguides-projects.vercel.app';
export const COLORING_BOOKS_URL =
  'https://jay-lopez-coloring-books.vercel.app';

/** Append the hub's standard UTM tracking to an outbound project link. */
export function hubTracked(url: string, campaign: string): string {
  return `${url}/?utm_source=jaysmoneyguides&utm_medium=hub&utm_campaign=${campaign}`;
}

export const HUB_PROJECT_LINKS = [
  {
    name: 'RivalArcade',
    campaign: 'rivalarcade',
    href: hubTracked(RIVALARCADE_URL, 'rivalarcade'),
  },
  {
    name: 'Projects Showcase',
    campaign: 'projects-showcase',
    href: hubTracked(PROJECTS_SHOWCASE_URL, 'projects-showcase'),
  },
  {
    name: 'Coloring Books by Jay Lopez',
    campaign: 'coloring-books',
    href: hubTracked(COLORING_BOOKS_URL, 'coloring-books'),
  },
] as const;

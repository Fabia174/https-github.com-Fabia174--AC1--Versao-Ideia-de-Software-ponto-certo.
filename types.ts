export enum TransportType {
  BUS = 'BUS',
  SUBWAY = 'SUBWAY',
  TRAIN = 'TRAIN'
}

export interface Coordinates {
  x: number; // Percentage 0-100 for simulated map
  y: number; // Percentage 0-100 for simulated map
}

export interface Stop {
  id: string;
  name: string;
  location: Coordinates;
  lines: string[];
}

export interface Vehicle {
  id: string;
  lineCode: string; // e.g., "305", "L1"
  destination: string;
  type: TransportType;
  location: Coordinates;
  heading: number; // Degrees for rotation
  etaNextStop: string; // e.g., "2 min"
  crowdingLevel: 'low' | 'medium' | 'high';
}

export interface RouteSuggestion {
  id: string;
  summary: string;
  duration: string;
  cost: string;
  steps: RouteStep[];
}

export interface RouteStep {
  instruction: string;
  mode: string; // "walk", "bus", "subway"
  detail?: string; // Line number or specific info
}

export enum AppView {
  MAP = 'MAP',
  PLANNER = 'PLANNER',
  FAVORITES = 'FAVORITES'
}
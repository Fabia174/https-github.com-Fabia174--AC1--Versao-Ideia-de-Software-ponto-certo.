import { Coordinates, Stop, TransportType, Vehicle } from './types';

export const INITIAL_USER_POS: Coordinates = { x: 50, y: 50 };

export const MOCK_STOPS: Stop[] = [
  { id: 's1', name: 'Praça da Sé', location: { x: 48, y: 45 }, lines: ['L1', '305'] },
  { id: 's2', name: 'Av. Paulista', location: { x: 30, y: 60 }, lines: ['L2', '412'] },
  { id: 's3', name: 'Terminal Barra', location: { x: 80, y: 20 }, lines: ['305', '550'] },
  { id: 's4', name: 'Estação Luz', location: { x: 52, y: 35 }, lines: ['TR3', 'L1'] },
  { id: 's5', name: 'Parque Ibirapuera', location: { x: 40, y: 75 }, lines: ['412', '550'] },
];

export const MOCK_VEHICLES: Vehicle[] = [
  {
    id: 'v1',
    lineCode: '305',
    destination: 'Terminal Barra',
    type: TransportType.BUS,
    location: { x: 45, y: 48 },
    heading: 45,
    etaNextStop: '3 min',
    crowdingLevel: 'medium',
  },
  {
    id: 'v2',
    lineCode: 'L1',
    destination: 'Jabaquara',
    type: TransportType.SUBWAY,
    location: { x: 50, y: 40 },
    heading: 180,
    etaNextStop: '1 min',
    crowdingLevel: 'high',
  },
  {
    id: 'v3',
    lineCode: '412',
    destination: 'Paraíso',
    type: TransportType.BUS,
    location: { x: 35, y: 65 },
    heading: 270,
    etaNextStop: '5 min',
    crowdingLevel: 'low',
  },
  {
    id: 'v4',
    lineCode: 'TR3',
    destination: 'Aeroporto',
    type: TransportType.TRAIN,
    location: { x: 60, y: 30 },
    heading: 90,
    etaNextStop: '8 min',
    crowdingLevel: 'medium',
  },
];

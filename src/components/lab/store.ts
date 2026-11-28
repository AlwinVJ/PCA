import { useState, useEffect } from "react";
import {
  type DatasetParams,
  type DatasetPreset,
  type Point2D,
  type PcaResults,
  PRESET_CONFIGS,
  generateDataset,
  computePca,
} from "@/lib/pca-math";

export interface LabState {
  preset: DatasetPreset;
  params: DatasetParams;
  points: Point2D[];
  pca: PcaResults;
  selectedPointId: number | null;
  // Stage-specific display toggles
  showCentered: boolean;
  showMean: boolean;
  showCovarianceBox: boolean;
  showEigenvectors: boolean;
  showPrincipalAxes: boolean;
  vectorScaleMode: "std" | "unit"; // Scale by sqrt(lambda) or unit length
  projectionTarget: "pc1" | "pc2" | "both" | "none";
  selectedComponentsCount: 1 | 2;
  showResidualLines: boolean;
  reconstructionMode: "k1" | "k2" | "compare";
}

const initialPreset: DatasetPreset = "strong-positive";
const initialParams: DatasetParams = {
  ...PRESET_CONFIGS[initialPreset],
  seed: 101,
};
const initialPoints = generateDataset(initialParams);
const initialPca = computePca(initialPoints);

let state: LabState = {
  preset: initialPreset,
  params: initialParams,
  points: initialPoints,
  pca: initialPca,
  selectedPointId: null,
  showCentered: false,
  showMean: true,
  showCovarianceBox: true,
  showEigenvectors: true,
  showPrincipalAxes: true,
  vectorScaleMode: "std",
  projectionTarget: "pc1",
  selectedComponentsCount: 1,
  showResidualLines: true,
  reconstructionMode: "k1",
};

const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

export function getLabState(): LabState {
  return state;
}

export function setLabPreset(preset: DatasetPreset) {
  const baseParams = PRESET_CONFIGS[preset];
  const newParams: DatasetParams = {
    ...baseParams,
    seed: state.params.seed, // keep seed or generate new
  };
  const points = generateDataset(newParams);
  const pca = computePca(points);

  state = {
    ...state,
    preset,
    params: newParams,
    points,
    pca,
    selectedPointId: null,
  };
  notify();
}

export function updateLabParams(updates: Partial<DatasetParams>) {
  const newParams: DatasetParams = {
    ...state.params,
    ...updates,
  };
  const points = generateDataset(newParams);
  const pca = computePca(points);

  state = {
    ...state,
    preset: "custom",
    params: newParams,
    points,
    pca,
  };
  notify();
}

export function generateNewDataset() {
  const newSeed = (state.params.seed + 17) % 100000;
  const newParams: DatasetParams = {
    ...state.params,
    seed: newSeed,
  };
  const points = generateDataset(newParams);
  const pca = computePca(points);

  state = {
    ...state,
    params: newParams,
    points,
    pca,
    selectedPointId: null,
  };
  notify();
}

export function resetLabExperiment() {
  const defaultParams: DatasetParams = {
    ...PRESET_CONFIGS["strong-positive"],
    seed: 101,
  };
  const points = generateDataset(defaultParams);
  const pca = computePca(points);

  state = {
    preset: "strong-positive",
    params: defaultParams,
    points,
    pca,
    selectedPointId: null,
    showCentered: false,
    showMean: true,
    showCovarianceBox: true,
    showEigenvectors: true,
    showPrincipalAxes: true,
    vectorScaleMode: "std",
    projectionTarget: "pc1",
    selectedComponentsCount: 1,
    showResidualLines: true,
    reconstructionMode: "k1",
  };
  notify();
}

export function setSelectedPointId(id: number | null) {
  state = { ...state, selectedPointId: id };
  notify();
}

export function updateLabToggles(
  updates: Partial<Omit<LabState, "params" | "points" | "pca" | "preset">>,
) {
  state = { ...state, ...updates };
  notify();
}

export function usePcaLab(): [
  LabState,
  {
    setPreset: (preset: DatasetPreset) => void;
    updateParams: (updates: Partial<DatasetParams>) => void;
    generateNew: () => void;
    resetExperiment: () => void;
    setSelectedPoint: (id: number | null) => void;
    updateToggles: (
      updates: Partial<Omit<LabState, "params" | "points" | "pca" | "preset">>,
    ) => void;
  },
] {
  const [, setTick] = useState(0);

  useEffect(() => {
    const listener = () => setTick((t) => t + 1);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return [
    state,
    {
      setPreset: setLabPreset,
      updateParams: updateLabParams,
      generateNew: generateNewDataset,
      resetExperiment: resetLabExperiment,
      setSelectedPoint: setSelectedPointId,
      updateToggles: updateLabToggles,
    },
  ];
}

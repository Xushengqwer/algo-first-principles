import type { EpisodeComponent } from "../types";
import { Ep01Sandbox } from "./Ep01Sandbox";

export const EPISODE_REGISTRY: Record<string, EpisodeComponent> = {
  ep01: Ep01Sandbox
};

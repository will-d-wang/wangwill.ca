import { useMDXComponents as getThemeComponents } from "nextra-theme-docs";
import { Callout, FileTree } from "nextra/components";
import { ReliabilityControlLoop } from "./components/diagrams/ReliabilityControlLoop";
import { AIDataScienceVenn } from "./components/diagrams/AIDataScienceVenn";
import { AIHierarchyLadder } from "./components/diagrams/AIHierarchyLadder";
import { LLMPipelineFlow } from "./components/diagrams/LLMPipelineFlow";
import { ModelHarnessLadder } from "./components/diagrams/ModelHarnessLadder";
import { RedirectTo } from "./components/RedirectTo";

// Get the default MDX components
const themeComponents = getThemeComponents();

// Merge components
export function useMDXComponents() {
  return {
    ...themeComponents,
    Callout: Callout,
    FileTree: FileTree,
    ReliabilityControlLoop,
    AIDataScienceVenn,
    AIHierarchyLadder,
    LLMPipelineFlow,
    ModelHarnessLadder,
    RedirectTo,
  };
}

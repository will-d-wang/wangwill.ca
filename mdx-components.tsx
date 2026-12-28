import { useMDXComponents as getThemeComponents } from "nextra-theme-docs";
import { Callout, FileTree } from "nextra/components";
import { ReliabilityControlLoop } from "./components/diagrams/ReliabilityControlLoop";
import { ServiceTypesDiagram } from "./components/diagrams/ServiceTypesDiagram";
import { AIDataScienceVenn } from "./components/diagrams/AIDataScienceVenn";
import { AIHierarchyLadder } from "./components/diagrams/AIHierarchyLadder";
import { LLMPipelineFlow } from "./components/diagrams/LLMPipelineFlow";
import { ModelHarnessLadder } from "./components/diagrams/ModelHarnessLadder";
import { AgentArchBlackboard } from "./components/diagrams/AgentArchBlackboard";
import { AgentArchCodeAct } from "./components/diagrams/AgentArchCodeAct";
import { AgentArchCriticOptimizer } from "./components/diagrams/AgentArchCriticOptimizer";
import { AgentArchEventTriggered } from "./components/diagrams/AgentArchEventTriggered";
import { AgentArchGenerateVerify } from "./components/diagrams/AgentArchGenerateVerify";
import { AgentArchMapReduce } from "./components/diagrams/AgentArchMapReduce";
import { AgentArchPolicyGate } from "./components/diagrams/AgentArchPolicyGate";
import { AgentArchSearchRetrieval } from "./components/diagrams/AgentArchSearchRetrieval";
import { AgentConceptsPiecesFit } from "./components/diagrams/AgentConceptsPiecesFit";
import { AiIndexLayers } from "./components/diagrams/AiIndexLayers";
import { AlwaysOnArchitecture } from "./components/diagrams/AlwaysOnArchitecture";
import { ClaudeCodePiecesFit } from "./components/diagrams/ClaudeCodePiecesFit";
import { CodexPiecesFit } from "./components/diagrams/CodexPiecesFit";
import { DevOpsDeliveryLoop } from "./components/diagrams/DevOpsDeliveryLoop";
import { DevSecOpsLifecycle } from "./components/diagrams/DevSecOpsLifecycle";
import { EventDrivenOutboxFlow } from "./components/diagrams/EventDrivenOutboxFlow";
import { InfoSecThreatRiskModel } from "./components/diagrams/InfoSecThreatRiskModel";
import { InfraIacChangeControl } from "./components/diagrams/InfraIacChangeControl";
import { InfraIndexPlanesDiagram } from "./components/diagrams/InfraIndexPlanesDiagram";
import { InfraSecRiskEvidenceLoop } from "./components/diagrams/InfraSecRiskEvidenceLoop";
import { K8sControlPlaneArchitecture } from "./components/diagrams/K8sControlPlaneArchitecture";
import { K8sDnsLookupFlow } from "./components/diagrams/K8sDnsLookupFlow";
import { K8sDeploymentReconciliation } from "./components/diagrams/K8sDeploymentReconciliation";
import { K8sLocalStorageAutoscaleRisk } from "./components/diagrams/K8sLocalStorageAutoscaleRisk";
import { K8sLatencyTriageFlow } from "./components/diagrams/K8sLatencyTriageFlow";
import { K8sRuntimeSecurityLayers } from "./components/diagrams/K8sRuntimeSecurityLayers";
import { K8sAutoscalerComparison } from "./components/diagrams/K8sAutoscalerComparison";
import { K8sPostmortemLoop } from "./components/diagrams/K8sPostmortemLoop";
import { ModelLandscapeChoiceFlow } from "./components/diagrams/ModelLandscapeChoiceFlow";
import { ModelLandscapeProviderTiers } from "./components/diagrams/ModelLandscapeProviderTiers";
import { OAuthCodeFlow } from "./components/diagrams/OAuthCodeFlow";
import { PlatformInterfaceDiagram } from "./components/diagrams/PlatformInterfaceDiagram";
import { SdlcLifecyclePlacement } from "./components/diagrams/SdlcLifecyclePlacement";
import { SdlcReviewablePr } from "./components/diagrams/SdlcReviewablePr";
import { SecurityIndexLifecycle } from "./components/diagrams/SecurityIndexLifecycle";
import { RedirectTo } from "./components/RedirectTo";
import {
  IamEvaluationDiagram,
  K8sRbacRequestPathDiagram,
  JitAccessLifecycleDiagram,
  SecretsEnvelopeDiagram,
  WorkloadSecurityLayersDiagram,
  IacComparisonDiagram,
  ManagedK8sSharedResponsibilityDiagram,
  CspmPipelineDiagram,
  ThreatModelTabletopDiagram,
  GrafanaStackSecurityDiagram,
  PlatformToolingOperatingLoopDiagram,
  PlatformSecurityReferenceArchitectureDiagram,
  WorkloadIdentityTokenExchangeDiagram,
  JitGrantExpiryDiagram,
  SecretSyncRotationDiagram,
} from "./components/diagrams/CloudSecurityDiagrams";
import {
  TailscaleComponentDiagram,
  TailscaleContainerDiagram,
  TailscaleContextDiagram,
  TailscaleLabTopologyDiagram,
  TailscalePacketPathDiagram,
  TailscalePathUpgradeDiagram,
  TailscaleStarvationDiagram,
} from "./components/diagrams/TailscaleArchitectureDiagrams";

// Get the default MDX components
const themeComponents = getThemeComponents();

// Merge components
export function useMDXComponents() {
  return {
    ...themeComponents,
    Callout: Callout,
    FileTree: FileTree,
    ReliabilityControlLoop,
    ServiceTypesDiagram,
    AIDataScienceVenn,
    AIHierarchyLadder,
    LLMPipelineFlow,
    ModelHarnessLadder,
    AgentArchBlackboard,
    AgentArchCodeAct,
    AgentArchCriticOptimizer,
    AgentArchEventTriggered,
    AgentArchGenerateVerify,
    AgentArchMapReduce,
    AgentArchPolicyGate,
    AgentArchSearchRetrieval,
    AgentConceptsPiecesFit,
    AiIndexLayers,
    AlwaysOnArchitecture,
    ClaudeCodePiecesFit,
    CodexPiecesFit,
    DevOpsDeliveryLoop,
    DevSecOpsLifecycle,
    EventDrivenOutboxFlow,
    InfoSecThreatRiskModel,
    InfraIacChangeControl,
    InfraIndexPlanesDiagram,
    InfraSecRiskEvidenceLoop,
    K8sControlPlaneArchitecture,
    K8sDnsLookupFlow,
    K8sDeploymentReconciliation,
    K8sLocalStorageAutoscaleRisk,
    K8sLatencyTriageFlow,
    K8sRuntimeSecurityLayers,
    K8sAutoscalerComparison,
    K8sPostmortemLoop,
    ModelLandscapeChoiceFlow,
    ModelLandscapeProviderTiers,
    OAuthCodeFlow,
    PlatformInterfaceDiagram,
    SdlcLifecyclePlacement,
    SdlcReviewablePr,
    SecurityIndexLifecycle,
    RedirectTo,
    IamEvaluationDiagram,
    K8sRbacRequestPathDiagram,
    JitAccessLifecycleDiagram,
    SecretsEnvelopeDiagram,
    WorkloadSecurityLayersDiagram,
    IacComparisonDiagram,
    ManagedK8sSharedResponsibilityDiagram,
    CspmPipelineDiagram,
    ThreatModelTabletopDiagram,
    GrafanaStackSecurityDiagram,
    PlatformToolingOperatingLoopDiagram,
    PlatformSecurityReferenceArchitectureDiagram,
    WorkloadIdentityTokenExchangeDiagram,
    JitGrantExpiryDiagram,
    SecretSyncRotationDiagram,
    TailscaleComponentDiagram,
    TailscaleContainerDiagram,
    TailscaleContextDiagram,
    TailscaleLabTopologyDiagram,
    TailscalePacketPathDiagram,
    TailscalePathUpgradeDiagram,
    TailscaleStarvationDiagram,
  };
}

import {scenariosIndex} from "Leaf.lspkg/Scenarios/decorator/ScenarioIndexDecorator"
import {ScenarioMetadata} from "Leaf.lspkg/Scenarios/scenario/ScenarioMetadata"
import {FlowHappyPathX10Scenario} from "./FlowHappyPathX10Scenario"
import {ConductorAlignmentScenario} from "./ConductorAlignmentScenario"
import {SingleDueInvariantScenario} from "./SingleDueInvariantScenario"
import {PauseResumePreservesTimeScenario} from "./PauseResumePreservesTimeScenario"

@component
export class LeafIndex extends BaseScriptComponent {
  @scenariosIndex
  static scenariosIndex: ScenarioMetadata[] = [
    {id: "flow_happy_path_x10", typename: FlowHappyPathX10Scenario.getTypeName()},
    {id: "conductor_alignment", typename: ConductorAlignmentScenario.getTypeName()},
    {id: "single_due_invariant", typename: SingleDueInvariantScenario.getTypeName()},
    {id: "pause_resume_preserves_time", typename: PauseResumePreservesTimeScenario.getTypeName()},
  ]
}

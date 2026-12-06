import {scenariosIndex} from "Leaf.lspkg/Scenarios/decorator/ScenarioIndexDecorator"
import {ScenarioMetadata} from "Leaf.lspkg/Scenarios/scenario/ScenarioMetadata"
import {FlowHappyPathX10Scenario} from "./FlowHappyPathX10Scenario"
import {ConductorAlignmentScenario} from "./ConductorAlignmentScenario"
import {SingleDueInvariantScenario} from "./SingleDueInvariantScenario"
import {PauseResumePreservesTimeScenario} from "./PauseResumePreservesTimeScenario"
import {RingVisualStatesScenario} from "./RingVisualStatesScenario"
import {RingGalleryAScenario} from "./RingGalleryAScenario"
import {RingGalleryBScenario} from "./RingGalleryBScenario"
import {PlacementFallbackScenario} from "./PlacementFallbackScenario"
import {TargetSizesScenario} from "./TargetSizesScenario"
import {AudioCuesScenario} from "./AudioCuesScenario"
import {FinishMomentScenario} from "./FinishMomentScenario"
import {ScaleGhostsScenario} from "./ScaleGhostsScenario"

@component
export class LeafIndex extends BaseScriptComponent {
  @scenariosIndex
  static scenariosIndex: ScenarioMetadata[] = [
    {id: "flow_happy_path_x10", typename: FlowHappyPathX10Scenario.getTypeName()},
    {id: "conductor_alignment", typename: ConductorAlignmentScenario.getTypeName()},
    {id: "single_due_invariant", typename: SingleDueInvariantScenario.getTypeName()},
    {id: "pause_resume_preserves_time", typename: PauseResumePreservesTimeScenario.getTypeName()},
    {id: "ring_visual_states", typename: RingVisualStatesScenario.getTypeName()},
    {id: "ring_gallery_a", typename: RingGalleryAScenario.getTypeName()},
    {id: "ring_gallery_b", typename: RingGalleryBScenario.getTypeName()},
    {id: "placement_fallback", typename: PlacementFallbackScenario.getTypeName()},
    {id: "target_sizes", typename: TargetSizesScenario.getTypeName()},
    {id: "audio_cues_due_only", typename: AudioCuesScenario.getTypeName()},
    {id: "finish_moment", typename: FinishMomentScenario.getTypeName()},
    {id: "scale_ghosts", typename: ScaleGhostsScenario.getTypeName()},
  ]
}

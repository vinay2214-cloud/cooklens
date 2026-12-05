"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.System3 = exports.System3Styles = void 0;
const BeveledPrismButtonParameters_1 = require("./Styles/BeveledPrismButtonParameters");
const ButtonParameters_1 = require("./Styles/ButtonParameters");
const CapsuleButtonParameters_1 = require("./Styles/CapsuleButtonParameters");
const CheckboxParameters_1 = require("./Styles/CheckboxParameters");
const ColorSliderParameters_1 = require("./Styles/ColorSliderParameters");
const ConfirmationSliderParameters_1 = require("./Styles/ConfirmationSliderParameters");
const FrameParameters_1 = require("./Styles/FrameParameters");
const LoadingBarParameters_1 = require("./Styles/LoadingBarParameters");
const LongPressButtonParameters_1 = require("./Styles/LongPressButtonParameters");
const ProgressBarParameters_1 = require("./Styles/ProgressBarParameters");
const RadioButtonParameters_1 = require("./Styles/RadioButtonParameters");
const RoundButtonParameters_1 = require("./Styles/RoundButtonParameters");
const SkeletonParameters_1 = require("./Styles/SkeletonParameters");
const SliderParameters_1 = require("./Styles/SliderParameters");
const SpinnerParameters_1 = require("./Styles/SpinnerParameters");
const SwitchKnobPrismParameters_1 = require("./Styles/SwitchKnobPrismParameters");
const SwitchParameters_1 = require("./Styles/SwitchParameters");
const System3ContentColorParameters_1 = require("./Styles/System3ContentColorParameters");
const TextInputFieldParameters_1 = require("./Styles/TextInputFieldParameters");
const TooltipParameters_1 = require("./Styles/TooltipParameters");
var System3Styles;
(function (System3Styles) {
    System3Styles["Prism"] = "Prism";
    System3Styles["PrismGhost"] = "PrismGhost";
    System3Styles["Primary"] = "Primary";
    System3Styles["Secondary"] = "Secondary";
    System3Styles["Ghost"] = "Ghost";
    System3Styles["Tag"] = "Tag";
    System3Styles["Chip"] = "Chip";
    System3Styles["Palm"] = "Palm";
})(System3Styles || (exports.System3Styles = System3Styles = {}));
const SYSTEM3_BUTTON_PARAMETERS = { ...ButtonParameters_1.ButtonParameters, ...BeveledPrismButtonParameters_1.BeveledPrismButtonParameters };
const SYSTEM3_SWITCH_KNOB_PARAMETERS = { ...SwitchParameters_1.SwitchParameters.knob, ...SwitchKnobPrismParameters_1.SwitchKnobPrismParameters };
const SYSTEM3_STYLES = {
    Button: SYSTEM3_BUTTON_PARAMETERS,
    LongPressButton: LongPressButtonParameters_1.LongPressButtonParameters,
    RoundButton: RoundButtonParameters_1.RoundButtonParameters,
    RectangleButton: ButtonParameters_1.ButtonParameters,
    CapsuleButton: CapsuleButtonParameters_1.CapsuleButtonParameters,
    SliderTrack: SliderParameters_1.SliderParameters.track,
    SliderKnob: SliderParameters_1.SliderParameters.knob,
    SliderFill: SliderParameters_1.SliderParameters.fill,
    SwitchTrack: SwitchParameters_1.SwitchParameters.track,
    SwitchKnob: SYSTEM3_SWITCH_KNOB_PARAMETERS,
    SwitchFill: SwitchParameters_1.SwitchParameters.fill,
    RadioButton: RadioButtonParameters_1.RadioButtonParameters.base,
    RadioButtonToggled: RadioButtonParameters_1.RadioButtonParameters.toggled,
    Checkbox: CheckboxParameters_1.CheckboxParameters.base,
    CheckboxToggled: CheckboxParameters_1.CheckboxParameters.toggled,
    CheckboxMark: CheckboxParameters_1.CheckboxParameters.mark,
    TextInputField: TextInputFieldParameters_1.TextInputFieldParameters.style,
    ConfirmationSliderTrack: ConfirmationSliderParameters_1.ConfirmationSliderParameters.track,
    ConfirmationSliderKnob: ConfirmationSliderParameters_1.ConfirmationSliderParameters.knob,
    ColorSliderTrack: ColorSliderParameters_1.ColorSliderParameters.track,
    ColorSliderKnob: ColorSliderParameters_1.ColorSliderParameters.knob,
    ProgressBarTrack: ProgressBarParameters_1.ProgressBarParameters.track,
    ProgressBarFill: ProgressBarParameters_1.ProgressBarParameters.fill
};
const SYSTEM3_COMPONENT_DATA = {
    Frame: FrameParameters_1.FrameParameters,
    LongPressButton: LongPressButtonParameters_1.LongPressButtonComponentData,
    Slider: SliderParameters_1.SliderComponentData,
    SliderKnob: SliderParameters_1.SliderComponentData.knob,
    ConfirmationSlider: ConfirmationSliderParameters_1.ConfirmationSliderComponentData,
    ConfirmationSliderKnob: ConfirmationSliderParameters_1.ConfirmationSliderComponentData.knob,
    ProgressBar: ProgressBarParameters_1.ProgressBarComponentData,
    Spinner: SpinnerParameters_1.SpinnerComponentData,
    LoadingBar: LoadingBarParameters_1.LoadingBarComponentData,
    Skeleton: SkeletonParameters_1.SkeletonComponentData,
    Switch: SwitchParameters_1.SwitchComponentData,
    SwitchKnob: SwitchParameters_1.SwitchKnobComponentData,
    Tooltip: TooltipParameters_1.TooltipComponentData,
    Checkbox: CheckboxParameters_1.CheckboxComponentData,
    ColorSlider: ColorSliderParameters_1.ColorSliderComponentData,
    ColorSliderKnob: ColorSliderParameters_1.ColorSliderComponentData.knob,
    ContentColors: System3ContentColorParameters_1.System3ContentColors
};
exports.System3 = {
    get name() {
        return "System 3.0";
    },
    get defaultStyleName() {
        return "Primary";
    },
    get defaultShapeName() {
        return "Rectangle";
    },
    get styles() {
        return SYSTEM3_STYLES;
    },
    get componentData() {
        return SYSTEM3_COMPONENT_DATA;
    }
};
//# sourceMappingURL=System3.js.map
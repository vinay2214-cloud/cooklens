"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IK = void 0;
const InteractionManager_1 = require("./Core/InteractionManager/InteractionManager");
const CursorControllerProvider_1 = require("./Providers/CursorControllerProvider/CursorControllerProvider");
const HandInputData_1 = require("./Providers/HandInputData/HandInputData");
const IKLogLevelProvider_1 = require("./Providers/InteractionConfigurationProvider/IKLogLevelProvider");
const InteractionConfigurationProvider_1 = require("./Providers/InteractionConfigurationProvider/InteractionConfigurationProvider");
const MobileInputData_1 = require("./Providers/MobileInputData/MobileInputData");
exports.IK = {
    get IKLogLevelProvider() {
        return IKLogLevelProvider_1.default.getInstance();
    },
    get InteractionConfiguration() {
        return InteractionConfigurationProvider_1.InteractionConfigurationProvider.getInstance();
    },
    get HandInputData() {
        return HandInputData_1.HandInputData.getInstance();
    },
    get MobileInputData() {
        return MobileInputData_1.MobileInputData.getInstance();
    },
    get InteractionManager() {
        return InteractionManager_1.InteractionManager.getInstance();
    },
    get CursorController() {
        return CursorControllerProvider_1.CursorControllerProvider.getInstance();
    }
};
exports.default = exports.IK;
//# sourceMappingURL=IK.js.map
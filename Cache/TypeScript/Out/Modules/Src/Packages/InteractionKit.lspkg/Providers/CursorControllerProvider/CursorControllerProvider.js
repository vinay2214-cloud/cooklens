"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CursorControllerProvider = void 0;
const Interactor_1 = require("../../Core/Interactor/Interactor");
const Singleton_1 = require("../../Decorators/Singleton");
const LensConfig_1 = require("../../Utils/LensConfig");
const NativeLogger_1 = require("../../Utils/NativeLogger");
const validate_1 = require("../../Utils/validate");
const WorldCameraFinderProvider_1 = require("../CameraProvider/WorldCameraFinderProvider");
const TAG = "CursorControllerProvider";
// Hysteresis on the angle (from the camera) between two active cursors.
const ANGLE_CLOSE_RAD = 9 * (Math.PI / 180);
const ANGLE_OPEN_RAD = 10 * (Math.PI / 180);
const COS_SQ_CLOSE = Math.cos(ANGLE_CLOSE_RAD) ** 2;
const COS_SQ_OPEN = Math.cos(ANGLE_OPEN_RAD) ** 2;
/**
 * Manages InteractorCursor registration and lookup. Each Interactor has at most one cursor.
 * SpecsInteractionModule-backed hand presentations additionally reserve their module hand.
 *
 * When retrieving cursors, make sure to only invoke getCursor APIs during or after the OnStartEvent of a script.
 */
let CursorControllerProvider = (() => {
    let _classDecorators = [Singleton_1.Singleton];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var CursorControllerProvider = _classThis = class {
        constructor() {
            this.log = new NativeLogger_1.default(TAG);
            this.cursors = new Map();
            this.cameraProvider = WorldCameraFinderProvider_1.default.getInstance();
            this.updateDispatcher = LensConfig_1.LensConfig.getInstance().updateDispatcher;
            this._convergedCacheFrame = -1;
            this._isConverged = false;
            this._activeCursorPositions = [];
            this._scratchVecA = vec3.zero();
            this._scratchVecB = vec3.zero();
        }
        registerCursor(cursor, interactor = null, reserveModuleHand) {
            if (cursor.interactor !== null) {
                interactor = cursor.interactor;
            }
            (0, validate_1.validate)(interactor, "InteractorCursor must have a set Interactor before registering to IK.CursorController.");
            const existing = this.cursors.get(interactor);
            if (existing !== undefined) {
                if (reserveModuleHand !== undefined && existing === cursor) {
                    return true;
                }
                this.log.e(`Multiple cursors for a single Interactor have been registered.\nThe CursorController and InteractorCursor components cannot both be present in the scene hierarchy before runtime, use one or the other.`);
                return reserveModuleHand === undefined ? undefined : false;
            }
            if (reserveModuleHand === true && (interactor.inputType & Interactor_1.InteractorInputType.BothHands) !== 0) {
                const handCursor = this.getCursorByInputType(interactor.inputType);
                if (handCursor !== null) {
                    this.log.e(`Multiple cursors for ${Interactor_1.InteractorInputType[interactor.inputType]} were requested. ` +
                        "Only one InteractorCursor may present each hand.");
                    return false;
                }
            }
            this.cursors.set(interactor, cursor);
            this._convergedCacheFrame = -1;
            return reserveModuleHand === undefined ? undefined : true;
        }
        /** Removes the registration owned by this cursor without disturbing a replacement owner. */
        deregisterCursor(cursor) {
            for (const [interactor, registeredCursor] of this.cursors) {
                if (registeredCursor === cursor) {
                    this.cursors.delete(interactor);
                    this._convergedCacheFrame = -1;
                    return;
                }
            }
        }
        /**
         * @deprecated in favor of getCursorByInteractor
         * Gets the InteractorCursor for a specified interactor
         * @param interactor The interactor to get the cursor for
         * @returns the InteractorCursor for the requested interactor, or null if it doesn't exist
         */
        getCursor(interactor) {
            return this.getCursorByInteractor(interactor);
        }
        /**
         * Gets the InteractorCursor for a specified interactor
         * @param interactor The interactor to get the cursor for
         * @returns the InteractorCursor for the requested interactor, or null if it doesn't exist
         */
        getCursorByInteractor(interactor) {
            return this.cursors.get(interactor) ?? null;
        }
        /**
         * Gets the InteractorCursor for a specified input type
         * @param inputType The InteractorInputType to get the cursor for
         * @returns the InteractorCursor for the requested InteractorInputType, or null if it doesn't exist
         */
        getCursorByInputType(inputType) {
            let interactor;
            for (const mapInteractor of this.cursors.keys()) {
                if (mapInteractor.inputType === inputType) {
                    interactor = mapInteractor;
                    break;
                }
            }
            return interactor !== undefined ? this.getCursorByInteractor(interactor) : null;
        }
        /**
         * Gets all InteractorCursors within the scene
         * @returns a list of InteractorCursors
         */
        getAllCursors() {
            return Array.from(this.cursors.values());
        }
        /**
         * Returns true when at least two active+targeting interactors have cursors that
         * are angularly close from the camera's viewpoint. Uses hysteresis (see
         * ANGLE_CLOSE_RAD / ANGLE_OPEN_RAD). Result is cached per frame.
         */
        hasConvergedActiveCursors() {
            const frame = this.updateDispatcher.frameCount;
            if (frame === this._convergedCacheFrame) {
                return this._isConverged;
            }
            this._convergedCacheFrame = frame;
            const activeCursorPositions = this._activeCursorPositions;
            activeCursorPositions.length = 0;
            for (const [interactor, cursor] of this.cursors) {
                if (interactor.isActive() && interactor.isTargeting()) {
                    const position = cursor.getCursorPositionForFrame();
                    if (position !== null) {
                        activeCursorPositions.push(position);
                    }
                }
            }
            if (activeCursorPositions.length < 2) {
                this._isConverged = false;
                return false;
            }
            const cameraPos = this.cameraProvider.getTransform().getWorldPosition();
            const cosSqThreshold = this._isConverged ? COS_SQ_OPEN : COS_SQ_CLOSE;
            let converged = false;
            for (let i = 0; i < activeCursorPositions.length; i++) {
                for (let j = i + 1; j < activeCursorPositions.length; j++) {
                    const endA = activeCursorPositions[i];
                    const endB = activeCursorPositions[j];
                    this._scratchVecA.x = endA.x - cameraPos.x;
                    this._scratchVecA.y = endA.y - cameraPos.y;
                    this._scratchVecA.z = endA.z - cameraPos.z;
                    this._scratchVecB.x = endB.x - cameraPos.x;
                    this._scratchVecB.y = endB.y - cameraPos.y;
                    this._scratchVecB.z = endB.z - cameraPos.z;
                    const dotProd = this._scratchVecA.dot(this._scratchVecB);
                    if (dotProd <= 0)
                        continue;
                    const lengthSqA = this._scratchVecA.lengthSquared;
                    const lengthSqB = this._scratchVecB.lengthSquared;
                    if (dotProd * dotProd > lengthSqA * lengthSqB * cosSqThreshold) {
                        converged = true;
                        break;
                    }
                }
                if (converged)
                    break;
            }
            this._isConverged = converged;
            return converged;
        }
    };
    __setFunctionName(_classThis, "CursorControllerProvider");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        CursorControllerProvider = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return CursorControllerProvider = _classThis;
})();
exports.CursorControllerProvider = CursorControllerProvider;
//# sourceMappingURL=CursorControllerProvider.js.map
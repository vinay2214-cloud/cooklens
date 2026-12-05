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
exports.CervicalLinkProvider = void 0;
const Singleton_1 = require("../../Decorators/Singleton");
const WorldCameraFinderProvider_1 = require("../CameraProvider/WorldCameraFinderProvider");
// Offset from the camera to the base of the neck for the average person, in camera-local centimeters.
const CERVICAL_LINK_OFFSET_CM = new vec3(0, -7.5, 8);
/**
 * Provides the user's cervical link: an approximately stabilized point at the base of the neck that stays
 * independent of head rotation for the average person. Measure body-relative quantities such as hand reach from it.
 * @Singleton
 */
let CervicalLinkProvider = (() => {
    let _classDecorators = [Singleton_1.Singleton];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var CervicalLinkProvider = _classThis = class {
        constructor() {
            this.camera = WorldCameraFinderProvider_1.default.getInstance();
        }
        /**
         * @returns The cervical link position in world space, in centimeters.
         */
        getWorldPosition() {
            const cameraTransform = this.camera.getTransform();
            // Rotating the offset directly keeps camera scale out of the centimeter distance.
            const offsetInWorld = cameraTransform.getWorldRotation().multiplyVec3(CERVICAL_LINK_OFFSET_CM);
            return cameraTransform.getWorldPosition().add(offsetInWorld);
        }
        /**
         * @returns The distance in centimeters from the cervical link to a world-space point.
         */
        distanceTo(worldPoint) {
            return this.getWorldPosition().distance(worldPoint);
        }
    };
    __setFunctionName(_classThis, "CervicalLinkProvider");
    (() => {
        const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        CervicalLinkProvider = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return CervicalLinkProvider = _classThis;
})();
exports.CervicalLinkProvider = CervicalLinkProvider;
//# sourceMappingURL=CervicalLinkProvider.js.map
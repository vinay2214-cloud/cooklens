"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VirtualizedLayoutStats = exports.VirtualizedLayoutMetadata = void 0;
exports.clampVirtualizedWindowStart = clampVirtualizedWindowStart;
/** Keeps a recycler ring inside the live data range near either boundary. */
function clampVirtualizedWindowStart(requestedStartIndex, totalItems, ringSize) {
    const maximumStartIndex = Math.max(0, totalItems - ringSize);
    return Math.max(0, Math.min(Math.floor(requestedStartIndex), maximumStartIndex));
}
class VirtualizedLayoutMetadata {
    constructor(defaultType, logger) {
        this.sizes = [];
        this.cumulativeSizes = [];
        this.dataTypes = [];
        this.needsMeasure = [];
        this._configuredItemSize = 0;
        this._gap = 0;
        this._uniformItemSize = 0;
        this._totalItems = 0;
        this._sizeMode = "static";
        this._typedPooling = false;
        this._resolvedPrefixEnd = -1;
        this._liveDataTypesCache = null;
        this._typeCounts = null;
        this._defaultType = defaultType;
        this._logger = logger ?? null;
    }
    get sizeMode() {
        return this._sizeMode;
    }
    get typedPooling() {
        return this._typedPooling;
    }
    get activeItemSize() {
        return this._sizeMode === "uniformCallback" ? this._uniformItemSize : this._configuredItemSize;
    }
    get activeStride() {
        return this.activeItemSize + this._gap;
    }
    get resolvedPrefixEnd() {
        return this._resolvedPrefixEnd;
    }
    get liveDataTypes() {
        return this._liveDataTypesCache;
    }
    static resolveSizeMode(adapter) {
        if (adapter?.getItemSize === undefined)
            return "static";
        return adapter.isItemSizeUniform === true ? "uniformCallback" : "variable";
    }
    static resolveTypedPooling(adapter) {
        return adapter?.getItemType !== undefined;
    }
    reset() {
        this._configuredItemSize = 0;
        this._gap = 0;
        this._uniformItemSize = 0;
        this._totalItems = 0;
        this._sizeMode = "static";
        this._typedPooling = false;
        this._resolvedPrefixEnd = -1;
        this._liveDataTypesCache = null;
        this._typeCounts = null;
        this.sizes.length = 0;
        this.cumulativeSizes.length = 0;
        this.dataTypes.length = 0;
        this.needsMeasure.length = 0;
    }
    rebuild(adapter, totalItems, configuredItemSize, gap) {
        this._totalItems = totalItems;
        this._configuredItemSize = configuredItemSize;
        this._gap = gap;
        this._sizeMode = VirtualizedLayoutMetadata.resolveSizeMode(adapter);
        this._typedPooling = VirtualizedLayoutMetadata.resolveTypedPooling(adapter);
        this._uniformItemSize = this.resolveUniformItemSize(adapter, totalItems, configuredItemSize);
        this.rebuildArrays(adapter);
    }
    matchesAdapterShape(adapter) {
        return (this._sizeMode === VirtualizedLayoutMetadata.resolveSizeMode(adapter) &&
            this._typedPooling === VirtualizedLayoutMetadata.resolveTypedPooling(adapter));
    }
    invalidateSizes(start, end, adapter, configuredItemSize, gap) {
        this._configuredItemSize = configuredItemSize;
        this._gap = gap;
        if (this._sizeMode === "uniformCallback") {
            this._uniformItemSize = this.resolveUniformItemSize(adapter, this._totalItems, configuredItemSize);
            if (this._typedPooling)
                this.invalidateTypes(start, end, adapter);
            return;
        }
        this._uniformItemSize = configuredItemSize;
        if (this._sizeMode === "static") {
            if (this._typedPooling)
                this.invalidateTypes(start, end, adapter);
            return;
        }
        const safeStart = Math.max(0, start);
        const safeEnd = Math.min(this._totalItems, end);
        for (let i = safeStart; i < safeEnd; i++) {
            const raw = this.resolveItemSizeRaw(adapter, i);
            this.sizes[i] = this.coerceSize(raw);
            this.needsMeasure[i] = raw === undefined;
            if (this._typedPooling)
                this.setTypeAtIndex(i, this.resolveItemType(adapter, i));
        }
        this.rebuildCumulativesFrom(safeStart);
    }
    updateGap(gap) {
        if (this._gap === gap)
            return;
        this._gap = gap;
        // Cumulative sums were built with the old gap; mark them invalid so
        // topOfItem falls back to stride extrapolation until the next rebuild.
        this._resolvedPrefixEnd = -1;
    }
    invalidateTypes(start, end, adapter) {
        if (!this._typedPooling)
            return;
        const safeStart = Math.max(0, start);
        const safeEnd = Math.min(this._totalItems, end);
        for (let i = safeStart; i < safeEnd; i++) {
            this.setTypeAtIndex(i, this.resolveItemType(adapter, i));
        }
    }
    typeAtIndex(dataIndex) {
        return this.dataTypes[dataIndex] ?? this._defaultType;
    }
    sizeAtIndex(dataIndex) {
        if (this._sizeMode !== "variable")
            return this.activeItemSize;
        const size = this.sizes[dataIndex];
        return size > 0 ? size : this._configuredItemSize;
    }
    hasResolvedSize(dataIndex) {
        return this._sizeMode !== "variable" || dataIndex <= this._resolvedPrefixEnd;
    }
    needsMeasureAt(dataIndex) {
        return this._sizeMode === "variable" && this.needsMeasure[dataIndex] === true;
    }
    setMeasuredSize(dataIndex, measured) {
        if (this._sizeMode !== "variable")
            return false;
        if (dataIndex < 0 || dataIndex >= this.needsMeasure.length)
            return false;
        if (!this.needsMeasure[dataIndex])
            return false;
        this.needsMeasure[dataIndex] = false;
        if (measured === this.sizes[dataIndex])
            return false;
        this.sizes[dataIndex] = measured;
        return true;
    }
    rebuildCumulativesFrom(fromIndex) {
        const n = this._totalItems;
        if (this._sizeMode !== "variable")
            return;
        if (fromIndex < 0)
            fromIndex = 0;
        if (fromIndex >= n)
            return;
        if (fromIndex > 0 && fromIndex - 1 > this._resolvedPrefixEnd)
            return;
        if (this._resolvedPrefixEnd >= fromIndex) {
            this._resolvedPrefixEnd = fromIndex - 1;
        }
        let cum = fromIndex === 0 ? 0 : this.cumulativeSizes[fromIndex - 1];
        for (let i = fromIndex; i < n; i++) {
            if (this.sizes[i] < 0)
                break;
            if (i > 0)
                cum += this._gap;
            cum += this.sizes[i];
            this.cumulativeSizes[i] = cum;
            this._resolvedPrefixEnd = i;
        }
    }
    topOfItem(dataIndex) {
        if (dataIndex <= 0)
            return 0;
        if (this._sizeMode !== "variable")
            return dataIndex * this.activeStride;
        if (dataIndex - 1 <= this._resolvedPrefixEnd) {
            return this.cumulativeSizes[dataIndex - 1] + this._gap;
        }
        const stride = this._configuredItemSize + this._gap;
        if (this._resolvedPrefixEnd < 0)
            return dataIndex * stride;
        const baseCum = this.cumulativeSizes[this._resolvedPrefixEnd];
        const unresolvedCount = dataIndex - 1 - this._resolvedPrefixEnd;
        return baseCum + this._gap + unresolvedCount * stride;
    }
    computeTotalContentSize(totalSlots) {
        if (totalSlots <= 0)
            return 0;
        if (this._sizeMode !== "variable") {
            return totalSlots * this.activeItemSize + Math.max(0, totalSlots - 1) * this._gap;
        }
        if (this._resolvedPrefixEnd >= totalSlots - 1) {
            return this.cumulativeSizes[totalSlots - 1];
        }
        const stride = this._configuredItemSize + this._gap;
        if (this._resolvedPrefixEnd < 0) {
            return totalSlots * this._configuredItemSize + Math.max(0, totalSlots - 1) * this._gap;
        }
        const base = this.cumulativeSizes[this._resolvedPrefixEnd];
        const unresolvedCount = totalSlots - 1 - this._resolvedPrefixEnd;
        return base + unresolvedCount * stride;
    }
    rebuildArrays(adapter) {
        const n = this._totalItems;
        const needsVariableSizes = this._sizeMode === "variable";
        const needsTypes = this._typedPooling;
        this.sizes.length = needsVariableSizes ? n : 0;
        this.cumulativeSizes.length = needsVariableSizes ? n : 0;
        this.needsMeasure.length = needsVariableSizes ? n : 0;
        this.dataTypes.length = needsTypes ? n : 0;
        this._resolvedPrefixEnd = -1;
        this._typeCounts = needsTypes ? new Map() : null;
        this._liveDataTypesCache = needsTypes ? new Set() : null;
        if (n === 0 || (!needsVariableSizes && !needsTypes))
            return;
        let cum = 0;
        let prefixIntact = true;
        const typeCounts = this._typeCounts;
        const liveTypes = this._liveDataTypesCache;
        for (let i = 0; i < n; i++) {
            if (needsTypes && typeCounts !== null && liveTypes !== null) {
                const t = this.resolveItemType(adapter, i);
                this.dataTypes[i] = t;
                const c = (typeCounts.get(t) ?? 0) + 1;
                typeCounts.set(t, c);
                if (c === 1)
                    liveTypes.add(t);
            }
            if (!needsVariableSizes)
                continue;
            const raw = this.resolveItemSizeRaw(adapter, i);
            if (raw === undefined) {
                this.sizes[i] = -1;
                this.needsMeasure[i] = true;
                prefixIntact = false;
            }
            else {
                const size = typeof raw === "number" ? raw : this._configuredItemSize;
                this.sizes[i] = size;
                this.needsMeasure[i] = false;
                if (prefixIntact) {
                    if (i > 0)
                        cum += this._gap;
                    cum += size;
                    this.cumulativeSizes[i] = cum;
                    this._resolvedPrefixEnd = i;
                }
            }
        }
    }
    setTypeAtIndex(i, newType) {
        const oldType = this.dataTypes[i];
        this.dataTypes[i] = newType;
        if (oldType === newType)
            return;
        const counts = this._typeCounts;
        const live = this._liveDataTypesCache;
        if (counts === null || live === null)
            return;
        if (oldType !== undefined) {
            const oldCount = (counts.get(oldType) ?? 0) - 1;
            if (oldCount <= 0) {
                counts.delete(oldType);
                live.delete(oldType);
            }
            else {
                counts.set(oldType, oldCount);
            }
        }
        const nextCount = (counts.get(newType) ?? 0) + 1;
        counts.set(newType, nextCount);
        if (nextCount === 1)
            live.add(newType);
    }
    resolveUniformItemSize(adapter, totalItems, configuredItemSize) {
        if (this._sizeMode !== "uniformCallback" || totalItems <= 0 || adapter?.getItemSize === undefined) {
            return configuredItemSize;
        }
        const sampled = adapter.getItemSize(0);
        if (typeof sampled === "number" && Number.isFinite(sampled) && sampled > 0)
            return sampled;
        this._logger?.w(`VirtualizedLayout: uniform getItemSize(0) returned ${sampled}; using configured itemSize ${configuredItemSize}`);
        return configuredItemSize;
    }
    resolveItemSizeRaw(adapter, dataIndex) {
        if (adapter?.getItemSize === undefined)
            return null;
        const r = adapter.getItemSize(dataIndex);
        if (r === undefined)
            return undefined;
        if (typeof r === "number" && r > 0)
            return r;
        return null;
    }
    coerceSize(raw) {
        if (raw === undefined)
            return -1;
        return typeof raw === "number" ? raw : this._configuredItemSize;
    }
    resolveItemType(adapter, dataIndex) {
        if (adapter?.getItemType !== undefined) {
            const t = adapter.getItemType(dataIndex);
            if (typeof t === "string" && t.length > 0)
                return t;
        }
        return this._defaultType;
    }
}
exports.VirtualizedLayoutMetadata = VirtualizedLayoutMetadata;
class VirtualizedLayoutStats {
    constructor(defaultType) {
        this._createCount = 0;
        this._bindCount = 0;
        this._unbindCount = 0;
        this._recycleCount = 0;
        this._growCount = 0;
        this._shrinkCount = 0;
        this._createCountByType = new Map();
        this._recycleCountByType = new Map();
        this._growCountByType = new Map();
        this._shrinkCountByType = new Map();
        this._typeBreakdownEnabled = false;
        this._defaultType = defaultType;
    }
    get typeBreakdownEnabled() {
        return this._typeBreakdownEnabled;
    }
    set typeBreakdownEnabled(value) {
        this._typeBreakdownEnabled = value;
    }
    recordCreate(type) {
        this._createCount++;
        this.incrementTypeCount(this._createCountByType, type);
    }
    recordBind() {
        this._bindCount++;
    }
    recordUnbind() {
        this._unbindCount++;
    }
    recordRecycle(type) {
        this._recycleCount++;
        this.incrementTypeCount(this._recycleCountByType, type);
    }
    recordGrow(type) {
        this._growCount++;
        this.incrementTypeCount(this._growCountByType, type);
    }
    recordShrink(type) {
        this._shrinkCount++;
        this.incrementTypeCount(this._shrinkCountByType, type);
    }
    snapshot(poolSize, poolSizesByType, totalItems, sizeMode, typedPooling) {
        return {
            createCount: this._createCount,
            bindCount: this._bindCount,
            unbindCount: this._unbindCount,
            recycleCount: this._recycleCount,
            growCount: this._growCount,
            shrinkCount: this._shrinkCount,
            createCountByType: new Map(this._createCountByType),
            recycleCountByType: new Map(this._recycleCountByType),
            growCountByType: new Map(this._growCountByType),
            shrinkCountByType: new Map(this._shrinkCountByType),
            poolSize,
            poolSizesByType: new Map(poolSizesByType),
            totalItems,
            sizeMode,
            typedPooling
        };
    }
    incrementTypeCount(counts, type) {
        // Per-type maps are opt-in: skip the Map churn on the recycle hot path
        // unless a consumer has asked for the breakdown. Scalar counters stay on.
        if (!this._typeBreakdownEnabled)
            return;
        const key = this.normalizeType(type);
        counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    normalizeType(type) {
        return type !== undefined && type.length > 0 ? type : this._defaultType;
    }
}
exports.VirtualizedLayoutStats = VirtualizedLayoutStats;
//# sourceMappingURL=VirtualizedLayoutStats.js.map
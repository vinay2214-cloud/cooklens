declare abstract class BaseCustomAsset implements Asset {
    name: string;
    uniqueIdentifier: string;
    getTypeName(): string;
    isOfType(type: string): boolean;
    isSame(other: ScriptObject): boolean;
    private __initialize(): void;
}

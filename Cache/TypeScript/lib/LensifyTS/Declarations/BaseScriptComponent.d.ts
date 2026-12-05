declare abstract class BaseScriptComponent implements ScriptComponent {
    api: Record<string, any>;
    enabled: boolean;
    isBeingDestroyed: boolean;
    isEnabledInHierarchy: boolean;
    name: string;
    uniqueIdentifier: string;
    readonly updateOrder: number;
    updatePriority: number;
    sceneObject: SceneObject;
    createEvent<K extends keyof EventNameMap>(eventType: K): EventNameMap[K];
    destroy(): void;
    getReferencedEvents(): SceneEvent[];
    getSceneObject(): SceneObject;
    getTransform(): Transform;
    getTypeName(): string;
    isOfType(type: string): boolean;
    isSame(other: ScriptObject): boolean;
    removeEvent(event: SceneEvent): void;
    requestPersistInput(inputName: string): void;
    private __initialize(): void;
    static getTypeName<T extends typeof BaseScriptComponent>(this: T): TypeName<InstanceType<T>>;
}

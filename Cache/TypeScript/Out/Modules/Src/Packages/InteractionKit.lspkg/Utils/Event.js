"use strict";
/**
 * Event class with typed event arguments
 */
Object.defineProperty(exports, "__esModule", { value: true });
class Event {
    constructor(...callbacks) {
        for (let i = callbacks.length - 1; i >= 0; i--) {
            if (callbacks[i] === undefined) {
                callbacks.splice(i, 1);
            }
        }
        this.subscribers = callbacks;
    }
    /**
     * Register an event handler
     *
     * @param handler to register
     * @returns the function to invoke when unsubscribing from the event.
     */
    add(handler) {
        this.subscribers.push(handler);
        return () => this.remove(handler);
    }
    /**
     * Unregister an event handler
     *
     * @param handler to remove
     */
    remove(handler) {
        this.subscribers = this.subscribers.filter((h) => {
            return h !== handler;
        });
    }
    /**
     * @returns whether there are any subscribers registered to this event
     */
    get hasListeners() {
        return this.subscribers.length > 0;
    }
    /**
     * Invoke the event and notify handlers
     *
     * @param arg Event args to pass to the handlers
     */
    invoke(arg) {
        this.subscribers.forEach((handler) => {
            handler(arg);
        });
    }
    /**
     * Returns this event viewed through the PublicApi interface, which exposes
     * only `add`, `remove`, and `hasListeners` and hides `invoke` from external
     * callers.
     */
    publicApi() {
        return this;
    }
}
exports.default = Event;
//# sourceMappingURL=Event.js.map
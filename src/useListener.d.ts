import type * as React from "react";

export type ListenerTarget =
	| EventTarget
	| null
	| undefined
	| React.RefObject<EventTarget | null>;

/**
 * Subscribes to an EventTarget and keeps the latest listener without resubscribing.
 */
export default function useListener<EventType extends Event>(
	target: ListenerTarget,
	eventName: string,
	listener: (event: EventType) => void,
	options?: boolean | AddEventListenerOptions,
): void;

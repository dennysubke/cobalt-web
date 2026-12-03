import env from "$lib/env";
import { get } from "svelte/store";
import settings from "$lib/state/settings";

export const bundledApiURL = () => `${window.location.origin}/api`;

export const currentApiURL = () => {
    const processingSettings = get(settings).processing;
    const customInstanceURL = processingSettings.customInstanceURL;

    if (processingSettings.enableCustomInstances && customInstanceURL.length > 0) {
        return new URL(customInstanceURL).origin;
    }

    if (env.DEFAULT_API === "/api") return bundledApiURL();
    return new URL(env.DEFAULT_API!).origin;
}

import "server-only";
import { UAParser } from "ua-parser-js";

export function getDeviceInfo(userAgent: string | null) {
    if (!userAgent) {
        return {
            deviceName: null,
            deviceType: null,
            browser: null,
            browserVersion: null,
            operatingSystem: null,
            osVersion: null,
        };
    }

    const parser = new UAParser(userAgent);
    const result = parser.getResult();

    const deviceName =
        result.device.model ||
        result.device.vendor ||
        result.os.name ||
        "Unknown Device";

    return {
        deviceName,
        deviceType: result.device.type || "desktop",
        browser: result.browser.name || null,
        browserVersion: result.browser.version || null,
        operatingSystem: result.os.name || null,
        osVersion: result.os.version || null,
    };
}
import { SOS_GRAMMAR } from "@sos/grammar";

export const SOS_CERTIFICATION_MARK =
    "\x1b[38;2;156;163;175m{\x1b[38;2;142;202;230mF\x1b[38;2;205;180;219mr\x1b[38;2;149;213;178me\x1b[38;2;244;162;97me\x1b[38;2;231;111;81mC\x1b[38;2;233;236;239mL\x1b[38;2;72;202;228mI\x1b[38;2;156;163;175m}\x1b[0m Certified SOS-Standard";
/** @deprecated Pre-rename name, kept for one release. Use SOS_CERTIFICATION_MARK. */
export const OSO_CERTIFICATION_MARK = SOS_CERTIFICATION_MARK;

export function validateHelpOutput(output: string) {
    // Pretend validation logic
    if (output.includes("--dry-run") && output.includes("=")) {
        return {
            success: true,
            message: `${SOS_CERTIFICATION_MARK} - Validation Passed`,
        };
    }
    return {
        success: false,
        message: "Validation Failed: Missing mandatory --dry-run or incorrect flag format.",
    };
}

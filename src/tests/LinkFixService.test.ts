import { describe, expect, it } from "@jest/globals";
import { applyLinkFixes, type GuildFix } from "../services/LinkFixService";

const fix = (src: string, dest: string): GuildFix => ({ src, dest });

describe("applyLinkFixes", () => {
    it("returns null when nothing matches", () => {
        const content = "hello world";
        expect(applyLinkFixes(content, [fix("twitter.com", "vxtwitter.com")])).toBeNull();
    });

    it("replaces a source case-insensitively while preserving surrounding text", () => {
        const content = "Check https://Twitter.COM/user/status/1 out";
        expect(applyLinkFixes(content, [fix("twitter.com", "vxtwitter.com")]))
            .toBe("Check https://vxtwitter.com/user/status/1 out");
    });

    it("replaces every occurrence", () => {
        const content = "twitter.com/a and twitter.com/b";
        expect(applyLinkFixes(content, [fix("twitter.com", "vxtwitter.com")]))
            .toBe("vxtwitter.com/a and vxtwitter.com/b");
    });

    it("prefers the longest matching source", () => {
        const content = "https://mobile.twitter.com/a";
        const fixes = [
            fix("mobile.twitter.com", "mobile.vxtwitter.com"),
            fix("twitter.com", "vxtwitter.com"),
        ].sort((a, b) => b.src.length - a.src.length);

        expect(applyLinkFixes(content, fixes)).toBe("https://mobile.vxtwitter.com/a");
    });

    it("does not re-scan replacement output", () => {
        const content = "twitter.com/a";
        const fixes = [
            fix("twitter.com", "vxtwitter.com"),
            fix("vxtwitter.com", "example.com"),
        ].sort((a, b) => b.src.length - a.src.length);

        expect(applyLinkFixes(content, fixes)).toBe("vxtwitter.com/a");
    });

    it("inserts destinations containing '$' literally", () => {
        const content = "old.com/x";
        expect(applyLinkFixes(content, [fix("old.com", "new.com/$&")]))
            .toBe("new.com/$&/x");
    });

    it("passes non-ASCII characters through unchanged", () => {
        const content = "İstanbul twitter.com/İ";
        expect(applyLinkFixes(content, [fix("twitter.com", "vxtwitter.com")]))
            .toBe("İstanbul vxtwitter.com/İ");
    });
});

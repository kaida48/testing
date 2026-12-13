import { registerCommand } from "@vendetta/commands";
import { findByProps } from "@vendetta/metro";

// INVARIANTS (do not break):
//  1. The token is only ever passed to sendBotMessage, which renders a
//     clientside-only "Clyde" message. Nothing is posted to the channel.
//  2. execute() must never return an object: Revenge's registerCommand wraps
//     execute and passes any returned object to messageUtil.sendMessage,
//     which would post it publicly.
//  3. No network requests of any kind.

let unregister: (() => void) | undefined;

export default {
    onLoad: () => {
        unregister = registerCommand({
            name: "token",
            displayName: "token",
            description: "Show your own token (only you can see this)",
            displayDescription: "Show your own token (only you can see this)",
            applicationId: "-1",
            inputType: 1,
            type: 1,
            options: [],
            execute: (_args, ctx) => {
                // Resolved lazily so a module that loads late is still found.
                const Clyde = findByProps("sendBotMessage");
                const TokenModule = findByProps("getToken");

                // If the clientside-message function is missing, do nothing
                // rather than fall back to anything that could send publicly.
                if (typeof Clyde?.sendBotMessage !== "function") return undefined;

                const token = TokenModule?.getToken?.();
                Clyde.sendBotMessage(
                    ctx.channel.id,
                    typeof token === "string" && token
                        ? `Your token (only you can see this):\n\`\`\`\n${token}\n\`\`\``
                        : "Couldn't read the token module.",
                );
                return undefined;
            },
        });
    },
    onUnload: () => unregister?.(),
};

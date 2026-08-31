const { parseBlocks } = require("../lib/parseBlocks");
const { postPreview } = require("../lib/postPreview");

function looksLikeJson(text) {
  const trimmed = text.trim();
  return trimmed.startsWith("{") || trimmed.startsWith("[") || trimmed.startsWith("```");
}

async function handlePotentialBlocks({ client, channel, threadTs, text }) {
  if (!looksLikeJson(text)) return;

  const { blocks, error } = parseBlocks(text);
  if (error) {
    await client.chat.postMessage({
      channel,
      thread_ts: threadTs,
      text: `:x: ${error}`,
    });
    return;
  }

  const result = await postPreview(client, channel, blocks);
  if (!result.ok) {
    await client.chat.postMessage({
      channel,
      thread_ts: threadTs,
      text: `:x: ${result.errorText}`,
    });
  }
}

module.exports = function registerMessage(app) {
  app.message(async ({ message, client }) => {
    if (message.channel_type !== "im" || message.subtype) return;
    await handlePotentialBlocks({
      client,
      channel: message.channel,
      threadTs: message.thread_ts,
      text: message.text || "",
    });
  });

  app.event("app_mention", async ({ event, client }) => {
    const text = (event.text || "").replace(/<@[^>]+>\s*/g, "").trim();
    await handlePotentialBlocks({
      client,
      channel: event.channel,
      threadTs: event.thread_ts || event.ts,
      text,
    });
  });
};

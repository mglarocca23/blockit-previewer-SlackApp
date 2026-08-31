function formatSlackError(err) {
  const data = err && err.data;
  if (!data) return err.message || String(err);

  const messages =
    data.response_metadata && Array.isArray(data.response_metadata.messages)
      ? data.response_metadata.messages
      : [];

  let text = `Slack rejected these blocks: \`${data.error}\``;
  if (messages.length > 0) {
    text += "\n" + messages.map((m) => `• ${m}`).join("\n");
  }
  return text;
}

async function postPreview(client, channel, blocks) {
  try {
    await client.chat.postMessage({
      channel,
      blocks,
      text: "Block Kit preview",
    });
    return { ok: true };
  } catch (err) {
    return { ok: false, errorText: formatSlackError(err) };
  }
}

module.exports = { postPreview, formatSlackError };

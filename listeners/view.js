const { parseBlocks } = require("../lib/parseBlocks");
const { postPreview } = require("../lib/postPreview");

module.exports = function registerView(app) {
  app.view("blockkit_submit", async ({ ack, client, body, view }) => {
    await ack();

    const userId = body.user.id;
    const rawText = view.state.values.json_input_block.json_input.value || "";

    const { blocks, error } = parseBlocks(rawText);
    if (error) {
      await client.chat.postMessage({
        channel: userId,
        text: `:x: ${error}`,
      });
      return;
    }

    const result = await postPreview(client, userId, blocks);
    if (!result.ok) {
      await client.chat.postMessage({
        channel: userId,
        text: `:x: ${result.errorText}`,
      });
    }
  });
};

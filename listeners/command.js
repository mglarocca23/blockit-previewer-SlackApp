module.exports = function registerCommand(app) {
  app.command("/blockkit", async ({ ack, client, body }) => {
    await ack();

    await client.views.open({
      trigger_id: body.trigger_id,
      view: {
        type: "modal",
        callback_id: "blockkit_submit",
        title: { type: "plain_text", text: "Block Kit Previewer" },
        submit: { type: "plain_text", text: "Preview" },
        close: { type: "plain_text", text: "Cancel" },
        blocks: [
          {
            type: "input",
            block_id: "json_input_block",
            label: { type: "plain_text", text: "Block Kit JSON" },
            element: {
              type: "plain_text_input",
              action_id: "json_input",
              multiline: true,
              placeholder: {
                type: "plain_text",
                text: '[{"type": "section", "text": {"type": "mrkdwn", "text": "Hello"}}]',
              },
            },
          },
        ],
      },
    });
  });
};

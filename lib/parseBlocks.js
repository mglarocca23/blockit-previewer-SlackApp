const MAX_BLOCKS = 50;

function stripCodeFence(rawText) {
  const fenced = rawText.trim().match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenced ? fenced[1] : rawText;
}

function parseBlocks(rawText) {
  const text = stripCodeFence(rawText).trim();

  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (err) {
    return { error: `Invalid JSON: ${err.message}` };
  }

  let blocks;
  if (Array.isArray(parsed)) {
    blocks = parsed;
  } else if (parsed && Array.isArray(parsed.blocks)) {
    blocks = parsed.blocks;
  } else {
    return {
      error:
        'Expected a JSON array of blocks, or an object with a top-level "blocks" array.',
    };
  }

  if (blocks.length === 0) {
    return { error: "The blocks array is empty." };
  }
  if (blocks.length > MAX_BLOCKS) {
    return {
      error: `Too many blocks: ${blocks.length} (Slack's limit for a message is ${MAX_BLOCKS}).`,
    };
  }
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (typeof block !== "object" || block === null || Array.isArray(block)) {
      return { error: `Block at index ${i} is not a JSON object.` };
    }
    if (typeof block.type !== "string" || block.type.length === 0) {
      return { error: `Block at index ${i} is missing a string "type" field.` };
    }
  }

  return { blocks };
}

module.exports = { parseBlocks };

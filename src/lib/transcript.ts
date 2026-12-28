export interface TranscriptBlock {
  /** Empty for narration without a speaker. */
  speaker: string;
  paragraphs: string[];
}

const LINK_WORDS = new Set(['of', 'the', 'and', 'von', 'der', 'die', 'das', 'und', 'im', 'in', 'am']);

/**
 * "Team Lead: ..." at the start of a line names a speaker, "on the scene: ..." or "Be advised: ..." is part of a sentence.
 * A name has at most four words, each with a capital letter or a digit in front.
 */
const readSpeaker = (line: string): [string, string] | null => {
  const match = /^([^:.!?,;"„“]{1,40}):\s+(\S.*)$/.exec(line) || /^([^:.!?,;"„“]{1,40}):()$/.exec(line);
  if (!match) return null;
  const name = match[1].trim().replace(/^(\*\*|__)|(\*\*|__)$/g, '');
  const words = name.split(/\s+/);
  const isName = words.length <= 4 && words.every((word, i) => /^[(#]?[\p{Lu}\d]/u.test(word) || (i > 0 && LINK_WORDS.has(word)));
  return isName ? [name, match[2]] : null;
};

/** Groups a transcript by speaker. Lines without a speaker continue the one before, line breaks inside a sentence disappear. */
export function parseTranscript(text: string): TranscriptBlock[] {
  const blocks: TranscriptBlock[] = [];
  let startsParagraph = true;
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) {
      startsParagraph = true;
      continue;
    }
    const spoken = readSpeaker(line);
    const last = blocks[blocks.length - 1];
    if (spoken) {
      blocks.push({ speaker: spoken[0], paragraphs: spoken[1] ? [spoken[1]] : [] });
    } else if (!last) {
      blocks.push({ speaker: '', paragraphs: [line] });
    } else {
      const previous = last.paragraphs[last.paragraphs.length - 1];
      const isMidSentence = previous !== undefined && !startsParagraph && !/[.!?…:"”“)*_]$/.test(previous);
      if (isMidSentence) last.paragraphs[last.paragraphs.length - 1] = `${previous} ${line}`;
      else last.paragraphs.push(line);
    }
    startsParagraph = false;
  }
  return blocks;
}

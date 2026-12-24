// Splits the AI's reply into one section per learner group.
// A line only starts a new section when the WHOLE line is a group heading.
// (Matching part of a line broke results: "ELL" is inside "sell", "well" and "spelling".)

const HEADINGS = {
  below: ["BELOW GRADE LEVEL", "BELOW GRADE"],
  above: ["ABOVE GRADE LEVEL", "ABOVE GRADE"],
  ell: ["ENGLISH LANGUAGE LEARNERS", "ENGLISH LANGUAGE LEARNERS ELL", "ENGLISH LEARNERS", "ELL"],
  iep: ["IEP SPECIAL NEEDS", "IEP AND SPECIAL NEEDS", "IEP", "SPECIAL NEEDS"],
};

const clean = (line) => line.toUpperCase().replace(/[^A-Z]+/g, " ").trim();

// Returns { below: "...", ell: "..." }, or null if any chosen group is missing or empty.
export function splitByGroup(text, selected) {
  const sections = {};
  let current = null;
  for (const line of text.split("\n")) {
    const heading = clean(line);
    const match = selected.find((id) => HEADINGS[id].includes(heading));
    if (match) {
      current = match;
      sections[current] = sections[current] || [];
    } else if (current) {
      sections[current].push(line);
    }
  }
  // One group and no heading: the whole reply belongs to that group.
  if (selected.length === 1 && !sections[selected[0]]) return text.trim() ? { [selected[0]]: text.trim() } : null;

  const out = {};
  for (const id of selected) {
    const body = (sections[id] || []).join("\n").trim();
    if (!body) return null;
    out[id] = body;
  }
  return out;
}

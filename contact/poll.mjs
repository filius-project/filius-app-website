import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Anonymous reader polls. Only the running total per option is stored: no
// IP address, no cookie, no timestamp, no per-vote record. Duplicate voting is
// discouraged in the browser (localStorage) and limited per connection with
// the same in-memory salted rate limiter that protects the contact form.
export const POLLS = {
  "redesign-2026": {
    options: ["glass", "classroom", "lens", "classic"],
    paths: {
      de: "/news/filius-redesign-preview/",
      en: "/en/news/filius-redesign-preview/",
      fr: "/fr/news/filius-redesign-preview/",
    },
  },
};

const pollCopy = {
  de: {
    title: "Danke für deine Stimme",
    intro: "So haben die Leserinnen und Leser bisher abgestimmt:",
    invalid: "Diese Auswahl gibt es in der Umfrage nicht.",
    rateLimited:
      "Von diesem Anschluss kamen gerade sehr viele Stimmen. Bitte versuche es später noch einmal.",
    unavailable:
      "Die Stimme konnte gerade nicht gespeichert werden. Bitte versuche es später noch einmal.",
    forbidden: "Die Anfrage konnte nicht angenommen werden.",
    back: "Zurück zum Beitrag",
    votes: (count) => (count === 1 ? "1 Stimme" : `${count} Stimmen`),
    options: {
      glass: "A · Glas",
      classroom: "B · Klassenzimmer",
      lens: "C · Schichtenlinse",
      classic: "Klassisch (heute)",
    },
  },
  en: {
    title: "Thanks for voting",
    intro: "Here is how readers have voted so far:",
    invalid: "That choice is not part of this poll.",
    rateLimited:
      "A lot of votes just came from this connection. Please try again later.",
    unavailable:
      "Your vote could not be saved right now. Please try again later.",
    forbidden: "The request could not be accepted.",
    back: "Back to the article",
    votes: (count) => (count === 1 ? "1 vote" : `${count} votes`),
    options: {
      glass: "A · Glass",
      classroom: "B · Classroom",
      lens: "C · Layer lens",
      classic: "Classic (today)",
    },
  },
  fr: {
    title: "Merci pour votre vote",
    intro: "Voici les votes des lecteurs jusqu’à présent :",
    invalid: "Ce choix ne fait pas partie du sondage.",
    rateLimited:
      "Beaucoup de votes viennent d’arriver depuis cette connexion. Réessayez plus tard.",
    unavailable: "Votre vote n’a pas pu être enregistré. Réessayez plus tard.",
    forbidden: "La demande n’a pas pu être acceptée.",
    back: "Retour à l’article",
    votes: (count) => (count === 1 ? "1 vote" : `${count} votes`),
    options: {
      glass: "A · Verre",
      classroom: "B · Salle de classe",
      lens: "C · Loupe des couches",
      classic: "Classique (actuel)",
    },
  },
};

export function pollMessages(locale) {
  return pollCopy[locale] ?? pollCopy.de;
}

function emptyCounts(poll) {
  return Object.fromEntries(poll.options.map((option) => [option, 0]));
}

export function createPollStore({ file, polls = POLLS }) {
  let state = {};
  if (file) {
    try {
      state = JSON.parse(readFileSync(file, "utf8"));
    } catch (error) {
      if (error?.code !== "ENOENT") throw error;
    }
  }

  function countsFor(pollId) {
    const poll = polls[pollId];
    const counts = emptyCounts(poll);
    for (const option of poll.options) {
      const value = Number(state?.[pollId]?.[option]);
      if (Number.isSafeInteger(value) && value > 0) counts[option] = value;
    }
    return counts;
  }

  function persist() {
    if (!file) return;
    mkdirSync(dirname(file), { recursive: true });
    const temporary = `${file}.${process.pid}.tmp`;
    writeFileSync(temporary, `${JSON.stringify(state)}\n`, { mode: 0o600 });
    renameSync(temporary, file);
  }

  return {
    has(pollId) {
      return Object.hasOwn(polls, pollId);
    },
    isOption(pollId, option) {
      return this.has(pollId) && polls[pollId].options.includes(option);
    },
    path(pollId, locale) {
      return polls[pollId]?.paths?.[locale] ?? "/news/";
    },
    results(pollId) {
      const counts = countsFor(pollId);
      const total = Object.values(counts).reduce(
        (sum, value) => sum + value,
        0,
      );
      return { poll: pollId, counts, total };
    },
    vote(pollId, option) {
      const counts = countsFor(pollId);
      counts[option] += 1;
      state = { ...state, [pollId]: counts };
      persist();
      return this.results(pollId);
    },
  };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function pollHtml({ locale, results, message, backPath }) {
  const copy = pollMessages(locale);
  const rows = results
    ? Object.entries(results.counts)
        .map(([option, count]) => {
          const share = results.total
            ? Math.round((count / results.total) * 100)
            : 0;
          return `<li><span>${escapeHtml(copy.options[option] ?? option)}</span><span>${share} % · ${escapeHtml(copy.votes(count))}</span><i style="width:${share}%"></i></li>`;
        })
        .join("")
    : "";
  const title = results ? copy.title : message;
  return `<!doctype html>
<html lang="${locale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>${escapeHtml(title)} – Filius on iPad</title>
  <style>body{margin:0;background:#f4f1e8;color:#17203f;font:1.1rem/1.6 system-ui,sans-serif}main{width:min(42rem,calc(100% - 2rem));margin:10vh auto;padding:clamp(1.5rem,5vw,3rem);box-sizing:border-box;border:1px solid #d7d4ca;border-radius:1.5rem;background:#fff;box-shadow:0 1rem 3rem #17203f18}h1{font-size:clamp(2.2rem,7vw,4rem);line-height:1;margin:.2rem 0 1.2rem}ul{list-style:none;margin:1.5rem 0;padding:0;display:grid;gap:.8rem}li{position:relative;display:flex;justify-content:space-between;gap:1rem;padding:.7rem 1rem;border-radius:.8rem;background:#f4f1e8;overflow:hidden}li span{position:relative;z-index:1;font-weight:700}i{position:absolute;inset:0 auto 0 0;background:#e3101d22}a{display:inline-flex;margin-top:1rem;padding:.7rem 1rem;border-radius:999px;background:#17203f;color:#fff;font-weight:700;text-decoration:none}</style>
</head>
<body><main><p>Filius on iPad</p><h1>${escapeHtml(title)}</h1>${results ? `<p>${escapeHtml(copy.intro)}</p><ul>${rows}</ul>` : `<p>${escapeHtml(message)}</p>`}<a href="${escapeHtml(backPath)}">${escapeHtml(copy.back)}</a></main></body>
</html>`;
}

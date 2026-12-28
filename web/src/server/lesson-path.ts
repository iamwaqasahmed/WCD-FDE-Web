export function lessonIdFromRel(rel: string): string | null {
  const week = /^Week (\d\d)\/Day (\d\d)(?:\/|$)/.exec(rel);
  if (week) return `w${week[1]}-d${week[2]}`;
  const pack = /^data\/rel-w(\d)d(\d)(?:\/|$)/.exec(rel);
  if (pack) return `w0${pack[1]}-d0${pack[2]}`;
  return null;
}

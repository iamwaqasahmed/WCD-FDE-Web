export function packetPath(lessonId: string, file: string): string {
  const match = /^w(\d\d)-d(\d\d)$/.exec(lessonId);
  if (!match) return file;
  return `Week ${match[1]}/Day ${match[2]}/Student_Copy/packet/${file}`;
}

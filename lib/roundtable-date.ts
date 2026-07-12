function parseDateParts(date: string) {
  const parts = date.trim().split(/\s+/);
  if (parts.length >= 2) {
    return {
      month: parts[1].slice(0, 3).toUpperCase(),
      day: parts[0],
      label: `${parts[1]} ${parts[0]}`,
    };
  }

  return { month: "---", day: "--", label: date };
}

export { parseDateParts };

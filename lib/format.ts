export function formatDate(value: string) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString("fr-BE", {
    dateStyle: "long",
    timeZone: "UTC",
  });
}

export function formatDistance(value: number) {
  return `${value.toLocaleString("fr-BE")} km`;
}

// Année du pied de page : la reconstruction de chaque nuit la tient à jour.
export default () => new Intl.DateTimeFormat("en", { timeZone: "Africa/Casablanca", year: "numeric" }).format(new Date());

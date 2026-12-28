/**
 * Angaben für Impressum und Datenschutzerklärung. Hier eintragen, die Texte übernehmen sie automatisch.
 * Name: Vor- und Nachname ausgeschrieben. Anschrift: kein Postfach. Alles hier ist öffentlich sichtbar.
 */
export const OPERATOR = {
  name: 'Markus Kuester',
  street: 'Mellingburgredder 31',
  city: '90592 Schwarzenbruck',
  email: 'spile-siffer10@icloud.com',
};

export const isOperatorComplete = Object.values(OPERATOR).every(value => value.trim());

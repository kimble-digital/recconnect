// ───────────────────────────────────────────────────────────────────
// Adds three optional fields to "Third party event":
//   organiser  who is running it, shown on the card as "Hosted by ..."
//   format     In person or Online (Online shows the Online badge)
//   city       for in person events only, shown beside the pin
//
// Run once (the CLI shows the plan and asks before applying):
//   contentful space migration --space-id ufi217awi1jo --environment-id master migrations/2026-12-third-party-event-fields.cjs
// ───────────────────────────────────────────────────────────────────
module.exports = function (migration) {
  const event = migration.editContentType('thirdPartyEvent');

  event.createField('organiser').name('Organiser').type('Symbol');
  event
    .createField('format')
    .name('Format')
    .type('Symbol')
    .validations([{ in: ['In person', 'Online'] }]);
  event.createField('city').name('City').type('Symbol');

  event.moveField('organiser').afterField('title');
  event.moveField('format').afterField('organiser');
  event.moveField('city').afterField('format');

  event.changeFieldControl('organiser', 'builtin', 'singleLine', {
    helpText: 'The company running the event, for example SourceFlow.',
  });
  event.changeFieldControl('format', 'builtin', 'radio');
  event.changeFieldControl('city', 'builtin', 'singleLine', {
    helpText: 'In person events only, for example London. Leave empty for online events.',
  });
};

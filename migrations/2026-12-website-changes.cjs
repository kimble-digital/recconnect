// ───────────────────────────────────────────────────────────────────
// Contentful migration for the December 2026 website changes.
// (The "Third party event" content type is created separately by
// imports/step3-third-party-event-type.json, via contentful space import.)
//
// Does two things:
//   1. Adds an optional "Video URL" field to Supplier (YouTube or Vimeo
//      link). The profile shows a video only when this is filled in.
//   2. Renames the category "Back Office Support" to "Business Support".
//      The slug is left as it is.
//
// Run once (the CLI shows the plan and asks before applying):
//   contentful space migration --space-id ufi217awi1jo --environment-id master migrations/2026-12-website-changes.cjs
// ───────────────────────────────────────────────────────────────────
module.exports = function (migration) {
  // 1. Supplier video
  const supplier = migration.editContentType('supplier');
  supplier
    .createField('videoUrl')
    .name('Video URL')
    .type('Symbol')
    .validations([{ regexp: { pattern: '^https?://' } }]);
  supplier.changeFieldControl('videoUrl', 'builtin', 'urlEditor', {
    helpText: 'YouTube or Vimeo link. Leave empty for no video.',
  });

  // 2. Category rename
  migration.transformEntries({
    contentType: 'category',
    from: ['name'],
    to: ['name'],
    transformEntryForLocale: function (fromFields, locale) {
      const current = fromFields.name && fromFields.name[locale];
      if (current !== 'Back Office Support') return;
      return { name: 'Business Support' };
    },
    shouldPublish: 'preserve',
  });
};

export const meta = {
  name: "FieldMerge",
  area: "Forward deployed engineering",
  title: "Reconcile offline edits",
  description:
    "Compare a shared baseline with office and field updates before importing changes into a community directory.",
  fields: ["record", "field", "base", "office", "onsite"],
  example:
    "record,field,base,office,onsite\nLibrary,hours,9-5,9-6,9-5\nLibrary,entrance,North,East,East\nPool,hours,8-4,8-6,8-5\nPool,notes,Closed,Closed,\nHall,status,Open,Open,Open",
  guide:
    "Use one row per record and field. Include the original value in base. Empty cells represent deletion. To resolve a conflict, make both edits agree and analyze again.",
  method:
    "Three-way merge preserves identical edits, accepts one-sided updates and withholds incompatible edits for review. The result includes both proposals and a separate status. Duplicate record and field pairs are rejected.",
  limit:
    "Values are trimmed and compared as exact strings. A blank result with Conflict means unresolved. A blank result with Clear means a deletion. Review these before importing. No remote changes are made.",
  ext: "csv",
};

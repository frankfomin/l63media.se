/**
 * One-off: copies each project's old `media` list into `mediaByYear`, as a single year (the
 * project's own `year`, or the year it was created). The client can split it into more years in
 * the admin afterwards.
 *
 * Only adds data: the old `media` field is left untouched, so the site keeps working either way.
 * Projects that already have something in `mediaByYear` are skipped, so it's safe to run twice.
 *
 *   pnpm payload run scripts/copy-media-to-years.ts           # dry run: only prints the plan
 *   WRITE=1 pnpm payload run scripts/copy-media-to-years.ts   # actually saves
 *
 * An environment variable, not a --write flag: `payload run` doesn't pass extra arguments on
 */
import { getPayload } from 'payload'
import config from '../src/payload.config'

const write = process.env.WRITE === '1'

const payload = await getPayload({ config })
const { docs: projects } = await payload.find({
  collection: 'projects',
  pagination: false,
  depth: 0,
})

let copied = 0
for (const project of projects) {
  const rows = project.media ?? []
  if ((project.mediaByYear ?? []).length > 0) {
    console.log(`skip  ${project.slug}: already has media by year`)
    continue
  }
  if (rows.length === 0) {
    console.log(`skip  ${project.slug}: no media`)
    continue
  }

  const year = project.year?.trim() || String(new Date(project.createdAt).getFullYear())
  console.log(`${write ? 'copy' : 'would copy'}  ${project.slug}: ${rows.length} items -> ${year}`)
  copied++

  if (write) {
    await payload.update({
      collection: 'projects',
      id: project.id,
      // New rows: leave out the old row ids, Payload makes new ones
      data: { mediaByYear: [{ year, media: rows.map(({ media }) => ({ media })) }] },
      depth: 0,
    })
  }
}

console.log(
  write
    ? `\nDone: ${copied} projects copied.`
    : `\nDry run: ${copied} projects would be copied. Run again with WRITE=1 to save.`,
)
process.exit(0)

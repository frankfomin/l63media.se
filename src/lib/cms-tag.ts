// The cache tag on all cached Payload content (src/lib/cms.ts), cleared by src/hooks/revalidateCms.ts.
// Its own file because the hook is part of the Payload config, and cms.ts imports that config
export const CMS_TAG = 'cms'

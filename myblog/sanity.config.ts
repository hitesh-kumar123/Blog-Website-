import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {documentInternationalization} from '@sanity/document-internationalization'

export default defineConfig({
  name: 'default',
  title: 'MyBlog',

  projectId: 'yortnlki',
  dataset: 'production',

  plugins: [
    structureTool(),
    visionTool(),
    documentInternationalization({
      supportedLanguages: [
        {id: 'en', title: 'English'},
        {id: 'hi', title: 'Hindi'},
        {id: 'de', title: 'German'},
        {id: 'es', title: 'Spanish'}
      ],
      schemaTypes: ['post'],
    })
  ],

  schema: {
    types: schemaTypes,
  },
})

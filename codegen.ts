import type { CodegenConfig } from '@graphql-codegen/cli'

const config: CodegenConfig = {
  schema: 'https://api.lumosapp.net/graphql',
  documents: ['src/**/*.{ts,tsx}', '!src/shared/api/graphql/generated/**'],
  generates: {
    'src/shared/api/graphql/generated/': {
      preset: 'client',
      config: {
        useTypeImports: true,
      },
    },
  },
}

export default config

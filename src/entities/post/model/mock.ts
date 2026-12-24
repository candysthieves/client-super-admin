// Temporary mock data for PostCard until the backend provides `query posts`.
// Remove after the GraphQL query is connected.
import type { Post, PostFile } from './types'

const MOCK_IMAGE_SIZE = 600

const createMockImage = (seed: string): PostFile => ({
  fileId: `mock-file-${seed}`,
  url: `https://picsum.photos/seed/${seed}/${MOCK_IMAGE_SIZE}/${MOCK_IMAGE_SIZE}`,
  width: MOCK_IMAGE_SIZE,
  height: MOCK_IMAGE_SIZE,
})

const LONG_DESCRIPTION =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut ' +
  'labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco ' +
  'laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in ' +
  'voluptate velit esse cillum dolore eu fugiat nulla pariatur.'

export const MOCK_POSTS: Post[] = [
  {
    id: 'mock-post-1',
    description: 'Weekend in the mountains',
    createdAt: '2026-12-18T10:00:00.000Z',
    updatedAt: '2026-12-18T10:00:00.000Z',
    userId: 1,
    images: [createMockImage('1'), createMockImage('2'), createMockImage('3')],
    preview: createMockImage('1'),
  },
  {
    id: 'mock-post-2',
    description: LONG_DESCRIPTION,
    createdAt: '2026-12-17T18:30:00.000Z',
    updatedAt: '2026-12-17T18:30:00.000Z',
    userId: 2,
    images: [createMockImage('4')],
    preview: createMockImage('4'),
  },
  {
    id: 'mock-post-3',
    description: 'Post without images',
    createdAt: '2026-12-15T08:15:00.000Z',
    updatedAt: '2026-12-15T08:15:00.000Z',
    userId: 3,
    images: [createMockImage('4')],
    preview: createMockImage('4'),
  },
  {
    id: 'mock-post-4',
    description: 'Second image is still processing',
    createdAt: '2026-12-10T12:00:00.000Z',
    updatedAt: '2026-12-10T12:00:00.000Z',
    userId: 1,
    images: [createMockImage('5'), null],
    preview: createMockImage('5'),
  },
  {
    id: 'mock-post-5',
    description: '',
    createdAt: '2026-11-01T09:00:00.000Z',
    updatedAt: '2026-11-01T09:00:00.000Z',
    userId: 4,
    images: [createMockImage('6'), createMockImage('7')],
    preview: createMockImage('6'),
  },
  {
    id: 'mock-post-6',
    description: 'Second image is still processing',
    createdAt: '2026-12-10T12:00:00.000Z',
    updatedAt: '2026-12-10T12:00:00.000Z',
    userId: 1,
    images: [createMockImage('5'), null],
    preview: createMockImage('5'),
  },
  {
    id: 'mock-post-7',
    description: 'Second image is still processing',
    createdAt: '2026-12-10T12:00:00.000Z',
    updatedAt: '2026-12-10T12:00:00.000Z',
    userId: 1,
    images: [createMockImage('5'), null],
    preview: createMockImage('5'),
  },
  {
    id: 'mock-post-8',
    description: 'Second image is still processing',
    createdAt: '2026-12-10T12:00:00.000Z',
    updatedAt: '2026-12-10T12:00:00.000Z',
    userId: 1,
    images: [createMockImage('5'), null],
    preview: createMockImage('5'),
  },
  {
    id: 'mock-post-9',
    description: 'Second image is still processing',
    createdAt: '2026-12-10T12:00:00.000Z',
    updatedAt: '2026-12-10T12:00:00.000Z',
    userId: 1,
    images: [createMockImage('5'), null],
    preview: createMockImage('5'),
  },
  {
    id: 'mock-post-10',
    description: 'Second image is still processing',
    createdAt: '2026-12-10T12:00:00.000Z',
    updatedAt: '2026-12-10T12:00:00.000Z',
    userId: 1,
    images: [createMockImage('5'), null],
    preview: createMockImage('5'),
  },
]

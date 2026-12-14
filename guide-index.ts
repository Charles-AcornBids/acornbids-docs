import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {DEFAULT_PARSE_FRONT_MATTER} from '@docusaurus/utils';
import type {LoadContext, Plugin} from '@docusaurus/types';
import {imageSizeFromFile} from 'image-size/fromFile';
import {topics, type GuideIndex} from './src/library';

// Build the small help index locally. Queries never leave the browser.
export default function guideIndex({siteDir}: LoadContext): Plugin {
  const dir = join(siteDir, 'docs');
  const images = join(siteDir, 'static', 'img', 'walkthrough');
  return {
    name: 'guide-index',
    getPathsToWatch: () => [join(dir, '*.mdx'), join(images, '*')],
    async loadContent(): Promise<GuideIndex> {
      const files = new Set<string>();
      const guides = await Promise.all(
        topics
          .flatMap((t) => [...t.items])
          .map(async (id) => {
            const filePath = join(dir, id + '.mdx');
            const fileContent = await readFile(filePath, 'utf8');
            const {frontMatter, content} = await DEFAULT_PARSE_FRONT_MATTER({
              filePath,
              fileContent,
            });
            const {title, description} = frontMatter;
            if (
              typeof title !== 'string' ||
              typeof description !== 'string' ||
              id !== frontMatter.id
            ) {
              throw new Error('Check the id, title and description of ' + filePath);
            }
            for (const [, file] of content.matchAll(/<Picture\s+file="([^"]+)"/g)) {
              files.add(file);
            }
            const body = content
              .replace(/^import .+$/gm, '')
              .replace(/<CopyQuestion[^>]*text="([^"]+)"[^>]*>/g, '$1')
              .replace(/\]\([^)]+\)|<[^>]+>|\{#[^}]+\}/g, ' ')
              .replace(/[^a-z0-9]+/gi, ' ')
              .toLowerCase()
              .trim();
            return {id, title, description, body};
          }),
      );
      // Reserve space for lazy-loaded images and fail the build on a missing file.
      const pictures: GuideIndex['pictures'] = {};
      for (const file of files) {
        const {width, height} = await imageSizeFromFile(join(images, file));
        pictures[file] = {width, height};
      }
      return {guides, pictures};
    },
    async contentLoaded({content, actions}) {
      actions.setGlobalData(content as GuideIndex);
    },
  };
}

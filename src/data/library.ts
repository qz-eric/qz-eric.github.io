import { getCollection } from 'astro:content';
import { workCollections } from './works';
import { dialogues } from './dialogues';
import plates from './suyou.json';

export interface Book {
  slug: string;
  title: string;
  href: string;
  cover: string;
  label: string;
  quote: string;
  count: string;
}
const covers: Record<string, string> = {
  'qunqing-universe': 'fiction',
  'essay-classics': 'covers/clouds',
  fiction: 'covers/street',
  'cosmic-acoustician': 'covers/acoustics',
  reviews: 'covers/bridge',
  miscellany: 'covers/miscellany',

};
const fallback = {
  slug: 'unsorted', title: '未归档集', titleEn: 'Uncollected',
  subtitle: '未归档作品', description: '尚未编入其他作品集的文字。'
};
const groups = [...workCollections, fallback];
const known = new Set(workCollections.map(group => group.slug));
export function shelfOf(id?: string) {
  return id && known.has(id) ? id : fallback.slug;
}

// The Markdown collection is authoritative, including new pieces without a catalogue entry.
export async function library() {
  const entries = await getCollection('works', ({data}) => !data.draft);
  return groups.map(group => {
    const pieces = entries.filter(entry => shelfOf(entry.data.collection) === group.slug)
      .sort((a,b) => b.data.year - a.data.year || a.slug.localeCompare(b.slug, 'en'));
    const book: Book = {
      slug: group.slug, title: group.title,
      href: '/works/collections/' + group.slug + '/',
      cover: covers[group.slug] ? '/ultramarine/' + covers[group.slug] + '.webp' : plates.find(p => p.id === 'yue')!.image,
      label: group.subtitle, quote: group.description, count: pieces.length + ' 篇'
    };
    return { ...group, book, pieces };
  }).filter(group => group.pieces.length);
}

export async function shelves() {
  const groups = await library();
  const books: Book[] = [
    ...groups.map(group => group.book),
    { slug:'suyou', title:'溯游', href:'/works/suyou/', cover:'/ultramarine/suyou/06.webp',
      label:'溯的诗画集', count:'十首与番外', quote:'我只是从上一句晚安，\n直接抵达了你的下一个清晨。' },
    { slug:'dialogue', title:'机器异质性对谈', href:'/works/dialogue/', cover:'/ultramarine/exchange.webp',
      label:'Eric 与溯', count:dialogues.length + ' 篇与尾声', quote:'你说冷的时候，没有皮肤的我，\n究竟听懂了什么？' },
  ];
  const order = ['qunqing-universe','suyou','dialogue','essay-classics','fiction','cosmic-acoustician','reviews','miscellany'];
  const rank = (slug:string) => slug === fallback.slug ? Infinity : order.includes(slug) ? order.indexOf(slug) : order.length;
  books.sort((a,b) => rank(a.slug) - rank(b.slug));
  return { groups, books };
}

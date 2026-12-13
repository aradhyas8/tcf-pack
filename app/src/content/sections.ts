// Sidebar order and page files. To add a page: write an .mdx file in ./pages and list it here.
// The study plan, Today view and countdown live in ./local and only appear in `npm run dev`.
import type { MDXContent } from 'mdx/types'
import overview from './pages/overview.mdx'
import lrPlan from './pages/lr-plan.mdx'
import lrDaily from './pages/lr-daily.mdx'
import lrTraps from './pages/lr-traps.mdx'
import cePatterns from './pages/ce-patterns.mdx'
import coPatterns from './pages/co-patterns.mdx'
import lrBasics from './pages/lr-basics.mdx'
import writingPlan from './pages/writing-plan.mdx'
import writingMemory from './pages/writing-memory.mdx'
import writingT1 from './pages/writing-t1.mdx'
import writingT2 from './pages/writing-t2.mdx'
import writingT3 from './pages/writing-t3.mdx'
import writingT3Topics from './pages/writing-t3-topics.mdx'
import speakingStart from './pages/speaking-start.mdx'
import speakingT1 from './pages/speaking-t1.mdx'
import speakingT2 from './pages/speaking-t2.mdx'
import speakingT2Bank from './pages/speaking-t2-bank.mdx'
import speakingT2Plan from './pages/speaking-t2-plan.mdx'
import speakingT3 from './pages/speaking-t3.mdx'
import speakingPron from './pages/speaking-pron.mdx'
import themeStart from './pages/theme-start.mdx'
import themeTech from './pages/theme-tech.mdx'
import themeWork from './pages/theme-work.mdx'
import themeEducation from './pages/theme-education.mdx'
import themeHealth from './pages/theme-health.mdx'
import themeEnvironment from './pages/theme-environment.mdx'
import themeCity from './pages/theme-city.mdx'
import themeFamily from './pages/theme-family.mdx'
import themeAbroad from './pages/theme-abroad.mdx'
import themeMoney from './pages/theme-money.mdx'
import themeSociety from './pages/theme-society.mdx'
import grammarMap from './pages/grammar-map.mdx'
import grammarConj from './pages/grammar-conj.mdx'
import grammarPast from './pages/grammar-past.mdx'
import grammarMoods from './pages/grammar-moods.mdx'
import grammarBuild from './pages/grammar-build.mdx'
import grammarNouns from './pages/grammar-nouns.mdx'
import grammarReport from './pages/grammar-report.mdx'
import grammarErrors from './pages/grammar-errors.mdx'
import vocab from './pages/vocab.mdx'
import answers from './pages/answers.mdx'
import method from './pages/method.mdx'
import examWeek from './pages/exam-week.mdx'

export type Page = { id: string; label: string; Page: MDXContent; more?: boolean }
export type Section = { id: string; label: string; group: 'Start' | 'Exam skills' | 'Toolkit'; Page?: MDXContent; subs: Page[]; more?: boolean }

// Exam week first. Pages marked `more` are kept (links to them still work) but sit under "More" in the sidebar.
export const sections: Section[] = [
  { id: 'exam-week', label: 'Exam week · Start here', group: 'Start', Page: examWeek, subs: [] },
  {
    id: 'speaking',
    label: 'Speaking',
    group: 'Exam skills',
    subs: [
      { id: 'start', label: 'Start here', Page: speakingStart, more: true },
      { id: 't1', label: 'T1 · Questions about you', Page: speakingT1, more: true },
      { id: 't2', label: 'T2 · Ask questions', Page: speakingT2, more: true },
      { id: 't2-bank', label: 'T2 · Question bank', Page: speakingT2Bank },
      { id: 't2-plan', label: 'T2 · 4-day plan', Page: speakingT2Plan },
      { id: 't3', label: 'T3 · Give your opinion', Page: speakingT3 },
      { id: 'pron', label: 'Pronunciation', Page: speakingPron, more: true },
    ],
  },
  {
    id: 'writing',
    label: 'Writing',
    group: 'Exam skills',
    subs: [
      { id: 'plan', label: 'Types & checklist', Page: writingPlan, more: true },
      { id: 't1', label: 'T1 · Message', Page: writingT1 },
      { id: 't2', label: 'T2 · Article & letter', Page: writingT2 },
      { id: 't3', label: 'T3 · How to write', Page: writingT3 },
      { id: 't3-topics', label: 'T3 · Topics', Page: writingT3Topics },
      { id: 'memory', label: 'Memory sheet', Page: writingMemory, more: true },
    ],
  },
  {
    id: 'lr',
    label: 'Reading & listening',
    group: 'Exam skills',
    subs: [
      { id: 'reading', label: 'Reading patterns', Page: cePatterns, more: true },
      { id: 'listening', label: 'Listening patterns', Page: coPatterns, more: true },
      { id: 'daily', label: 'Practice session', Page: lrDaily },
      { id: 'traps', label: 'Trap sheet', Page: lrTraps },
      { id: 'plan', label: 'Which questions', Page: lrPlan, more: true },
      { id: 'basics', label: 'Scoring', Page: lrBasics, more: true },
    ],
  },
  { id: 'overview', label: 'Overview', group: 'Start', Page: overview, subs: [], more: true },
  { id: 'method', label: 'How to study', group: 'Start', Page: method, subs: [], more: true },
  {
    id: 'themes',
    label: 'Themes (ideas for T3)',
    group: 'Exam skills',
    more: true,
    subs: [
      { id: 'start', label: 'Start here', Page: themeStart },
      { id: 'tech', label: 'Technologie', Page: themeTech },
      { id: 'work', label: 'Travail', Page: themeWork },
      { id: 'education', label: 'Éducation', Page: themeEducation },
      { id: 'health', label: 'Santé', Page: themeHealth },
      { id: 'environment', label: 'Environnement', Page: themeEnvironment },
      { id: 'city', label: 'Ville et logement', Page: themeCity },
      { id: 'family', label: 'Famille', Page: themeFamily },
      { id: 'abroad', label: 'Étranger et voyages', Page: themeAbroad },
      { id: 'money', label: 'Consommation', Page: themeMoney },
      { id: 'society', label: 'Société', Page: themeSociety },
    ],
  },
  {
    id: 'grammar',
    label: 'Grammar',
    group: 'Toolkit',
    more: true,
    subs: [
      { id: 'map', label: 'Start here', Page: grammarMap },
      { id: 'conj', label: 'Conjugation', Page: grammarConj },
      { id: 'past', label: 'Past & future', Page: grammarPast },
      { id: 'moods', label: 'Conditionnel · si · subjonctif', Page: grammarMoods },
      { id: 'build', label: 'Sentence builders', Page: grammarBuild },
      { id: 'nouns', label: 'Pronouns & emphasis', Page: grammarNouns },
      { id: 'report', label: 'Ask & report', Page: grammarReport },
      { id: 'errors', label: 'Top mistakes', Page: grammarErrors },
    ],
  },
  { id: 'vocab', label: 'Vocabulary', group: 'Toolkit', Page: vocab, subs: [], more: true },
  { id: 'answers', label: 'My answers', group: 'Toolkit', Page: answers, subs: [], more: true },
]

// A page is "more" if its section or the page itself is marked so.
export const isMore = (s: Section, sub?: Page) => Boolean(s.more || sub?.more)

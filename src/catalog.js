import { PanelsTopLeft, ChartNoAxesCombined, Workflow, PenTool } from 'lucide-react';
import { SERVICE_DETAILS, CASE_STUDIES, INSIGHTS_ARTICLES } from './data/pagesContent';
import crm from './assets/services/crm.webp';
import saas from './assets/services/saas.webp';
import ai from './assets/services/ai-agents.webp';
import design from './assets/services/graphic-design.webp';

const media = {
  crm: { image: crm, Icon: ChartNoAxesCombined, goal: 'Manage my clients in one place' },
  saas: { image: saas, Icon: PanelsTopLeft, goal: 'Build a website or client portal' },
  'ai-agents': { image: ai, Icon: Workflow, goal: 'Automate lead follow-up and reporting' },
  'graphic-design': { image: design, Icon: PenTool, goal: 'Give my brand a consistent look' },
};

export const asset = path => import.meta.env.BASE_URL + path.replace(/^\/+/, '');
export const services = SERVICE_DETAILS.map(service => ({ ...service, ...media[service.id] }));
export const projects = CASE_STUDIES.map(study => ({ ...study, image: asset('images/work/' + study.id + '.webp') }));
export const articles = INSIGHTS_ARTICLES.map((article, index) => ({
  ...article,
  image: asset('images/insight-' + index + '.webp'),
  exampleImage: media[article.topic].image,
}));
export const email = 'hello@zytic.studio';
export const calendar = 'sohail-shabbir-mnrcua/30min';
export const navigation = [
  ['/about', 'Who we are'], ['/services', 'What we do'], ['/work', 'Our work'], ['/insights', 'Insights'],
];

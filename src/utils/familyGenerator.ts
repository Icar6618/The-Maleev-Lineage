import type { FamilyData, Person } from '../types/family';
import { synchronizeRelations } from './storage';

export type FamilyPatternId = 'compact' | 'classic' | 'dynasty' | 'custom';

export interface FamilyGeneratorConfig {
  familyName: string;
  motto?: string;
  theme: 'night' | 'day';
  generations: 2 | 3 | 4 | 5;
  patternId: FamilyPatternId;
  siblingsCount: number;        // 0..4
  paternalUnclesCount: number;  // 0..3
  maternalUnclesCount: number;  // 0..3
  includeSpouse: boolean;
  childrenCount: number;        // used when generations === 5 (1..3)
}

export interface FamilyPatternPreset {
  id: FamilyPatternId;
  name: string;
  subtitle: string;
  badge: string;
  description: string;
  siblingsCount: number;
  paternalUnclesCount: number;
  maternalUnclesCount: number;
  includeSpouse: boolean;
  childrenCount: number;
}

export const FAMILY_PATTERN_PRESETS: FamilyPatternPreset[] = [
  {
    id: 'compact',
    name: 'Камерна сім’я',
    subtitle: 'Пряма лінія роду',
    badge: 'Мінімум',
    description: 'Лише прямі предки без бічних гілок: ви, батьки, дідусі/бабусі та пращури.',
    siblingsCount: 0,
    paternalUnclesCount: 0,
    maternalUnclesCount: 0,
    includeSpouse: false,
    childrenCount: 1,
  },
  {
    id: 'classic',
    name: 'Класичний рід',
    subtitle: 'Збалансована структура',
    badge: 'Популярний',
    description: 'Пряма лінія, брат або сестра, а також дядьки й тітки по лінії батька та матері.',
    siblingsCount: 1,
    paternalUnclesCount: 2,
    maternalUnclesCount: 2,
    includeSpouse: false,
    childrenCount: 2,
  },
  {
    id: 'dynasty',
    name: 'Велика династія',
    subtitle: 'Розгалужене дерево',
    badge: 'Максимум',
    description: 'Велика родина з кількома братами/сестрами, парою та широким колом дядьків і тіток.',
    siblingsCount: 2,
    paternalUnclesCount: 3,
    maternalUnclesCount: 3,
    includeSpouse: true,
    childrenCount: 2,
  },
  {
    id: 'custom',
    name: 'Власний патерн',
    subtitle: 'Точне налаштування',
    badge: 'Гнучкий',
    description: 'Вкажіть точну кількість братів, сестер, дядьків та тіток під вашу сім’ю.',
    siblingsCount: 1,
    paternalUnclesCount: 1,
    maternalUnclesCount: 1,
    includeSpouse: false,
    childrenCount: 1,
  },
];

export function estimateRelativesCount(config: FamilyGeneratorConfig): number {
  const { generations, siblingsCount, paternalUnclesCount, maternalUnclesCount, includeSpouse, childrenCount } = config;
  let total = 1; // "Я"
  total += siblingsCount;
  if (includeSpouse) total += 1;

  // Parents (always present for >= 2 generations)
  if (generations >= 2) {
    total += 2; // Father + Mother
    total += paternalUnclesCount + maternalUnclesCount;
  }
  // Grandparents (>= 3 generations)
  if (generations >= 3) {
    total += 4;
  }
  // Great-grandparents (>= 4 generations)
  if (generations >= 4) {
    total += 8;
  }
  // Children (5 generations)
  if (generations === 5) {
    total += Math.max(1, childrenCount);
  }
  return total;
}

export function generateFamilyFromConfig(config: FamilyGeneratorConfig): FamilyData {
  const cleanName = config.familyName.trim() || 'Наша Сім’я';
  const title = cleanName.toLowerCase().startsWith('родовід') || cleanName.toLowerCase().startsWith('сім')
    ? cleanName
    : `Родовід ${cleanName}`;

  const persons: Person[] = [];
  const gens = config.generations;

  // Map logical layers to 1-based generation numbers (1 = oldest/bottom, max = youngest/top)
  // If gens === 2: Parents = 1, Me = 2
  // If gens === 3: Grandparents = 1, Parents = 2, Me = 3
  // If gens === 4: Great-grandparents = 1, Grandparents = 2, Parents = 3, Me = 4
  // If gens === 5: Great-grandparents = 1, Grandparents = 2, Parents = 3, Me = 4, Children = 5
  const hasGreatGrandparents = gens >= 4;
  const hasGrandparents = gens >= 3;
  const hasChildren = gens === 5;

  const genGreatGP = hasGreatGrandparents ? 1 : 0;
  const genGP = hasGreatGrandparents ? 2 : hasGrandparents ? 1 : 0;
  const genParents = hasGreatGrandparents ? 3 : hasGrandparents ? 2 : 1;
  const genMe = genParents + 1;
  const genChildren = hasChildren ? genMe + 1 : 0;

  // 1. Great-Grandparents (8 persons)
  if (hasGreatGrandparents) {
    const ggpDefs = [
      { id: 'p-pat-gf-father', spouse: 'p-pat-gf-mother', child: 'p-paternal-grandfather', role: 'Прадідусь (батько дідуся по батькові)', gender: 'male' as const, branch: 'Лінія батька', tag: 'Прадідусь' },
      { id: 'p-pat-gf-mother', spouse: 'p-pat-gf-father', child: 'p-paternal-grandfather', role: 'Прабабуся (мати дідуся по батькові)', gender: 'female' as const, branch: 'Лінія батька', tag: 'Прабабуся' },
      { id: 'p-pat-gm-father', spouse: 'p-pat-gm-mother', child: 'p-paternal-grandmother', role: 'Прадідусь (батько бабусі по батькові)', gender: 'male' as const, branch: 'Лінія батька', tag: 'Прадідусь' },
      { id: 'p-pat-gm-mother', spouse: 'p-pat-gm-father', child: 'p-paternal-grandmother', role: 'Прабабуся (мати бабусі по батькові)', gender: 'female' as const, branch: 'Лінія батька', tag: 'Прабабуся' },
      { id: 'p-mat-gf-father', spouse: 'p-mat-gf-mother', child: 'p-maternal-grandfather', role: 'Прадідусь (батько дідуся по матері)', gender: 'male' as const, branch: 'Лінія матері', tag: 'Прадідусь' },
      { id: 'p-mat-gf-mother', spouse: 'p-mat-gf-father', child: 'p-maternal-grandfather', role: 'Прабабуся (мати дідуся по матері)', gender: 'female' as const, branch: 'Лінія матері', tag: 'Прабабуся' },
      { id: 'p-mat-gm-father', spouse: 'p-mat-gm-mother', child: 'p-maternal-grandmother', role: 'Прадідусь (батько бабусі по матері)', gender: 'male' as const, branch: 'Лінія матері', tag: 'Прадідусь' },
      { id: 'p-mat-gm-mother', spouse: 'p-mat-gm-father', child: 'p-maternal-grandmother', role: 'Прабабуся (мати бабусі по матері)', gender: 'female' as const, branch: 'Лінія матері', tag: 'Прабабуся' },
    ];

    ggpDefs.forEach((d) => {
      persons.push({
        id: d.id,
        roleLabel: d.role,
        firstName: '',
        lastName: '',
        gender: d.gender,
        isLiving: false,
        generation: genGreatGP,
        branch: d.branch,
        spouseIds: [d.spouse],
        childrenIds: [d.child],
        tags: [d.tag, d.branch],
      });
    });
  }

  // 2. Grandparents (4 persons)
  const patUnclesIds: string[] = [];
  for (let i = 1; i <= config.paternalUnclesCount; i++) {
    patUnclesIds.push(`p-pat-uncle-${i}`);
  }
  const matUnclesIds: string[] = [];
  for (let i = 1; i <= config.maternalUnclesCount; i++) {
    matUnclesIds.push(`p-mat-uncle-${i}`);
  }

  if (hasGrandparents) {
    persons.push(
      {
        id: 'p-paternal-grandfather',
        roleLabel: 'Дідусь (по батькові)',
        firstName: '',
        lastName: '',
        gender: 'male',
        isLiving: false,
        generation: genGP,
        branch: 'Лінія батька',
        fatherId: hasGreatGrandparents ? 'p-pat-gf-father' : undefined,
        motherId: hasGreatGrandparents ? 'p-pat-gf-mother' : undefined,
        spouseIds: ['p-paternal-grandmother'],
        childrenIds: ['p-father', ...patUnclesIds],
        tags: ['Дідусь', 'Лінія батька'],
      },
      {
        id: 'p-paternal-grandmother',
        roleLabel: 'Бабуся (по батькові)',
        firstName: '',
        lastName: '',
        gender: 'female',
        isLiving: false,
        generation: genGP,
        branch: 'Лінія батька',
        fatherId: hasGreatGrandparents ? 'p-pat-gm-father' : undefined,
        motherId: hasGreatGrandparents ? 'p-pat-gm-mother' : undefined,
        spouseIds: ['p-paternal-grandfather'],
        childrenIds: ['p-father', ...patUnclesIds],
        tags: ['Бабуся', 'Лінія батька'],
      },
      {
        id: 'p-maternal-grandfather',
        roleLabel: 'Дідусь (по матері)',
        firstName: '',
        lastName: '',
        gender: 'male',
        isLiving: false,
        generation: genGP,
        branch: 'Лінія матері',
        fatherId: hasGreatGrandparents ? 'p-mat-gf-father' : undefined,
        motherId: hasGreatGrandparents ? 'p-mat-gf-mother' : undefined,
        spouseIds: ['p-maternal-grandmother'],
        childrenIds: ['p-mother', ...matUnclesIds],
        tags: ['Дідусь', 'Лінія матері'],
      },
      {
        id: 'p-maternal-grandmother',
        roleLabel: 'Бабуся (по матері)',
        firstName: '',
        lastName: '',
        gender: 'female',
        isLiving: false,
        generation: genGP,
        branch: 'Лінія матері',
        fatherId: hasGreatGrandparents ? 'p-mat-gm-father' : undefined,
        motherId: hasGreatGrandparents ? 'p-mat-gm-mother' : undefined,
        spouseIds: ['p-maternal-grandfather'],
        childrenIds: ['p-mother', ...matUnclesIds],
        tags: ['Бабуся', 'Лінія матері'],
      }
    );
  }

  // 3. Parents + Uncles/Aunts
  const siblingIds: string[] = [];
  for (let i = 1; i <= config.siblingsCount; i++) {
    siblingIds.push(`p-sibling-${i}`);
  }

  // Paternal uncles/aunts
  patUnclesIds.forEach((id, idx) => {
    const isFemale = idx % 2 === 0;
    persons.push({
      id,
      roleLabel: isFemale ? 'Сестра тата (Тітка)' : 'Брат тата (Дядько)',
      firstName: '',
      lastName: '',
      gender: isFemale ? 'female' : 'male',
      isLiving: true,
      generation: genParents,
      branch: 'Лінія батька',
      fatherId: hasGrandparents ? 'p-paternal-grandfather' : undefined,
      motherId: hasGrandparents ? 'p-paternal-grandmother' : undefined,
      tags: [isFemale ? 'Тітка' : 'Дядько', 'Лінія батька'],
    });
  });

  // Father & Mother
  persons.push(
    {
      id: 'p-father',
      roleLabel: 'Батько',
      firstName: '',
      lastName: '',
      gender: 'male',
      isLiving: true,
      generation: genParents,
      branch: 'Лінія батька',
      fatherId: hasGrandparents ? 'p-paternal-grandfather' : undefined,
      motherId: hasGrandparents ? 'p-paternal-grandmother' : undefined,
      spouseIds: ['p-mother'],
      childrenIds: ['p-me', ...siblingIds],
      tags: ['Батько'],
    },
    {
      id: 'p-mother',
      roleLabel: 'Мати (Мама)',
      firstName: '',
      lastName: '',
      gender: 'female',
      isLiving: true,
      generation: genParents,
      branch: 'Лінія матері',
      fatherId: hasGrandparents ? 'p-maternal-grandfather' : undefined,
      motherId: hasGrandparents ? 'p-maternal-grandmother' : undefined,
      spouseIds: ['p-father'],
      childrenIds: ['p-me', ...siblingIds],
      tags: ['Мати'],
    }
  );

  // Maternal uncles/aunts
  matUnclesIds.forEach((id, idx) => {
    const isFemale = idx % 2 === 0;
    persons.push({
      id,
      roleLabel: isFemale ? 'Сестра мами (Тітка)' : 'Брат мами (Дядько)',
      firstName: '',
      lastName: '',
      gender: isFemale ? 'female' : 'male',
      isLiving: true,
      generation: genParents,
      branch: 'Лінія матері',
      fatherId: hasGrandparents ? 'p-maternal-grandfather' : undefined,
      motherId: hasGrandparents ? 'p-maternal-grandmother' : undefined,
      tags: [isFemale ? 'Тітка' : 'Дядько', 'Лінія матері'],
    });
  });

  // 4. Me + Spouse + Siblings
  const childrenIds: string[] = [];
  if (hasChildren) {
    const count = Math.max(1, config.childrenCount);
    for (let i = 1; i <= count; i++) {
      childrenIds.push(`p-child-${i}`);
    }
  }

  persons.push({
    id: 'p-me',
    roleLabel: 'Я (Засновник літопису)',
    firstName: '',
    lastName: cleanName,
    gender: 'male',
    isLiving: true,
    generation: genMe,
    branch: 'Я',
    fatherId: 'p-father',
    motherId: 'p-mother',
    spouseIds: config.includeSpouse ? ['p-spouse'] : [],
    childrenIds,
    tags: ['Я'],
  });

  if (config.includeSpouse) {
    persons.push({
      id: 'p-spouse',
      roleLabel: 'Дружина / Чоловік',
      firstName: '',
      lastName: '',
      gender: 'female',
      isLiving: true,
      generation: genMe,
      branch: 'Я',
      spouseIds: ['p-me'],
      childrenIds,
      tags: ['Пара'],
    });
  }

  siblingIds.forEach((id, idx) => {
    const isFemale = idx % 2 === 0;
    persons.push({
      id,
      roleLabel: isFemale ? 'Сестра' : 'Брат',
      firstName: '',
      lastName: '',
      gender: isFemale ? 'female' : 'male',
      isLiving: true,
      generation: genMe,
      branch: 'Я',
      fatherId: 'p-father',
      motherId: 'p-mother',
      tags: [isFemale ? 'Сестра' : 'Брат'],
    });
  });

  // 5. Children (if 5 generations)
  if (hasChildren) {
    childrenIds.forEach((id, idx) => {
      const isFemale = idx % 2 === 1;
      persons.push({
        id,
        roleLabel: isFemale ? 'Донька' : 'Син',
        firstName: '',
        lastName: cleanName,
        gender: isFemale ? 'female' : 'male',
        isLiving: true,
        generation: genChildren,
        branch: 'Нащадки',
        fatherId: 'p-me',
        motherId: config.includeSpouse ? 'p-spouse' : undefined,
        tags: ['Нащадок'],
      });
    });
  }

  return {
    title,
    description: config.motto?.trim()
      ? `${config.motto.trim()} • ${gens} поколінь (${persons.length} осіб)`
      : `Цифровий родовід на ${gens} поколінь (${persons.length} родичів). Натисніть на будь-яку картку, щоб заповнити дані.`,
    lastUpdated: new Date().toISOString().split('T')[0],
    persons: synchronizeRelations(persons),
  };
}

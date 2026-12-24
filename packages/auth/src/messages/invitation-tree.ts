import type { Messages } from '../locale';

/** Every text of `InvitationTree`. Counts come as numbers, for the plural, and as written in the locale. */
export interface InvitationTreeCopy {
  label: string;
  find: string;
  matches: (count: string, total: string, totalNumber: number) => string;
  level: (level: string) => string;
  invited: (direct: string, directNumber: number) => string;
  referrals: (total: string, totalNumber: number) => string;
}

export const invitationTreeMessages: Messages<InvitationTreeCopy> = {
  en: {
    label: 'Invitation tree',
    find: 'Find a member',
    matches: (count, total) => `${count} of ${total} members`,
    level: (level) => `Level ${level}`,
    invited: (direct) => `${direct} invited directly`,
    referrals: (total) => `${total} total referrals`,
  },
  es: {
    label: 'Árbol de invitaciones',
    find: 'Buscar un miembro',
    matches: (count, total, totalNumber) => `${count} de ${total} ${totalNumber === 1 ? 'miembro' : 'miembros'}`,
    level: (level) => `Nivel ${level}`,
    invited: (direct, directNumber) => `${direct} ${directNumber === 1 ? 'persona invitada directamente' : 'personas invitadas directamente'}`,
    referrals: (total, totalNumber) => `${total} ${totalNumber === 1 ? 'invitación' : 'invitaciones'} en total`,
  },
  fr: {
    label: 'Arbre des invitations',
    find: 'Rechercher un membre',
    matches: (count, total, totalNumber) => `${count} sur ${total} ${totalNumber < 2 ? 'membre' : 'membres'}`,
    level: (level) => `Niveau ${level}`,
    invited: (direct, directNumber) => `${direct} ${directNumber < 2 ? 'personne invitée directement' : 'personnes invitées directement'}`,
    referrals: (total, totalNumber) => `${total} ${totalNumber < 2 ? 'invitation' : 'invitations'} au total`,
  },
  'zh-Hans': {
    label: '邀请关系树',
    find: '查找成员',
    matches: (count, total) => `${count} 位成员，共 ${total} 位`,
    level: (level) => `第 ${level} 层`,
    invited: (direct) => `直接邀请 ${direct} 人`,
    referrals: (total) => `共带来 ${total} 人`,
  },
  'zh-Hant': {
    label: '邀請關係樹',
    find: '尋找成員',
    matches: (count, total) => `${count} 位成員，共 ${total} 位`,
    level: (level) => `第 ${level} 層`,
    invited: (direct) => `直接邀請 ${direct} 人`,
    referrals: (total) => `共帶來 ${total} 人`,
  },
};

import type { Messages } from '../locale';

/** Every text of `ScopePicker`. The names and descriptions of scopes, groups and presets are the server's. */
export interface ScopePickerCopy {
  permissions: string;
  otherPermissions: string;
  presets: string;
  presetsHelp: string;
  customSelection: string;
  sensitive: string;
  /** The scopes that need this one, already joined. */
  neededBy: (scopes: string) => string;
  /** What a sensitive group's checkbox does, by how many of its permissions are ticked. */
  groupAll: (total: number, group: string) => string;
  groupSome: (count: number, total: number, group: string) => string;
  groupNone: (total: number, group: string) => string;
  showGroup: (group: string) => string;
  hideGroup: (group: string) => string;
  noneSelected: string;
  willRequest: (count: number) => string;
}

export const scopePickerMessages: Messages<ScopePickerCopy> = {
  en: {
    permissions: 'Permissions',
    otherPermissions: 'Other permissions',
    presets: 'Presets',
    presetsHelp: 'Start from a preset, then adjust any permission below. The credential stores exactly the permissions you tick.',
    customSelection: 'Custom selection. Pick a preset to replace it, or keep adjusting below.',
    sensitive: 'Sensitive',
    neededBy: (scopes) => `needed by ${scopes}`,
    groupAll: (total, group) => `All ${total} ${group} permissions are selected.`,
    groupSome: (count, total, group) => `${count} of ${total} ${group} permissions are selected.`,
    groupNone: (total, group) => `Selects all ${total} ${group} permissions.`,
    showGroup: (group) => `Adjust individual ${group} permissions`,
    hideGroup: (group) => `Hide individual ${group} permissions`,
    noneSelected: 'No permissions selected.',
    willRequest: (count) => `This credential will request ${count} ${count === 1 ? 'permission' : 'permissions'}:`,
  },
  es: {
    permissions: 'Permisos',
    otherPermissions: 'Otros permisos',
    presets: 'Selecciones predefinidas',
    presetsHelp: 'Empieza por una selección predefinida y ajusta después los permisos de abajo. La credencial guarda exactamente los permisos que marques.',
    customSelection: 'Selección personalizada. Elige una predefinida para reemplazarla o sigue ajustando abajo.',
    sensitive: 'Sensible',
    neededBy: (scopes) => `lo necesita ${scopes}`,
    groupAll: (total, group) => (total === 1 ? `El permiso de ${group} está seleccionado.` : `Los ${total} permisos de ${group} están seleccionados.`),
    groupSome: (count, total, group) => `Permisos de ${group} seleccionados: ${count} de ${total}.`,
    groupNone: (total, group) => (total === 1 ? `Selecciona el permiso de ${group}.` : `Selecciona los ${total} permisos de ${group}.`),
    showGroup: (group) => `Ajustar los permisos de ${group} uno por uno`,
    hideGroup: (group) => `Ocultar los permisos de ${group}`,
    noneSelected: 'No hay permisos seleccionados.',
    willRequest: (count) => `Esta credencial solicitará ${count} ${count === 1 ? 'permiso' : 'permisos'}:`,
  },
  fr: {
    permissions: 'Autorisations',
    otherPermissions: 'Autres autorisations',
    presets: 'Sélections prédéfinies',
    presetsHelp: 'Partez d’une sélection prédéfinie, puis ajustez les autorisations ci-dessous. L’identifiant enregistre exactement les autorisations que vous cochez.',
    customSelection: 'Sélection personnalisée. Choisissez une sélection prédéfinie pour la remplacer, ou continuez à ajuster ci-dessous.',
    sensitive: 'Sensible',
    neededBy: (scopes) => `requis par ${scopes}`,
    groupAll: (total, group) => (total === 1 ? `L’autorisation «\u00a0${group}\u00a0» est sélectionnée.` : `Les ${total} autorisations «\u00a0${group}\u00a0» sont sélectionnées.`),
    groupSome: (count, total, group) => `Autorisations «\u00a0${group}\u00a0» sélectionnées\u00a0: ${count} sur ${total}.`,
    groupNone: (total, group) => (total === 1 ? `Sélectionne l’autorisation «\u00a0${group}\u00a0».` : `Sélectionne les ${total} autorisations «\u00a0${group}\u00a0».`),
    showGroup: (group) => `Ajuster les autorisations «\u00a0${group}\u00a0» une par une`,
    hideGroup: (group) => `Masquer les autorisations «\u00a0${group}\u00a0»`,
    noneSelected: 'Aucune autorisation sélectionnée.',
    willRequest: (count) => `Cet identifiant demandera ${count} ${count < 2 ? 'autorisation' : 'autorisations'}\u00a0:`,
  },
  'zh-Hans': {
    permissions: '权限',
    otherPermissions: '其他权限',
    presets: '预设',
    presetsHelp: '先选择一个预设，再调整下方的任意权限。凭据只保存你勾选的权限。',
    customSelection: '自定义选择。选择预设可将其替换，也可以继续在下方调整。',
    sensitive: '敏感',
    neededBy: (scopes) => `${scopes} 需要此权限`,
    groupAll: (total, group) => `已选择全部 ${total} 项“${group}”权限。`,
    groupSome: (count, total, group) => `已选择 ${count} 项“${group}”权限，共 ${total} 项。`,
    groupNone: (total, group) => `选择全部 ${total} 项“${group}”权限。`,
    showGroup: (group) => `逐项调整“${group}”权限`,
    hideGroup: (group) => `隐藏各项“${group}”权限`,
    noneSelected: '未选择任何权限。',
    willRequest: (count) => `此凭据将请求 ${count} 项权限：`,
  },
  'zh-Hant': {
    permissions: '權限',
    otherPermissions: '其他權限',
    presets: '預設組合',
    presetsHelp: '先選擇一個預設組合，再調整下方的任何權限。憑證只會儲存你勾選的權限。',
    customSelection: '自訂選擇。選擇預設組合可將其取代，也可以繼續在下方調整。',
    sensitive: '敏感',
    neededBy: (scopes) => `${scopes} 需要此權限`,
    groupAll: (total, group) => `已選取全部 ${total} 項「${group}」權限。`,
    groupSome: (count, total, group) => `已選取 ${count} 項「${group}」權限，共 ${total} 項。`,
    groupNone: (total, group) => `選取全部 ${total} 項「${group}」權限。`,
    showGroup: (group) => `逐項調整「${group}」權限`,
    hideGroup: (group) => `隱藏各項「${group}」權限`,
    noneSelected: '未選取任何權限。',
    willRequest: (count) => `此憑證將要求 ${count} 項權限：`,
  },
};

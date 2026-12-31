export interface Approval {
  enabled: boolean;
  status: 'draft' | 'approved';
  evidence?: string;
  startsOn?: string;
  endsOn?: string;
}

function isDate(value: string) {
  const date = new Date(value);
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function eligibleContent(approval: Approval, today = new Date().toISOString().slice(0, 10)) {
  const { enabled, status, evidence, startsOn, endsOn } = approval;
  return Boolean(enabled && status === 'approved' && evidence?.trim()
    && (!startsOn || (isDate(startsOn) && startsOn <= today))
    && (!endsOn || (isDate(endsOn) && endsOn >= today)));
}

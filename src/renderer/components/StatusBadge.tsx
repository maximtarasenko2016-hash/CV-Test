import React from 'react';
import { ProcessingStatus } from '../../shared/types';

const statusMap: Record<ProcessingStatus, string> = {
  idle: 'Готово к работе',
  reading: 'Reading file…',
  adapting: 'Adapting resume…',
  done: 'Done',
  error: 'Ошибка'
};

interface StatusBadgeProps {
  status: ProcessingStatus;
}

export function StatusBadge({ status }: StatusBadgeProps): JSX.Element {
  return <div className={`status status-${status}`}>Статус: {statusMap[status]}</div>;
}

import * as React from 'react';

export interface IAppProps {
    textMessage: string;
    onBackClick: () => void;
}

export function BackNavigation (props: IAppProps) {
  return (
    <div onClick={props.onBackClick} className='flex items-center gap-2 cursor-pointer mb-3'>
        <span className='pi pi-angle-left'></span>
        <span className='text-base text-text-surface-black'>{props.textMessage}</span>
    </div>
  );
}

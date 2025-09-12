import * as React from 'react';

interface IHeaderProps {
    title: string;
    subTitle?: string;
}

export function ComponentHeaderTitle (props: IHeaderProps) {
  return (
    <div className='flex flex-col items-baseline'>
      <div className='text-2xl font-semibold'>{props.title}</div>
        <p className='text-surface-700 mt-2'>{props.subTitle}</p>
    </div>
  );
}

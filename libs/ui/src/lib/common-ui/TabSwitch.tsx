import * as React from 'react';

export interface ITabSwitchProps {
    tabs: string[];
    onTabChange: (tab: string) => void;
    activeTab: string;
}

export function TabSwitch (props: ITabSwitchProps) {
  return (
    <div>
        <div className='flex mt-2 gap-4 py-2 px-1 bg-gray-100 border border-gray-100 justify-between shadow-sm rounded-lg w-full'>
            {props.tabs.map((tab,index) => (
                <div 
                    key={index}
                    onClick={() => props.onTabChange(tab)}
                    style={{width: `${100/props.tabs.length}%`}}
                    className={`cursor-pointer text-center px-1 w-[33vw] py-2 ${props.activeTab === tab ? ' bg-[#fff] rounded-b-lg border-primary-500 text-primary-500 font-semibold' : 'text-surface-700 hover:text-primary-500'}`}
                >
                    {tab}
                </div>
            ))}
        </div>
    </div>
  );
}

'use client'
import React, { useContext } from 'react'
import { useState } from 'react';
import { createContext } from 'react';
import type { SectionName } from '@/lib/types';

type ActiveSectionContextType = {
    activeSection: SectionName;
    SetActiveSection: React.Dispatch<React.SetStateAction<SectionName>>;
    timeOfLastClick:number,
    setTimeOfLastClick:React.Dispatch<React.SetStateAction<number>>;
} 


export const ActiveSectionContext = createContext<ActiveSectionContextType | null>(null);

export default function ActiveSectionContextProvider({
    children
}:{children:React.ReactNode}) {

  const [activeSection,SetActiveSection] = useState<SectionName>('Home');
  const [timeOfLastClick,setTimeOfLastClick] = useState(0);

  return <ActiveSectionContext.Provider value={{
    activeSection,
    SetActiveSection,
    timeOfLastClick,
    setTimeOfLastClick,
  }}>
    {children}
  </ActiveSectionContext.Provider>;
}

export function useActiveSectionContext(){
    const context = useContext(ActiveSectionContext);

    if(context === null){
        throw new Error(
            "useActiveSectionContext must be sed within"
        )
    }
    return context;
}
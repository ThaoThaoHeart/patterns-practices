import { useAccordionContext } from './Accordion';
import { createContext, useContext } from 'react';

const AccordItemContext = createContext();

export function useAccordionItemContext() {
  const context = useContext(AccordItemContext);
  if (!context) {
    throw new Error('AccordionItem must be used within an AccordionItem');
  }
  return context;
}

export default function AccordionItem({ id, className, children }) {
  return (
    <AccordItemContext.Provider value={id}>
      <li className={className}>
        {children}
      </li>
    </AccordItemContext.Provider>
  )
}
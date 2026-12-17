import { createContext, useContext } from 'react';

/** { style, theme (neo) or plate + onPlate (impact), stage, settings, logos: { company } } for the components */
const ViewContext = createContext(null);

export const useView = () => useContext(ViewContext);

export default ViewContext;

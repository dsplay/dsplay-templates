import { createContext, useContext } from 'react';

/** { skin, theme (neo only), stage, settings, locale, lng, logos: { company } } for the widgets */
const ViewContext = createContext(null);

export const useView = () => useContext(ViewContext);

export default ViewContext;

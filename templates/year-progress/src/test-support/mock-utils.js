// What the components read from @dsplay/react-template-utils, in one place: tests set `player` and mock the module with `mockUtils`.
export const player = {
  media: {}, config: { locale: 'pt_BR' }, template: {},
};

export const mockUtils = () => ({
  useMedia: () => player.media,
  useConfig: () => player.config,
  useTemplateVal: (key) => player.template[key],
  Loader: ({ children }) => children,
});

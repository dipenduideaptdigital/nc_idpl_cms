export const generateDefaultContent = (templateConfig) => {
  if (!templateConfig || !Array.isArray(templateConfig.sections)) {
    return { content: {}, design: {} }; 
  }

  const defaultState = {
    content: {},
    design: {}
  };

  templateConfig.sections.forEach(section => {
    if (!section?.key) return;

    defaultState.content[section.key] = {};
    defaultState.design[section.key] = {};

    if (Array.isArray(section.contentFields)) {
      section.contentFields.forEach(field => {
        if (!field?.key) return;
        defaultState.content[section.key][field.key] = field.defaultValue !== undefined ? field.defaultValue : '';
      });
    }

    if (Array.isArray(section.designFields)) {
      section.designFields.forEach(field => {
        if (!field?.key) return;
        defaultState.design[section.key][field.key] = field.defaultValue !== undefined ? field.defaultValue : '';
      });
    }
  });

  return defaultState;
};
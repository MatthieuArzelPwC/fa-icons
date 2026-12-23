export default {
  editor: {
    label: {
      en: 'Font Awesome 7 Icon',
      fr: 'Icône Font Awesome 7',
    },
    icon: 'star',
  },
  options: {
    autoByContent: true,
    displayAllowedValues: ['flex', 'inline-flex'],
    linkable: true,
  },
  properties: {
    iconName: {
      label: {
        en: 'Icon name',
        fr: "Nom de l'icône",
      },
      section: 'settings',
      type: 'Text',
      defaultValue: 'envelope',
      bindable: true,
      states: true,
      options: {
        placeholder: 'envelope',
      },
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip:
          'A Font Awesome icon name without a style class, for example "envelope" or "fa-envelope".',
      },
      propertyHelp: {
        tooltip:
          'Use an English Font Awesome icon name such as "envelope". The optional "fa-" prefix is accepted. Select the style separately.',
      },
      /* wwEditor:end */
    },
    variant: {
      label: {
        en: 'Style',
        fr: 'Style',
      },
      section: 'settings',
      type: 'TextSelect',
      defaultValue: 'solid',
      bindable: true,
      states: true,
      options: {
        options: [
          { value: 'solid', label: { en: 'Solid', fr: 'Solid' } },
          { value: 'regular', label: { en: 'Regular', fr: 'Regular' } },
          { value: 'light', label: { en: 'Light', fr: 'Light' } },
          { value: 'thin', label: { en: 'Thin', fr: 'Thin' } },
        ],
      },
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'One of: "solid", "regular", "light", or "thin".',
      },
      /* wwEditor:end */
    },
    fontSize: {
      label: {
        en: 'Size',
        fr: 'Taille',
      },
      section: 'style',
      type: 'Number',
      defaultValue: 16,
      bindable: true,
      responsive: true,
      states: true,
      classes: true,
      options: {
        min: 1,
        max: 512,
        step: 1,
      },
      /* wwEditor:start */
      bindingValidation: {
        type: 'number',
        tooltip: 'The icon size in pixels.',
      },
      /* wwEditor:end */
    },
    color: {
      label: {
        en: 'Color',
        fr: 'Couleur',
      },
      section: 'style',
      type: 'Color',
      defaultValue: '#000000',
      bindable: true,
      responsive: true,
      states: true,
      classes: true,
      options: {
        nullable: true,
      },
      /* wwEditor:start */
      bindingValidation: {
        type: 'string',
        tooltip: 'A valid CSS color for the icon.',
      },
      /* wwEditor:end */
    },
  },
};

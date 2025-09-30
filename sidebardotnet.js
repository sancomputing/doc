module.exports = {
  dotnetSidebar: [
    {
      type: 'doc',
      id: 'keynote',
      label: 'Key Note',
    },
    {
      type: 'doc',
      id: 'ASP.NET',
      label: 'ASP.NET',
    },
    {
      type: 'category',
      label: 'Usecases',
      collapsed: false,
      items: [
        'case1',
        'case2',
        {
          type: 'category',
          label: 'Advanced',
          items: ['case-advanced1', 'case-advanced2'],
        },
      ],
    },
  ],
};

export default defineAppConfig({
  pages: [
    'pages/command/index',
    'pages/map/index',
    'pages/chronicle/index',
    'pages/treasury/index',
    'pages/affairs/index'
  ],
  subpackages: [
    {
      root: 'subpackages',
      pages: ['battle/index']
    }
  ],
  window: {
    backgroundTextStyle: 'dark',
    navigationBarBackgroundColor: '#fffcf4',
    navigationBarTitleText: '知域',
    navigationBarTextStyle: 'black',
    backgroundColor: '#f4f6f2'
  },
  tabBar: {
    color: '#66756f',
    selectedColor: '#006957',
    backgroundColor: '#fffcf4',
    borderStyle: 'white',
    list: [
      { pagePath: 'pages/command/index', text: '司令部', iconPath: 'assets/nav/0.png', selectedIconPath: 'assets/nav/0-active.png' },
      { pagePath: 'pages/map/index', text: '地图', iconPath: 'assets/nav/1.png', selectedIconPath: 'assets/nav/1-active.png' },
      { pagePath: 'pages/chronicle/index', text: '战史', iconPath: 'assets/nav/2.png', selectedIconPath: 'assets/nav/2-active.png' },
      { pagePath: 'pages/treasury/index', text: '国库', iconPath: 'assets/nav/3.png', selectedIconPath: 'assets/nav/3-active.png' },
      { pagePath: 'pages/affairs/index', text: '内务', iconPath: 'assets/nav/4.png', selectedIconPath: 'assets/nav/4-active.png' }
    ]
  }
})

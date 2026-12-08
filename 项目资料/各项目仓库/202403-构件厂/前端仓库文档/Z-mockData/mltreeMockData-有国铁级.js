/* 目录树结构 mock 数据（按原型补国铁级、建设单位级，项目/厂仍为接口原数据）
 */
export const getMltreeMockData = {
  success: true,
  code: 200,
  message: '成功',
  expand: '焦**',
  data: [
    {
      id: 'mock_guotie_001',
      name: '国铁集团',
      level: 0,
      disabled: false,
      child: [
        {
          id: 'mock_jianshe_001',
          name: '重庆铁路客运专线股份有限公司',
          level: 1,
          disabled: false,
          child: [
            {
              id: '1000000000000136505',
              name: '宜涪高铁重庆段111',
              level: 2,
              disabled: false,
              child: [
                {
                  id: 'XGYP01SG07GQ04',
                  name: '2#构件厂',
                  level: 3
                },
                {
                  id: 'XGYP01SG07GQ03',
                  name: '中国铁建大桥工程局集团有限公司宜涪高铁重庆段7标小型预制构件厂',
                  level: 3
                }
              ]
            },
            {
              id: '1000000000000124605',
              name: '成渝中线重庆段222',
              level: 2,
              disabled: false,
              child: [
                {
                  id: 'XGXZ01SG03GQ06',
                  name: '中铁五局集团有限公司成渝中线重庆段智能预制场',
                  level: 3
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  date: '2026-09-03 14:11:29'
}

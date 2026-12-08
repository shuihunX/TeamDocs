# 隧道三维激光扫描-获取净空统计数据接口

**接口地址**：`/znjz/ibp-service/api/laser/statisticsConstructList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：隧道三维激光扫描-获取净空统计数据接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| type | 请求类型（tunnel） | body | false | string | string |
| siteIds | 工点ID列表 | body | false | array | string |
| sectionType | 区间类型（断面类型）：开挖/初支/二衬 对应 1/2/3 | body | false | integer(int32) | integer(int32) |
| timeInterval | 时间间隔：0全部 1最近一周 2最近一个月 3最近三个月 4最近半年 | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultLaserConstructStatisticsSummaryVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | LaserConstructStatisticsSummaryVO | LaserConstructStatisticsSummaryVO |
| └─ totalOverVolume | 共计超挖方量 | number(double) | number(double) |
| └─ totalSectionAvgOver | 汇总线性平均超挖 | number(double) | number(double) |
| └─ totalAvgOverVolume | 每百米超挖方量（所有标求平均） | number(double) | number(double) |
| └─ totalSectionAvgOverPercent | 平均超挖 百分比%（所有标求平均） | number(double) | number(double) |
| └─ totalLessVolume | 共计欠挖方量 | number(double) | number(double) |
| └─ totalSectionAvgLess | 汇总线性平均欠挖 | number(double) | number(double) |
| └─ totalAvgLessVolume | 每百米欠挖方量（所有标求平均） | number(double) | number(double) |
| └─ totalSectionAvgLessPercent | 平均欠挖 百分比%（所有标求平均） | number(double) | number(double) |
| └─ totalExceptionCount | 异常数据条数 | integer(int32) | integer(int32) |
| └─ totalHasDealCount | 已处置条数 | integer(int32) | integer(int32) |
| └─ dealPercent | 平均处置率 | number(double) | number(double) |
| └─ expendArea | 展开图面积 | number(double) | number(double) |
| └─ lessArea | 侵限面积 | number(double) | number(double) |
| └─ dealArea | 侵限/欠挖处置面积 | number(double) | number(double) |
| └─ expectThicknessPercent | 下一工序预测厚度 | number(double) | number(double) |
| └─ constructValueForTimes | 净空施工指标按月统计数据 | array | LaserConstructValueForTime |
| │ └─ year | 年份 | integer(int32) | integer(int32) |
| │ └─ month | 月份 | integer(int32) | integer(int32) |
| │ └─ totalCount | 数据条数 | integer(int32) | integer(int32) |
| │ └─ value | 指标值 | number(double) | number(double) |
| │ └─ expendArea | 展开图面积 | number(double) | number(double) |
| │ └─ lessArea | 侵限面积 | number(double) | number(double) |
| └─ statisList | 各线路、标段、隧道、工点的数据列表 | array | LaserStatisticsConstructSubItem |
| │ └─ nodeId | 节点Id | string | string |
| │ └─ nodeName | 节点名称 | string | string |
| │ └─ totalCount | 数据条数 | integer(int32) | integer(int32) |
| │ └─ scanLength | 数据长度 | number(double) | number(double) |
| │ └─ sectionAvgOver | 断面线性平均超挖 | number(double) | number(double) |
| │ └─ overVolume | 超挖方量 | number(double) | number(double) |
| │ └─ avgOverVolume | 每百米超挖方量 | number(double) | number(double) |
| │ └─ sectionAvgOverPercent | 平均超挖百分比（平均超挖厚度/设计厚度） | number(double) | number(double) |
| │ └─ sectionAvgLess | 断面线性平均欠挖 | number(double) | number(double) |
| │ └─ lessVolume | 欠挖方量 | number(double) | number(double) |
| │ └─ avgLessVolume | 每百米欠挖方量 | number(double) | number(double) |
| │ └─ sectionAvgLessPercent | 平均欠挖百分比（平均欠挖厚度/设计厚度） | number(double) | number(double) |
| │ └─ lessCount | 欠挖次数 | integer(int32) | integer(int32) |
| │ └─ dealCount | 处置次数 | integer(int32) | integer(int32) |
| │ └─ dealPercent | 平均处置率 | number(double) | number(double) |
| │ └─ expendArea | 展开图面积 | number(double) | number(double) |
| │ └─ lessArea | 侵限面积 | number(double) | number(double) |
| │ └─ dealArea | 侵限/欠挖处置面积 | number(double) | number(double) |
| │ └─ expectThicknessPercent | 期望的下一工序预测厚度 | number(double) | number(double) |
| │ └─ meterIndex | 里程指标 | number(double) | number(double) |
| │ └─ legendRange | 图例范围 | object | object |
| │ └─ constructValueForTimes | 净空施工指标按月统计数据 | array | LaserConstructValueForTime |
| │ │ └─ year | 年份 | integer(int32) | integer(int32) |
| │ │ └─ month | 月份 | integer(int32) | integer(int32) |
| │ │ └─ totalCount | 数据条数 | integer(int32) | integer(int32) |
| │ │ └─ value | 指标值 | number(double) | number(double) |
| │ │ └─ expendArea | 展开图面积 | number(double) | number(double) |
| │ │ └─ lessArea | 侵限面积 | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "totalOverVolume": 0, // 共计超挖方量
    "totalSectionAvgOver": 0, // 汇总线性平均超挖
    "totalAvgOverVolume": 0, // 每百米超挖方量（所有标求平均）
    "totalSectionAvgOverPercent": 0, // 平均超挖 百分比%（所有标求平均）
    "totalLessVolume": 0, // 共计欠挖方量
    "totalSectionAvgLess": 0, // 汇总线性平均欠挖
    "totalAvgLessVolume": 0, // 每百米欠挖方量（所有标求平均）
    "totalSectionAvgLessPercent": 0, // 平均欠挖 百分比%（所有标求平均）
    "totalExceptionCount": 0, // 异常数据条数
    "totalHasDealCount": 0, // 已处置条数
    "dealPercent": 0, // 平均处置率
    "expendArea": 0, // 展开图面积
    "lessArea": 0, // 侵限面积
    "dealArea": 0, // 侵限/欠挖处置面积
    "expectThicknessPercent": 0, // 下一工序预测厚度
    "constructValueForTimes": [ // 净空施工指标按月统计数据
      {
        "year": 0, // 年份
        "month": 0, // 月份
        "totalCount": 0, // 数据条数
        "value": 0, // 指标值
        "expendArea": 0, // 展开图面积
        "lessArea": 0 // 侵限面积
      }
    ],
    "statisList": [ // 各线路、标段、隧道、工点的数据列表
      {
        "nodeId": "", // 节点Id
        "nodeName": "", // 节点名称
        "totalCount": 0, // 数据条数
        "scanLength": 0, // 数据长度
        "sectionAvgOver": 0, // 断面线性平均超挖
        "overVolume": 0, // 超挖方量
        "avgOverVolume": 0, // 每百米超挖方量
        "sectionAvgOverPercent": 0, // 平均超挖百分比（平均超挖厚度/设计厚度）
        "sectionAvgLess": 0, // 断面线性平均欠挖
        "lessVolume": 0, // 欠挖方量
        "avgLessVolume": 0, // 每百米欠挖方量
        "sectionAvgLessPercent": 0, // 平均欠挖百分比（平均欠挖厚度/设计厚度）
        "lessCount": 0, // 欠挖次数
        "dealCount": 0, // 处置次数
        "dealPercent": 0, // 平均处置率
        "expendArea": 0, // 展开图面积
        "lessArea": 0, // 侵限面积
        "dealArea": 0, // 侵限/欠挖处置面积
        "expectThicknessPercent": 0, // 期望的下一工序预测厚度
        "meterIndex": 0, // 里程指标
        "legendRange": "", // 图例范围
        "constructValueForTimes": [ // 净空施工指标按月统计数据
          {
            "year": 0, // 年份
            "month": 0, // 月份
            "totalCount": 0, // 数据条数
            "value": 0, // 指标值
            "expendArea": 0, // 展开图面积
            "lessArea": 0 // 侵限面积
          }
        ]
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隧道三维激光扫描>)

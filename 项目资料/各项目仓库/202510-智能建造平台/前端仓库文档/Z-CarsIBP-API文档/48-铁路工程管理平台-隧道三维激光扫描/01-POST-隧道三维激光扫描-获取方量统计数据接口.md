# 隧道三维激光扫描-获取方量统计数据接口

**接口地址**：`/znjz/ibp-service/api/laser/statisticsVolumeAnalysisList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：隧道三维激光扫描-获取方量统计数据接口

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
| 200 | OK | ResultLaserVolumeAnalysisStatisticsSummaryVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | LaserVolumeAnalysisStatisticsSummaryVO | LaserVolumeAnalysisStatisticsSummaryVO |
| └─ designVolume | 设计方量 | number(double) | number(double) |
| └─ planVolume | 拟喷方量 | number(double) | number(double) |
| └─ realVolume | 实喷方量 | number(double) | number(double) |
| └─ remainVolume | 喷混节超分析（超量分析） | number(double) | number(double) |
| └─ eachAvgRemainVolume | 每百米节超分析(超量分析) | number(double) | number(double) |
| └─ remainVolumePercent | 节超分析(超量分析) 百分比 | number(double) | number(double) |
| └─ statisList | 各标段统计数据列表 | array | LaserStatisticsVolume |
| │ └─ nodeId | 线路Id/标段Id/硐室Id | string | string |
| │ └─ nodeType | 节点类型 1 项目 2 标段 3 隧道 4 工点 | integer(int32) | integer(int32) |
| │ └─ nodeName | 线路名称/标段名称/硐室名称 | string | string |
| │ └─ bindCompanyName | 中标企业名称（当为标段时使用） | string | string |
| │ └─ lineName | 项目名称 | string | string |
| │ └─ firstSupportVolumeStatistics | 喷混节超分析（初支） | string | string |
| │ └─ secondLiningVolumeStatistics | 喷混节超分析（二衬） | string | string |
| │ └─ id |  | string | string |
| │ └─ statisticsType | 统计类型（0 全部 1 正洞 2为横洞及其他） | integer(int32) | integer(int32) |
| │ └─ timeInterval | 时间间隔 | integer(int32) | integer(int32) |
| │ └─ statisticsDate | 统计时间 | string(date-time) | string(date-time) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "designVolume": 0, // 设计方量
    "planVolume": 0, // 拟喷方量
    "realVolume": 0, // 实喷方量
    "remainVolume": 0, // 喷混节超分析（超量分析）
    "eachAvgRemainVolume": 0, // 每百米节超分析(超量分析)
    "remainVolumePercent": 0, // 节超分析(超量分析) 百分比
    "statisList": [ // 各标段统计数据列表
      {
        "nodeId": "", // 线路Id/标段Id/硐室Id
        "nodeType": 0, // 节点类型 1 项目 2 标段 3 隧道 4 工点
        "nodeName": "", // 线路名称/标段名称/硐室名称
        "bindCompanyName": "", // 中标企业名称（当为标段时使用）
        "lineName": "", // 项目名称
        "firstSupportVolumeStatistics": "", // 喷混节超分析（初支）
        "secondLiningVolumeStatistics": "", // 喷混节超分析（二衬）
        "id": "",
        "statisticsType": 0, // 统计类型（0 全部 1 正洞 2为横洞及其他）
        "timeInterval": 0, // 时间间隔
        "statisticsDate": "" // 统计时间
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隧道三维激光扫描>)

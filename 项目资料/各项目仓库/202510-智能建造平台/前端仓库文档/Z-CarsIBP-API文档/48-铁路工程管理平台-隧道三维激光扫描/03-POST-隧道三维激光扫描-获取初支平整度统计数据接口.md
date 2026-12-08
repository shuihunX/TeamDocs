# 隧道三维激光扫描-获取初支平整度统计数据接口

**接口地址**：`/znjz/ibp-service/api/laser/statisticsPlanenessList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：隧道三维激光扫描-获取初支平整度统计数据接口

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
| 200 | OK | ResultLaserPlanenessStatisticsSummaryVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | LaserPlanenessStatisticsSummaryVO | LaserPlanenessStatisticsSummaryVO |
| └─ totalCheckArea | 共计检测面积（所有标的检测面积相加） | number(double) | number(double) |
| └─ totalAvgQuality | 平均合格率（各标一起求平均合格率） | number(double) | number(double) |
| └─ totalAvgDL | 平均深长比（各标一起求平均深长比） | number(double) | number(double) |
| └─ DL_List | 深长比分布(进行汇总) | array | LaserPlanenessStatisticsSimple_DL |
| │ └─ min | 开始值 | number(double) | number(double) |
| │ └─ max | 截止值 | number(double) | number(double) |
| │ └─ percent | 百分比，如0.1 表示10% | number(double) | number(double) |
| └─ statisList | 各标的数据list | array | LaserStatisticsPlaneness |
| │ └─ nodeId | 线路Id/标段Id/硐室Id | string | string |
| │ └─ nodeType | 节点类型 1 项目 2 标段 3 隧道 4 工点 | integer(int32) | integer(int32) |
| │ └─ nodeName | 线路名称/标段名称/硐室名称 | string | string |
| │ └─ bindCompanyName | 中标企业名称（当为标段时使用） | string | string |
| │ └─ lineName | 项目名称 | string | string |
| │ └─ firstSupportPlaneness | 初支平整度检测分析 | string | string |
| │ └─ id | 主键ID | string | string |
| │ └─ statisticsType | 统计类型（0 全部 1 正洞 2为横洞及其他） | integer(int32) | integer(int32) |
| │ └─ timeInterval | 时间间隔 | integer(int32) | integer(int32) |
| │ └─ statisticsDate | 统计时间 | string(date-time) | string(date-time) |
| └─ dl_List |  | array | LaserPlanenessStatisticsSimple_DL |
| │ └─ min | 开始值 | number(double) | number(double) |
| │ └─ max | 截止值 | number(double) | number(double) |
| │ └─ percent | 百分比，如0.1 表示10% | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "totalCheckArea": 0, // 共计检测面积（所有标的检测面积相加）
    "totalAvgQuality": 0, // 平均合格率（各标一起求平均合格率）
    "totalAvgDL": 0, // 平均深长比（各标一起求平均深长比）
    "DL_List": [ // 深长比分布(进行汇总)
      {
        "min": 0, // 开始值
        "max": 0, // 截止值
        "percent": 0 // 百分比，如0.1 表示10%
      }
    ],
    "statisList": [ // 各标的数据list
      {
        "nodeId": "", // 线路Id/标段Id/硐室Id
        "nodeType": 0, // 节点类型 1 项目 2 标段 3 隧道 4 工点
        "nodeName": "", // 线路名称/标段名称/硐室名称
        "bindCompanyName": "", // 中标企业名称（当为标段时使用）
        "lineName": "", // 项目名称
        "firstSupportPlaneness": "", // 初支平整度检测分析
        "id": "", // 主键ID
        "statisticsType": 0, // 统计类型（0 全部 1 正洞 2为横洞及其他）
        "timeInterval": 0, // 时间间隔
        "statisticsDate": "" // 统计时间
      }
    ],
    "dl_List": [
      {
        "min": 0, // 开始值
        "max": 0, // 截止值
        "percent": 0 // 百分比，如0.1 表示10%
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隧道三维激光扫描>)

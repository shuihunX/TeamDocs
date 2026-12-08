# 按项目ID统计检验批最新审核数据

**接口地址**：`/znjz/ibp-service/api/construction/log/getInspectionLotSiteStatisticsDataByProjectId`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按项目ID统计检验批最新审核数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目ID | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultInspectionLotSiteStatisticsDataByProjectIdVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | InspectionLotSiteStatisticsDataByProjectIdVO | InspectionLotSiteStatisticsDataByProjectIdVO |
| └─ data | 检验批最新审核数据列表 | array | InspectionLotSiteStatisticsDataItemVO |
| │ └─ sectionId | 标段ID | string | string |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ projectId | 项目ID | string | string |
| │ └─ projectName | 项目名称 | string | string |
| │ └─ siteId | 工点ID | string | string |
| │ └─ siteName | 工点名称 | string | string |
| │ └─ areaId | 工区ID | string | string |
| │ └─ areaName | 工区名称 | string | string |
| │ └─ number | 检验批总数 | string | string |
| │ └─ underReviewNumber | 审核中数量 | string | string |
| │ └─ approvedNumber | 已审核数量 | string | string |
| │ └─ ApprovalRejectedNumber |  | string | string |
| └─ refreshTime | 刷新时间 | string | string |
| └─ extData | 扩展数据 | object | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "data": [ // 检验批最新审核数据列表
      {
        "sectionId": "", // 标段ID
        "sectionName": "", // 标段名称
        "projectId": "", // 项目ID
        "projectName": "", // 项目名称
        "siteId": "", // 工点ID
        "siteName": "", // 工点名称
        "areaId": "", // 工区ID
        "areaName": "", // 工区名称
        "number": "", // 检验批总数
        "underReviewNumber": "", // 审核中数量
        "approvedNumber": "", // 已审核数量
        "ApprovalRejectedNumber": ""
      }
    ],
    "refreshTime": "", // 刷新时间
    "extData": "" // 扩展数据
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-施工日志接口数据>)

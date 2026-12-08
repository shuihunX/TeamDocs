# 按项目ID统计施工日志最新填报情况

**接口地址**：`/znjz/ibp-service/api/construction/log/getSiteStatisticsDataByProjectId`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按项目ID统计施工日志最新填报情况

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目ID | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultSiteStatisticsDataByProjectIdVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | SiteStatisticsDataByProjectIdVO | SiteStatisticsDataByProjectIdVO |
| └─ data | 施工日志最新填报情况列表 | array | SiteStatisticsDataItemVO |
| │ └─ id | 统计记录ID | string | string |
| │ └─ sectionId | 标段ID | string | string |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ projectId | 项目ID | string | string |
| │ └─ projectName | 项目名称 | string | string |
| │ └─ siteId | 工点ID | string | string |
| │ └─ siteName | 工点名称 | string | string |
| │ └─ areaId | 工区ID | string | string |
| │ └─ areaName | 工区名称 | string | string |
| │ └─ quantityFilledInNumber | 应填数量 | integer(int32) | integer(int32) |
| │ └─ quantityActualFilledNumber | 实际填报数量 | integer(int32) | integer(int32) |
| │ └─ reviewedNumber | 已复核数量 | integer(int32) | integer(int32) |
| │ └─ approvedNumber | 已审批数量 | integer(int32) | integer(int32) |
| │ └─ supplementNumber | 补填数量 | integer(int32) | integer(int32) |
| │ └─ updateNumber | 修改数量 | integer(int32) | integer(int32) |
| │ └─ fillingRate | 填报率 | string | string |
| │ └─ approvedRate | 审批率 | string | string |
| │ └─ supplementRate | 补填率 | string | string |
| │ └─ updateRate | 修改率 | string | string |
| └─ refreshTime | 刷新时间 | string | string |
| └─ extData | 扩展数据 | object | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "data": [ // 施工日志最新填报情况列表
      {
        "id": "", // 统计记录ID
        "sectionId": "", // 标段ID
        "sectionName": "", // 标段名称
        "projectId": "", // 项目ID
        "projectName": "", // 项目名称
        "siteId": "", // 工点ID
        "siteName": "", // 工点名称
        "areaId": "", // 工区ID
        "areaName": "", // 工区名称
        "quantityFilledInNumber": 0, // 应填数量
        "quantityActualFilledNumber": 0, // 实际填报数量
        "reviewedNumber": 0, // 已复核数量
        "approvedNumber": 0, // 已审批数量
        "supplementNumber": 0, // 补填数量
        "updateNumber": 0, // 修改数量
        "fillingRate": "", // 填报率
        "approvedRate": "", // 审批率
        "supplementRate": "", // 补填率
        "updateRate": "" // 修改率
      }
    ],
    "refreshTime": "", // 刷新时间
    "extData": "" // 扩展数据
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-施工日志接口数据>)

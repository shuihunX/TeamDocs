# 根据项目ID、标段ID、工点ID获取检验批最新审核明细

**接口地址**：`/znjz/ibp-service/api/construction/log/getInspectionLotSiteStatisticsDetailByProjectId`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据项目ID、标段ID、工点ID获取检验批最新审核明细

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目ID | body | true | string | string |
| sectionId | 标段ID | body | true | string | string |
| siteId | 工点ID | body | true | string | string |
| updateTime | 增量更新时间，格式：yyyy-MM-dd HH:mm:ss | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultInspectionLotSiteStatisticsDetailByProjectIdVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | InspectionLotSiteStatisticsDetailByProjectIdVO | InspectionLotSiteStatisticsDetailByProjectIdVO |
| └─ data | 检验批最新审核明细列表 | array | InspectionLotSiteStatisticsDetailItemVO |
| │ └─ updatetime | 更新时间 | string | string |
| │ └─ sectionId | 标段ID | string | string |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ projectId | 项目ID | string | string |
| │ └─ projectName | 项目名称 | string | string |
| │ └─ siteId | 工点ID | string | string |
| │ └─ siteName | 工点名称 | string | string |
| │ └─ areaId | 工区ID | string | string |
| │ └─ areaName | 工区名称 | string | string |
| │ └─ ebsId | EBS ID | string | string |
| │ └─ reportName | 检验批报表名称 | string | string |
| │ └─ reportCode | 检验批报表编号 | string | string |
| │ └─ fbProject | 分部工程 | string | string |
| │ └─ fillDate | 填报日期 | string | string |
| │ └─ status | 审核状态 | string | string |
| │ └─ cloudFileId | 云文件ID | string | string |
| │ └─ sysbhs | 关联试验报告编号列表 | array | string |
| └─ refreshTime | 刷新时间 | string | string |
| └─ extData | 扩展数据 | object | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "data": [ // 检验批最新审核明细列表
      {
        "updatetime": "", // 更新时间
        "sectionId": "", // 标段ID
        "sectionName": "", // 标段名称
        "projectId": "", // 项目ID
        "projectName": "", // 项目名称
        "siteId": "", // 工点ID
        "siteName": "", // 工点名称
        "areaId": "", // 工区ID
        "areaName": "", // 工区名称
        "ebsId": "", // EBS ID
        "reportName": "", // 检验批报表名称
        "reportCode": "", // 检验批报表编号
        "fbProject": "", // 分部工程
        "fillDate": "", // 填报日期
        "status": "", // 审核状态
        "cloudFileId": "", // 云文件ID
        "sysbhs": [ // 关联试验报告编号列表
          ""
        ]
      }
    ],
    "refreshTime": "", // 刷新时间
    "extData": "" // 扩展数据
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-施工日志接口数据>)

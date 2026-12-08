# 根据项目ID、标段ID、工点ID获取施工日志明细

**接口地址**：`/znjz/ibp-service/api/construction/log/getRecordDetailByProjectId`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据项目ID、标段ID、工点ID获取施工日志明细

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
| 200 | OK | ResultRecordDetailByProjectIdVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | RecordDetailByProjectIdVO | RecordDetailByProjectIdVO |
| └─ data | 施工日志明细列表 | array | RecordDetailItemVO |
| │ └─ updatedate | 更新时间 | string | string |
| │ └─ id | 施工日志明细ID | string | string |
| │ └─ sectionId | 标段ID | string | string |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ projectId | 项目ID | string | string |
| │ └─ projectName | 项目名称 | string | string |
| │ └─ siteId | 工点ID | string | string |
| │ └─ siteName | 工点名称 | string | string |
| │ └─ areaId | 工区ID | string | string |
| │ └─ areaName | 工区名称 | string | string |
| │ └─ ebsId | EBS ID | string | string |
| │ └─ recordId | 施工日志记录ID | string | string |
| │ └─ logCode | 日志编码 | string | string |
| │ └─ fillDate | 填报日期 | string | string |
| │ └─ fillPersonnelName | 填报人名称 | string | string |
| │ └─ fillPersonnelId | 填报人ID | string | string |
| │ └─ cloudFileId | 云文件ID | string | string |
| └─ refreshTime | 刷新时间 | string | string |
| └─ extData | 扩展数据 | object | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "data": [ // 施工日志明细列表
      {
        "updatedate": "", // 更新时间
        "id": "", // 施工日志明细ID
        "sectionId": "", // 标段ID
        "sectionName": "", // 标段名称
        "projectId": "", // 项目ID
        "projectName": "", // 项目名称
        "siteId": "", // 工点ID
        "siteName": "", // 工点名称
        "areaId": "", // 工区ID
        "areaName": "", // 工区名称
        "ebsId": "", // EBS ID
        "recordId": "", // 施工日志记录ID
        "logCode": "", // 日志编码
        "fillDate": "", // 填报日期
        "fillPersonnelName": "", // 填报人名称
        "fillPersonnelId": "", // 填报人ID
        "cloudFileId": "" // 云文件ID
      }
    ],
    "refreshTime": "", // 刷新时间
    "extData": "" // 扩展数据
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-施工日志接口数据>)

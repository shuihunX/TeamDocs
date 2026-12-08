# 智能施组-获取实物工程量统计

**接口地址**：`/znjz/ibp-service/api/outPortData/getWorkPointList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：智能施组-实物工程量统计

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段Id | body | false | string | string |
| projectId | 项目Id | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultWorkPointListVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 工点统计 | WorkPointListVO | WorkPointListVO |
| └─ totalList |  | array | WorkPointVO |
| │ └─ sectionId | 标段ID | string | string |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ buildName | 构筑物名称 | string | string |
| │ └─ name | 工点名称 | string | string |
| │ └─ jhkgStatusFlag | 计划状态1：应开工，其他：未开工 | string | string |
| │ └─ sjkgStatusFlag | 实际状态 1：已开工 其他：未开工 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 工点统计
    "totalList": [
      {
        "sectionId": 1000000000001436006, // 标段ID
        "sectionName": "NJBSG-1标", // 标段名称
        "buildName": "南京北站", // 构筑物名称
        "name": "南京北站站房1标工程", // 工点名称
        "jhkgStatusFlag": "", // 计划状态1：应开工，其他：未开工
        "sjkgStatusFlag": "" // 实际状态 1：已开工 其他：未开工
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-智能施组接口>)

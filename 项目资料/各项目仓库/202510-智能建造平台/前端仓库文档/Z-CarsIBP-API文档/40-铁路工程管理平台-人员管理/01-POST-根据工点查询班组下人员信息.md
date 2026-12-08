# 根据工点查询班组下人员信息

**接口地址**：`/znjz/ibp-service/api/perMage/selectTreeByAreaId`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据工点查询班组下人员信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段Id | body | false | integer(int64) | integer(int64) |
| areaId | 工区Id | body | false | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListTeamTreeVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | TeamTreeVO |
| └─ teamId | 班组Id | integer(int64) | integer(int64) |
| └─ teamName | 班组名称 | string | string |
| └─ projectId | 项目Id | integer(int64) | integer(int64) |
| └─ sectionId | 标段Id | integer(int64) | integer(int64) |
| └─ sectionName | 标段名称 | string | string |
| └─ areaId | 工区ID | integer(int64) | integer(int64) |
| └─ areaName | 工区名称 | string | string |
| └─ jobTypes | 工种类型列表 | array | WorkTypeNode |
| │ └─ workType | 工种类型 | string | string |
| │ └─ workTypeName | 工种类型名称 | string | string |
| │ └─ workerInfoList | 人员列表 | array | WorkerInfoNode |
| │ │ └─ id | 人员Id | integer(int64) | integer(int64) |
| │ │ └─ workerName | 工人姓名 | string | string |
| │ │ └─ sex | 性别 0男 1女 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "teamId": 0, // 班组Id
      "teamName": "", // 班组名称
      "projectId": 0, // 项目Id
      "sectionId": 0, // 标段Id
      "sectionName": "", // 标段名称
      "areaId": 0, // 工区ID
      "areaName": "", // 工区名称
      "jobTypes": [ // 工种类型列表
        {
          "workType": "", // 工种类型
          "workTypeName": "", // 工种类型名称
          "workerInfoList": [ // 人员列表
            {
              "id": 0, // 人员Id
              "workerName": "", // 工人姓名
              "sex": 0 // 性别 0男 1女
            }
          ]
        }
      ]
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员管理>)

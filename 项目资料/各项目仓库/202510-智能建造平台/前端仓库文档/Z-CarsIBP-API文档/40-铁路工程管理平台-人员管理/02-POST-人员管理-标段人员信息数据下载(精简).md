# 人员管理-标段人员信息数据下载(精简)

**接口地址**：`/znjz/ibp-service/api/perMage/getWorkerListSimpleByBdId`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：人员管理-标段人员信息数据下载(精简)

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段Id | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListWorkerDetailSimpleVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | WorkerDetailSimpleVO |
| └─ id | 人员Id | integer(int64) | integer(int64) |
| └─ workerName | 姓名 | string | string |
| └─ sex | 性别（0:男，1:女） | integer(int32) | integer(int32) |
| └─ sectionId | 标段Id | string | string |
| └─ companyId | 劳务公司Id | string | string |
| └─ teamId | 班组Id | string | string |
| └─ postType | 岗位类型 01 班组长 02 劳务人员 03 副班 | string | string |
| └─ ryType | 人员类型 1管理人员 2作业人员 | integer(int32) | integer(int32) |
| └─ major | 专业 | string | string |
| └─ rank | 等级 | string | string |
| └─ safeType | 管理人员岗位类型 | integer(int32) | integer(int32) |
| └─ jobName | 职位（ryType=1时有值） | string | string |
| └─ departId | 部门Id（ryType=1时有值） | integer(int64) | integer(int64) |
| └─ departName | 部门名称（ryType=1时有值） | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0, // 人员Id
      "workerName": "", // 姓名
      "sex": 0, // 性别（0:男，1:女）
      "sectionId": "", // 标段Id
      "companyId": "", // 劳务公司Id
      "teamId": "", // 班组Id
      "postType": "", // 岗位类型 01 班组长 02 劳务人员 03 副班
      "ryType": 0, // 人员类型 1管理人员 2作业人员
      "major": "", // 专业
      "rank": "", // 等级
      "safeType": 0, // 管理人员岗位类型
      "jobName": "", // 职位（ryType=1时有值）
      "departId": 0, // 部门Id（ryType=1时有值）
      "departName": "" // 部门名称（ryType=1时有值）
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员管理>)

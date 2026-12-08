# 获取安监专务监督数据列表

**接口地址**：`/znjz/ibp-service/api/secure/penetration/safety/supervision/list`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据组织 ID、项目 ID、标段 ID 和日期查询安监专务监督数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| orgId | 组织 ID | body | false | string | string |
| projectId | 项目 ID | body | false | string | string |
| segmentId | 标段 ID | body | false | string | string |
| date | 日期 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListSafetySupervisionVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | SafetySupervisionVo |
| └─ projectId | 项目 ID | string | string |
| └─ projectName | 项目名称 | string | string |
| └─ segmentId | 标段 ID | string | string |
| └─ segmentName | 标段名称 | string | string |
| └─ gqId | 工区 ID | string | string |
| └─ gqName | 工区名称 | string | string |
| └─ workerId | 务工人员 ID | string | string |
| └─ workerName | 务工人员姓名 | string | string |
| └─ date | 日期 | string | string |
| └─ inspectionsNumber | 检查次数 | integer(int32) | integer(int32) |
| └─ gridNumber | 网格数量 | integer(int32) | integer(int32) |
| └─ gridInspectionsNumber | 网格检查次数 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "projectId": "", // 项目 ID
      "projectName": "", // 项目名称
      "segmentId": "", // 标段 ID
      "segmentName": "", // 标段名称
      "gqId": "", // 工区 ID
      "gqName": "", // 工区名称
      "workerId": "", // 务工人员 ID
      "workerName": "", // 务工人员姓名
      "date": "", // 日期
      "inspectionsNumber": 0, // 检查次数
      "gridNumber": 0, // 网格数量
      "gridInspectionsNumber": 0 // 网格检查次数
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-安全穿透式>)

# 获取项目各标段人员统计信息

**接口地址**：`/znjz/ibp-service/api/project-worker-machine/personnel/section`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取项目各标段人员统计信息，包括每个标段的管理人员数量、劳务人员数量等

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | query | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListProPersonnelVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ProPersonnelVo |
| └─ id | id | integer(int64) | integer(int64) |
| └─ name | 名称 | string | string |
| └─ siteCount | 工点数量 | integer(int32) | integer(int32) |
| └─ manageCount | 管理人员数量 | integer(int32) | integer(int32) |
| └─ workerCount | 作业人员数量 | integer(int32) | integer(int32) |
| └─ operatorCount | 操作手数量 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0, // id
      "name": "", // 名称
      "siteCount": 0, // 工点数量
      "manageCount": 0, // 管理人员数量
      "workerCount": 0, // 作业人员数量
      "operatorCount": 0 // 操作手数量
    }
  ]
}
```

[返回目录](<../目录.md#tag-项目汇总-资源配置>)

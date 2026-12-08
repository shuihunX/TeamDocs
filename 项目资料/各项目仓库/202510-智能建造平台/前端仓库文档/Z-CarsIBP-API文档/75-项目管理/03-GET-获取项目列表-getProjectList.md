# 获取项目列表

**接口地址**：`/znjz/ibp-service/api/project/getProjectList`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取项目列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | query | false | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListExternalProjectVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ExternalProjectVO |
| └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ id | ID | integer(int64) | integer(int64) |
| └─ projectName | 项目名称 | string | string |
| └─ projectShortName | 项目简称 | string | string |
| └─ startMile | 开始里程 | string | string |
| └─ endMile | 结束里程 | string | string |
| └─ description | 描述 | string | string |
| └─ code | 项目编码 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "createTime": "", // 创建时间
      "updateTime": "", // 修改时间
      "id": 0, // ID
      "projectName": "", // 项目名称
      "projectShortName": "", // 项目简称
      "startMile": "", // 开始里程
      "endMile": "", // 结束里程
      "description": "", // 描述
      "code": "" // 项目编码
    }
  ]
}
```

[返回目录](<../目录.md#tag-项目管理>)

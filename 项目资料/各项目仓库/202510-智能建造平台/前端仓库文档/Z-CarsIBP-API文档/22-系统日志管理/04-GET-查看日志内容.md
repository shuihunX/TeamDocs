# 查看日志内容

**接口地址**：`/znjz/ibp-service/api/system/logs/content/{fileName}`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：分页查看日志文件内容

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| fileName | 日志文件名 | path | true | string | string |
| queryDTO | 日志查询参数 | query | true | LogQueryDTO | LogQueryDTO |
| └─ logType | 日志类型(INFO/ERROR/ALL) |  | false | string | string |
| └─ keyword | 关键字搜索 |  | false | string | string |
| └─ page | 页码 |  | false | integer(int32) | integer(int32) |
| └─ pageSize | 每页行数 |  | false | integer(int32) | integer(int32) |
| └─ latest | 是否获取最新内容(倒序) |  | false | boolean | boolean |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultLogContentVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 日志内容 | LogContentVO | LogContentVO |
| └─ fileName | 文件名 | string | string |
| └─ totalLines | 总行数 | integer(int32) | integer(int32) |
| └─ currentPage | 当前页 | integer(int32) | integer(int32) |
| └─ pageSize | 每页行数 | integer(int32) | integer(int32) |
| └─ lines | 日志内容行列表 | array | string |
| └─ fileSize | 文件大小(格式化) | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 日志内容
    "fileName": "", // 文件名
    "totalLines": 0, // 总行数
    "currentPage": 0, // 当前页
    "pageSize": 0, // 每页行数
    "lines": [ // 日志内容行列表
      ""
    ],
    "fileSize": "" // 文件大小(格式化)
  }
}
```

[返回目录](<../目录.md#tag-系统日志管理>)

# 获取日志文件列表

**接口地址**：`/znjz/ibp-service/api/system/logs/files`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取所有日志文件列表

**请求参数**：

无

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListLogFileVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | LogFileVO |
| └─ fileName | 文件名 | string | string |
| └─ filePath | 文件路径 | string | string |
| └─ fileSize | 文件大小(字节) | integer(int64) | integer(int64) |
| └─ fileSizeFormatted | 文件大小(格式化) | string | string |
| └─ lastModified | 最后修改时间 | string(date-time) | string(date-time) |
| └─ logType | 日志类型(INFO/ERROR) | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "fileName": "", // 文件名
      "filePath": "", // 文件路径
      "fileSize": 0, // 文件大小(字节)
      "fileSizeFormatted": "", // 文件大小(格式化)
      "lastModified": "", // 最后修改时间
      "logType": "" // 日志类型(INFO/ERROR)
    }
  ]
}
```

[返回目录](<../目录.md#tag-系统日志管理>)

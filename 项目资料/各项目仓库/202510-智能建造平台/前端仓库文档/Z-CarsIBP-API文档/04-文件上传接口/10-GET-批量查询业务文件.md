# 批量查询业务文件

**接口地址**：`/znjz/ibp-service/api/file/list/business/batch`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据业务类型和多个业务ID查询文件列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| businessType |  | query | true | string | string |
| businessIds |  | query | true | array | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListAttachmentsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | AttachmentsVO |
| └─ id | 文件ID | integer(int64) | integer(int64) |
| └─ fileName | 文件名称 | string | string |
| └─ originalName | 原始文件名 | string | string |
| └─ filePath | 文件路径 | string | string |
| └─ fileUrl | 文件访问URL | string | string |
| └─ fileSize | 文件大小(字节) | integer(int64) | integer(int64) |
| └─ contentType | 文件类型 | string | string |
| └─ storageType | 存储类型 | string | string |
| └─ businessType | 业务类型 | string | string |
| └─ businessId | 业务ID | integer(int64) | integer(int64) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0, // 文件ID
      "fileName": "", // 文件名称
      "originalName": "", // 原始文件名
      "filePath": "", // 文件路径
      "fileUrl": "", // 文件访问URL
      "fileSize": 0, // 文件大小(字节)
      "contentType": "", // 文件类型
      "storageType": "", // 存储类型
      "businessType": "", // 业务类型
      "businessId": 0 // 业务ID
    }
  ]
}
```

[返回目录](<../目录.md#tag-文件上传接口>)

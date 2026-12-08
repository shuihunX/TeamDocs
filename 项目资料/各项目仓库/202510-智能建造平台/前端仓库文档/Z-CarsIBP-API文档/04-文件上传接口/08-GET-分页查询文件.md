# 分页查询文件

**接口地址**：`/znjz/ibp-service/api/file/page`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：分页查询文件列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| queryDTO | 文件查询DTO | query | true | AttachmentsQueryDTO | AttachmentsQueryDTO |
| └─ pageNum | 页码，从1开始 |  | false | integer(int32) | integer(int32) |
| └─ pageSize | 每页数量 |  | false | integer(int32) | integer(int32) |
| └─ orderBy | 排序字段 |  | false | string | string |
| └─ isAsc | 是否升序排序 |  | false | boolean | boolean |
| └─ fileName | 文件名称 |  | false | string | string |
| └─ storageType | 存储类型 |  | false | string | string |
| └─ businessType | 业务类型 |  | false | string | string |
| └─ businessId | 业务ID |  | false | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultAttachmentsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultAttachmentsVO | PageResultAttachmentsVO |
| └─ records | 数据列表 | array | AttachmentsVO |
| │ └─ id | 文件ID | integer(int64) | integer(int64) |
| │ └─ fileName | 文件名称 | string | string |
| │ └─ originalName | 原始文件名 | string | string |
| │ └─ filePath | 文件路径 | string | string |
| │ └─ fileUrl | 文件访问URL | string | string |
| │ └─ fileSize | 文件大小(字节) | integer(int64) | integer(int64) |
| │ └─ contentType | 文件类型 | string | string |
| │ └─ storageType | 存储类型 | string | string |
| │ └─ businessType | 业务类型 | string | string |
| │ └─ businessId | 业务ID | integer(int64) | integer(int64) |
| └─ total | 总记录数 | integer(int64) | integer(int64) |
| └─ pageNum | 当前页码 | integer(int64) | integer(int64) |
| └─ pageSize | 每页数量 | integer(int64) | integer(int64) |
| └─ totalPages | 总页数 | integer(int64) | integer(int64) |
| └─ hasPrevious | 是否有上一页 | boolean | boolean |
| └─ hasNext | 是否有下一页 | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 分页响应结果
    "records": [ // 数据列表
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
    ],
    "total": 0, // 总记录数
    "pageNum": 0, // 当前页码
    "pageSize": 0, // 每页数量
    "totalPages": 0, // 总页数
    "hasPrevious": false, // 是否有上一页
    "hasNext": false // 是否有下一页
  }
}
```

[返回目录](<../目录.md#tag-文件上传接口>)

# 保存文件接口

**接口地址**：`/znjz/ibp-service/api/file/save-file`

**请求方式**：`POST`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：保存文件信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| dto |  | query | true | AttachmentDTO | AttachmentDTO |
| └─ businessId |  |  | false | integer(int64) | integer(int64) |
| └─ businessType |  |  | false | string | string |
| └─ uploadDTOList |  |  | false | array | AttachmentsVO |
| │ └─ id | 文件ID |  | false | integer(int64) | integer(int64) |
| │ └─ fileName | 文件名称 |  | false | string | string |
| │ └─ originalName | 原始文件名 |  | false | string | string |
| │ └─ filePath | 文件路径 |  | false | string | string |
| │ └─ fileUrl | 文件访问URL |  | false | string | string |
| │ └─ fileSize | 文件大小(字节) |  | false | integer(int64) | integer(int64) |
| │ └─ contentType | 文件类型 |  | false | string | string |
| │ └─ storageType | 存储类型 |  | false | string | string |
| │ └─ businessType | 业务类型 |  | false | string | string |
| │ └─ businessId | 业务ID |  | false | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultVoid |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | object | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": ""
}
```

[返回目录](<../目录.md#tag-文件上传接口>)

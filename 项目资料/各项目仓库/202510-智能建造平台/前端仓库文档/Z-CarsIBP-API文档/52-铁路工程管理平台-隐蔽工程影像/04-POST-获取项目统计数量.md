# 获取项目统计数量

**接口地址**：`/znjz/ibp-service/api/hid/imaging/getFileCountByProject`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：获取项目统计数量

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| action |  | body | false | string | string |
| projectids | 项目ID | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListHEIProjectCountVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | HEIProjectCountVo |
| └─ projectId | 项目ID | string | string |
| └─ projectName | 项目名称 | string | string |
| └─ totalFile | 总文件数量 | string | string |
| └─ uploadedFile | 上传的文件数量 | string | string |
| └─ notUploadedFile | 未上传的文件数量 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "projectId": "", // 项目ID
      "projectName": "", // 项目名称
      "totalFile": "", // 总文件数量
      "uploadedFile": "", // 上传的文件数量
      "notUploadedFile": "" // 未上传的文件数量
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隐蔽工程影像>)

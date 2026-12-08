# 平台-拌和站标段映射关系

**接口地址**：`/znjz/ibp-service/api/mixing/selectMixingMap`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：平台-拌和站标段映射关系

**请求参数**：

无

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListMixingSectionProjectMap |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | MixingSectionProjectMap |
| └─ createTime |  | string(date-time) | string(date-time) |
| └─ updateTime |  | string(date-time) | string(date-time) |
| └─ createBy |  | integer(int64) | integer(int64) |
| └─ updateBy |  | integer(int64) | integer(int64) |
| └─ isDeleted |  | integer(int32) | integer(int32) |
| └─ sectionAreaId |  | integer(int64) | integer(int64) |
| └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| └─ projectId | 项目ID | integer(int64) | integer(int64) |
| └─ areaIdMixing | 拌合站区域id | string | string |
| └─ sectionIdMixing | 拌合站项目id | string | string |
| └─ projectIdMixing | 拌合站标段id | string | string |
| └─ areaName | 拌合站名称 | string | string |
| └─ sectionName | 标段名称 | string | string |
| └─ projectName | 项目名称 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "createTime": "",
      "updateTime": "",
      "createBy": 0,
      "updateBy": 0,
      "isDeleted": 0,
      "sectionAreaId": 0,
      "sectionId": 0, // 标段ID
      "projectId": 0, // 项目ID
      "areaIdMixing": "", // 拌合站区域id
      "sectionIdMixing": "", // 拌合站项目id
      "projectIdMixing": "", // 拌合站标段id
      "areaName": "", // 拌合站名称
      "sectionName": "", // 标段名称
      "projectName": "" // 项目名称
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站总览>)

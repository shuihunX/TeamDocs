# 修改菜单

**接口地址**：`/znjz/ibp-service/api/menu/editMenu`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：菜单修改接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id | 菜单ID | body | false | integer(int64) | integer(int64) |
| menuName | 菜单名称 | body | true | string | string |
| perms | 权限标识 | body | false | string | string |
| icon | 菜单图标 | body | false | string | string |
| path | 路由地址 | body | false | string | string |
| status | 菜单状态(0正常 1停用) | body | true | string | string |
| typeId | 菜单状态(0正常 1停用) | body | true | string | string |
| appId | 应用ID | body | true | integer(int64) | integer(int64) |
| type | 单点类型 | body | false | integer(int32) | integer(int32) |
| areaCode | 区域代码 | body | false | string | string |
| isCars | 是否铁路工程管理平台链接 | body | false | integer(int32) | integer(int32) |
| sort | 排序 | body | false | integer(int32) | integer(int32) |
| isWebDisplay | 是否web显示 | body | false | integer(int32) | integer(int32) |
| isWechatDisplay | 是否微信显示 | body | false | integer(int32) | integer(int32) |
| attachments | 附件列表 | body | false | array | AttachmentsVO |
| └─ id | 文件ID |  | false | integer(int64) | integer(int64) |
| └─ fileName | 文件名称 |  | false | string | string |
| └─ originalName | 原始文件名 |  | false | string | string |
| └─ filePath | 文件路径 |  | false | string | string |
| └─ fileUrl | 文件访问URL |  | false | string | string |
| └─ fileSize | 文件大小(字节) |  | false | integer(int64) | integer(int64) |
| └─ contentType | 文件类型 |  | false | string | string |
| └─ storageType | 存储类型 |  | false | string | string |
| └─ businessType | 业务类型 |  | false | string | string |
| └─ businessId | 业务ID |  | false | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultBoolean |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": false
}
```

[返回目录](<../目录.md#tag-菜单接口>)

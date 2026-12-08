# 查询组织菜单列表

**接口地址**：`/znjz/ibp-service/api/organization-menu/{organizationId}/menu-list`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据组织ID查询组织菜单列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| organizationId |  | path | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListMenuInfoVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | MenuInfoVo |
| └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ id | 菜单ID | integer(int64) | integer(int64) |
| └─ menuName | 菜单名称 | string | string |
| └─ perms | 权限标识 | string | string |
| └─ icon | 菜单图标 | string | string |
| └─ path | 路由地址 | string | string |
| └─ status | 菜单状态(0正常 1停用) | string | string |
| └─ typeId | 菜单类型ID | string | string |
| └─ typeName | 菜单类型名称 | string | string |
| └─ appId | 应用ID | integer(int64) | integer(int64) |
| └─ appName | 应用名称 | string | string |
| └─ type | 单点类型 | integer(int32) | integer(int32) |
| └─ areaCode | 区域代码 | string | string |
| └─ isCars | 是否铁路工程管理平台模块 | integer(int32) | integer(int32) |
| └─ isWebDisplay | 是否web显示 | integer(int32) | integer(int32) |
| └─ isWechatDisplay | 是否微信显示 | integer(int32) | integer(int32) |
| └─ sort | 排序 | integer(int32) | integer(int32) |
| └─ attachments | 附件列表 | array | AttachmentsVO |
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
      "id": 0, // 菜单ID
      "menuName": "", // 菜单名称
      "perms": "", // 权限标识
      "icon": "", // 菜单图标
      "path": "", // 路由地址
      "status": "", // 菜单状态(0正常 1停用)
      "typeId": "", // 菜单类型ID
      "typeName": "", // 菜单类型名称
      "appId": 0, // 应用ID
      "appName": "", // 应用名称
      "type": 0, // 单点类型
      "areaCode": "", // 区域代码
      "isCars": 0, // 是否铁路工程管理平台模块
      "isWebDisplay": 0, // 是否web显示
      "isWechatDisplay": 0, // 是否微信显示
      "sort": 0, // 排序
      "attachments": [ // 附件列表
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
  ]
}
```

[返回目录](<../目录.md#tag-组织机构菜单配置>)

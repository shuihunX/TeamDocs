# 更新权限定义

**接口地址**：`/znjz/ibp-service/api/perm-define/update`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：更新权限定义

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id | 主键ID(更新时传入) | body | false | integer(int64) | integer(int64) |
| parentId | 父节点ID(0为顶级) | body | true | integer(int64) | integer(int64) |
| permCode | 权限标识 | body | true | string | string |
| permName | 权限名称 | body | true | string | string |
| permType | 类型(1-模块,2-按钮) | body | true | integer(int32) | integer(int32) |
| sort | 排序 | body | false | integer(int32) | integer(int32) |
| status | 状态(0-启用,1-停用) | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPermDefineTreeVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 权限定义树VO | PermDefineTreeVO | PermDefineTreeVO |
| └─ id | 主键ID | integer(int64) | integer(int64) |
| └─ parentId | 父节点ID | integer(int64) | integer(int64) |
| └─ permCode | 权限标识 | string | string |
| └─ permName | 权限名称 | string | string |
| └─ permType | 类型(1-模块,2-按钮) | integer(int32) | integer(int32) |
| └─ permTypeName | 类型名称 | string | string |
| └─ sort | 排序 | integer(int32) | integer(int32) |
| └─ status | 状态(0-启用,1-停用) | integer(int32) | integer(int32) |
| └─ children | 子节点 | array | object |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 权限定义树VO
    "id": 0, // 主键ID
    "parentId": 0, // 父节点ID
    "permCode": "", // 权限标识
    "permName": "", // 权限名称
    "permType": 0, // 类型(1-模块,2-按钮)
    "permTypeName": "", // 类型名称
    "sort": 0, // 排序
    "status": 0, // 状态(0-启用,1-停用)
    "children": [ // 子节点
      ""
    ]
  }
}
```

[返回目录](<../目录.md#tag-权限定义管理>)

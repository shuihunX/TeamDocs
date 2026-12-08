# 获取权限定义列表（平铺）

**接口地址**：`/znjz/ibp-service/api/perm-define/list`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取权限定义列表（平铺）

**请求参数**：

无

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListPermDefineTreeVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | PermDefineTreeVO |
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
  "data": [
    {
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
  ]
}
```

[返回目录](<../目录.md#tag-权限定义管理>)

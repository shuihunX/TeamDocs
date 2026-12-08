# 修改部门

**接口地址**：`/znjz/ibp-service/api/department/update`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：修改部门信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id | 部门ID | body | false | integer(int64) | integer(int64) |
| deptName | 部门名称 | body | true | string | string |
| parentId | 父部门ID | body | false | integer(int64) | integer(int64) |
| organizationId | 所属组织ID | body | true | integer(int64) | integer(int64) |
| nameAbbr | 部门简称 | body | false | string | string |
| isLeaf | 是否为叶子节点 (0:有下级, 1:无下级) | body | false | integer(int32) | integer(int32) |
| priority | 显示优先级 | body | false | integer(int32) | integer(int32) |
| type | 部门类型 | body | false | string | string |
| grade | 部门等级 | body | false | string | string |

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

[返回目录](<../目录.md#tag-部门管理>)

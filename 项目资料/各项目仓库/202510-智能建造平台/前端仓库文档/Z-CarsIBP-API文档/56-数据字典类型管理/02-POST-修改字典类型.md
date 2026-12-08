# 修改字典类型

**接口地址**：`/znjz/ibp-service/api/dict/type/update`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：修改字典类型

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id | 字典数据ID | body | false | integer(int64) | integer(int64) |
| dictCode | 字典编码 | body | true | string | string |
| dictName | 字典名称 | body | true | string | string |
| status | 状态(0:禁用 1:启用) | body | true | integer(int32) | integer(int32) |
| remark | 备注 | body | false | string | string |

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

[返回目录](<../目录.md#tag-数据字典类型管理>)

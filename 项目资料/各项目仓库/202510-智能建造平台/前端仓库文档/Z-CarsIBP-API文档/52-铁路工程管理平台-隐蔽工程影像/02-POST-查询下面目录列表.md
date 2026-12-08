# 查询下面目录列表

**接口地址**：`/znjz/ibp-service/api/hid/imaging/getItemNameList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：通过项目id+工点id+itemnane(支持模糊匹配名称)查询下面目录列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| action |  | body | false | string | string |
| projectid | 项目ID | body | true | string | string |
| siteid | 工点ID | body | false | string | string |
| itemname | 名称 支持模糊查询,为空时查找所有 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListHEIItemNameVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | HEIItemNameVo |
| └─ id | 数据ID | integer(int32) | integer(int32) |
| └─ name | 名称 | string | string |
| └─ typecode | 数据类型 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0, // 数据ID
      "name": "", // 名称
      "typecode": "" // 数据类型
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隐蔽工程影像>)

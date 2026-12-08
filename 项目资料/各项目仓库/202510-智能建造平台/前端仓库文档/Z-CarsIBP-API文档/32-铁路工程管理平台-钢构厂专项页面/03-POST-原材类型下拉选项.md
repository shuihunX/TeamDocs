# 原材类型下拉选项

**接口地址**：`/znjz/ibp-service/api/ssf/special/rawMaterialTypeList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：从原料管理表的原料类型字段去重获取

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| orderBy | 排序字段 | body | false | string | string |
| isAsc | 是否升序排序 | body | false | boolean | boolean |
| projectId | 项目ID | body | true | string | string |
| sectionId | 标段ID | body | false | string | string |
| sectionAreaCode | 钢构厂工区编码，用于页面上下文限定 | body | false | string | string |
| rawMaterialType | 原料类型，传“全部”或不传时不筛选 | body | false | string | string |
| rawMaterialName | 原料名称，支持模糊查询 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListString |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    ""
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-钢构厂专项页面>)

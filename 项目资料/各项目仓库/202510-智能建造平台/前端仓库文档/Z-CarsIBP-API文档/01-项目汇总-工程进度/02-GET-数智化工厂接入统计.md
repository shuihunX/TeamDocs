# 数智化工厂接入统计

**接口地址**：`/znjz/ibp-service/api/project-tun-progress/factory-statistics`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：查询项目下各类型工厂的接入数量

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | query | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListFactoryItemVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | FactoryItemVO |
| └─ startedCount | 开工数量 | integer(int32) | integer(int32) |
| └─ totalCount | 总数量 | integer(int32) | integer(int32) |
| └─ factoryName | 工厂名称 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "startedCount": 0, // 开工数量
      "totalCount": 0, // 总数量
      "factoryName": "" // 工厂名称
    }
  ]
}
```

[返回目录](<../目录.md#tag-项目汇总-工程进度>)

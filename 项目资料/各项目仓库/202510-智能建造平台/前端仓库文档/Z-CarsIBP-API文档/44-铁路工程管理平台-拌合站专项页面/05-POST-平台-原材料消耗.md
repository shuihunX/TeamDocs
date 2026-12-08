# 平台-原材料消耗

**接口地址**：`/znjz/ibp-service/api/mixPecial/materialConsumeStats`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：平台-原材料消耗

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | false | string | string |
| startTime | 开始时间 yyyy-MM-dd HH:mm:ss | body | false | string(date-time) | string(date-time) |
| endTime | 结束时间 yyyy-MM-dd HH:mm:ss | body | false | string(date-time) | string(date-time) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListMaterialConsumeVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | MaterialConsumeVO |
| └─ materialBaseName | 基础材料名称 | string | string |
| └─ consumeTotal | 消耗总量 | number | number |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "materialBaseName": "细骨料", // 基础材料名称
      "consumeTotal": 37.8 // 消耗总量
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站专项页面>)

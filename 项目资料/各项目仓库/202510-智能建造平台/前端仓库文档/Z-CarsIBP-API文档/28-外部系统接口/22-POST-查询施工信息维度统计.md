# 查询施工信息维度统计

**接口地址**：`/znjz/ibp-service/api/zndx/getWorkInfoDimensions`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据项目、标段、工区、工点等维度统计施工信息数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| raw |  | body | false | object | object |
| config |  | body | false | JSONConfig | JSONConfig |
| └─ keyComparator |  |  | false | object | object |
| └─ ignoreError |  |  | false | boolean | boolean |
| └─ ignoreCase |  |  | false | boolean | boolean |
| └─ dateFormat |  |  | false | string | string |
| └─ ignoreNullValue |  |  | false | boolean | boolean |
| └─ transientSupport |  |  | false | boolean | boolean |
| └─ stripTrailingZeros |  |  | false | boolean | boolean |
| └─ checkDuplicate |  |  | false | boolean | boolean |
| └─ writeLongAsString |  |  | false | boolean | boolean |
| └─ order |  |  | false | boolean | boolean |
| empty |  | body | false | boolean | boolean |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListWorkInfoDimensionsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | WorkInfoDimensionsVO |
| └─ sectionName | 标段名称 | string | string |
| └─ buildName | 工区名称 | string | string |
| └─ buildId | 工区ID | string | string |
| └─ siteName | 工点名称 | string | string |
| └─ workSiteCount | 施工工点数量 | integer(int32) | integer(int32) |
| └─ dayProgress | 当日完成数量 | integer(int32) | integer(int32) |
| └─ monthProgress | 当月完成数量 | integer(int32) | integer(int32) |
| └─ totalProgress | 累计完成数量 | integer(int32) | integer(int32) |
| └─ totalUnProgress | 累计异常数量 | integer(int32) | integer(int32) |
| └─ dayMileage | 当日施工里程 | number(float) | number(float) |
| └─ monthMileage | 当月施工里程 | number(float) | number(float) |
| └─ totalMileage | 累计施工里程 | number(float) | number(float) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "sectionName": "", // 标段名称
      "buildName": "", // 工区名称
      "buildId": "", // 工区ID
      "siteName": "", // 工点名称
      "workSiteCount": 0, // 施工工点数量
      "dayProgress": 0, // 当日完成数量
      "monthProgress": 0, // 当月完成数量
      "totalProgress": 0, // 累计完成数量
      "totalUnProgress": 0, // 累计异常数量
      "dayMileage": 0, // 当日施工里程
      "monthMileage": 0, // 当月施工里程
      "totalMileage": 0 // 累计施工里程
    }
  ]
}
```

[返回目录](<../目录.md#tag-外部系统接口>)

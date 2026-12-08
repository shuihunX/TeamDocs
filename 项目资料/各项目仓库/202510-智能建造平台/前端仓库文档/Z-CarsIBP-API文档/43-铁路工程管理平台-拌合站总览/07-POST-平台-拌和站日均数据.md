# 平台-拌和站日均数据

**接口地址**：`/znjz/ibp-service/api/mixing/mixDailyAverage`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：平台-拌和站日均数据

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
| 200 | OK | ResultMixDailyAverageVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 拌和站生产概况平均值 | MixDailyAverageVO | MixDailyAverageVO |
| └─ dailyAverageVolume | 日均方量 | number(double) | number(double) |
| └─ monthlyAverageVolume | 月均方量 | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 拌和站生产概况平均值
    "dailyAverageVolume": 0, // 日均方量
    "monthlyAverageVolume": 0 // 月均方量
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-拌合站总览>)

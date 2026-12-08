# 获取隐蔽工程影像看板统计数据

**接口地址**：`/znjz/ibp-service/api/hid/imaging/getStatistics`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：前端传入工点ID，实时调用远程接口并返回昨日、近7天、本月及评分趋势统计数据，不落库

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| siteId |  | query | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultHidImagingStatisticsDashboardVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | HidImagingStatisticsDashboardVO | HidImagingStatisticsDashboardVO |
| └─ siteId | 工点ID | string | string |
| └─ siteName | 工点名称 | string | string |
| └─ yesterday | 昨日上传量和平均分 | HidImagingStatisticsPeriodVO | HidImagingStatisticsPeriodVO |
| │ └─ uploadCount | 上传数量 | integer(int64) | integer(int64) |
| │ └─ averageScore | 平均分，无评分数据时为null | number | number |
| └─ recentSevenDays | 近7天上传量和平均分 | HidImagingStatisticsPeriodVO | HidImagingStatisticsPeriodVO |
| │ └─ uploadCount | 上传数量 | integer(int64) | integer(int64) |
| │ └─ averageScore | 平均分，无评分数据时为null | number | number |
| └─ currentMonth | 本月上传量和平均分 | HidImagingStatisticsPeriodVO | HidImagingStatisticsPeriodVO |
| │ └─ uploadCount | 上传数量 | integer(int64) | integer(int64) |
| │ └─ averageScore | 平均分，无评分数据时为null | number | number |
| └─ maxScore | 统计区间最高分，无评分数据时为null | number | number |
| └─ minScore | 统计区间最低分，无评分数据时为null | number | number |
| └─ recentSevenDaysTrend | 近7天评分趋势，仅包含日期和平均分 | array | HidImagingStatisticsTrendVO |
| │ └─ date | 统计日期 | string | string |
| │ └─ averageScore | 当日平均分，无评分数据时为null | number | number |
| └─ currentMonthTrend | 本月评分趋势，仅包含日期和平均分 | array | HidImagingStatisticsTrendVO |
| │ └─ date | 统计日期 | string | string |
| │ └─ averageScore | 当日平均分，无评分数据时为null | number | number |
| └─ generatedAt | 远程接口生成时间 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "siteId": "", // 工点ID
    "siteName": "", // 工点名称
    "yesterday": { // 昨日上传量和平均分
      "uploadCount": 0, // 上传数量
      "averageScore": 0 // 平均分，无评分数据时为null
    },
    "recentSevenDays": { // 近7天上传量和平均分
      "uploadCount": 0, // 上传数量
      "averageScore": 0 // 平均分，无评分数据时为null
    },
    "currentMonth": { // 本月上传量和平均分
      "uploadCount": 0, // 上传数量
      "averageScore": 0 // 平均分，无评分数据时为null
    },
    "maxScore": 0, // 统计区间最高分，无评分数据时为null
    "minScore": 0, // 统计区间最低分，无评分数据时为null
    "recentSevenDaysTrend": [ // 近7天评分趋势，仅包含日期和平均分
      {
        "date": "", // 统计日期
        "averageScore": 0 // 当日平均分，无评分数据时为null
      }
    ],
    "currentMonthTrend": [ // 本月评分趋势，仅包含日期和平均分
      {
        "date": "", // 统计日期
        "averageScore": 0 // 当日平均分，无评分数据时为null
      }
    ],
    "generatedAt": "" // 远程接口生成时间
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隐蔽工程影像统计>)

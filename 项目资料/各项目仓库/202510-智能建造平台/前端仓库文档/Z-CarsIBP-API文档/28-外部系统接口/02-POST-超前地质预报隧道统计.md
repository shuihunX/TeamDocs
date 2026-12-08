# 超前地质预报隧道统计

**接口地址**：`/znjz/ibp-service/api/zndx/tunnelForecastInfoStatus`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按标段查询各隧道的超前地质预报统计

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目ID | body | false | integer(int64) | integer(int64) |
| sectionId | 标段ID | body | false | integer(int64) | integer(int64) |
| tunnelId | 隧道ID | body | false | integer(int64) | integer(int64) |
| buildId | 构筑物ID，等同于隧道ID | body | false | integer(int64) | integer(int64) |
| sourceId | 兼容旧调用的来源ID | body | false | integer(int64) | integer(int64) |
| orgScope | 兼容旧调用的组织范围：PROJECT、SECTION、TUNNEL | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListForecastTunnelStatsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ForecastTunnelStatsVO |
| └─ serialNumber | 序号 | string | string |
| └─ total | 是否合计行 | boolean | boolean |
| └─ tunnelId | 隧道ID | integer(int64) | integer(int64) |
| └─ tunnelName | 隧道名称 | string | string |
| └─ siteCount | 工点数 | integer(int64) | integer(int64) |
| └─ transientElectromagnetic | 瞬变电磁 | ForecastMethodStatsVO | ForecastMethodStatsVO |
| │ └─ shouldDo | 应做长度 | number | number |
| │ └─ done | 实做长度 | number | number |
| │ └─ completionRate | 完成率 | string | string |
| └─ deepenedBlastHole | 加深炮孔 | ForecastMethodStatsVO | ForecastMethodStatsVO |
| │ └─ shouldDo | 应做长度 | number | number |
| │ └─ done | 实做长度 | number | number |
| │ └─ completionRate | 完成率 | string | string |
| └─ seismicWaveReflection | 地震波反射 | ForecastMethodStatsVO | ForecastMethodStatsVO |
| │ └─ shouldDo | 应做长度 | number | number |
| │ └─ done | 实做长度 | number | number |
| │ └─ completionRate | 完成率 | string | string |
| └─ electromagneticWaveReflection | 电磁波反射 | ForecastMethodStatsVO | ForecastMethodStatsVO |
| │ └─ shouldDo | 应做长度 | number | number |
| │ └─ done | 实做长度 | number | number |
| │ └─ completionRate | 完成率 | string | string |
| └─ advancedHorizontalDrilling | 超前水平钻探 | ForecastMethodStatsVO | ForecastMethodStatsVO |
| │ └─ shouldDo | 应做长度 | number | number |
| │ └─ done | 实做长度 | number | number |
| │ └─ completionRate | 完成率 | string | string |
| └─ redWarningCount | 红色预警（段） | integer(int64) | integer(int64) |
| └─ yellowWarningCount | 黄色预警（段） | integer(int64) | integer(int64) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "serialNumber": "", // 序号
      "total": false, // 是否合计行
      "tunnelId": 0, // 隧道ID
      "tunnelName": "", // 隧道名称
      "siteCount": 0, // 工点数
      "transientElectromagnetic": { // 瞬变电磁
        "shouldDo": 0, // 应做长度
        "done": 0, // 实做长度
        "completionRate": "" // 完成率
      },
      "deepenedBlastHole": { // 加深炮孔
        "shouldDo": 0, // 应做长度
        "done": 0, // 实做长度
        "completionRate": "" // 完成率
      },
      "seismicWaveReflection": { // 地震波反射
        "shouldDo": 0, // 应做长度
        "done": 0, // 实做长度
        "completionRate": "" // 完成率
      },
      "electromagneticWaveReflection": { // 电磁波反射
        "shouldDo": 0, // 应做长度
        "done": 0, // 实做长度
        "completionRate": "" // 完成率
      },
      "advancedHorizontalDrilling": { // 超前水平钻探
        "shouldDo": 0, // 应做长度
        "done": 0, // 实做长度
        "completionRate": "" // 完成率
      },
      "redWarningCount": 0, // 红色预警（段）
      "yellowWarningCount": 0 // 黄色预警（段）
    }
  ]
}
```

[返回目录](<../目录.md#tag-外部系统接口>)

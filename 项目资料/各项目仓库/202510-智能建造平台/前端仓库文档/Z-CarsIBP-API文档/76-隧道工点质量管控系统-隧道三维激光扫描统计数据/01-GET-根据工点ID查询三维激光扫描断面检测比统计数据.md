# 根据工点ID查询三维激光扫描断面检测比统计数据

**接口地址**：`/znjz/ibp-service/api/laser/statisticsScanPercent/{siteId}`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：返回开挖、初支和二衬的平均扫描比、扫描长度及施工长度

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| siteId |  | path | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultLaserScanPercentStatisticsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 三维激光扫描断面检测比统计数据 | LaserScanPercentStatisticsVO | LaserScanPercentStatisticsVO |
| └─ id | 工点ID | integer(int64) | integer(int64) |
| └─ constructSupportScanConstructPercent | 开挖平均扫描比 | number(double) | number(double) |
| └─ constructSupportScanLength | 开挖扫描长度 | number(double) | number(double) |
| └─ constructSupportConstructLength | 开挖施工长度 | number(double) | number(double) |
| └─ firstSupportScanConstructPercent | 初支平均扫描比 | number(double) | number(double) |
| └─ firstSupportScanLength | 初支扫描长度 | number(double) | number(double) |
| └─ firstSupportConstructLength | 初支施工长度 | number(double) | number(double) |
| └─ secondLiningSupportScanConstructPercent | 二衬平均扫描比 | number(double) | number(double) |
| └─ secondLiningSupportScanLength | 二衬扫描长度 | number(double) | number(double) |
| └─ secondLiningSupportConstructLength | 二衬施工长度 | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 三维激光扫描断面检测比统计数据
    "id": 0, // 工点ID
    "constructSupportScanConstructPercent": 0, // 开挖平均扫描比
    "constructSupportScanLength": 0, // 开挖扫描长度
    "constructSupportConstructLength": 0, // 开挖施工长度
    "firstSupportScanConstructPercent": 0, // 初支平均扫描比
    "firstSupportScanLength": 0, // 初支扫描长度
    "firstSupportConstructLength": 0, // 初支施工长度
    "secondLiningSupportScanConstructPercent": 0, // 二衬平均扫描比
    "secondLiningSupportScanLength": 0, // 二衬扫描长度
    "secondLiningSupportConstructLength": 0 // 二衬施工长度
  }
}
```

[返回目录](<../目录.md#tag-隧道工点质量管控系统-隧道三维激光扫描统计数据>)

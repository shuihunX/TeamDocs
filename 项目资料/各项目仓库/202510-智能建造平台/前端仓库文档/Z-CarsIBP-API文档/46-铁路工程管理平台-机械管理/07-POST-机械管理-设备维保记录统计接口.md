# 机械管理-设备维保记录统计接口

**接口地址**：`/znjz/ibp-service/api/maintenance/countMaintenance`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：机械管理-设备维保记录统计接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目id | body | false | string | string |
| sectionIds | 标段id串 （‘,’分隔） | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultCountMaintenanceVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 设备维保记录统计VO | CountMaintenanceVO | CountMaintenanceVO |
| └─ maintenanced | 待维保设备，单位台 | integer(int32) | integer(int32) |
| └─ monthMaintenance | 30天内需维保设备，单位台 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 设备维保记录统计VO
    "maintenanced": 0, // 待维保设备，单位台
    "monthMaintenance": 0 // 30天内需维保设备，单位台
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-机械管理>)

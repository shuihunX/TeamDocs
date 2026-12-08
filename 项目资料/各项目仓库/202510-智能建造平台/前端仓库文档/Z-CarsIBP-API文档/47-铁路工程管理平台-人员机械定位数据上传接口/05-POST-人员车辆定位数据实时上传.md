# 人员车辆定位数据实时上传

**接口地址**：`/znjz/ibp-service/api/machine/person-plate/real-time`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：人员车辆定位数据实时上传

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| body |  | body | true | array | MachinePositioningRealtimeDataDTO |
| └─ siteId | 工点ID |  | true | string | string |
| └─ personMachineId | 人员设备ID，对应机械设备下载里面的对应ID |  | false | string | string |
| └─ type | 类型：1、人员，2、车辆或设备 |  | true | integer(int32) | integer(int32) |
| └─ cardNo | 定位卡号 |  | true | string | string |
| └─ direction | 方向（1：主基站往辅基站方向；2：辅站往主基站方向） |  | true | integer(int32) | integer(int32) |
| └─ mile | 里程 |  | true | string | string |
| └─ distance | 距洞口距离 |  | true | string | string |
| └─ directionNum | 方向 负数为左 |  | true | string | string |
| └─ height | 高度 负数为左 |  | true | string | string |
| └─ position | 当前位置(单位米) |  | true | string | string |
| └─ power | 电量（1-100%） |  | false | number(float) | number(float) |
| └─ produceTime | 采集时间 yyyy-MM-dd HH:mm:ss |  | true | string(date-time) | string(date-time) |
| └─ sourceSys | 来源系统 |  | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultString |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": ""
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员机械定位数据上传接口>)

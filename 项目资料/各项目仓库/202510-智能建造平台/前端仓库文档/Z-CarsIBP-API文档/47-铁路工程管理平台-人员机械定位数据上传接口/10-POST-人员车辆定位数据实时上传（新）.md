# 人员车辆定位数据实时上传（新）

**接口地址**：`/znjz/ibp-service/api/machine/new/person-plate/real-time`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：新接口规范，入参使用 siteCode + deviceCode，data 为定位数据列表，根据 siteCode 查 siteId 并校验工点权限后发往新交换机

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| siteCode | 工点编码 | body | true | string | string |
| siteId | 工点ID，由服务端根据 siteCode 填充，前端无需传入（传入也会被覆盖） | body | false | integer(int64) | integer(int64) |
| deviceCode | 定位设备编码，平台登记备案 | body | true | string | string |
| data | 定位数据列表 | body | true | array | NewPositioningRealtimeDataDTO |
| └─ personId | 人员ID，3.2下载的人员uuid，临时访客时为2.4临时人员id |  | false | string | string |
| └─ machineId | 机械设备ID，无ID传空 |  | false | string | string |
| └─ personMachineId | 人员设备ID，对应机械设备下载里面的对应ID |  | false | string | string |
| └─ type | 类型：1.人员 2.车辆或设备 3.来访人员 |  | true | integer(int32) | integer(int32) |
| └─ cardNo | 定位卡号；固定定位卡与定位卡号一致；发卡机则为实际发卡机的定位卡号 |  | true | string | string |
| └─ mile | 里程 |  | true | string | string |
| └─ distance | 距工点开挖起始点距离；从起始点到掌子面为正，反之为负 |  | true | string | string |
| └─ directionNum | 方向（小里程为负数） |  | false | number(double) | number(double) |
| └─ height | 高度 |  | false | number(double) | number(double) |
| └─ position | 当前位置，单位：米；面向掌子面方向，中线为0，左为负，右为正 |  | false | string | string |
| └─ power | 电量（1-100%） |  | true | integer(int32) | integer(int32) |
| └─ produceTime | 采集时间，格式：yyyy-MM-dd HH:mm:ss |  | true | string(date-time) | string(date-time) |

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

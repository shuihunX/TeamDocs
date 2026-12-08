# 分页查询设备注册信息

**接口地址**：`/znjz/ibp-service/api/machine/device/register/page`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：分页查询设备注册信息，支持时间区间查询

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| startTime | 开始时间 | body | false | string(date-time) | string(date-time) |
| endTime | 结束时间 | body | false | string(date-time) | string(date-time) |
| projectId | 项目ID | body | false | string | string |
| sectionId | 标段ID | body | false | string | string |
| siteId | 工点ID | body | false | string | string |
| deviceId | 设备唯一识别码 | body | false | string | string |
| deviceType | 设备类型，1：门禁设备，2：人脸设备，3：Zigbee定位设备，4：UWB双模定位设备，5：UWB单模定位设备，6：语音信息联动屏，7：台车参考点设备，8：气体检测设备，9：车牌识别设备，10：电子围栏 | body | false | integer(int32) | integer(int32) |
| deviceName | 设备名称 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultMachineDeviceInfoVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultMachineDeviceInfoVO | PageResultMachineDeviceInfoVO |
| └─ records | 数据列表 | array | MachineDeviceInfoVO |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ └─ siteId | 工点ID | integer(int64) | integer(int64) |
| │ └─ deviceId | 设备唯一识别码 | string | string |
| │ └─ deviceType | 设备类型，1：门禁设备，2：人脸设备，3：Zigbee定位设备，4：UWB双模定位设备，5：UWB单模定位设备，6：语音信息联动屏，7：台车参考点设备，8：气体检测设备，9：车牌识别设备，10：电子围栏 | integer(int32) | integer(int32) |
| │ └─ deviceName | 设备名称 | string | string |
| │ └─ inlX | 距离洞口（米） | number(double) | number(double) |
| │ └─ latitude | 纬度 | string | string |
| │ └─ longitude | 经度 | string | string |
| │ └─ elevation | 高程 | string | string |
| │ └─ nx | X坐标 | number(double) | number(double) |
| │ └─ ny | Y坐标 | number(double) | number(double) |
| └─ total | 总记录数 | integer(int64) | integer(int64) |
| └─ pageNum | 当前页码 | integer(int64) | integer(int64) |
| └─ pageSize | 每页数量 | integer(int64) | integer(int64) |
| └─ totalPages | 总页数 | integer(int64) | integer(int64) |
| └─ hasPrevious | 是否有上一页 | boolean | boolean |
| └─ hasNext | 是否有下一页 | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 分页响应结果
    "records": [ // 数据列表
      {
        "createTime": "", // 创建时间
        "updateTime": "", // 修改时间
        "id": 0, // 主键ID
        "projectId": 0, // 项目ID
        "sectionId": 0, // 标段ID
        "siteId": 0, // 工点ID
        "deviceId": "", // 设备唯一识别码
        "deviceType": 0, // 设备类型，1：门禁设备，2：人脸设备，3：Zigbee定位设备，4：UWB双模定位设备，5：UWB单模定位设备，6：语音信息联动屏，7：台车参考点设备，8：气体检测设备，9：车牌识别设备，10：电子围栏
        "deviceName": "", // 设备名称
        "inlX": 0, // 距离洞口（米）
        "latitude": "", // 纬度
        "longitude": "", // 经度
        "elevation": "", // 高程
        "nx": 0, // X坐标
        "ny": 0 // Y坐标
      }
    ],
    "total": 0, // 总记录数
    "pageNum": 0, // 当前页码
    "pageSize": 0, // 每页数量
    "totalPages": 0, // 总页数
    "hasPrevious": false, // 是否有上一页
    "hasNext": false // 是否有下一页
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员机械定位数据上传接口>)

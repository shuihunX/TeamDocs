# 查询锚杆详情

**接口地址**：`/znjz/ibp-service/api/zndx/getAnchorDetail`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：分页查询锚杆施工成果详情数据(暂未确认)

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
| 200 | OK | ResultListAnchorDetailVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | AnchorDetailVO |
| └─ stockcode | 锚杆编码 | string | string |
| └─ mgsd | 锚杆入孔深度 | number(double) | number(double) |
| └─ mgType | 锚杆类型 | integer(int32) | integer(int32) |
| └─ stirTime | 树脂搅拌时间 | integer(int32) | integer(int32) |
| └─ waitTime | 树脂等待时间 | integer(int32) | integer(int32) |
| └─ startTime | 锚杆推进开始时间 | string(date-time) | string(date-time) |
| └─ endTime | 锚杆推进结束时间 | string(date-time) | string(date-time) |
| └─ holedata | 钻孔成果数据 | array | HoleDataVO |
| │ └─ holecode | 孔号 | integer(int32) | integer(int32) |
| │ └─ holedepth | 孔深 | number(double) | number(double) |
| │ └─ holetype | 孔类型 | string | string |
| │ └─ starttime | 孔开始时间 | string(date-time) | string(date-time) |
| │ └─ endtime | 孔结束时间 | string(date-time) | string(date-time) |
| │ └─ boomId | 大臂编号 | integer(int32) | integer(int32) |
| │ └─ startX | 开始点X坐标 | string | string |
| │ └─ startY | 开始点Y坐标 | string | string |
| │ └─ startZ | 开始点Z坐标 | string | string |
| │ └─ endX | 结束点X坐标 | string | string |
| │ └─ endY | 结束点Y坐标 | string | string |
| │ └─ endZ | 结束点Z坐标 | string | string |
| └─ prestress | 锁定预拉力 | integer(int32) | integer(int32) |
| └─ locktorque | 锁定扭矩 | number(double) | number(double) |
| └─ grouting | 注浆量 | number(double) | number(double) |
| └─ pressure | 注浆压力 | number(double) | number(double) |
| └─ prestartTime | 注浆开始时间 | string(date-time) | string(date-time) |
| └─ preendTime | 注浆结束时间 | string(date-time) | string(date-time) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "stockcode": "", // 锚杆编码
      "mgsd": 0, // 锚杆入孔深度
      "mgType": 0, // 锚杆类型
      "stirTime": 0, // 树脂搅拌时间
      "waitTime": 0, // 树脂等待时间
      "startTime": "", // 锚杆推进开始时间
      "endTime": "", // 锚杆推进结束时间
      "holedata": [ // 钻孔成果数据
        {
          "holecode": 0, // 孔号
          "holedepth": 0, // 孔深
          "holetype": "", // 孔类型
          "starttime": "", // 孔开始时间
          "endtime": "", // 孔结束时间
          "boomId": 0, // 大臂编号
          "startX": "", // 开始点X坐标
          "startY": "", // 开始点Y坐标
          "startZ": "", // 开始点Z坐标
          "endX": "", // 结束点X坐标
          "endY": "", // 结束点Y坐标
          "endZ": "" // 结束点Z坐标
        }
      ],
      "prestress": 0, // 锁定预拉力
      "locktorque": 0, // 锁定扭矩
      "grouting": 0, // 注浆量
      "pressure": 0, // 注浆压力
      "prestartTime": "", // 注浆开始时间
      "preendTime": "" // 注浆结束时间
    }
  ]
}
```

[返回目录](<../目录.md#tag-外部系统接口>)

# 下载延误处置信息接口

**接口地址**：`/znjz/ibp-service/api/geological/forecasting/getWarnDealInfo`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：下载延误处置信息接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sitecode | 工点ID | body | true | string | string |
| startdate | 开始时间,yyyy-MM-dd格式 | body | true | string | string |
| enddate | 结束时间,yyyy-MM-dd格式 | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListWarnDealInfoVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | WarnDealInfoVo |
| └─ warnid | 数据ID | integer(int64) | integer(int64) |
| └─ warntype | 类型 1表示分段信息 2表示延误 | integer(int32) | integer(int32) |
| └─ dkname | 处置预警时掌子面里程冠号 | string | string |
| └─ dkilo | 处置预警时掌子面里程值 | number(double) | number(double) |
| └─ handledesc | 处置预警拟采取措施/延误说明 | string | string |
| └─ description | 风险里程与实际开挖情况对比说明 | string | string |
| └─ handletime | 处置时间 | string | string |
| └─ liableusername | 处置人姓名 | string | string |
| └─ liableuserno | 处置人身份证号 | string | string |
| └─ liableuserphone | 处置人电话 | integer(int64) | integer(int64) |
| └─ handleresult | 处置结果 0表示处置中，1表示已处置。当类型为延误时为空 | integer(int32) | integer(int32) |
| └─ method | 预报方法 | string | string |
| └─ delay | 延误/临近长度 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "warnid": 0, // 数据ID
      "warntype": 0, // 类型 1表示分段信息 2表示延误
      "dkname": "", // 处置预警时掌子面里程冠号
      "dkilo": 0, // 处置预警时掌子面里程值
      "handledesc": "", // 处置预警拟采取措施/延误说明
      "description": "", // 风险里程与实际开挖情况对比说明
      "handletime": "", // 处置时间
      "liableusername": "", // 处置人姓名
      "liableuserno": "", // 处置人身份证号
      "liableuserphone": 0, // 处置人电话
      "handleresult": 0, // 处置结果 0表示处置中，1表示已处置。当类型为延误时为空
      "method": "", // 预报方法
      "delay": "" // 延误/临近长度
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-超前地质预报>)

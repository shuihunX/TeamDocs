# 下载设计地质信息

**接口地址**：`/znjz/ibp-service/api/geological/forecasting/getGeologicalInfo`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：下载设计地质信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| siteID | 工点ID | body | true | string | string |
| startdate | 开始时间,yyyy-MM-dd格式 | body | true | string | string |
| enddate | 结束时间,yyyy-MM-dd格式 | body | true | string | string |
| method | 方法类型,0:其他1:地震波反射2:水平声波剖面3:陆地声呐4:电磁波反射5:高分辨直流电6:瞬变电磁7:掌子面素描8:洞身素描12:地表补充地质调查13:超前水平钻14:加深炮孔 | body | true | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListGeologicalInfoVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | GeologicalInfoVo |
| └─ id | 数据ID | string | string |
| └─ siteid | 工点id | string | string |
| └─ method | 类型,1:熔岩发育度 2:瓦斯影响度 3:地应力影响度 4：涌水涌泥程度 5：断层稳定程度 | integer(int32) | integer(int32) |
| └─ dkname | 里程冠号 | string | string |
| └─ startdkilo | 起点里程值 | string | string |
| └─ length | 预报长度 | integer(int64) | integer(int64) |
| └─ dzxxfj | 地质信息分级1：简单； 2：中等复杂； 3：较复杂； 4：复杂； | integer(int32) | integer(int32) |
| └─ enddkilo | 结束里程值 | string | string |
| └─ createdate | 上传时间 | string | string |
| └─ updatedate | 修改时间 | string | string |
| └─ userflag | 删除标志 | integer(int32) | integer(int32) |
| └─ revices | 修改原因 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": "", // 数据ID
      "siteid": "", // 工点id
      "method": 0, // 类型,1:熔岩发育度 2:瓦斯影响度 3:地应力影响度 4：涌水涌泥程度 5：断层稳定程度
      "dkname": "", // 里程冠号
      "startdkilo": "", // 起点里程值
      "length": 0, // 预报长度
      "dzxxfj": 0, // 地质信息分级1：简单； 2：中等复杂； 3：较复杂； 4：复杂；
      "enddkilo": "", // 结束里程值
      "createdate": "", // 上传时间
      "updatedate": "", // 修改时间
      "userflag": 0, // 删除标志
      "revices": "" // 修改原因
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-超前地质预报>)

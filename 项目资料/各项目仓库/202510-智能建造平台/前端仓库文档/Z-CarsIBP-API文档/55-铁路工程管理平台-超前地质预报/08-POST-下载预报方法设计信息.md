# 下载预报方法设计信息

**接口地址**：`/znjz/ibp-service/api/geological/forecasting/getForecastInfoDesign`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：下载预报方法设计信息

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
| 200 | OK | ResultListForecastInfoDesignVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ForecastInfoDesignVo |
| └─ id | 数据ID | string | string |
| └─ siteid | 工点ID | string | string |
| └─ method | 方法类型 | string | string |
| └─ dkname | 里程冠号 | string | string |
| └─ dkstartmail | 开始里程 | string | string |
| └─ dkendmail | 结束里程 | string | string |
| └─ minsm | 最小埋深 | string | string |
| └─ length | 设计长度 | string | string |
| └─ pknumber | 炮孔数量 | string | string |
| └─ qxnumber | 取芯数量 | string | string |
| └─ createdate | 创建时间 | string | string |
| └─ updatetime | 修改时间 | string | string |
| └─ flag | 状态（0在用，1删除） | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": "", // 数据ID
      "siteid": "", // 工点ID
      "method": "", // 方法类型
      "dkname": "", // 里程冠号
      "dkstartmail": "", // 开始里程
      "dkendmail": "", // 结束里程
      "minsm": "", // 最小埋深
      "length": "", // 设计长度
      "pknumber": "", // 炮孔数量
      "qxnumber": "", // 取芯数量
      "createdate": "", // 创建时间
      "updatetime": "", // 修改时间
      "flag": 0 // 状态（0在用，1删除）
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-超前地质预报>)

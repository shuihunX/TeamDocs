# 下载临近延误信息

**接口地址**：`/znjz/ibp-service/api/geological/forecasting/getNearInfo`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：下载临近延误信息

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
| 200 | OK | ResultListNearInfoVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | NearInfoVo |
| └─ id | 数据ID | integer(int64) | integer(int64) |
| └─ siteid | 工点id | string | string |
| └─ dkname | 工点里程冠号 | string | string |
| └─ lastdkilo | 上次预报结束里程值 | number(double) | number(double) |
| └─ facedkilo | 当前掌子面里程值 | number(double) | number(double) |
| └─ delay | 延误/临近长度 | number(double) | number(double) |
| └─ method | 预报方法 | integer(int32) | integer(int32) |
| └─ account | 说明人账号 | string | string |
| └─ createdate | 上传时间 | string | string |
| └─ updatedate | 更新时间 | string | string |
| └─ userflag | 删除状态 0 在用 1 已删除 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0, // 数据ID
      "siteid": "", // 工点id
      "dkname": "", // 工点里程冠号
      "lastdkilo": 0, // 上次预报结束里程值
      "facedkilo": 0, // 当前掌子面里程值
      "delay": 0, // 延误/临近长度
      "method": 0, // 预报方法
      "account": "", // 说明人账号
      "createdate": "", // 上传时间
      "updatedate": "", // 更新时间
      "userflag": 0 // 删除状态 0 在用 1 已删除
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-超前地质预报>)

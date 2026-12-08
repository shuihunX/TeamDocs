# 获取标段构造物详细信息

**接口地址**：`/znjz/ibp-service/api/bp/project/building/section/{sectionId}`

**请求方式**：`POST`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取标段构造物详细信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId |  | path | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListBpProjectBuildVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | BpProjectBuildVO |
| └─ id |  | string | string |
| └─ buildingtypeId |  | string | string |
| └─ buildinginfo |  | string | string |
| └─ projectid |  | string | string |
| └─ sitelength |  | number(double) | number(double) |
| └─ middl |  | string | string |
| └─ startlc |  | string | string |
| └─ stoplc |  | string | string |
| └─ name |  | string | string |
| └─ planopentime |  | string(date) | string(date) |
| └─ planclosetime |  | string(date) | string(date) |
| └─ buildqhtype |  | string | string |
| └─ prepseq |  | string | string |
| └─ code |  | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": "",
      "buildingtypeId": "",
      "buildinginfo": "",
      "projectid": "",
      "sitelength": 0,
      "middl": "",
      "startlc": "",
      "stoplc": "",
      "name": "",
      "planopentime": "",
      "planclosetime": "",
      "buildqhtype": "",
      "prepseq": "",
      "code": ""
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-基础平台接口数据>)

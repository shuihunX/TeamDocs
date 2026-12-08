# 获取监理单位管辖标段

**接口地址**：`/znjz/ibp-service/api/bp/project/section/supervision`

**请求方式**：`POST`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取监理单位管辖标段

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId |  | query | true | string | string |
| type |  | query | true | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListBpSectionVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | BpSectionVO |
| └─ sectid |  | string | string |
| └─ sectname |  | string | string |
| └─ code |  | string | string |
| └─ startmile |  | string | string |
| └─ endmile |  | string | string |
| └─ centerdistance |  | string | string |
| └─ length |  | string | string |
| └─ descrition |  | string | string |
| └─ priority |  | string | string |
| └─ contractAmount |  | string | string |
| └─ containertypeid |  | string | string |
| └─ basicId |  | string | string |
| └─ subcontractMark |  | string | string |
| └─ startlxMileage |  | string | string |
| └─ stoplxMileage |  | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "sectid": "",
      "sectname": "",
      "code": "",
      "startmile": "",
      "endmile": "",
      "centerdistance": "",
      "length": "",
      "descrition": "",
      "priority": "",
      "contractAmount": "",
      "containertypeid": "",
      "basicId": "",
      "subcontractMark": "",
      "startlxMileage": "",
      "stoplxMileage": ""
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-基础平台接口数据>)
